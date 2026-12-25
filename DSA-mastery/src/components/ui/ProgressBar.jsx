export default function ProgressBar({
  value = 0,
  max = 100,
  color,
  heightClass = 'h-2',
  label = 'Progress',
  className = '',
}) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0

  return (
    <div
      className={`w-full rounded-full bg-slate-800/90 overflow-hidden ${heightClass} ${className}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${
          color ? '' : 'brand-gradient-bg'
        }`}
        style={{
          width: `${pct}%`,
          ...(color ? { backgroundColor: color } : {}),
        }}
      />
    </div>
  )
}
