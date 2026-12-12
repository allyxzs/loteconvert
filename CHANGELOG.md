# Changelog

Todas as mudanças relevantes do LoteConvert, da mais recente para a mais antiga.

## [2.1.0] - 2026-12-12

### Corrigido

- **Download em ZIP voltou a funcionar.** A página carregava `vendor/jszip.min.js`, mas o JSZip vendorizado está na raiz do repositório — o script retornava 404, `JSZip` ficava indefinido e todo ZIP terminava em "Falha ao montar o ZIP". O `index.html` agora carrega `jszip.min.js` do caminho real.
- **Numeração do prefixo segue a posição na fila.** Se uma imagem do meio do lote falhava, as seguintes eram renumeradas e o lote saía `foto-001`, `foto-002` para a 1ª e a 3ª imagens. Agora a 3ª continua `foto-003`, deixando o buraco visível.
- **Barra de progresso zera quando a imagem falha** (antes ficava parada em 15%).
- **Resumo da conversão conta só quem entrou na conversão.** Um GIF incompatível na fila fazia o aviso dizer "3 de 4 convertidos"; agora diz "3 de 3" e informa quantos arquivos incompatíveis ficaram fora.
- **Imagens sem tipo MIME informado são aceitas pela extensão** (`.png`, `.jpg`, `.jpeg`, `.webp`) em vez de marcadas como "Formato incompatível". Formatos conhecidos e incompatíveis continuam rejeitados.
- **Prefixo sem letra nem número é ignorado.** `!!!` gerava `___-001.webp`; agora os nomes originais são mantidos.
- **Nomes de saída sem espaços nas pontas.** ` foto .png` baixava como ` foto .png`; agora baixa como `foto.png`.

### Adicionado

- Núcleo puro `naming.js` com as regras de nome, formato e escala, testável fora do navegador.
- Testes automatizados em Node (`npm test`): regras de nome/escala e checagens estáticas de referências do `index.html` e coerência de versão — a checagem de referências teria pego o 404 do JSZip.
- `package.json` com scripts `check` e `test`, CI em Node 18/20/22 e selo de versão `v2.1.0` no cabeçalho da página.
- README detalhado com demonstração, capturas reais e limites honestos.

## [2.0] - 2026-11-23

- Conversão em lote entre PNG, JPEG e WebP com qualidade ajustável, redimensionamento pelo lado maior, prefixo numerado, download individual e em ZIP (JSZip 3.10.1 vendorizado), tudo processado localmente no navegador.
