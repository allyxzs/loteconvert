# ▧ LoteConvert

![versão](https://img.shields.io/badge/vers%C3%A3o-2.1.0-174d38)
![JavaScript](https://img.shields.io/badge/JavaScript-Canvas_API-f7df1e?logo=javascript&logoColor=black)
![processamento local](https://img.shields.io/badge/processamento-100%25_local-498147)
![CI](https://github.com/allyxzs/loteconvert/actions/workflows/ci.yml/badge.svg)

Conversor de imagens em lote que roda **inteiro no navegador**: selecione ou arraste até 40 imagens PNG, JPEG ou WebP, escolha o formato de saída e baixe cada resultado ou o lote inteiro em um único ZIP. Nenhum arquivo sai do seu dispositivo — o processamento é local, com JavaScript e Canvas, e funciona offline.

**▶ Usar agora:** https://allyxzs.github.io/loteconvert/

![Demonstração do LoteConvert convertendo um lote](assets/demo.gif)

## O que ele faz

- **Conversão em lote** entre PNG, JPEG e WebP, com qualidade ajustável para JPEG e WebP (PNG é sem perdas e preserva a transparência).
- **Redimensionamento opcional:** informe o limite em pixels do lado maior e cada imagem é reduzida preservando a proporção — por exemplo, 4000 × 3000 com limite de 1600 vira 1600 × 1200. Imagens menores que o limite mantêm o tamanho, e nada é ampliado.
- **Nomes em lote:** um prefixo opcional numera os resultados pela posição na fila — digite `ferias` e receba `ferias-001.webp`, `ferias-002.webp`… tanto nos downloads individuais quanto dentro do ZIP. Sem prefixo, os nomes originais são mantidos, e nomes repetidos recebem um sufixo numérico (`foto.png`, `foto (2).png`).
- **Download em ZIP** com todos os resultados concluídos, montado no próprio navegador com o [JSZip](https://stuk.github.io/jszip/) 3.10.1 vendorizado no repositório (`jszip.min.js`, licença em `LICENSE-jszip.md`).
- **Fila editável:** remova imagens individualmente ou limpe o lote; mudar qualquer opção de saída invalida os resultados anteriores para você nunca baixar um arquivo gerado com configurações velhas.

![Lote convertido com prefixo e redimensionamento](assets/lote-convertido.png)

## Como usar

1. Abra https://allyxzs.github.io/loteconvert/ (ou o arquivo `index.html` em um navegador moderno — sem instalação, sem compilação).
2. Solte as imagens na área tracejada ou clique em **Selecionar imagens**.
3. Escolha formato, qualidade, limite do lado maior e nome do lote.
4. Clique em **Converter lote** e baixe os resultados um a um ou em **Baixar resultados em .zip**.

![Tela inicial do LoteConvert](assets/inicial.png)

## Limites honestos

- Cada lote aceita até **40 arquivos**, com no máximo **15 MB** e **20 megapixels** por imagem. Arquivos fora disso são marcados na fila e ficam fora da conversão; o consumo de memória depende do navegador e das dimensões das imagens.
- A conversão gera **imagens estáticas**: um WebP animado vira um quadro único.
- **JPEG não tem transparência:** áreas transparentes recebem fundo branco.
- A **codificação WebP depende do navegador**; se ele não conseguir gerar o formato escolhido, a imagem é marcada com erro em vez de baixar um arquivo errado.
- Arquivos cujo sistema não informa o tipo (MIME vazio) são aceitos pela extensão (`.png`, `.jpg`, `.jpeg`, `.webp`); um formato conhecido e incompatível, como GIF, é rejeitado mesmo renomeado.
- Prefixos sem nenhuma letra ou número (ex.: `!!!`) são ignorados e os nomes originais são mantidos.

![LoteConvert no celular](assets/mobile.png)

![ZIP pronto para download](assets/zip-pronto.png)

## Desenvolvimento

Sem dependências de runtime além do JSZip vendorizado. As regras puras de nome, formato e escala vivem em `naming.js` (script clássico no navegador, `module.exports` nos testes) e a interface em `app.js` + `index.html` + `style.css`.

```bash
npm run check   # sintaxe de app.js e naming.js
npm test        # testes em Node (regras de nome/escala + referências e versão)
```

Requer Node ≥ 18 apenas para os testes; a página em si não precisa de nada além do navegador. O CI roda `check` e `test` em Node 18, 20 e 22.

## Versão

**2.1.0** — veja o [CHANGELOG](CHANGELOG.md). Feito no Brasil 🇧🇷
