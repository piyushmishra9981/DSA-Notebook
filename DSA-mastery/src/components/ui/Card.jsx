export default function Card({
  children,
  className = '',
  interactive = false,
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      className={`${interactive ? 'surface-card-interactive' : 'surface-card'} rounded-2xl min-w-0 ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
