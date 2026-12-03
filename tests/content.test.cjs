/* eslint-disable @typescript-eslint/no-require-imports */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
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

test('Content sync, drafts, route lifecycle, stale detection and invalid content', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-test-'));
  try {
    for (const dir of ['content','scripts','app','lib','public']) fs.cpSync(path.join(root,dir),path.join(tmp,dir),{recursive:true});
    const run = (...args) => spawnSync(process.execPath,[path.join(tmp,'scripts/sync-content.cjs'),...args],{encoding:'utf8'});
    const write = (file,value) => fs.writeFileSync(path.join(tmp,file), JSON.stringify(value,null,2)+'\n');
    const loaded = () => loadContent(tmp);
    const route = id => path.join(tmp,'app/projects',id,'page.tsx');
    assert.equal(run('--check').status,0);
    assert.equal(loaded().projects.length,4);
    assert.equal(loaded().projects.find(entry => entry.id === 'example-thesis').kind, 'thesis');
    assert.equal(fs.existsSync(route('example-thesis')),true);
    assert.match(fs.readFileSync(path.join(tmp,'app/research/example-thesis/page.tsx'),'utf8'), /href="\/projects\/example-thesis"/);
    assert.equal(loaded().profile.title, 'AI Engineer · MSc in Bioinformatics');
    assert.equal(fs.existsSync(path.join(tmp, 'data')), false);
    write('content/settings.json',{preview:false});
    assert.notEqual(run('--check').status,0);
    assert.equal(run().status,0);
    assert.equal(loaded().projects.length,0);
    assert.equal(loaded().publications.length,0);
    assert.equal(loaded().background.education.length,1);
    assert.equal(fs.existsSync(route('example-pipeline')),false);
    assert.equal(fs.existsSync(route('example-thesis')),false);
    assert.equal(fs.existsSync(path.join(tmp,'app/research/example-thesis/page.tsx')),false);
    const profile = JSON.parse(fs.readFileSync(path.join(tmp, 'content/profile.json'), 'utf8'));
    write('content/profile.json', { ...profile, educationId: 'missing' });
    assert.match(run().stderr, /must reference a visible education entry/);
    write('content/profile.json', profile);
    const background = JSON.parse(fs.readFileSync(path.join(tmp, 'content/background.json'), 'utf8'));
    background.education.find(item => item.id === profile.educationId).title = 'Updated degree';
    write('content/background.json', background);
    assert.equal(loaded().profile.education, 'Updated degree');
    assert.match(loaded().profile.title, /Updated degree/);
    write('content/projects/new-work.json',{title:'Verified project',summary:'Overview',selected:true,year:2026});
    fs.writeFileSync(path.join(tmp,'content/projects/new-work.md'),'## Approach\n\nA description.\n');
    assert.equal(run().status,0);
    assert.equal(fs.existsSync(route('new-work')),true);
    assert.match(fs.readFileSync(route('new-work'), 'utf8'), /createWorkPage\("new-work"\)/);
    assert.equal(fs.existsSync(path.join(tmp, 'data')), false);
    assert.equal(loaded().projects[0].id,'new-work');
    assert.equal(run('--check').status,0);
    fs.writeFileSync(path.join(tmp,'content/projects/new-work.md'),'![Alt](/images/missing.webp)');
    assert.match(run().stderr,/missing asset/);
    fs.writeFileSync(path.join(tmp,'content/projects/new-work.md'),'[Unsafe](javascript:alert)');
    assert.match(run().stderr,/expected HTTP/);
    fs.unlinkSync(path.join(tmp,'content/projects/new-work.md'));
    assert.equal(run().status,0);
    assert.equal(fs.existsSync(route('new-work')),false);
    fs.writeFileSync(path.join(tmp,'content/projects/new-work.md'),'## Approach\n\nA description.');
    fs.mkdirSync(path.dirname(route('new-work')),{recursive:true}); fs.writeFileSync(route('new-work'),'// handwritten');
    assert.match(run().stderr,/Hand-written route conflicts/);
    assert.equal(fs.readFileSync(route('new-work'),'utf8'),'// handwritten');
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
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

test('Typed content, resource links, date sorting and publication/draft isolation', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-content-audit-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), {recursive: true});
    const read = file => JSON.parse(fs.readFileSync(path.join(tmp,'content',file), 'utf8'));
    const write = (file, value) => fs.writeFileSync(path.join(tmp,'content',file),JSON.stringify(value));
    const loaded = () => loadContent(tmp);
    assert.ok(loaded().projects.some(e=>e.tags?.length > 1 && e.stack?.length && e.links?.length));
    assert.ok(loaded().publications.some(e=>e.draft && e.year && e.href && e.type && e.title && e.venue && e.authors.includes(loaded().profile.name)));
    assert.equal(loaded().profile.cvUrl, '/cv.pdf');
    assert.equal(loaded().profile.cvDraft, true);
    assert.ok(loaded().background.researchExperience[0].relatedWork.length >= 2);
    const bg = read('background.json');
    bg.experience.push({id:'recent',title:'New role',type:'Volunteer',year:2026});
    write('background.json',bg);
    assert.equal(loaded().background.experience[0].id,'recent');
    assert.equal(loaded().background.experience.slice(0,3).length,3);
    assert.equal(loaded().background.awards.filter(e=>e.selected).length,1);
    assert.equal(loaded().background.academicActivities.filter(e=>e.selected).length,1);
    assert.equal(loaded().background.certifications.some(e=>e.id==='example-workshop'),false);
    write('projects/new-project.json',{title:'New project',summary:'Description',year:2026,tags:['Software',' software ','AI/ML'],stack:['Python','Python'],links:[{label:'Research detail',href:'/projects/example-thesis'}]});
    assert.deepEqual(loaded().projects[0].tags,['Software','AI/ML']);
    assert.deepEqual(loaded().projects[0].stack,['Python']);
    write('settings.json',{preview:false});
    assert.throws(loaded,/missing or unpublished detail route/);
    const project = read('projects/new-project.json');
    project.links=[{label:'Missing repository file',href:'/missing.pdf'}];
    write('projects/new-project.json',project);
    assert.throws(loaded,/missing asset/);
    project.links=[{label:'Repository',href:'https://example.org/'}];
    write('projects/new-project.json',project);
    assert.equal(loaded().publications.length,0);
    assert.equal(loaded().profile.cvUrl, undefined);
    assert.equal(loaded().projects.length,1);
    const profile=read('profile.json');
    write('profile.json',{...profile,professionalExperienceId:'recent'});
    assert.throws(loaded,/Professional experience entry/);
    write('profile.json',profile);
    fs.writeFileSync(path.join(tmp,'content/projects/new-project.md'),'## Details\n\n[Unpublished thesis](/projects/example-thesis)\n');
    assert.throws(loaded,/missing or unpublished detail route/);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
});


test('Structured publications, related work references and sample CV visibility', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-refinements-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), {recursive: true});
    const read = file => JSON.parse(fs.readFileSync(path.join(tmp,'content',file), 'utf8'));
    const write = (file, value) => fs.writeFileSync(path.join(tmp,'content',file),JSON.stringify(value));
    const loaded = () => loadContent(tmp);
    const publications = read('publications.json');
    write('publications.json', [{...publications[0], authors: []}]);
    assert.throws(loaded, /at least one author required/);
    write('publications.json', publications);
    const background = read('background.json');
    const role = background.researchExperience[0];
    const original = role.relatedWork;
    role.relatedWork = [{collection:'projects',id:'missing'}];
    write('background.json',background);
    assert.throws(loaded,/missing or unpublished related work/);
    role.relatedWork = [original[0],original[0]];
    write('background.json',background);
    assert.throws(loaded,/duplicate related work/);
    role.relatedWork = original;
    role.draft = false;
    write('background.json',background);
    write('settings.json',{preview:false});
    assert.throws(loaded,/missing or unpublished related work/);
    role.draft = true;
    write('background.json',background);
    assert.equal(loaded().profile.cvUrl,undefined);
    const profile = read('profile.json');
    write('profile.json',{...profile,cvDraft:false});
    assert.equal(loaded().profile.cvUrl,'/cv.pdf');
    write('profile.json',{...profile,cvDraft:'true'});
    assert.throws(loaded,/expected boolean/);
    write('profile.json',profile);
    write('settings.json',{preview:true});
    write('projects/old-schema.json',{title:'Old schema',summary:'Description',types:['Software']});
    assert.throws(loaded,/replace types with tags/);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
});


test('Unified project types, academic selection and publication references', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-unified-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), {recursive: true});
    const read = file => JSON.parse(fs.readFileSync(path.join(tmp,'content',file), 'utf8'));
    const write = (file, value) => fs.writeFileSync(path.join(tmp,'content',file), JSON.stringify(value));
    const loaded = () => loadContent(tmp);
    assert.deepEqual(Object.keys(loaded().pages).sort(), ['academic','experience','projects']);
    assert.equal(loaded().projects.filter(p=>p.academicSelected).length, 1);
    assert.equal(loaded().projects.filter(p=>p.selected).length, 2);
    assert.equal(loaded().research, undefined);
    assert.ok(loaded().background.researchExperience.every(r=>r.relatedWork.every(ref=>ref.collection==='projects')));
    const pubs = read('publications.json');
    pubs[0].relatedProjectId = 'example-thesis';
    write('publications.json', pubs);
    assert.equal(loaded().publications[0].relatedProjectId, 'example-thesis');
    pubs[0].relatedProjectId = 'missing';
    write('publications.json', pubs);
    assert.throws(loaded, /missing or unpublished related project/);
    pubs[0].relatedProjectId = 'example-thesis';
    pubs[0].draft = false;
    write('publications.json', pubs);
    write('settings.json', {preview:false});
    assert.throws(loaded, /missing or unpublished related project/);
    pubs[0].draft = true;
    write('publications.json', pubs);
    assert.equal(loaded().projects.length,0);
    assert.equal(loaded().background.academicActivities.length,0);
    write('settings.json', {preview:true});
    const thesis = read('projects/example-thesis.json');
    write('projects/example-thesis.json', {...thesis, kind:'invalid'});
    assert.throws(loaded, /invalid project kind/);
    write('projects/example-thesis.json', {...thesis, academicSelected:'true'});
    assert.throws(loaded, /expected boolean/);
    write('projects/example-thesis.json', thesis);
    const bg = read('background.json');
    bg.awards[0].scope = 'academic';
    write('background.json', bg);
    assert.equal(loaded().background.awards[0].scope,'academic');
    bg.awards[0].scope = 'invalid';
    write('background.json', bg);
    assert.throws(loaded, /scope must be academic or professional/);
    delete bg.awards[0].scope;
    write('background.json', bg);
    fs.mkdirSync(path.join(tmp,'content/research'));
    write('research/example-thesis.json',thesis);
    assert.throws(loaded, /move research entries into content\/projects/);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
});

test('Optional project covers and contribution validate without changing draft visibility', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-cover-test-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), { recursive: true });
    const file = path.join(tmp, 'content/projects/example-thesis.json');
    const original = JSON.parse(fs.readFileSync(file, 'utf8'));
    const write = value => fs.writeFileSync(file, JSON.stringify(value));
    const loaded = () => loadContent(tmp);
    assert.equal(loaded().projects.find(x => x.id === 'example-thesis').cover.src, '/images/sample-workflow.svg');
    assert.equal(loaded().projects.find(x => x.id === 'example-pipeline').cover.src, '/images/sample-pipeline-cover.svg');
    const { cover: omittedCover, ...withoutCover } = original;
    write(withoutCover);
    assert.equal(loaded().projects.find(x => x.id === 'example-thesis').cover, undefined);
    write({ ...original, contribution: 'Illustrative contribution for validation only.' });
    assert.match(loaded().projects.find(x => x.id === 'example-thesis').contribution, /validation only/);
    for (const [cover, error] of [
      [{ src: '/images/missing.png', alt: 'Figure' }, /missing asset/],
      [{ src: 'https://example.org/image.png', alt: 'Figure' }, /local path/],
      [{ src: '/cv.pdf', alt: 'Figure' }, /image file/],
      [{ src: '/images/sample-workflow.svg', alt: ' ' }, /expected nonempty text/],
      [{ src: '/images/sample-workflow.svg', alt: 'Figure', caption: 123 }, /expected nonempty text/],
      [null, /expected object/],
    ]) {
      write({ ...original, cover });
      assert.throws(loaded, error);
    }
    write({ ...original, contribution: '' });
    assert.throws(loaded, /expected nonempty text/);
    write(original);
    fs.writeFileSync(path.join(tmp, 'content/settings.json'), JSON.stringify({ preview: false }));
    assert.equal(loaded().projects.length, 0);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('Academic optional publication annotations and project references are validated', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-academic-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), { recursive: true });
    const read = file => JSON.parse(fs.readFileSync(path.join(tmp, 'content', file), 'utf8'));
    const write = (file, value) => fs.writeFileSync(path.join(tmp, 'content', file), JSON.stringify(value));
    const publications = read('publications.json');
    const background = read('background.json');
    const loaded = () => loadContent(tmp);
    const ref = { collection: 'projects', id: 'example-thesis' };
    Object.assign(publications[0], { summary: 'Test summary', contribution: 'Test contribution', links: [{ label: 'Code', href: 'https://example.org/code' }] });
    background.education.find(e => e.draft).relatedWork = [ref];
    background.academicActivities[0].relatedWork = [ref];
    write('publications.json', publications);
    write('background.json', background);
    assert.equal(loaded().publications.find(p => p.id === publications[0].id).summary, 'Test summary');
    assert.deepEqual(loaded().background.education.find(e => e.draft).relatedWork, [ref]);
    assert.deepEqual(loaded().background.academicActivities[0].relatedWork, [ref]);
    for (const [field, value, error] of [
      ['summary', '', /expected nonempty text/],
      ['contribution', 3, /expected nonempty text/],
      ['links', [{ label: 'Code', href: 'javascript:alert(1)' }], /expected HTTP/],
      ['links', [{ label: 'Paper', href: '/missing-paper.pdf' }], /missing asset/],
    ]) {
      write('publications.json', [{ ...publications[0], [field]: value }, ...publications.slice(1)]);
      assert.throws(loaded, error);
    }
    write('publications.json', publications);
    const degree = background.education.find(e => e.draft);
    degree.relatedWork = [{ ...ref, id: 'missing-project' }];
    write('background.json', background);
    assert.throws(loaded, /missing or unpublished related work/);
    degree.relatedWork = [ref, ref];
    write('background.json', background);
    assert.throws(loaded, /duplicate related work/);
    degree.relatedWork = [ref];
    write('background.json', background);
    write('settings.json', { preview: false });
    assert.equal(loaded().publications.length, 0);
    assert.equal(loaded().background.education.length, 1);
    assert.equal(loaded().background.academicActivities.length, 0);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('Education sample details and academic activities stay preview-only', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-academic-details-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), {recursive: true});
    const read = file => JSON.parse(fs.readFileSync(path.join(tmp,'content',file), 'utf8'));
    const write = (file, value) => fs.writeFileSync(path.join(tmp,'content',file), JSON.stringify(value));
    const loaded = () => loadContent(tmp);
    const bg = read('background.json');
    const msc = loaded().background.education.find(e => e.id === 'msc');
    assert.equal(msc.sampleDetails, true);
    assert.ok(msc.gpa && msc.thesisTitle && msc.coursework.length && msc.note);
    assert.equal(msc.previewDetails, undefined);
    for (const key of ['teachingExperience','presentations','otherAcademicActivities']) assert.ok(loaded().background[key].length);
    assert.equal(loaded().profile.title, 'AI Engineer · MSc in Bioinformatics');
    const degree = bg.education.find(e => e.id === 'msc');
    const details = degree.previewDetails;
    degree.previewDetails = {...details, title:'Changed degree'};
    write('background.json',bg);
    assert.throws(loaded,/invalid previewDetails field/);
    degree.previewDetails = {...details, coursework: 'Not an array'};
    write('background.json',bg);
    assert.throws(loaded,/expected array/);
    degree.previewDetails = details;
    const talk = bg.presentations[0];
    const talkLinks = talk.links;
    talk.links = [{label:'Slides',href:'/documents/samples/missing.pptx'}];
    write('background.json',bg);
    assert.throws(loaded,/missing asset/);
    talk.links = talkLinks;
    write('background.json',bg);
    write('settings.json',{preview:false});
    const clean = loaded();
    assert.equal(clean.profile.title, 'AI Engineer · MSc in Bioinformatics');
    assert.deepEqual(clean.background.education,[{id:'msc',title:'MSc in Bioinformatics'}]);
    for (const key of ['teachingExperience','presentations','otherAcademicActivities']) assert.deepEqual(clean.background[key],[]);
    assert.deepEqual(clean.publications,[]);
    delete talk.relatedWork;
    talk.draft = false;
    write('background.json',bg);
    assert.throws(loaded,/sample document is preview-only/);
    // Older content remains valid without the new collections.
    for (const key of ['teachingExperience','presentations','otherAcademicActivities']) delete bg[key];
    write('background.json',bg);
    assert.deepEqual(loaded().background.presentations,[]);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
});

// Topic filters are available for small and large collections when useful.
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

test('Professional preview details and skill evidence are validated and isolated from production', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-experience-'));
  try {
    for (const dir of ['content', 'public']) fs.cpSync(path.join(root, dir), path.join(tmp, dir), {recursive: true});
    const read = file => JSON.parse(fs.readFileSync(path.join(tmp,'content',file), 'utf8'));
    const write = (file, value) => fs.writeFileSync(path.join(tmp,'content',file), JSON.stringify(value));
    const loaded = () => loadContent(tmp);
    const bg = read('background.json');
    const role = bg.experience.find(e => e.id === 'ai-engineer');
    const details = role.previewDetails;
    const ref = {collection:'projects',id:'example-pipeline'};
    assert.equal(loaded().background.experience[0].sampleDetails, true);
    assert.ok(loaded().background.experience[0].organization);
    assert.equal(loaded().background.skills.length,4);
    role.previewDetails = {...details, title:'False title'};
    write('background.json',bg);
    assert.throws(loaded,/invalid previewDetails field/);
    role.previewDetails = {...details, relatedWork:[ref,ref]};
    write('background.json',bg);
    assert.throws(loaded,/duplicate related work/);
    role.previewDetails = details;
    const evidence = bg.skills[0].relatedWork;
    bg.skills[0].relatedWork = [{...ref,id:'missing-project'}];
    write('background.json',bg);
    assert.throws(loaded,/missing or unpublished related work/);
    bg.skills[0].relatedWork = evidence;
    write('background.json',bg);
    write('settings.json',{preview:false});
    assert.deepEqual(loaded().background.experience,[{id:'ai-engineer',title:'AI Engineer',type:'Professional'}]);
    assert.deepEqual(loaded().background.skills,[]);
    assert.equal(loaded().profile.title,'AI Engineer · MSc in Bioinformatics');
    role.relatedWork = [ref];
    write('background.json',bg);
    assert.throws(loaded,/missing or unpublished related work/);
    delete role.relatedWork;
    bg.skills[0].draft = false;
    write('background.json',bg);
    assert.throws(loaded,/missing or unpublished related work/);
  } finally { fs.rmSync(tmp,{recursive:true,force:true}); }
});
