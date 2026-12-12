'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

test('todos os arquivos locais referenciados pelo index.html existem', () => {
  const html = read('index.html');
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map(m => m[1]).filter(r => !/^(https?:|data:|#)/.test(r));
  assert.ok(refs.length >= 4, 'esperava stylesheet e scripts locais');
  for (const ref of refs) {
    assert.ok(fs.existsSync(path.join(root, ref)), `referência quebrada: ${ref}`);
  }
});

test('o JSZip vendorizado é o arquivo carregado pela página', () => {
  assert.match(read('index.html'), /<script src="jszip\.min\.js"><\/script>/);
  assert.match(read('jszip.min.js').slice(0, 200), /JSZip v3\.10\.1/);
});

test('versão coerente em package.json, título, README e CHANGELOG', () => {
  const version = JSON.parse(read('package.json')).version;
  assert.match(read('index.html'), new RegExp(`<title>LoteConvert ${version.replaceAll('.', '\\.')}</title>`));
  assert.ok(read('README.md').includes(version), 'README sem a versão atual');
  assert.ok(read('CHANGELOG.md').includes(`## [${version}]`), 'CHANGELOG sem a versão atual');
});

test('scripts clássicos (sem module) para funcionar abrindo o arquivo local', () => {
  assert.doesNotMatch(read('index.html'), /type="module"/);
});
