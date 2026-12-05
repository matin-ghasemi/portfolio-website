/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { parseMarkdown } = require('../lib/markdown.cjs')
const { loadContent } = require('../lib/read-content.cjs');
const root = path.resolve(__dirname,'..');

test('Markdown blocks and safe inline rendering tokens', () => {
  const source = '## Approach\n\n**Bold** *italic* `code` [Link](https://example.org)\n\n![Alt](/images/a.png "Caption")\n\n- First\n- Second\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n```python\nprint(1)\n```\n\n> Note\n\n<script>alert(1)</script>';
  const seen = [];
  const blocks = parseMarkdown(source, { link: v => seen.push(v), image: v => seen.push(v) });
  assert.deepEqual(blocks.map(x=>x.kind), ['heading','paragraph','image','list','table','code','quote','paragraph']);
  assert.equal(blocks[2].caption, 'Caption');
  assert.deepEqual(seen, ['https://example.org','/images/a.png']);
  assert.equal(blocks.at(-1).content[0].text, '<script>alert(1)</script>');
  assert.throws(()=>parseMarkdown('```\nunterminated',{link(){},image(){}}), /Unclosed/);
});

test('Timeline ordering and displayed dates share a single policy', () => {
  const { compareNewest, displayPeriod } = require('../lib/read-content.cjs');
  const entries = [
    { id: 'undated' },
    { id: 'year-only', year: 2025 },
    { id: 'exact-date', startDate: '2025-07-12', period: '2025–Present' },
    { id: 'older', year: 2024 },
    { id: 'ancient', year: 99 },
  ];
  assert.deepEqual(entries.sort(compareNewest).map(e => e.id), ['exact-date', 'year-only', 'older', 'ancient', 'undated']);
  assert.equal(displayPeriod(entries[0]), '2025–Present');
  assert.equal(displayPeriod(entries[1]), 2025);
  assert.equal(displayPeriod({startDate:'2025-07-12'}), '2025-07-12');
  assert.equal(displayPeriod({}), undefined);
});

test('Project filters narrow both small and large collections', () => {
  const ts = require('typescript');
  const vm = require('node:vm');
  const source = fs.readFileSync(path.join(root, 'lib/project-filters.ts'), 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const context = vm.createContext({ exports: {} });
  vm.runInContext(compiled, context);
  const { projectTagOptions, filterProjects } = context.exports;
  const projects = Array.from({length: 6}, (_, i) => ({ id: `p${i}`, tags: ['Common', i < 3 ? 'AI/ML' : 'Software', ...(i === 0 ? ['ai/ml'] : [])] }));
  assert.deepEqual(JSON.parse(JSON.stringify(projectTagOptions(projects.slice(0, 4)))), [{key:'ai/ml',label:'AI/ML',count:3},{key:'software',label:'Software',count:1}]);
  assert.equal(filterProjects(projects.slice(0, 4), 'software').length, 1);
  assert.equal(projectTagOptions(projects.slice(0, 1)).length, 0);
  assert.equal(projectTagOptions([]).length, 0);
  assert.equal(projectTagOptions(projects.map(p => ({ ...p, tags: ['Common'] }))).length, 0);
  assert.deepEqual(JSON.parse(JSON.stringify(projectTagOptions(projects))), [{key:'ai/ml',label:'AI/ML',count:3},{key:'software',label:'Software',count:3}]);
  assert.equal(filterProjects(projects, null).length, 6);
  assert.equal(filterProjects(projects, 'ai/ml').length, 3);
  assert.equal(filterProjects(projects, 'software').length, 3);
  assert.equal(filterProjects(projects, 'unknown').length, 0);
});

test('Articles, listing-only projects and evidence references', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-content-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const folder of ['public', 'content']) fs.cpSync(path.join(root, folder), path.join(dir, folder), { recursive: true });
  const file = path.join(dir, 'content/projects/new-project.json');
  const save = value => fs.writeFileSync(file, JSON.stringify(value));
  const project = { title: 'New project', summary: 'Summary' };
  save(project);
  const find = () => loadContent(dir).projects.find(entry => entry.id === 'new-project');
  assert.equal(find().article, undefined);
  const article = file.replace(/\.json$/, '.md');
  fs.writeFileSync(article, '## Methods');
  assert.equal(find().article[0].text, 'Methods');
  save({ ...project, links: [{ label: 'File', href: '/missing.pdf' }] });
  assert.throws(find, /missing asset/);
  save({ ...project, links: [{ label: 'Link', href: 'javascript:void(0)' }] });
  assert.throws(find, /expected HTTP/);
  save(project);
  const background = path.join(dir, 'content/background.json');
  const data = JSON.parse(fs.readFileSync(background));
  data.skills = [{ title: 'Skills', items: ['Testing'], relatedProjectIds: ['missing'] }];
  fs.writeFileSync(background, JSON.stringify(data));
  assert.throws(find, /missing related project/);
  delete data.skills;
  fs.writeFileSync(background, JSON.stringify(data));
  assert.deepEqual(loadContent(dir).background.skills, []);
  fs.unlinkSync(file);
  assert.throws(find, /missing matching JSON/);
});

test('Empty collections and optional profile credentials', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-empty-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const folder = path.join(dir, 'content');
  fs.mkdirSync(folder);
  const save = (name, data) => fs.writeFileSync(path.join(folder, name), JSON.stringify(data));
  const profile = { name: 'Test', introduction: 'Intro', description: 'Description', contactText: 'Contact', email: 'test@example.org' };
  save('profile.json', profile);
  save('background.json', {});
  save('publications.json', []);
  save('research-interests.json', []);
  fs.copyFileSync(path.join(root, 'content/pages.json'), path.join(folder, 'pages.json'));
  const site = loadContent(dir);
  assert.deepEqual(site.projects, []);
  assert.deepEqual(site.background.education, []);
  assert.equal(site.profile.title, '');
  save('profile.json', { ...profile, educationId: 'missing' });
  assert.throws(() => loadContent(dir), /must reference an education entry/);
});

test('Publications require valid project references and resources', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-publication-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const folder of ['public', 'content']) fs.cpSync(path.join(root, folder), path.join(dir, folder), { recursive: true });
  const file = path.join(dir, 'content/publications.json');
  const record = { id: 'paper', type: 'Article', title: 'Paper', authors: ['Author'], venue: 'Journal', year: 2025, href: 'https://example.org' };
  fs.writeFileSync(file, JSON.stringify([{ ...record, relatedProjectId: 'missing' }]));
  assert.throws(() => loadContent(dir), /missing related project/);
  fs.writeFileSync(file, JSON.stringify([{ ...record, href: '/missing.pdf' }]));
  assert.throws(() => loadContent(dir), /missing asset/);
  fs.writeFileSync(file, JSON.stringify([record, record]));
  assert.throws(() => loadContent(dir), /duplicate ID/);
});
