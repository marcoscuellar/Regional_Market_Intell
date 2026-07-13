import { useMemo, useState } from 'react'
import {
  ORDER,
  REGIONS,
  WINDOW_META,
  WINDOW_ORDER,
  type RegionKey,
  type Segment,
  type SortMode,
  type WindowKey,
} from './data'

/**
 * Settings mirror the design reference's props. All data is static / in-memory.
 *  - defaultSort:   'rank' (By priority) | 'urgency' (By heat)
 *  - accentHottest: whether hot segments (heat >= 4) get the navy accent treatment
 *  - showBackdrop:  show the National context row
 */
interface Settings {
  defaultSort: SortMode
  accentHottest: boolean
  showBackdrop: boolean
}

const SETTINGS: Settings = {
  defaultSort: 'rank',
  accentHottest: true,
  showBackdrop: true,
}

type FilterKey = 'all' | WindowKey

function ChevronDown() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

interface RowProps {
  segment: Segment
  rank: number
  hot: boolean
  expanded: boolean
  onToggle: () => void
}

function SegmentRow({ segment: s, rank, hot, expanded, onToggle }: RowProps) {
  const heatPct = `${Math.round((s.heat / 5) * 100)}%`
  const tagClass = hot ? 'tag-accent' : 'tag-neutral'

  return (
    <div className={`seg${hot ? ' hot' : ''}${expanded ? ' open' : ''}`}>
      <button
        type="button"
        className="seg-header"
        onClick={onToggle}
        aria-expanded={expanded}
      >
        <div className="seg-rank">{String(rank).padStart(2, '0')}</div>
        <div className="seg-name-col" style={{ minWidth: 0 }}>
          <div className="seg-name">{s.name}</div>
          <div className="seg-hook">{s.hook}</div>
        </div>
        <div className="seg-metric-col">
          <div className="seg-metric">{s.metric}</div>
          <div className="seg-metric-label">{s.metricLabel}</div>
        </div>
        <div className="seg-window-col">
          <span className={`tag ${tagClass}`}>{s.window}</span>
          <div className="heat-track">
            <div className="heat-fill" style={{ width: heatPct }} />
          </div>
        </div>
        <div className="seg-chevron">
          <ChevronDown />
        </div>
      </button>

      {expanded && (
        <div className="seg-detail">
          <div className="seg-why">
            <div className="detail-label">Why hot right now</div>
            <p>{s.why}</p>
          </div>
          <div className="detail-grid">
            <div className="detail-cell">
              <div className="detail-cell-label">Ideal company profile</div>
              <p>{s.profile}</p>
            </div>
            <div className="detail-cell">
              <div className="detail-cell-label">Key signals to watch</div>
              <p>{s.signals}</p>
            </div>
            <div className="detail-cell">
              <div className="detail-cell-label accent">Nearshore angle</div>
              <p>{s.nearshore}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function App() {
  const [region, setRegion] = useState<RegionKey>('national')
  const [filter, setFilter] = useState<FilterKey>('all')
  const [sort, setSort] = useState<SortMode | null>(null)
  const [expanded, setExpanded] = useState<string | null>('n-rcm')

  const sortMode: SortMode = sort ?? SETTINGS.defaultSort
  const currentRegion = REGIONS[region]
  const all = currentRegion.segments

  function selectRegion(key: RegionKey) {
    // Tab switch: reset filter → All, open the rank-1 segment.
    setRegion(key)
    setFilter('all')
    // sort is intentionally preserved across tabs, matching the reference.
    setExpanded(REGIONS[key].segments[0].id)
  }

  function toggle(id: string) {
    setExpanded((prev) => (prev === id ? null : id))
  }

  // Filter chips present in the current market (ordered now → selective).
  const presentWindows = useMemo(
    () => WINDOW_ORDER.filter((wk) => all.some((s) => s.windowKey === wk)),
    [all],
  )
  const countFor = (k: FilterKey) =>
    k === 'all' ? all.length : all.filter((s) => s.windowKey === k).length

  // Ranked, filtered, sorted list. Rank = original position within the market.
  const rows = useMemo(() => {
    const list = all
      .filter((s) => filter === 'all' || s.windowKey === filter)
      .map((s) => ({ s, rank: all.indexOf(s) + 1 }))
    if (sortMode === 'urgency') {
      list.sort((a, b) => b.s.heat - a.s.heat || a.rank - b.rank)
    } else {
      list.sort((a, b) => a.rank - b.rank)
    }
    return list
  }, [all, filter, sortMode])

  const isNational = region === 'national' && SETTINGS.showBackdrop
  const callout = currentRegion.callout ?? []

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      {/* Sticky nav */}
      <div className="nav">
        <div className="nav-brand">SPYGLASS PARTNERS</div>
        <span className="nav-meta">Business Development · Market Intelligence</span>
        <span className="nav-meta">Prepared July 13, 2026 · Confidential</span>
      </div>

      {/* Hero */}
      <header className="hero">
        <div className="hero-inner">
          <div className="hero-eyebrow">
            <span className="signal-dot" />
            Live signal · July 13, 2026
          </div>
          <h1 className="hero-headline">
            Regional Market Intelligence: <br />
            July 2026
          </h1>
          <p className="hero-subhead">
            Four markets, twenty segments — the same intel, scored by where demand is
            concentrated.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="hero-cta" href="#board-top">
              See the board ↓
            </a>
          </div>
        </div>
      </header>

      <div className="container">
        {/* Tab bar */}
        <div id="board-top" className="tabbar">
          {ORDER.map((k) => (
            <button
              key={k}
              type="button"
              className={`tab${k === region ? ' active' : ''}`}
              onClick={() => selectRegion(k)}
              aria-pressed={k === region}
            >
              {REGIONS[k].tab}
            </button>
          ))}
        </div>

        {/* National context row */}
        {isNational && (
          <section className="backdrop">
            <div className="backdrop-grid">
              <div>
                <div className="kicker">AI capital is concentrated</div>
                <p>
                  Venture dollars pooled in a handful of mega-labs that aren't targets. Our lane
                  is the tier beneath — applied-AI &amp; infra at Series A–C converting raises to
                  headcount, plus the ecosystem orbiting the buildout.
                </p>
              </div>
              <div className="backdrop-rule" />
              <div>
                <div className="kicker">Reshoring lags; data centers are live</div>
                <p>
                  Factory floors trail the announcements. The live infrastructure story is data
                  centers, where the professional layer — PMs, MEP estimators, commissioning &amp;
                  controls engineers — is hardest to fill and squarely in scope.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Regional summary */}
        {currentRegion.summary && <p className="summary">{currentRegion.summary}</p>}

        <hr className="hr" />

        {/* Board */}
        <section>
          <div className="board-header">
            <div>
              <h2>Ranked urgency — {currentRegion.label}</h2>
              <p className="board-blurb">
                Ranked by where demand is strongest. Filter by action window, or re-sort by heat.
                Click any row for the profile, signals, and nearshore angle.
              </p>
            </div>
            <div className="sort-group">
              <button
                type="button"
                className={`sort-btn${sortMode === 'rank' ? ' active' : ''}`}
                onClick={() => setSort('rank')}
              >
                By priority
              </button>
              <button
                type="button"
                className={`sort-btn gold${sortMode === 'urgency' ? ' active' : ''}`}
                onClick={() => setSort('urgency')}
              >
                By heat
              </button>
            </div>
          </div>

          {/* Action-window axis */}
          <div className="axis">
            <span className="axis-label">Action window</span>
            <span className="axis-rule" />
            <span className="axis-caption">sooner → later</span>
          </div>

          {/* Filter chips */}
          <div className="chips">
            {(['all', ...presentWindows] as FilterKey[]).map((k) => {
              const label = k === 'all' ? 'All' : WINDOW_META[k].label
              return (
                <button
                  key={k}
                  type="button"
                  className={`chip${filter === k ? ' active' : ''}`}
                  onClick={() => setFilter(k)}
                  aria-pressed={filter === k}
                >
                  <span>{label}</span>
                  <span className="chip-badge">{countFor(k)}</span>
                </button>
              )
            })}
          </div>

          {/* Segment rows */}
          <div>
            {rows.map(({ s, rank }) => (
              <SegmentRow
                key={s.id}
                segment={s}
                rank={rank}
                hot={SETTINGS.accentHottest && s.heat >= 4}
                expanded={expanded === s.id}
                onToggle={() => toggle(s.id)}
              />
            ))}
          </div>

          <div className="board-footnote">
            Showing {rows.length} of {all.length} segments · all scoped to mid-market independents
            (≤$1B / ≤3,000 EEs), professional &amp; salaried roles, onshore + nearshore
          </div>
        </section>

        {/* Verified-prospects callout (Boston / HQ only) */}
        {callout.length > 0 && (
          <section className="callout">
            <div className="detail-label" style={{ marginBottom: 16 }}>
              Live verified prospects · as of July 13, 2026
            </div>
            <div className="callout-grid">
              {callout.map((c) => (
                <div className="callout-cell" key={c.company}>
                  <div className="callout-company">{c.company}</div>
                  <div className="callout-location">{c.location}</div>
                  <p className="callout-note">{c.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recommendation */}
        {currentRegion.recommendation && (
          <section className="rec">
            <div className="rec-label">{currentRegion.label} recommendation</div>
            <p>{currentRegion.recommendation}</p>
            {currentRegion.note && <p className="rec-note">{currentRegion.note}</p>}
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">SPYGLASS PARTNERS</div>
          <div className="footer-meta">
            Market Timing &amp; Regional Opportunity · Prepared July 13, 2026 · Confidential —
            internal BD use
          </div>
        </div>
      </footer>
    </div>
  )
}
