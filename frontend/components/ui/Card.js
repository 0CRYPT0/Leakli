export function Card({ className = '', children, ...props }) {
  return <div className={'lk-card' + (className ? ' ' + className : '')} {...props}>{children}</div>
}

export function CardHeader({ className = '', children, ...props }) {
  return <div className={'lk-card__hd' + (className ? ' ' + className : '')} {...props}>{children}</div>
}

export function CardContent({ className = '', children, ...props }) {
  return <div className={'lk-card__bd' + (className ? ' ' + className : '')} {...props}>{children}</div>
}

export function CardFooter({ className = '', children, ...props }) {
  return <div className={'lk-card__ft' + (className ? ' ' + className : '')} {...props}>{children}</div>
}
