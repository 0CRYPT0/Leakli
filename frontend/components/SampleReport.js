import { useState, useRef, useEffect } from 'react'
import { useFadeIn } from '@/lib/hooks'
import { DATA_FINDINGS } from '@/lib/data'
import Badge from './ui/Badge'
import Btn from './ui/Btn'
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card'
import SectionLabel from './ui/SectionLabel'

function FindingCard({ finding, index }) {
  const [open, setOpen]     = useState(false)
  const [tab, setTab]       = useState('exploit')
  const bodyRef             = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => { if (bodyRef.current) setHeight(bodyRef.current.scrollHeight) }, [open, tab])

  return (
    <div className={'lk-finding' + (index > 0 ? ' lk-finding--border' : '')}>
      <div className="lk-finding__hd" onClick={() => setOpen(o => !o)}>
        <div className="lk-finding__hd-meta">
          <Badge variant="destructive">{finding.severity}</Badge>
          <i className={'ph ph-caret-down lk-finding__chevron' + (open ? ' lk-finding__chevron--open' : '')} />
        </div>
        <div className="lk-finding__hd-text">
          <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{finding.title}</p>
          <p style={{ fontSize: 12, color: 'var(--fg-muted)', lineHeight: 1.7 }}>{finding.desc}</p>
        </div>
      </div>
      <div className="lk-finding__body" style={{ maxHeight: open ? (height || 600) + 'px' : '0' }}>
        <div ref={bodyRef} className="lk-finding__body-inner">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <code className="lk-code-pill">{finding.file}</code>
            {finding.snippet && <code className="lk-code-pill lk-code-pill--red">{finding.snippet}</code>}
          </div>
          <div className="lk-tabs">
            <button className={'lk-tab' + (tab === 'exploit' ? ' lk-tab--active' : '')} onClick={() => setTab('exploit')}>How to exploit</button>
            <button className={'lk-tab' + (tab === 'fix'     ? ' lk-tab--active' : '')} onClick={() => setTab('fix')}>How to fix</button>
          </div>
          <pre className="lk-pre">{tab === 'exploit' ? finding.exploit : finding.fix}</pre>
        </div>
      </div>
    </div>
  )
}

export default function SampleReport() {
  const ref = useFadeIn(0)
  return (
    <section className="lk-section lk-fade-in" ref={ref}>
      <div className="lk-container">
        <div className="lk-sample-report__hd">
          <SectionLabel>Sample report</SectionLabel>
          <span className="lk-sample-report__meta">Real SaaS — redacted for privacy</span>
        </div>
        <Card>
          <CardHeader className="lk-report-card__hd">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <i className="ph ph-globe" style={{ fontSize: 13, color: 'var(--fg-muted)' }} />
              <span className="mono-xs muted">acme-app.vercel.app</span>
            </div>
            <Badge variant="destructive">3 issues found</Badge>
          </CardHeader>
          <CardContent style={{ padding: 0 }}>
            {DATA_FINDINGS.map((f, i) => <FindingCard key={i} finding={f} index={i} />)}
            <div className="lk-finding lk-finding--border lk-finding--locked">
              <Badge variant="secondary" style={{ color: 'var(--fg-muted)', fontSize: 10 }}>Med</Badge>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ height: 10, width: 220, background: 'var(--muted)' }} />
                <div style={{ height: 8, width: 160, background: 'color-mix(in oklch, var(--fg-muted) 25%, transparent)' }} />
              </div>
            </div>
          </CardContent>
          <CardFooter className="lk-sample-report__ft">
            <p className="mono-xs muted" style={{ flex: 1 }}>1 more issue hidden — unlock the full report with every finding and fix instructions</p>
            <Btn variant="outline" size="xs" style={{ flexShrink: 0, gap: 4 }}>Unlock full report <i className="ph-bold ph-arrow-up-right" style={{ fontSize: 10 }} /></Btn>
          </CardFooter>
        </Card>
        <p style={{ fontSize: 11, color: 'var(--fg-muted)', textAlign: 'center', marginTop: 12 }}>Real example from a public SaaS — redacted for privacy.</p>
      </div>
    </section>
  )
}
