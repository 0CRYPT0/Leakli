export default function AlertBanner() {
  const msg = 'Attackers can read your frontend right now'
  return (
    <div className="lk-alert-banner" aria-label={msg}>
      <span className="lk-alert-banner__static">
        <i className="ph-fill ph-warning" style={{ fontSize: 14, flexShrink: 0 }} />
        {msg}
      </span>
      <span className="lk-alert-banner__ticker" aria-hidden="true">
        <span className="lk-alert-banner__track">
          {Array(6).fill(null).map((_, i) => (
            <span key={i} className="lk-alert-banner__tick-item">
              <i className="ph-fill ph-warning" />
              <span>{msg}</span>
            </span>
          ))}
        </span>
      </span>
    </div>
  )
}
