import Card from './Card.jsx'

const TONE_MAP = {
  blue: {
    iconWrap: 'bg-blue-500/15 text-blue-300 border-blue-500/25',
    glow: 'from-blue-500/10',
  },
  violet: {
    iconWrap: 'bg-violet-500/15 text-violet-300 border-violet-500/25',
    glow: 'from-violet-500/10',
  },
  emerald: {
    iconWrap: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25',
    glow: 'from-emerald-500/10',
  },
  amber: {
    iconWrap: 'bg-amber-500/15 text-amber-300 border-amber-500/25',
    glow: 'from-amber-500/10',
  },
  slate: {
    iconWrap: 'bg-slate-500/15 text-slate-300 border-slate-500/25',
    glow: 'from-slate-500/10',
  },
}

export default function StatCard({
  label,
  value,
  subtext,
  icon: Icon,
  tone = 'blue',
  footer,
}) {
  const styles = TONE_MAP[tone] || TONE_MAP.blue

  return (
    <Card className="relative overflow-hidden p-4 sm:p-5 flex flex-col justify-between gap-3">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${styles.glow} to-transparent`}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400 truncate">
            {label}
          </p>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-100 tabular-nums tracking-tight">
            {value}
          </p>
          {subtext && <p className="mt-1 text-xs text-slate-400">{subtext}</p>}
        </div>

        {Icon && (
          <div
            className={`size-10 rounded-xl border flex items-center justify-center shrink-0 ${styles.iconWrap}`}
          >
            <Icon className="size-5" aria-hidden="true" />
          </div>
        )}
      </div>

      {footer && <div className="relative pt-1">{footer}</div>}
    </Card>
  )
}
