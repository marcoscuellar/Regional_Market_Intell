// Inline the built Vite app (CSS + JS) into a single self-contained HTML file
// that runs the full interactive board with no server and no build step.
// Run `npm run build` first so dist/ exists, then `npm run build:standalone`.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const assets = resolve(root, 'dist/assets')

const cssFile = readdirSync(assets).find((f) => f.endsWith('.css'))
const jsFile = readdirSync(assets).find((f) => f.endsWith('.js'))
if (!cssFile || !jsFile) {
  console.error('dist/assets not found — run `npm run build` first.')
  process.exit(1)
}

const css = readFileSync(resolve(assets, cssFile), 'utf8')
const js = readFileSync(resolve(assets, jsFile), 'utf8')

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Spyglass Partners · Regional Market Intelligence</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&display=swap" rel="stylesheet" />
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script>${js}</script>
</body>
</html>`

const out = resolve(root, 'Regional_Market_Intelligence_interactive.html')
writeFileSync(out, html)
console.log('wrote', out, (statSync(out).size / 1024).toFixed(1) + 'KB')
