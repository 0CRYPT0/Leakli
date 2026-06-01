export default function Sep({ vertical = false, className = '' }) {
  return <div className={'lk-sep ' + (vertical ? 'lk-sep--v' : 'lk-sep--h') + (className ? ' ' + className : '')} />
}
