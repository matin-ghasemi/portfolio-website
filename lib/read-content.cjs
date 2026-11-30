/* Canonical JSON/Markdown reader, shared by the app and the route generator. */
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const { parseMarkdown } = require('./markdown.cjs');

function fail(label, message) {
  throw new Error(`${label}: ${message}`);
}

function object(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(label, 'expected object');
  return value;
}

function array(value, label) {
  if (!Array.isArray(value)) fail(label, 'expected array');
  return value;
}

function text(value, label) {
  if (typeof value !== 'string' || !value.trim()) fail(label, 'expected nonempty text');
}

function optionalText(value, label) {
  if (value !== undefined) text(value, label);
}

function flag(value, label) {
  if (value !== undefined && typeof value !== 'boolean') fail(label, 'expected boolean');
}

function slug(value, label) {
  if (typeof value !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) {
    fail(label, 'expected lowercase hyphenated ID');
  }
}

function year(value, label) {
  if (value !== undefined && (!Number.isInteger(value) || value < 1 || value > 9999)) {
    fail(label, 'invalid year');
  }
}

function date(value, label) {
  if (value === undefined) return;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail(label, 'invalid startDate');
  const parsed = new Date(value);
  if (Number.isNaN(+parsed) || parsed.toISOString().slice(0, 10) !== value) fail(label, 'invalid startDate');
}

function href(value, label) {
  const valid = typeof value === 'string'
    && !/[\s\\\u0000-\u001f]/.test(value)
    && (/^(https?:\/\/|mailto:)/i.test(value) || /^\/(?!\/)/.test(value) || /^#[a-zA-Z0-9_-]+$/.test(value));
  if (!valid) fail(label, 'expected HTTP(S), mailto, fragment or root-relative link');
  if (/^https?:\/\//i.test(value)) {
    try { new URL(value); }
    catch { fail(label, 'invalid HTTP(S) URL'); }
  }
}

function links(value, label) {
  if (value === undefined) return;
  for (const item of array(value, label)) {
    object(item, label);
    text(item.label, `${label}.label`);
    href(item.href, `${label}.href`);
  }
}

function records(value, label, validate) {
  const seen = new Set();
  return array(value, label).map((item, index) => {
    const key = `${label}[${index}]`;
    object(item, key);
    slug(item.id, `${key}.id`);
    if (seen.has(item.id)) fail(key, `duplicate ID ${item.id}`);
    seen.add(item.id);
    flag(item.draft, `${key}.draft`);
    validate(item, key);
    return item;
  });
}

const newest = entries => [...entries].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
const latest = entries => [...entries].sort((a, b) => (b.startDate ?? '').localeCompare(a.startDate ?? ''));

function loadContent(root) {
  const contentDir = path.join(root, 'content');
  const publicDir = path.join(root, 'public');

  function readJSON(file) {
    try { return JSON.parse(fs.readFileSync(path.join(contentDir, file), 'utf8')); }
    catch (error) { fail(file, error.message); }
  }

  function asset(value, label) {
    if (typeof value !== 'string' || !/^\/(?!\/)/.test(value) || /[\\?#%]/.test(value) || value.split('/').includes('..')) {
      fail(label, 'expected a local path in public/');
    }
    const file = path.join(publicDir, value.slice(1));
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) fail(label, `missing asset ${value}`);
    if (!fs.realpathSync(file).startsWith(fs.realpathSync(publicDir) + path.sep)) fail(label, 'asset escapes public/');
  }

  const settings = object(readJSON('settings.json'), 'settings');
  if (typeof settings.preview !== 'boolean') fail('settings.preview', 'required boolean');
  const visible = item => settings.preview || !item.draft;

  const background = object(readJSON('background.json'), 'background');
  for (const key of ['education', 'researchExperience', 'professionalExperience', 'qualifications']) {
    background[key] = latest(records(background[key], key, (item, label) => {
      text(item.title, `${label}.title`);
      for (const field of ['organization', 'period', 'description']) optionalText(item[field], `${label}.${field}`);
      date(item.startDate, label);
    }).filter(visible));
  }
  background.technicalExpertise = array(background.technicalExpertise, 'technicalExpertise')
    .map((item, index) => {
      const label = `technicalExpertise[${index}]`;
      object(item, label);
      text(item.title, `${label}.title`);
      text(item.description, `${label}.description`);
      flag(item.draft, `${label}.draft`);
      return item;
    }).filter(visible);

  const profile = object(readJSON('profile.json'), 'profile');
  for (const key of ['name', 'educationId', 'professionalExperienceId', 'introduction', 'description', 'avatar', 'email']) {
    text(profile[key], `profile.${key}`);
  }
  asset(profile.avatar, 'profile.avatar');
  if (profile.cvUrl !== undefined) {
    href(profile.cvUrl, 'profile.cvUrl');
    if (profile.cvUrl.startsWith('/')) asset(profile.cvUrl, 'profile.cvUrl');
  }
  for (const [key, value] of Object.entries(object(profile.social, 'profile.social'))) {
    href(value, `profile.social.${key}`);
  }
  // The short homepage credentials come from the actual background entries.
  const { educationId, professionalExperienceId, ...profileFields } = profile;
  const education = background.education.find(item => item.id === educationId);
  const professional = background.professionalExperience.find(item => item.id === professionalExperienceId);
  if (!education) fail('profile.educationId', 'must reference a visible education entry');
  if (!professional) fail('profile.professionalExperienceId', 'must reference a visible professional experience entry');
  const resolvedProfile = {
    ...profileFields,
    education: education.title,
    professionalRole: professional.title,
    title: `${professional.title} · ${education.title}`,
  };

  const pages = object(readJSON('pages.json'), 'pages');
  for (const key of ['research', 'projects', 'background']) {
    const page = object(pages[key], `pages.${key}`);
    text(page.title, `${key}.title`);
    text(page.description, `${key}.description`);
  }

  const interests = records(readJSON('research-interests.json'), 'research interests', (item, label) => {
    text(item.title, `${label}.title`);
    text(item.description, `${label}.description`);
    optionalText(item.question, `${label}.question`);
    if (item.link !== undefined) links([item.link], `${label}.link`);
  }).filter(visible);

  const publications = newest(records(readJSON('publications.json'), 'publications', (item, label) => {
    text(item.citation, `${label}.citation`);
    year(item.year, label);
    if (item.href !== undefined) href(item.href, label);
  }).filter(visible));

  function work(collection) {
    const dir = path.join(contentDir, collection);
    const files = fs.readdirSync(dir, { withFileTypes: true })
      .filter(item => item.isFile()).map(item => item.name).sort();
    for (const file of files.filter(name => name.endsWith('.md'))) {
      if (!files.includes(`${file.slice(0, -3)}.json`)) fail(`${collection}/${file}`, 'missing matching JSON file');
    }

    const entries = files.filter(name => name.endsWith('.json')).map(file => {
      const id = file.slice(0, -5);
      const label = `${collection}/${file}`;
      slug(id, label);
      const item = object(readJSON(label), label);
      if (item.id !== undefined) fail(label, 'ID comes from filename; remove id');
      text(item.title, `${label}.title`);
      text(item.summary, `${label}.summary`);
      year(item.year, label);
      flag(item.selected, `${label}.selected`);
      flag(item.draft, `${label}.draft`);
      links(item.links, `${label}.links`);
      if (collection === 'research' && !['thesis', 'research'].includes(item.kind)) fail(label, 'kind must be thesis or research');

      const markdown = `${id}.md`;
      let article;
      if (files.includes(markdown)) {
        const articleLabel = `${collection}/${markdown}`;
        try {
          article = parseMarkdown(fs.readFileSync(path.join(dir, markdown), 'utf8'), {
            link: value => href(value, articleLabel),
            image: value => asset(value, articleLabel),
          });
        } catch (error) { fail(articleLabel, error.message); }
        if (!article.length) fail(articleLabel, 'empty article; remove file for listing-only entry');
      }
      return { ...item, id, article };
    });
    return newest(entries.filter(visible));
  }

  return {
    preview: settings.preview,
    profile: resolvedProfile,
    pages,
    interests,
    publications,
    background,
    research: work('research'),
    projects: work('projects'),
  };
}

module.exports = { loadContent };
