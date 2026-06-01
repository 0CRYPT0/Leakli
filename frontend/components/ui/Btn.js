export default function Btn({ variant = 'default', size = 'default', className = '', children, ...props }) {
  return (
    <button className={'lk-btn lk-btn--' + variant + ' lk-btn--sz-' + size + (className ? ' ' + className : '')} {...props}>
      {children}
    </button>
  )
}
