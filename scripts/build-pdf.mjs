// Generate an interactive PDF: clickable tab-nav between markets, sidebar
// bookmarks (outline), every segment shown expanded. Rendered with Chromium.
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import { REGIONS, ORDER, WINDOW_META, WINDOW_ORDER } from '../src/data.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const heatPct = (h) => Math.round((h / 5) * 100)

function segmentHTML(seg, rank, hot) {
  return `
  <div class="seg${hot ? ' hot' : ''}">
    <div class="seg-head">
      <div class="seg-rank">${String(rank).padStart(2, '0')}</div>
      <div class="seg-main">
        <div class="seg-name">${esc(seg.name)}</div>
        <div class="seg-hook">${esc(seg.hook)}</div>
      </div>
      <div class="seg-metric-col">
        <div class="seg-metric">${esc(seg.metric)}</div>
        <div class="seg-metric-label">${esc(seg.metricLabel)}</div>
      </div>
      <div class="seg-window-col">
        <span class="tag ${hot ? 'tag-accent' : 'tag-neutral'}">${esc(seg.window)}</span>
        <div class="heat-track"><div class="heat-fill" style="width:${heatPct(seg.heat)}%"></div></div>
      </div>
    </div>
    <div class="seg-detail">
      <div class="seg-why">
        <div class="detail-label">Why hot right now</div>
        <p>${esc(seg.why)}</p>
      </div>
      <div class="detail-grid">
        <div class="detail-cell"><div class="detail-cell-label">Ideal company profile</div><p>${esc(seg.profile)}</p></div>
        <div class="detail-cell"><div class="detail-cell-label">Key signals to watch</div><p>${esc(seg.signals)}</p></div>
        <div class="detail-cell"><div class="detail-cell-label accent">Nearshore angle</div><p>${esc(seg.nearshore)}</p></div>
      </div>
    </div>
  </div>`
}

function navHTML(activeKey) {
  return `<nav class="tabnav">${ORDER.map(
    (k) =>
      `<a class="tab${k === activeKey ? ' active' : ''}" href="#${k}">${esc(REGIONS[k].tab)}</a>`,
  ).join('')}</nav>`
}

function backdropHTML() {
  return `
  <section class="backdrop">
    <div class="backdrop-grid">
      <div>
        <div class="kicker">AI capital is concentrated</div>
        <p>Venture dollars pooled in a handful of mega-labs that aren't targets. Our lane is the tier beneath — applied-AI &amp; infra at Series A–C converting raises to headcount, plus the ecosystem orbiting the buildout.</p>
      </div>
      <div class="backdrop-rule"></div>
      <div>
        <div class="kicker">Reshoring lags; data centers are live</div>
        <p>Factory floors trail the announcements. The live infrastructure story is data centers, where the professional layer — PMs, MEP estimators, commissioning &amp; controls engineers — is hardest to fill and squarely in scope.</p>
      </div>
    </div>
  </section>`
}

function marketHTML(key) {
  const r = REGIONS[key]
  const present = WINDOW_ORDER.filter((wk) => r.segments.some((s) => s.windowKey === wk))
  const chips = ['all', ...present]
    .map((k) => {
      const label = k === 'all' ? 'All' : WINDOW_META[k].label
      const count = k === 'all' ? r.segments.length : r.segments.filter((s) => s.windowKey === k).length
      return `<span class="chip"><span>${esc(label)}</span><span class="chip-badge">${count}</span></span>`
    })
    .join('')

  const segs = r.segments.map((s, i) => segmentHTML(s, i + 1, s.heat >= 4)).join('')

  const callout = r.callout
    ? `<section class="callout">
        <div class="detail-label" style="margin-bottom:16px">Live verified prospects · as of July 13, 2026</div>
        <div class="callout-grid">${r.callout
          .map(
            (c) =>
              `<div class="callout-cell"><div class="callout-company">${esc(c.company)}</div><div class="callout-location">${esc(c.location)}</div><p class="callout-note">${esc(c.note)}</p></div>`,
          )
          .join('')}</div>
       </section>`
    : ''

  const rec = r.recommendation
    ? `<section class="rec">
        <div class="rec-label">${esc(r.label)} recommendation</div>
        <p>${esc(r.recommendation)}</p>
        ${r.note ? `<p class="rec-note">${esc(r.note)}</p>` : ''}
       </section>`
    : ''

  const context = key === 'national' ? backdropHTML() : ''
  const summary = r.summary ? `<p class="summary">${esc(r.summary)}</p>` : ''

  return `
  <section class="market" id="${key}">
    ${navHTML(key)}
    <h2 class="market-title">${esc(r.label)}</h2>
    ${context}
    ${summary}
    <div class="board-sub">Ranked by where demand is strongest — sooner → later. Every segment shown with its profile, signals, and nearshore angle.</div>
    <div class="chips">${chips}</div>
    <div class="board">${segs}</div>
    <div class="board-footnote">${r.segments.length} segments · all scoped to mid-market independents (≤$1B / ≤3,000 EEs), professional &amp; salaried roles, onshore + nearshore</div>
    ${callout}
    ${rec}
  </section>`
}

const CSS = `
:root{
  --color-bg:#ffffff;--color-text:#201e1d;--color-surface:#eae9e9;--color-divider:rgba(32,30,29,0.4);
  --color-accent:#013c6b;--color-accent-100:#e8eef4;--color-accent-700:#01253f;--color-accent-800:#011a2d;
  --color-secondary:#c9a657;--color-secondary-200:#f0e4c4;--color-secondary-300:#e2cd97;--color-secondary-700:#7c5f16;
  --n200:#eae7e7;--n400:#bab6b6;--n500:#9b9797;--n600:#7d7979;--n700:#605d5d;--n800:#444141;
  --font:'Archivo','Helvetica Neue',Arial,system-ui,sans-serif;
  --mono:ui-monospace,'SF Mono',Menlo,monospace;
}
*{box-sizing:border-box}
@page{size:Letter;margin:13mm 14mm}
html,body{margin:0;padding:0}
body{font-family:var(--font);color:var(--color-text);-webkit-print-color-adjust:exact;print-color-adjust:exact;font-size:12px}
h1,h2,h3{font-weight:800;margin:0}
a{color:inherit;text-decoration:none}

/* Cover */
.cover{position:relative;text-align:center;padding:60px 20px 44px;border-bottom:3px solid var(--color-accent);margin-bottom:26px}
.eyebrow{font-family:var(--mono);font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:var(--color-secondary-700);margin-bottom:22px;display:inline-flex;align-items:center;gap:10px}
.eyebrow .dot{width:8px;height:8px;border-radius:50%;background:var(--color-secondary);display:inline-block}
.cover h1{font-size:52px;line-height:.96;letter-spacing:-.03em;margin:0 auto 18px;max-width:14ch}
.cover .sub{font-size:15px;line-height:1.5;max-width:56ch;margin:0 auto;color:var(--n700)}
.cover .brandline{margin-top:26px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--n600)}

/* Market section */
.market{break-before:page}
.market:first-of-type{break-before:auto}
.tabnav{display:flex;gap:6px;border-bottom:2px solid var(--color-divider);margin-bottom:16px;flex-wrap:wrap}
.tab{font-weight:800;font-size:13px;padding:9px 14px 8px;margin-bottom:-2px;border-bottom:3px solid transparent;color:var(--n500)}
.tab.active{color:var(--color-accent);border-bottom-color:var(--color-accent)}
.market-title{font-size:26px;margin-bottom:14px}
.summary{font-size:13px;line-height:1.55;color:var(--n800);margin:0 0 16px;max-width:92ch}
.board-sub{font-size:11.5px;color:var(--n600);margin-bottom:12px}

.backdrop{margin-bottom:16px}
.backdrop-grid{display:grid;grid-template-columns:1fr 1px 1fr;gap:24px}
.backdrop-rule{background:var(--color-divider)}
.kicker{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--color-accent);margin-bottom:5px}
.backdrop p{margin:0;font-size:12px;line-height:1.5;color:var(--n800)}

.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.chip{display:inline-flex;align-items:center;gap:7px;font-weight:800;font-size:11px;padding:6px 11px;border:1px solid var(--color-divider);color:var(--color-text)}
.chip-badge{font-size:10px;padding:1px 5px;background:var(--n200);color:var(--n700)}

.seg{border:1px solid var(--color-divider);border-left:4px solid var(--n400);background:var(--color-surface);margin-bottom:10px;break-inside:avoid}
.seg.hot{border-left-color:var(--color-accent)}
.seg-head{display:grid;grid-template-columns:40px minmax(0,1fr) 118px 140px;gap:16px;align-items:center;padding:13px 15px}
.seg-rank{font-weight:800;font-size:26px;line-height:1;color:var(--n700)}
.seg.hot .seg-rank{color:var(--color-accent-700)}
.seg-name{font-weight:800;font-size:15px;line-height:1.15;letter-spacing:-.01em}
.seg-hook{font-size:11.5px;color:var(--n600);margin-top:3px}
.seg-metric{font-weight:800;font-size:19px;line-height:1;color:var(--color-secondary-700)}
.seg-metric-label{font-size:9.5px;line-height:1.3;color:var(--n600);margin-top:4px}
.seg-window-col{display:flex;flex-direction:column;gap:8px}
.tag{align-self:flex-start;font-weight:800;padding:3px 6px;letter-spacing:.04em;text-transform:uppercase;font-size:9px}
.tag-accent{background:var(--color-accent-100,#e8eef4);color:var(--color-accent-700)}
.tag-neutral{background:var(--n200);color:var(--n700)}
.heat-track{height:5px;background:var(--n200);width:100%}
.heat-fill{height:100%;background:var(--color-secondary-300)}
.seg.hot .heat-fill{background:var(--color-secondary)}

.seg-detail{border-top:1px solid var(--color-divider);background:#fff;padding:14px 15px 16px}
.seg-why{margin-bottom:14px}
.detail-label{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--color-accent);margin-bottom:5px}
.seg-why p{margin:0;font-size:12.5px;line-height:1.5;max-width:92ch}
.detail-grid{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--color-divider)}
.detail-cell{padding:12px 16px 0 0}
.detail-cell + .detail-cell{padding:12px 16px 0;border-left:1px solid var(--color-divider)}
.detail-cell:last-child{padding:12px 0 0 16px}
.detail-cell-label{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--n600);margin-bottom:5px}
.detail-cell-label.accent{color:var(--color-accent)}
.detail-cell p{margin:0;font-size:11.5px;line-height:1.45}

.board-footnote{margin-top:10px;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:var(--n500)}

.callout{margin-top:20px;border:1px solid var(--color-divider);border-left:4px solid var(--color-accent);background:var(--color-surface);padding:16px 18px;break-inside:avoid}
.callout-grid{display:grid;grid-template-columns:repeat(3,1fr)}
.callout-cell{padding:0 16px}
.callout-cell:first-child{padding-left:0}
.callout-cell + .callout-cell{border-left:1px solid var(--color-divider)}
.callout-company{font-weight:800;font-size:13px;margin-bottom:5px}
.callout-location{font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:var(--n500);margin-bottom:7px}
.callout-note{margin:0;font-size:11px;line-height:1.45;color:var(--n800)}

.rec{margin-top:20px;break-inside:avoid}
.rec-label{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--color-accent);margin-bottom:8px}
.rec p{margin:0;font-size:13px;line-height:1.55;max-width:92ch}
.rec-note{margin:10px 0 0;font-size:11px;line-height:1.45;font-style:italic;color:var(--n600)}

.docfoot{margin-top:30px;padding-top:16px;border-top:2px solid var(--color-accent);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
.docfoot .brand{font-weight:800;font-size:15px}
.docfoot .meta{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--n600)}
`

const body = `
<div class="cover">
  <div class="eyebrow"><span class="dot"></span>Live signal · July 13, 2026</div>
  <h1>Regional Market Intelligence: July 2026</h1>
  <div class="sub">Four markets, twenty segments — the same intel, scored by where demand is concentrated. Tap a tab to jump between markets; use the bookmarks panel to navigate.</div>
  <div class="brandline">Spyglass Partners · Business Development · Market Intelligence</div>
</div>
${ORDER.map(marketHTML).join('')}
<div class="docfoot">
  <div class="brand">SPYGLASS PARTNERS</div>
  <div class="meta">Market Timing &amp; Regional Opportunity · Prepared July 13, 2026 · Confidential — internal BD use</div>
</div>
`

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Regional Market Intelligence — July 2026</title><style>${CSS}</style></head><body>${body}</body></html>`

const outHtml = resolve(root, 'scripts/_pdf-source.html')
writeFileSync(outHtml, html)

const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const page = await browser.newPage()
await page.goto('file://' + outHtml, { waitUntil: 'load' })
await page.waitForTimeout(300)
const outPdf = resolve(root, 'Regional_Market_Intelligence.pdf')
await page.pdf({
  path: outPdf,
  format: 'Letter',
  printBackground: true,
  outline: true,
  tagged: true,
  margin: { top: '13mm', bottom: '13mm', left: '14mm', right: '14mm' },
})
await browser.close()
console.log('PDF written:', outPdf)
