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
    assert.equal(loaded().profile.title, 'AI Engineer · MSc in Bioinformatics');
    assert.equal(fs.existsSync(path.join(tmp, 'data')), false);
    write('content/settings.json',{preview:false});
    assert.notEqual(run('--check').status,0);
    assert.equal(run().status,0);
    assert.equal(loaded().projects.length,0);
    assert.equal(loaded().research.length,0);
    assert.equal(loaded().publications.length,0);
    assert.equal(loaded().background.education.length,1);
    assert.equal(fs.existsSync(route('example-pipeline')),false);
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
    assert.match(fs.readFileSync(route('new-work'), 'utf8'), /createWorkPage\("projects", "new-work"\)/);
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
