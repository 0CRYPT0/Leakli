export default function Footer() {
  return (
    <footer className="lk-footer">
      <div className="lk-container">
        <div className="lk-footer__inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <i className="ph-fill ph-lock" style={{ fontSize: 12, color: 'var(--fg-muted)' }} />
            <span style={{ fontSize: 12, fontWeight: 600 }}>leakli.dev</span>
          </div>
          <span style={{ fontSize: 11, color: 'var(--fg-muted)' }}>No security jargon. Just fixes.</span>
        </div>
      </div>
    </footer>
  )
}
