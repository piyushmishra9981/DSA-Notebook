const VARIANT_STYLES = {
  primary:
    'brand-gradient-bg text-white shadow-lg shadow-blue-500/20 hover:brightness-110 active:brightness-95 border border-blue-400/20',
  secondary:
    'bg-slate-800/80 text-slate-100 border border-slate-700/80 hover:bg-slate-700/80 hover:border-slate-600',
  ghost:
    'bg-transparent text-slate-300 border border-transparent hover:bg-slate-800/70 hover:text-white',
  danger:
    'bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25 hover:text-rose-200',
}

const SIZE_STYLES = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-5 text-sm rounded-xl gap-2',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-semibold transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
        VARIANT_STYLES[variant] || VARIANT_STYLES.primary
      } ${SIZE_STYLES[size] || SIZE_STYLES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
