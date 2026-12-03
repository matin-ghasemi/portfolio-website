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
  const seen = new Set();
  for (const item of array(value, label)) {
    object(item, label);
    text(item.label, `${label}.label`);
    href(item.href, `${label}.href`);
    const key = JSON.stringify([item.label, item.href]);
    if (seen.has(key)) fail(label, 'duplicate resource link');
    seen.add(key);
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

// A year-only entry sorts at the start of that year; unknown dates sort last.
const dateKey = entry => entry.startDate ?? (entry.year === undefined ? '' : `${String(entry.year).padStart(4, '0')}-01-01`);
const compareNewest = (a, b) => dateKey(b).localeCompare(dateKey(a));
const newest = entries => [...entries].sort(compareNewest);
const displayPeriod = entry => entry.period ?? entry.year ?? entry.startDate;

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

  function validateRelatedWork(item, label) {
    if (item.relatedWork !== undefined) {
      const seen = new Set();
      for (const ref of array(item.relatedWork, `${label}.relatedWork`)) {
        object(ref, `${label}.relatedWork`);
        if (ref.collection !== 'projects') fail(label, 'invalid related work collection');
        slug(ref.id, `${label}.relatedWork.id`);
        const key = `${ref.collection}/${ref.id}`;
        if (seen.has(key)) fail(label, 'duplicate related work');
        seen.add(key);
      }
    }
  }

  const background = object(readJSON('background.json'), 'background');
  const backgroundKeys = ['education', 'researchExperience', 'experience', 'awards', 'certifications', 'academicActivities', 'teachingExperience', 'presentations', 'otherAcademicActivities'];
  for (const key of backgroundKeys) {
    const optional = ['academicActivities', 'teachingExperience', 'presentations', 'otherAcademicActivities'].includes(key);
    function validateEntry(item, label) {
      text(item.title, `${label}.title`);
      for (const field of ['organization', 'period', 'description', 'location', 'note', 'gpa', 'thesisTitle']) optionalText(item[field], `${label}.${field}`);
      if (item.coursework !== undefined) array(item.coursework, `${label}.coursework`).forEach(course => text(course, `${label}.coursework`));
      date(item.startDate, label);
      year(item.year, label);
      if (key === 'experience') text(item.type, `${label}.type`);
      else optionalText(item.type, `${label}.type`);
      flag(item.selected, `${label}.selected`);
      if (item.scope !== undefined && !['academic', 'professional'].includes(item.scope)) fail(label, 'scope must be academic or professional');
      links(item.links, `${label}.links`);
      validateRelatedWork(item, label);
    }
    const entries = records(optional ? (background[key] ?? []) : background[key], key, (item, label) => {
      validateEntry(item, label);
      if (item.previewDetails !== undefined) {
        if (!['education', 'experience'].includes(key)) fail(label, 'previewDetails is only supported for education and experience');
        const details = object(item.previewDetails, `${label}.previewDetails`);
        const allowed = ['organization', 'location', 'period', 'startDate', 'year', 'description', 'note', 'links', 'relatedWork', ...(key === 'education' ? ['gpa', 'thesisTitle', 'coursework'] : [])];
        if (Object.keys(details).some(field => !allowed.includes(field))) fail(label, 'invalid previewDetails field');
        validateEntry({ ...item, ...details }, `${label}.previewDetails`);
      }
    });
    background[key] = newest(entries.filter(visible).map(({ previewDetails, sampleDetails: _sampleDetails, ...entry }) =>
      settings.preview && previewDetails ? { ...entry, ...previewDetails, sampleDetails: true } : entry));
  }
  background.skills = array(background.skills, 'skills')
    .map((item, index) => {
      const label = `skills[${index}]`;
      object(item, label);
      text(item.title, `${label}.title`);
      array(item.items, `${label}.items`).forEach(skill => text(skill, `${label}.items`));
      flag(item.draft, `${label}.draft`);
      optionalText(item.description, `${label}.description`);
      validateRelatedWork(item, label);
      return item;
    }).filter(visible);

  const profile = object(readJSON('profile.json'), 'profile');
  for (const key of ['name', 'educationId', 'professionalExperienceId', 'introduction', 'description', 'avatar', 'email']) {
    text(profile[key], `profile.${key}`);
  }
  asset(profile.avatar, 'profile.avatar');
  text(profile.contactText, 'profile.contactText');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) fail('profile.email', 'expected email address');
  flag(profile.cvDraft, 'profile.cvDraft');
  if (profile.cvUrl !== undefined) {
    href(profile.cvUrl, 'profile.cvUrl');
    if (profile.cvUrl.startsWith('/')) asset(profile.cvUrl, 'profile.cvUrl');
    else if (!/^https?:\/\//i.test(profile.cvUrl)) fail('profile.cvUrl', 'expected HTTP(S) or local document');
  }
  for (const [key, value] of Object.entries(object(profile.social, 'profile.social'))) {
    href(value, `profile.social.${key}`);
  }
  // The short homepage credentials come from the actual background entries.
  const { educationId, professionalExperienceId, ...profileFields } = profile;
  const education = background.education.find(item => item.id === educationId);
  const professional = background.experience.find(item => item.id === professionalExperienceId);
  if (!education) fail('profile.educationId', 'must reference a visible education entry');
  if (!professional || professional.type.toLowerCase() !== 'professional') fail('profile.professionalExperienceId', 'must reference a visible Professional experience entry');
  const resolvedProfile = {
    ...profileFields,
    cvUrl: profile.cvDraft && !settings.preview ? undefined : profile.cvUrl,
    education: education.title,
    professionalRole: professional.title,
    title: `${professional.title} · ${education.title}`,
  };

  const pages = object(readJSON('pages.json'), 'pages');
  for (const key of ['academic', 'projects', 'experience']) {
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
    for (const field of ['type', 'title', 'venue']) text(item[field], `${label}.${field}`);
    const authors = array(item.authors, `${label}.authors`);
    if (!authors.length) fail(label, 'at least one author required');
    authors.forEach(author => text(author, `${label}.authors`));
    year(item.year, label);
    if (item.year === undefined) fail(label, 'publication year required');
    if (item.relatedProjectId !== undefined) slug(item.relatedProjectId, `${label}.relatedProjectId`);
    optionalText(item.summary, `${label}.summary`);
    optionalText(item.contribution, `${label}.contribution`);
    links(item.links, `${label}.links`);
    href(item.href, label);
    if (!/^https?:\/\//i.test(item.href)) asset(item.href, label);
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
      optionalText(item.contribution, `${label}.contribution`);
      if (item.cover !== undefined) {
        const cover = object(item.cover, `${label}.cover`);
        asset(cover.src, `${label}.cover.src`);
        if (!/\.(avif|webp|png|jpe?g|svg|gif)$/i.test(cover.src)) fail(`${label}.cover.src`, 'expected an image file');
        text(cover.alt, `${label}.cover.alt`);
        optionalText(cover.caption, `${label}.cover.caption`);
      }
      year(item.year, label);
      optionalText(item.period, `${label}.period`);
      date(item.startDate, label);
      flag(item.selected, `${label}.selected`);
      flag(item.draft, `${label}.draft`);
      links(item.links, `${label}.links`);
      if (item.types !== undefined) fail(label, 'replace types with tags');
      for (const field of ['tags', 'stack']) {
        if (item[field] === undefined) continue;
        const unique = new Map();
        for (const tag of array(item[field], `${label}.${field}`)) {
          text(tag, `${label}.${field}`);
          const trimmed = tag.trim();
          const key = trimmed.toLowerCase();
          if (!unique.has(key)) unique.set(key, trimmed);
        }
        item[field] = [...unique.values()];
      }
      if (item.kind !== undefined && !['thesis', 'research', 'engineering', 'personal'].includes(item.kind)) fail(label, 'invalid project kind');
      flag(item.academicSelected, `${label}.academicSelected`);
      flag(item.legacyResearchRoute, `${label}.legacyResearchRoute`);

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

  if (fs.existsSync(path.join(contentDir, 'research')) && fs.readdirSync(path.join(contentDir, 'research')).some(name => /\.(json|md)$/.test(name))) {
    fail('content/research', 'move research entries into content/projects');
  }
  const projects = work('projects');
  for (const publication of publications) {
    if (publication.relatedProjectId && !projects.some(entry => entry.id === publication.relatedProjectId)) {
      fail(publication.id, `missing or unpublished related project ${publication.relatedProjectId}`);
    }
  }
  for (const role of [...backgroundKeys.flatMap(key => background[key]), ...background.skills]) {
    for (const ref of role.relatedWork ?? []) {
      if (!projects.some(entry => entry.id === ref.id)) fail(role.id ?? role.title, `missing or unpublished related work ${ref.collection}/${ref.id}`);
    }
  }
  const routes = new Set(['/', '/academic', '/research', '/projects', '/background', '/about', '/contact', '/experience']);
  for (const entry of projects) if (entry.article?.length) {
    routes.add(`/projects/${entry.id}`);
    if (entry.legacyResearchRoute) routes.add(`/research/${entry.id}`);
  }
  function localLink(value, label) {
    if (!value.startsWith('/')) return;
    const pathname = value.split(/[?#]/, 1)[0].replace(/\/$/, '') || '/';
    if (!settings.preview && pathname.startsWith('/documents/samples/')) fail(label, 'sample document is preview-only');
    if (routes.has(pathname)) return;
    if (/^\/(projects|research)\//.test(pathname)) fail(label, `missing or unpublished detail route ${pathname}`);
    asset(pathname, label);
  }
  // Validate links from visible records against the actual exported pages/assets.
  // Draft-only destinations must not leak into published records.
  function checkLinks(items, label) {
    for (const entry of items) {
      for (const link of entry.links ?? []) localLink(link.href, `${label}/${entry.id}`);
      if (entry.link) localLink(entry.link.href, `${label}/${entry.id}`);
      if (entry.article) {
        function inspect(value) {
          if (Array.isArray(value)) value.forEach(inspect);
          else if (value && typeof value === 'object') {
            if (value.kind === 'link') localLink(value.href, `${label}/${entry.id}.md`);
            else Object.values(value).forEach(inspect);
          }
        }
        inspect(entry.article);
      }
    }
  }
  checkLinks(projects, 'projects');
  checkLinks(interests, 'research-interests');
  checkLinks(publications, 'publications');
  for (const publication of publications) localLink(publication.href, `publications/${publication.id}`);
  for (const key of backgroundKeys) checkLinks(background[key], key);
  return {
    preview: settings.preview,
    profile: resolvedProfile,
    pages,
    interests,
    publications,
    background,
    projects,
  };
}

module.exports = { loadContent, compareNewest, displayPeriod };
