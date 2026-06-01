import Badge from './ui/Badge'
import { Card, CardHeader, CardContent, CardFooter } from './ui/Card'
import Sep from './ui/Sep'
import Btn from './ui/Btn'

const STEPS = [
  { text: 'Loading JS bundles',     detail: '3 files',   ok: true },
  { text: 'Parsing API endpoints',  detail: '12 routes', ok: true },
  { text: 'Checking auth patterns', detail: 'done',      ok: true },
  { text: 'Scanning for secrets',   detail: '2 found',   ok: false },
]

const FINDINGS = [
  { sev: 'Critical', text: 'Stripe live key in vendor.js',    blur: false },
  { sev: 'Critical', text: 'Missing auth on /api/orders/:id', blur: false },
  { sev: 'Med',      text: '████████████████',                blur: true },
]

export default function ScanDemoCard({ phase, visibleLines, settledLines, findingsVisible, findingIndex, url }) {
  const scanUrl = url || 'acme-app.vercel.app'
  return (
    <Card className="lk-scan-card">
      <CardHeader className="lk-scan-card__hd">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <i className="ph ph-scan" style={{ fontSize: 13, color: 'var(--fg-muted)' }} />
          <span className="mono-xs muted">{scanUrl}</span>
        </div>
        {phase === 'idle' ? <span className="mono-xs muted">ready</span> : (
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--red)', fontWeight: 600 }}>
            <span className="lk-pulse-dot" />
            {phase === 'done' ? 'complete' : 'scanning'}
          </span>
        )}
      </CardHeader>
      <CardContent className="lk-scan-card__lines">
        {STEPS.map((step, i) => {
          const visible = visibleLines > i, settled = settledLines > i, isErr = !step.ok
          return (
            <div key={i} className={'lk-scan-line' + (visible ? ' lk-scan-line--in' : '')}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {!visible ? null : !settled ? <span className="lk-spinner" /> : isErr
                  ? <i className="ph-fill ph-warning" style={{ fontSize: 13, color: 'var(--red)', flexShrink: 0 }} />
                  : <i className="ph-fill ph-check-circle" style={{ fontSize: 13, color: 'var(--green)', flexShrink: 0 }} />}
                <span className={'mono-xs' + (!visible ? '' : !settled ? ' muted' : isErr ? ' lk-err-text' : '')}>{step.text}</span>
              </div>
              {settled && <span className={'mono-xs' + (isErr ? ' lk-err-text fw-bold' : ' muted')}>{step.detail}</span>}
            </div>
          )
        })}
      </CardContent>
      {findingsVisible && (<>
        <Sep />
        <CardContent className="lk-scan-card__findings">
          <p className="mono-xs muted" style={{ marginBottom: 8 }}>Findings</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {FINDINGS.map((f, i) => (
              <div key={i} className={'lk-scan-finding' + (findingIndex > i ? ' lk-scan-finding--in' : '')}>
                {f.blur ? (
                  <div className="lk-finding-blurred">
                    <Badge variant="secondary" style={{ fontSize: 10 }}>{f.sev}</Badge>
                    <span className="mono-xs" style={{ filter: 'blur(4px)', opacity: 0.4, userSelect: 'none' }}>{f.text}</span>
                  </div>
                ) : (
                  <div className="lk-finding-row--crit">
                    <Badge variant="destructive" style={{ fontSize: 10 }}>{f.sev}</Badge>
                    <span className="mono-xs">{f.text}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </>)}
      {findingsVisible && findingIndex >= FINDINGS.length && (
        <CardFooter style={{ justifyContent: 'space-between' }}>
          <span className="mono-xs muted">3 issues · 45s</span>
          <Btn variant="outline" size="xs" style={{ gap: 4 }}>Full report <i className="ph-bold ph-arrow-up-right" style={{ fontSize: 10 }} /></Btn>
        </CardFooter>
      )}
    </Card>
  )
}
