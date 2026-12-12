'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const LoteCore = require('../naming.js');

test('isSupported aceita PNG, JPEG e WebP pelo MIME', () => {
  assert.equal(LoteCore.isSupported('a.png', 'image/png'), true);
  assert.equal(LoteCore.isSupported('a.jpg', 'image/jpeg'), true);
  assert.equal(LoteCore.isSupported('a.webp', 'image/webp'), true);
  assert.equal(LoteCore.isSupported('a.jpg', 'image/jpg'), true);
});

test('isSupported rejeita MIME conhecido incompatível mesmo com extensão boa', () => {
  assert.equal(LoteCore.isSupported('a.png', 'image/gif'), false);
  assert.equal(LoteCore.isSupported('a.gif', 'image/gif'), false);
  assert.equal(LoteCore.isSupported('a.txt', 'text/plain'), false);
});

test('isSupported usa a extensão quando o sistema não informa o tipo', () => {
  assert.equal(LoteCore.isSupported('captura.png', ''), true);
  assert.equal(LoteCore.isSupported('foto.JPEG', 'application/octet-stream'), true);
  assert.equal(LoteCore.isSupported('animado.gif', ''), false);
  assert.equal(LoteCore.isSupported('sem-extensao', ''), false);
});

test('sanitizePrefix mantém letras, números, espaço, hífen e sublinhado', () => {
  assert.equal(LoteCore.sanitizePrefix('foto'), 'foto');
  assert.equal(LoteCore.sanitizePrefix('  férias 2026 '), 'férias 2026');
  assert.equal(LoteCore.sanitizePrefix('meu-lote_1'), 'meu-lote_1');
});

test('sanitizePrefix ignora prefixo sem letra nem número', () => {
  assert.equal(LoteCore.sanitizePrefix('!!!'), '');
  assert.equal(LoteCore.sanitizePrefix('---'), '');
  assert.equal(LoteCore.sanitizePrefix('   '), '');
  assert.equal(LoteCore.sanitizePrefix(''), '');
});

test('sanitizePrefix troca símbolos por sublinhado e apara as pontas', () => {
  assert.equal(LoteCore.sanitizePrefix('foto!final'), 'foto_final');
  assert.equal(LoteCore.sanitizePrefix('-foto-'), 'foto');
});

test('stemFromName remove extensão, proibidos e espaços das pontas', () => {
  assert.equal(LoteCore.stemFromName('por-do-sol.png'), 'por-do-sol');
  assert.equal(LoteCore.stemFromName(' foto .png'), 'foto');
  assert.equal(LoteCore.stemFromName('a:b?c.png'), 'a_b_c');
  assert.equal(LoteCore.stemFromName('arquivo.tar.gz'), 'arquivo.tar');
  assert.equal(LoteCore.stemFromName('.png'), 'imagem');
  assert.equal(LoteCore.stemFromName(''), 'imagem');
});

test('outputName com prefixo numera pela posição na fila', () => {
  const used = new Set();
  assert.equal(LoteCore.outputName({ prefix: 'foto', sequence: 1, originalName: 'a.png', format: 'WebP', used }), 'foto-001.webp');
  assert.equal(LoteCore.outputName({ prefix: 'foto', sequence: 3, originalName: 'c.png', format: 'WebP', used }), 'foto-003.webp');
  assert.equal(LoteCore.outputName({ prefix: 'foto', sequence: 12, originalName: 'd.png', format: 'JPEG', used }), 'foto-012.jpg');
});

test('outputName sem prefixo usa o nome original e deduplica', () => {
  const used = new Set();
  assert.equal(LoteCore.outputName({ prefix: '', sequence: 1, originalName: 'foto.png', format: 'PNG', used }), 'foto.png');
  assert.equal(LoteCore.outputName({ prefix: '', sequence: 2, originalName: 'foto.jpg', format: 'PNG', used }), 'foto (2).png');
  assert.equal(LoteCore.outputName({ prefix: '', sequence: 3, originalName: 'FOTO.webp', format: 'PNG', used }), 'FOTO (3).png');
});

test('scaledSize reduz preservando proporção e nunca amplia', () => {
  assert.deepEqual(LoteCore.scaledSize(4000, 3000, 1600), { width: 1600, height: 1200 });
  assert.deepEqual(LoteCore.scaledSize(800, 600, 1600), { width: 800, height: 600 });
  assert.deepEqual(LoteCore.scaledSize(800, 600, NaN), { width: 800, height: 600 });
  assert.deepEqual(LoteCore.scaledSize(3, 10000, 100), { width: 1, height: 100 });
});
