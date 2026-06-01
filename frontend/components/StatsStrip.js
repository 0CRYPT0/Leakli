import { DATA_STATS } from '@/lib/data'
import { useCountUp } from '@/lib/hooks'

function StatItem({ stat }) {
  const [display, ref] = useCountUp(stat.target, { decimal: stat.decimal, prefix: stat.prefix || '', suffix: stat.suffix || '' })
  return (
    <div className="lk-stat" ref={ref}>
      <p className="lk-stat__val">{display}</p>
      <p className="lk-stat__lbl">{stat.label}</p>
    </div>
  )
}

export default function StatsStrip() {
  return (
    <div className="lk-stats-strip">
      <div className="lk-container">
        <div className="lk-stats-row">
          {DATA_STATS.map((s, i) => <StatItem key={i} stat={s} />)}
        </div>
      </div>
    </div>
  )
}
