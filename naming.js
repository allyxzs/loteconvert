'use strict';
/* Núcleo puro do LoteConvert: regras de nome, formato e escala.
   Carregado como script clássico no navegador (global LoteCore) e
   importado pelos testes em Node via module.exports. */
const LoteCore = (() => {
  const TYPES = { PNG: 'image/png', JPEG: 'image/jpeg', WebP: 'image/webp' };
  const EXTENSIONS = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };

  /* Aceita pelo MIME; quando o sistema não informa o tipo (vazio ou
     octet-stream), cai para a extensão do nome. Um MIME conhecido e
     incompatível (ex.: image/gif) continua rejeitado. */
  function isSupported(name, type) {
    if (Object.values(TYPES).includes(type) || type === 'image/jpg') return true;
    if (type && type !== 'application/octet-stream') return false;
    const ext = String(name || '').split('.').pop().toLowerCase();
    return ext in EXTENSIONS;
  }

  /* Prefixo do lote: mantém letras, números, espaço, hífen e sublinhado;
     o resto vira sublinhado. Prefixo sem nenhuma letra ou número
     (ex.: "!!!") é ignorado e os nomes originais são mantidos. */
  function sanitizePrefix(value) {
    const clean = String(value || '').trim().replace(/[^\p{L}\p{N}_ -]/gu, '_')
      .replace(/^[\s_-]+|[\s_-]+$/g, '');
    return /[\p{L}\p{N}]/u.test(clean) ? clean : '';
  }

  /* Nome base a partir do arquivo original, sem extensão, sem caracteres
     proibidos em nomes de arquivo e sem espaços/pontos nas pontas. */
  function stemFromName(name) {
    const stem = String(name || '').replace(/\.[^.]+$/, '')
      .replace(/[\\/:*?"<>|]/g, '_').replace(/^[\s.]+|[\s.]+$/g, '');
    return stem || 'imagem';
  }

  /* Nome final do resultado. Com prefixo, numera pela posição na fila
     (sequence começa em 1); sem prefixo, usa o nome original. Nomes
     repetidos no mesmo lote recebem sufixo " (2)", " (3)"… */
  function outputName({ prefix, sequence, originalName, format, used }) {
    const ext = format === 'JPEG' ? 'jpg' : format.toLowerCase();
    const stem = prefix
      ? prefix + '-' + String(sequence).padStart(3, '0')
      : stemFromName(originalName);
    let name = stem + '.' + ext, i = 2;
    while (used.has(name.toLowerCase())) name = stem + ' (' + (i++) + ').' + ext;
    used.add(name.toLowerCase());
    return name;
  }

  /* Dimensões de saída respeitando o limite do lado maior, sem ampliar. */
  function scaledSize(width, height, limit) {
    const scale = Number.isFinite(limit) && limit > 0
      ? Math.min(1, limit / Math.max(width, height)) : 1;
    return {
      width: Math.max(1, Math.round(width * scale)),
      height: Math.max(1, Math.round(height * scale)),
    };
  }

  return { TYPES, isSupported, sanitizePrefix, stemFromName, outputName, scaledSize };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = LoteCore;
