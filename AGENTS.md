# yasfw-portfolio

Portfólio de Yasmin Figueirêdo Waechter. Site estático em React + Vite + Tailwind CSS, publicado no Cloudflare Pages.
Originalmente gerado no Figma Make; as dependências do Figma foram removidas e o projeto roda de forma independente.

## Regras de fidelidade visual

O layout reproduz o design original do Figma. Ao fazer qualquer alteração:

- Não mude identidade visual, composição das páginas, alinhamentos, gradientes, header, efeitos de hover,
  animações (marquees, carrossel de fotos, flor girando) ou funcionalidades, a menos que isso seja pedido.
- A responsividade ainda não foi desenvolvida (o bloco `@media (max-width: 700px)` é parcial). Não a amplie sem pedido.
- Não adicione lazy loading nos marquees e carrosséis sem pedido.

## Ambiente

- Node.js 22 e pnpm 10.34.3 (fixados em `.mise.toml`, `.node-version` e `packageManager` do `package.json`).
- Comandos:
  - `pnpm install`: instala as dependências
  - `pnpm dev`: servidor de desenvolvimento do Vite (porta padrão 5173)
  - `pnpm build`: verifica os assets, roda o typecheck e gera `dist/`
  - `pnpm preview`: serve `dist/` localmente
  - `pnpm check:assets`: só a verificação de referências de arquivos
  - `pnpm typecheck`: só o `tsc --noEmit`
  - `pnpm format`: formatação com oxfmt

## Estrutura

- `src/main.tsx`: ponto de entrada do React; importa `src/index.css` e monta `src/App.tsx`.
- `src/App.tsx`: todo o site. Rotas no cliente (`/`, `/branding`, `/visual`, `/ux-ui`, `/motion`,
  `/editorial`, `/fotografia`, `/sobre`, `/contato`) via `history.pushState`; conteúdo dos projetos em arrays no topo de cada página.
- `src/index.css`: Tailwind v4 (`@import "tailwindcss"`), `@font-face` das fontes locais e todo o CSS do site.
- `index.html`: título, idioma (`pt-BR`), descrição, `noindex` e preload das fontes. Os metadados ficam aqui, fixos.
- `public/assets/`: imagens do site. Nomes curtos em hexadecimal (`3b8dc.webp`) referenciados em `App.tsx`
  pela constante `A = "/assets/"`.
- `public/fonts/`: Inter 4.001 (500, 600, 700) e Cormorant Upright 3.302 (700) em WOFF2, subconjunto
  Latin + Latin Extended-A + pontuação + setas. Licenças OFL na mesma pasta.
- `public/_headers`: cabeçalhos HTTP do Cloudflare Pages.
- `public/favicon.png`: favicon da identidade visual (PNG 33×33, fundo transparente), referenciado no `index.html`.
- `public/robots.txt`: `Disallow: /` enquanto o site estiver em desenvolvimento.
- `scripts/check-assets.mjs`: falha o build se uma referência de arquivo não existir em `public/` ou se houver ponteiro do Git LFS.
- `design-originais/`: **não é publicado**. PNGs anteriores à conversão para WebP (`png-anteriores/`) e
  versões em alta resolução (`alta-resolucao/`). O README da pasta tem a tabela de correspondência.
- `vite.config.ts`: React, Tailwind CSS v4 e alias `@` para `src`.

## Imagens

- Formato: WebP. Fotos e mockups em qualidade 90 (`smartSubsample`); logotipos, gráficos, paletas, wireframes,
  telas de interface e páginas com texto pequeno em WebP sem perdas.
- Mantenha as dimensões das imagens (lado maior até 2200 px). Ao adicionar uma imagem nova, coloque-a em
  `public/assets/` e rode `pnpm check:assets`.
- **Não use Git LFS.** O `.gitattributes` só marca os formatos como binários. Ponteiros LFS quebram as imagens no deploy.
- Arquivos sem uso em `public/assets/` (3 PNG, 13 SVG) estão sendo mantidos de propósito por enquanto.

## Estilos

Tailwind CSS v4 pelo plugin `@tailwindcss/vite`, sem arquivo de configuração do Tailwind nem PostCSS. O CSS do site
usa classes próprias em `src/index.css`. Mantenha os `@import` no topo, depois os `@font-face`. Estilos globais de
elementos (`body`, `a`, headings) ficam dentro de `@layer base { ... }` para que utilitários do Tailwind continuem
tendo efeito. O Preflight do Tailwind já aplica `box-sizing: border-box` e zera margens.

Famílias tipográficas: `"Inter"` (corpo 500, subtítulos 600, títulos 700) e `"Cormorant Upright"` (700, títulos de página).

## Pendências conhecidas

- Indexação: desativada (`noindex` no `index.html` e `robots.txt`). Liberar só no lançamento.
- O botão "Veja mais sobre o processo" (Editorial) está sem link porque o destino no Figma era inválido.

## Deploy (Cloudflare Pages)

- Comando de build: `pnpm run build`. Diretório de saída: `dist`.
- Variáveis de ambiente: `NODE_VERSION=22` e `PNPM_VERSION=10.34.3` (opcionais, reforçam os arquivos do repositório).
- SPA: sem `404.html` na raiz, o Pages devolve `index.html` para qualquer rota, que é o necessário para as rotas do cliente.
  Não crie um `404.html` na raiz de `public/`.
