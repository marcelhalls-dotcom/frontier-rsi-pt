# FrontierRSI em português

Site independente, em português do Brasil, mantido pela Gerenciamento Cloud.
Ele comenta o benchmark FrontierRSI e mostra o ranking público com atribuição
à Abundant AI.

Este repositório não copia layout, CSS, logos, imagens nem textos do site
original, e não é uma tradução.

## Páginas

- `/` ranking, filtro por categoria e gráfico
- `/como-funciona` método, níveis L1/L2/L3 e pontuação
- `/novidades` linha do tempo
- `/sobre` mantenedor, independência e contato

## Coletor

`npm run collect` lê `https://frontier-rsi.org/robots.txt` e, se permitido,
`https://frontier-rsi.org/data.js`. O User-Agent identifica o coletor.
A coleta ocorre no máximo uma vez a cada 24 horas. Só números públicos entram
em `public/data/ranking.json`. Se o formato mudar, os últimos dados bons
permanecem e a data da última coleta continua visível.

O servidor também dispara o coletor na inicialização e verifica de hora em
hora se já passaram 24 horas.

## Desenvolvimento

```bash
npm install
npm run collect
npm test
npm run dev
```
