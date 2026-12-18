import fs from 'fs';
import path from 'path';
import assert from 'node:assert/strict';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const SITE_DIR = path.join(ROOT, 'site');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`PASS ${name}`);
  } catch (err) {
    failed++;
    console.error(`FAIL ${name}: ${err.message}`);
  }
}

function exists(filePath) {
  assert(fs.existsSync(filePath), `missing file: ${path.relative(ROOT, filePath)}`);
}

test('root directory exists', () => exists(ROOT));
test('docs directory exists', () => exists(DOCS_DIR));
test('site directory exists', () => exists(SITE_DIR));

const requiredDocs = [
  '01-getting-started.md',
  '02-shift-notes.md',
  '03-patient-teaching.md',
  '04-rounds-prep.md',
  '05-protocol-review.md',
  'templates.md',
];
requiredDocs.forEach((doc) => test(`doc exists: docs/${doc}`, () => exists(path.join(DOCS_DIR, doc))));

test('README.md exists', () => exists(path.join(ROOT, 'README.md')));
test('LICENSE exists', () => exists(path.join(ROOT, 'LICENSE')));
test('package.json exists', () => exists(path.join(ROOT, 'package.json')));

const requiredHtml = ['index.html', 'templates.html', ...requiredDocs.map((d) => d.replace('.md', '.html'))];
requiredHtml.forEach((html) => test(`site page exists: site/${html}`, () => exists(path.join(SITE_DIR, html))));

test('LICENSE has exact copyright line', () => {
  const license = fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8');
  assert(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'missing exact copyright line');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('README has Usage section', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert(/^## Usage/m.test(readme), 'README missing ## Usage section');
  assert(readme.includes('python3 -m http.server'), 'README missing copy-paste commands');
});

test('README has no stubs/TODOs/placeholder content', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  assert(!/TODO|placeholder|FIXME|Lorem ipsum/.test(readme), 'README contains stub/TODO/placeholder');
});

test('combined doc word count >= 3000', () => {
  let total = 0;
  for (const doc of requiredDocs) {
    const text = fs.readFileSync(path.join(DOCS_DIR, doc), 'utf8');
    total += text.split(/\s+/).filter((w) => w.length > 0).length;
  }
  assert(total >= 3000, `combined word count ${total} is below 3000`);
});

test('each doc has >= 300 words', () => {
  for (const doc of requiredDocs) {
    const text = fs.readFileSync(path.join(DOCS_DIR, doc), 'utf8');
    const words = text.split(/\s+/).filter((w) => w.length > 0).length;
    assert(words >= 300, `doc ${doc} has ${words} words, below 300`);
  }
});

test('docs have no stubs/TODOs/placeholder content', () => {
  for (const doc of requiredDocs) {
    const text = fs.readFileSync(path.join(DOCS_DIR, doc), 'utf8');
    assert(!/TODO|FIXME|placeholder|Lorem ipsum/.test(text), `doc ${doc} contains stub/TODO/placeholder`);
  }
});

function extractLocalLinks(html) {
  const links = [];
  const hrefRegex = /href="([^"]+)"/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    links.push(m[1]);
  }
  return links;
}

test('all local links in site HTML resolve to existing files', () => {
  for (const html of requiredHtml) {
    const filePath = path.join(SITE_DIR, html);
    const content = fs.readFileSync(filePath, 'utf8');
    const links = extractLocalLinks(content);
    for (const link of links) {
      if (link.startsWith('http://') || link.startsWith('https://') || link.startsWith('mailto:')) {
        continue;
      }
      const target = path.join(SITE_DIR, link);
      assert(fs.existsSync(target), `site/${html} links to missing ${link}`);
    }
  }
});

test('HTML pages link to each other correctly (no broken internal nav)', () => {
  const navTargets = requiredHtml;
  for (const html of requiredHtml) {
    const content = fs.readFileSync(path.join(SITE_DIR, html), 'utf8');
    for (const target of navTargets) {
      assert(content.includes(`href="${target}"`), `site/${html} missing nav link to ${target}`);
    }
  }
});

test('disclaimer present in HTML pages', () => {
  for (const html of requiredHtml) {
    const content = fs.readFileSync(path.join(SITE_DIR, html), 'utf8');
    assert(content.includes('not medical advice'), `site/${html} missing medical advice disclaimer`);
  }
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);