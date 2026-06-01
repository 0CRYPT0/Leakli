export default function Badge({ variant = 'default', className = '', children, ...props }) {
  return (
    <span className={'lk-badge lk-badge--' + variant + (className ? ' ' + className : '')} {...props}>
      {children}
    </span>
  )
}
