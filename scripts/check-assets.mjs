#!/usr/bin/env node
// Verifica, antes do build, se todos os arquivos referenciados pelo site existem em public/.
// O Vite não acusa imagens ausentes em public/ (elas só quebram no navegador), por isso
// este script interrompe o build quando encontra uma referência sem arquivo.
//
// Também falha se algum arquivo de public/ for um ponteiro do Git LFS em vez do arquivo real.
//
// Uso: node scripts/check-assets.mjs   (executado automaticamente por `pnpm build`)

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(root, 'public')
const assetsDir = path.join(publicDir, 'assets')

const EXT = 'png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm|pdf'

// Arquivos de código que podem referenciar assets.
function listSources(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...listSources(full))
    else if (/\.(tsx?|jsx?|css|html)$/.test(entry.name)) out.push(full)
  }
  return out
}

function listFiles(dir) {
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...listFiles(full))
    else out.push(full)
  }
  return out
}

const sources = [...listSources(path.join(root, 'src')), path.join(root, 'index.html')]

// Mapa: caminho em public/ -> lista de arquivos que o referenciam.
const refs = new Map()
function addRef(publicPath, file) {
  const key = publicPath.replace(/^\/+/, '')
  if (!refs.has(key)) refs.set(key, new Set())
  refs.get(key).add(path.relative(root, file))
}

// 1) Caminhos absolutos para public/, como "/assets/x.webp", "/fonts/Inter.woff2" ou url(/x.png).
const absolutePath = new RegExp(`["'(\`]/((?:[\\w.-]+/)*[\\w.-]+\\.(?:${EXT}))(?:[?#][^"'()\`]*)?["')\`]`, 'gi')
// 2) Nomes de arquivo usados com a constante A = "/assets/" no App.tsx, como `${A}3b8dc.webp` ou "3b8dc.webp".
const assetName = new RegExp(`["'\`}]([\\w-]+\\.(?:${EXT}))["'\`]`, 'gi')

for (const file of sources) {
  // Ignora comentários HTML (<!-- -->) e de bloco (/* */), que podem citar arquivos ainda não adicionados.
  const text = fs
    .readFileSync(file, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
  for (const m of text.matchAll(absolutePath)) addRef(m[1], file)
  for (const m of text.matchAll(assetName)) {
    if (m[0].startsWith('"/') || m[0].startsWith("'/")) continue
    addRef(`assets/${m[1]}`, file)
  }
}

const missing = [...refs.keys()].filter((p) => !fs.existsSync(path.join(publicDir, p))).sort()

// Ponteiros do Git LFS têm ~130 bytes e começam com esta linha.
const lfsPointers = listFiles(publicDir).filter((f) => {
  if (fs.statSync(f).size > 1024) return false
  return fs.readFileSync(f, 'utf8').startsWith('version https://git-lfs.github.com/spec/')
})

const unused = listFiles(assetsDir)
  .map((f) => path.relative(publicDir, f).split(path.sep).join('/'))
  .filter((p) => !refs.has(p))
  .sort()

console.log(`check-assets: ${refs.size} referências verificadas em ${sources.length} arquivos.`)
if (unused.length) {
  console.log(`check-assets: ${unused.length} arquivo(s) em public/assets/ sem uso (apenas aviso): ${unused.join(', ')}`)
}

let failed = false
if (missing.length) {
  failed = true
  console.error(`\ncheck-assets: ERRO, ${missing.length} referência(s) sem arquivo em public/:`)
  for (const p of missing) console.error(`  - public/${p}  (usado em ${[...refs.get(p)].join(', ')})`)
}
if (lfsPointers.length) {
  failed = true
  console.error(`\ncheck-assets: ERRO, ${lfsPointers.length} arquivo(s) são ponteiros do Git LFS, não o arquivo real:`)
  for (const f of lfsPointers) console.error(`  - ${path.relative(root, f)}`)
}
if (failed) process.exit(1)
console.log('check-assets: OK, todas as referências têm arquivo correspondente.')
