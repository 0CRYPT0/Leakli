import { useFadeIn } from '@/lib/hooks'
import { FREE_FEATURES, PRO_FEATURES, LIFETIME_FEATURES } from '@/lib/data'
import Badge from './ui/Badge'
import Btn from './ui/Btn'
import Sep from './ui/Sep'
import SectionLabel from './ui/SectionLabel'
import PricingFeature from './ui/PricingFeature'

export default function PricingSection({ period, onPeriodChange }) {
  const ref = useFadeIn(0)
  return (
    <section id="pricing" className="lk-section lk-section--alt lk-fade-in" ref={ref}>
      <div className="lk-container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <SectionLabel>Pricing</SectionLabel>
          <div className="lk-period-toggle">
            <button className={'lk-period-btn' + (period === 'monthly' ? ' lk-period-btn--active' : '')} onClick={() => onPeriodChange('monthly')}>Monthly</button>
            <button className={'lk-period-btn' + (period === 'annual'  ? ' lk-period-btn--active' : '')} onClick={() => onPeriodChange('annual')}>
              Annual {period !== 'annual' && <span className="lk-save-pill">-20%</span>}
            </button>
          </div>
        </div>
        <div className="lk-pricing-grid">
          {/* Free */}
          <div className="lk-plan">
            <p className="lk-plan__tier">Free</p>
            <p className="lk-plan__price">$0</p>
            <p className="lk-plan__sub">See if you're vulnerable before spending a cent.</p>
            <Sep className="lk-plan__sep" />
            <p style={{ fontSize: 11, color: 'var(--fg-muted)', marginBottom: 16, fontWeight: 500 }}>Most users find at least 1 issue.</p>
            <div className="lk-plan__features">{FREE_FEATURES.map(f => <PricingFeature key={f} text={f} />)}</div>
            <Btn variant="outline" size="sm" style={{ marginTop: 24, width: '100%', justifyContent: 'center' }}>Get started free</Btn>
          </div>
          {/* Pro */}
          <div className="lk-plan lk-plan--pro">
            <div style={{ position: 'absolute', top: 16, right: 16 }}>
              <Badge variant="outline" style={{ color: 'var(--green)', borderColor: 'var(--green-border)', background: 'var(--green-bg)', fontSize: 10 }}>Most popular</Badge>
            </div>
            <p className="lk-plan__tier">Pro</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
              {period === 'annual' && <span style={{ fontSize: 13, color: 'var(--fg-muted)', textDecoration: 'line-through' }}>$19</span>}
              <p className="lk-plan__price">${period === 'annual' ? '15' : '19'}</p>
              <p style={{ fontSize: 12, color: 'var(--fg-muted)', marginBottom: 0 }}>/mo</p>
            </div>
            {period === 'annual' && <p style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600, marginBottom: 4 }}>Billed annually — save $48/yr</p>}
            <p className="lk-plan__sub">Full report + fix guide + re-scan on every deploy.</p>
            <Sep className="lk-plan__sep" />
            <div className="lk-plan__features">{PRO_FEATURES.map(f => <PricingFeature key={f} text={f} pro />)}</div>
            <Btn variant="default" size="sm" style={{ marginTop: 24, width: '100%', justifyContent: 'center', gap: 6 }}>Get started <i className="ph-bold ph-arrow-up-right" style={{ fontSize: 10 }} /></Btn>
          </div>
          {/* Lifetime */}
          <div className="lk-plan lk-plan--lifetime" style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', top: 16, right: 16 }}>
              <span className="lk-lt-badge"><span className="lk-pulse-dot lk-pulse-dot--red" style={{ width: 5, height: 5 }} />Founding</span>
            </div>
            <p className="lk-plan__tier">Lifetime</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
              <p className="lk-plan__price">$149</p>
            </div>
            <p style={{ fontSize: 11, color: 'var(--red)', fontWeight: 600, marginBottom: 4 }}>one-time · no subscription ever</p>
            <p className="lk-plan__sub">Buy once. Scan forever. All future updates included.</p>
            <Sep className="lk-plan__sep" />
            <div className="lk-lt-scarcity">
              <div className="lk-lt-bar-track"><div className="lk-lt-bar-fill" /></div>
              <p className="lk-lt-scarcity-txt"><b>47 founding slots</b> remaining at this price</p>
            </div>
            <div className="lk-plan__features">
              {LIFETIME_FEATURES.map(f => (
                <div key={f} className="lk-lt-feature">
                  <i className="ph-fill ph-check-circle" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <button className="lk-btn--lifetime">Buy once, own forever <i className="ph-bold ph-arrow-up-right" style={{ fontSize: 10 }} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
