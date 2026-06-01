import { useFadeIn } from '@/lib/hooks'
import SectionLabel from './ui/SectionLabel'
import { DATA_HOW_IT_WORKS } from '@/lib/data'

function HowBg() {
  const W = 1440, H = 360
  const cols = [328, 696, 1064]
  const nodeY = 110, peakY = 42
  const arcD = (x1, x2) => 'M' + x1 + ',' + nodeY + ' Q' + ((x1 + x2) / 2) + ',' + peakY + ' ' + x2 + ',' + nodeY
  const toByte  = (n) => (((n * 97 + 113) * 41) % 256)
  const toHex   = (n) => toByte(n).toString(16).toUpperCase().padStart(2, '0')
  const toAscii = (n) => { const b = toByte(n); return (b >= 33 && b <= 126) ? String.fromCharCode(b) : '.' }
  const leakSet = new Set([3, 11, 14, 19, 34, 38, 55, 67, 72, 91, 104, 118, 126])
  const ROWS = 15, BYTES = 8, ROW_H = 21, FS = 9
  const FIRST_Y = 22, HDR_Y = FIRST_Y - ROW_H + 8
  const dumpCols = [{ x: 22, baseAddr: 0x0000 }, { x: 494, baseAddr: 0x00F0 }, { x: 966, baseAddr: 0x01E0 }]
  const elements = []
  dumpCols.forEach(({ x, baseAddr }, ci) => {
    const byteBase = ci * ROWS * BYTES
    elements.push(<text key={'hdr-' + ci} x={x} y={HDR_Y} fontSize={FS - 0.5} fontFamily="'JetBrains Mono',monospace" fill="currentColor" fillOpacity="0.25">{'  addr    00 01 02 03  04 05 06 07  | ascii   '}</text>)
    for (let r = 0; r < ROWS; r++) {
      const addr = baseAddr + r * BYTES
      const addrStr = '0x' + addr.toString(16).toUpperCase().padStart(4, '0')
      const y = FIRST_Y + r * ROW_H
      const byteStart = byteBase + r * BYTES
      const asciiStr = Array.from({ length: BYTES }, (_, i) => toAscii(byteStart + i)).join('')
      elements.push(
        <text key={ci + '-' + r} x={x} y={y} fontSize={FS} fontFamily="'JetBrains Mono',monospace">
          <tspan fill="currentColor" fillOpacity="0.28">{addrStr + '  '}</tspan>
          {Array.from({ length: BYTES }, (_, bi) => {
            const idx = byteStart + bi, isLeak = leakSet.has(idx)
            const sep = bi === 3 ? '  ' : bi < BYTES - 1 ? ' ' : ''
            return <tspan key={bi} fill={isLeak ? 'oklch(0.60 0.25 25)' : 'currentColor'} fillOpacity={isLeak ? 0.95 : 0.55} fontWeight={isLeak ? '700' : '400'}>{toHex(idx) + sep}</tspan>
          })}
          <tspan fill="currentColor" fillOpacity="0.2">{'  | '}</tspan>
          <tspan fill="currentColor" fillOpacity="0.28" fontSize={FS - 0.5}>{asciiStr}</tspan>
        </text>
      )
    }
  })
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      <svg viewBox={'0 0 ' + W + ' ' + H} preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
        <defs>
          <linearGradient id="hw-hg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="50%" stopColor="white" stopOpacity="0.55" />
            <stop offset="100%" stopColor="white" stopOpacity="0.03" />
          </linearGradient>
          <mask id="hw-hm"><rect width={W} height={H} fill="url(#hw-hg)" /></mask>
        </defs>
        <g mask="url(#hw-hm)" opacity="0.24">{elements}</g>
        {[486, 958].map((lx, i) => <line key={'div-' + i} x1={lx} y1={0} x2={lx} y2={H} stroke="currentColor" strokeWidth="0.4" strokeOpacity="0.07" mask="url(#hw-hm)" />)}
        {cols.map((x, i) => <line key={'t' + i} x1={x} y1={0} x2={x} y2={H} stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 10" strokeOpacity="0.14" />)}
        <path id="hw-arc12" d={arcD(cols[0], cols[1])} stroke="oklch(0.60 0.25 25)" strokeWidth="1.4" strokeDasharray="7 5" fill="none" strokeOpacity="0.5" />
        <path id="hw-arc23" d={arcD(cols[1], cols[2])} stroke="oklch(0.60 0.25 25)" strokeWidth="1.4" strokeDasharray="7 5" fill="none" strokeOpacity="0.5" />
        {cols.map((x, i) => (
          <g key={'n' + i}>
            <circle cx={x} cy={nodeY} r="11" fill="none" stroke="oklch(0.60 0.25 25)" strokeWidth="0.9" strokeOpacity="0.3" />
            <circle cx={x} cy={nodeY} r="4" fill="oklch(0.60 0.25 25)" fillOpacity="0.55" />
          </g>
        ))}
        <circle r="4.5" fill="oklch(0.60 0.25 25)" fillOpacity="0.92">
          <animateMotion dur="3s" repeatCount="indefinite" begin="0s"><mpath href="#hw-arc12" /></animateMotion>
        </circle>
        <circle r="4.5" fill="oklch(0.60 0.25 25)" fillOpacity="0.92">
          <animateMotion dur="3s" repeatCount="indefinite" begin="1.5s"><mpath href="#hw-arc23" /></animateMotion>
        </circle>
      </svg>
    </div>
  )
}

export default function HowItWorks() {
  const ref = useFadeIn(0)
  return (
    <section className="lk-section lk-section--how lk-fade-in" ref={ref}>
      <HowBg />
      <div className="lk-container" style={{ position: 'relative', zIndex: 1 }}>
        <SectionLabel>How it works</SectionLabel>
        <div className="lk-how-grid" style={{ marginTop: 32 }}>
          {DATA_HOW_IT_WORKS.map((step, i) => (
            <div key={i} className="lk-how-step">
              <span className="lk-how-step__corner lk-how-step__corner--tl" />
              <span className="lk-how-step__corner lk-how-step__corner--br" />
              <div className="lk-how-step__hd">
                <div className="lk-how-step__icon">
                  <i className={'ph ' + step.icon} style={{ fontSize: 15, color: 'var(--fg-muted)' }} />
                </div>
                <span className="lk-how-step__num">{step.num}</span>
              </div>
              <div className="lk-how-step__bd">
                <p className="lk-how-step__title">{step.title}</p>
                <p className="lk-how-step__desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
