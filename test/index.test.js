import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

test('required files exist', () => {
  const required = [
    'README.md',
    'LICENSE',
    'idea.md',
    'docs/intro.md',
    'docs/letters.md',
    'docs/photos.md',
    'docs/calls.md',
    'docs/visits.md',
    'static/index.html',
    'static/intro.html',
    'static/letters.html',
    'static/photos.html',
    'static/calls.html',
    'static/visits.html',
  ];
  for (const file of required) {
    assert.ok(exists(file), `Missing required file: ${file}`);
  }
});

test('README.md has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage$/m.test(readme), 'README missing "## Usage" section');
  assert.ok(/```/g.test(readme), 'README missing code block for copy-paste commands');
  assert.ok(/open static\/index\.html|xdg-open|start static/g.test(readme), 'README missing copy-paste open command');
});

test('no stubs, TODOs, or placeholder content in docs', () => {
  const mdFiles = ['docs/intro.md', 'docs/letters.md', 'docs/photos.md', 'docs/calls.md', 'docs/visits.md'];
  const forbidden = /TODO|FIXME|XXX|placeholder|Lorem ipsum|stub/i;
  for (const file of mdFiles) {
    const content = read(file);
    assert.ok(!forbidden.test(content), `${file} contains forbidden placeholder text`);
  }
});

test('markdown docs total 3000+ words', () => {
  const mdFiles = ['docs/intro.md', 'docs/letters.md', 'docs/photos.md', 'docs/calls.md', 'docs/visits.md'];
  let totalWords = 0;
  for (const file of mdFiles) {
    const content = read(file);
    totalWords += content.split(/\s+/).filter((w) => w.length > 0).length;
  }
  assert.ok(totalWords >= 3000, `Markdown docs only have ${totalWords} words, need 3000+`);
});

test('each markdown doc has at least 300 words', () => {
  const mdFiles = ['docs/intro.md', 'docs/letters.md', 'docs/photos.md', 'docs/calls.md', 'docs/visits.md'];
  for (const file of mdFiles) {
    const content = read(file);
    const words = content.split(/\s+/).filter((w) => w.length > 0).length;
    assert.ok(words >= 300, `${file} only has ${words} words`);
  }
});

test('each markdown doc contains printable prompt templates', () => {
  const docs = {
    'docs/intro.md': /first conversation/i,
    'docs/letters.md': /template/i,
    'docs/photos.md': /template/i,
    'docs/calls.md': /talking points/i,
    'docs/visits.md': /template/i,
  };
  for (const [file, pattern] of Object.entries(docs)) {
    assert.ok(pattern.test(read(file)), `${file} missing expected template/content`);
  }
});

test('HTML files are well-formed and contain nav links', () => {
  const htmlFiles = ['static/index.html', 'static/intro.html', 'static/letters.html', 'static/photos.html', 'static/calls.html', 'static/visits.html'];
  for (const file of htmlFiles) {
    const content = read(file);
    assert.ok(content.startsWith('<!DOCTYPE html>'), `${file} not valid HTML`);
    assert.ok(content.includes('<nav'), `${file} missing navigation`);
  }
});

test('HTML internal links resolve to existing files', () => {
  const htmlDir = path.join(ROOT, 'static');
  const htmlFiles = fs.readdirSync(htmlDir).filter((f) => f.endsWith('.html'));
  const linkRegex = /href="([^"]+\.html)"/g;
  for (const file of htmlFiles) {
    const content = fs.readFileSync(path.join(htmlDir, file), 'utf8');
    let match;
    while ((match = linkRegex.exec(content)) !== null) {
      const target = match[1];
      assert.ok(
        fs.existsSync(path.join(htmlDir, target)),
        `${file} links to missing file: ${target}`
      );
    }
  }
});

test('LICENSE contains exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE missing exact copyright line'
  );
  assert.ok(license.includes('MIT License'), 'LICENSE missing MIT header');
});

test('LICENSE.md also present for compatibility', () => {
  assert.ok(exists('LICENSE.md'), 'LICENSE.md missing');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('no secrets or API keys in files', () => {
  const files = ['README.md', 'docs/intro.md', 'docs/letters.md', 'docs/photos.md', 'docs/calls.md', 'docs/visits.md'];
  const secretPattern = /sk-[A-Za-z0-9]{20,}|api[_-]?key[=:]\s*[^\s]+|password[=:]\s*[^\s]+/i;
  for (const file of files) {
    assert.ok(!secretPattern.test(read(file)), `${file} may contain secrets`);
  }
});

after(() => {
  console.log('\nAll quality gate tests passed.');
});
