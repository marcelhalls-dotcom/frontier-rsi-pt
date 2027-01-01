# FrontierRSI em português

Site estático, em português do Brasil, mantido pela Gerenciamento Cloud.
Ele comenta o benchmark FrontierRSI e mostra o ranking público com atribuição
à Abundant AI. Publicação prevista: https://rsi.gerenciamento.ai

Este repositório não copia layout, CSS, logos, imagens nem textos do site
original, e não é uma tradução.

## Páginas

- `/` ranking, filtro por categoria e gráfico
- `/como-funciona/` método, níveis L1/L2/L3 e pontuação
- `/novidades/` linha do tempo
- `/sobre/` mantenedor, independência e contato

## Coletor

`npm run collect` lê `https://frontier-rsi.org/robots.txt` e, se permitido,
`https://frontier-rsi.org/data.js`. O User-Agent identifica o coletor.
A coleta ocorre no máximo uma vez a cada 24 horas, salvo `--force`.
Só números públicos entram em `public/data/ranking.json`. Se o formato mudar,
os últimos dados bons permanecem e a data da última coleta continua visível.
Os textos do site não são gerados a partir do original.

No GitHub Actions, o workflow `.github/workflows/pages.yml` roda o coletor
antes do build, faz commit de `public/data/ranking.json` se o arquivo mudar
e publica o site no GitHub Pages.

## Build

```bash
npm ci
npm run collect
npm test
npm run build
```

O resultado estático fica em `out/`, com `CNAME` igual a `rsi.gerenciamento.ai`.
