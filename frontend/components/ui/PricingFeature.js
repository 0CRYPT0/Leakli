export default function PricingFeature({ text, pro }) {
  return (
    <div className="lk-pf">
      <i className={'ph-fill ph-check-circle lk-pf__icon' + (pro ? ' lk-pf__icon--pro' : '')} />
      <span>{text}</span>
    </div>
  )
}
