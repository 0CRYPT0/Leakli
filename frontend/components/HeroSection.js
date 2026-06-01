import { useState, useEffect, useRef } from 'react'
import Badge from './ui/Badge'
import Sep from './ui/Sep'
import Btn from './ui/Btn'
import ScanDemoCard from './ScanDemoCard'
import { DATA_FRAMEWORKS } from '@/lib/data'

const STEP_REVEAL   = [400, 900, 1400, 1900]
const STEP_SETTLE   = [700, 1200, 1700, 2300]
const FINDINGS_AT   = 2700
const FINDING_DELAYS = [0, 500, 950]
const CYCLE_RESET   = 5500

export default function HeroSection() {
  const [url, setUrl]            = useState('')
  const [phase, setPhase]        = useState('idle')
  const [visibleLines, setVL]    = useState(0)
  const [settledLines, setSL]    = useState(0)
  const [findingsVisible, setFV] = useState(false)
  const [findingIndex, setFI]    = useState(0)
  const timers = useRef([])

  function clearAll() { timers.current.forEach(clearTimeout); timers.current = [] }

  function runScan(speed = 1) {
    clearAll(); setVL(0); setSL(0); setFV(false); setFI(0)
    const t = (ms) => ms / speed
    STEP_REVEAL.forEach((ms, i)  => { timers.current.push(setTimeout(() => setVL(i + 1), t(ms))) })
    STEP_SETTLE.forEach((ms, i)  => { timers.current.push(setTimeout(() => setSL(i + 1), t(ms))) })
    timers.current.push(setTimeout(() => setFV(true), t(FINDINGS_AT)))
    FINDING_DELAYS.forEach((d, i) => { timers.current.push(setTimeout(() => setFI(i + 1), t(FINDINGS_AT + d + 300))) })
  }

  useEffect(() => {
    let stopped = false
    function loop() {
      if (stopped) return
      setPhase('loop'); runScan(1)
      timers.current.push(setTimeout(() => {
        if (stopped) return
        setPhase('idle')
        timers.current.push(setTimeout(() => { if (!stopped) { setVL(0); setSL(0); setFV(false); setFI(0) } }, 600))
        timers.current.push(setTimeout(() => { if (!stopped) loop() }, 900))
      }, CYCLE_RESET))
    }
    const init = setTimeout(loop, 300)
    return () => { stopped = true; clearAll(); clearTimeout(init) }
  }, [])

  function handleScan() {
    const val = url.trim(); if (!val) return
    clearAll(); setPhase('scanning'); setVL(0); setSL(0); setFV(false); setFI(0)
    runScan(1.2)
    timers.current.push(setTimeout(() => setPhase('done'), CYCLE_RESET / 1.2 - 200))
  }

  return (
    <section className="lk-hero dot-grid">
      <div className="lk-container">
        <div className="lk-hero__inner">
          <div className="lk-hero__copy">
            <Badge variant="outline" className="lk-hero__badge">
              <span className="lk-pulse-dot lk-pulse-dot--red" />
              Free scan · No signup required
            </Badge>
            <h1 className="lk-hero__h1">
              Your site is<br />probably leaking<br />
              <span className="lk-hero__h1-red">secrets</span>{' '}
              <span className="lk-hero__h1-green">right now</span>
            </h1>
            <p className="lk-hero__sub">Paste your URL. We scan your JS and find exposed keys, broken auth, and data leaks — in 45 seconds.</p>
            <div className="lk-hero__input-wrap">
              <div className="lk-hero__input-row">
                <input
                  type="text"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleScan()}
                  placeholder="https://your-app.com"
                  className="lk-url-input"
                  disabled={phase === 'scanning'}
                />
                <Sep vertical />
                <Btn variant="ghost" size="sm" onClick={handleScan} disabled={phase === 'scanning'} style={{ borderRadius: 0, padding: '0 12px', flexShrink: 0, gap: 6, height: 40 }}>
                  {phase === 'scanning' ? <><span className="lk-spinner lk-spinner--sm" /> Scanning…</> : <>Scan <i className="ph-bold ph-arrow-right" style={{ fontSize: 11 }} /></>}
                </Btn>
              </div>
              <p className="lk-hero__hint">Free · No account needed · results in ~45s</p>
            </div>
            <div className="lk-framework-list">
              {DATA_FRAMEWORKS.map(fw => <Badge key={fw} variant="outline" className="muted-text" style={{ fontWeight: 400 }}>{fw}</Badge>)}
            </div>
          </div>
          <div className="lk-hero__demo">
            <ScanDemoCard
              phase={phase}
              visibleLines={visibleLines}
              settledLines={settledLines}
              findingsVisible={findingsVisible}
              findingIndex={findingIndex}
              url={url || undefined}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
