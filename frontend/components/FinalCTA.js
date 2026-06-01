import { useState } from 'react'

export default function FinalCTA() {
  const [ctaUrl, setCtaUrl] = useState('')
  return (
    <section className="lk-cta-section">
      <div className="lk-container">
        <div className="lk-cta-inner">
          <div>
            <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 4, letterSpacing: '-.01em' }}>Ready to find your leaks?</p>
            <p style={{ fontSize: 14, opacity: 0.6, lineHeight: 1.6 }}>Free scan. No account. Results in 45 seconds.</p>
          </div>
          <div className="lk-cta-input-row">
            <input
              type="text"
              placeholder="https://your-app.com"
              value={ctaUrl}
              onChange={e => setCtaUrl(e.target.value)}
              className="lk-cta-input"
            />
            <button className="lk-cta-submit">
              Find my leaks <i className="ph-bold ph-arrow-up-right" style={{ fontSize: 11 }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
