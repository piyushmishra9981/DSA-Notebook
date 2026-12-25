import { STATUS_META, STATUS_ORDER } from '../../data/curriculumMeta.js'

export default function StatusSelect({
  value,
  onChange,
  ariaLabel = 'Change question status',
  compact = false,
}) {
  const meta = STATUS_META[value] || STATUS_META.not_started

  return (
    <div className="relative inline-flex items-center shrink-0">
      <span
        className={`pointer-events-none absolute start-2.5 size-2 rounded-full ${meta.dotClass}`}
        aria-hidden="true"
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        className={`appearance-none rounded-xl border font-medium cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400/50 bg-[#0d162c] ${
          meta.badgeClass
        } ${compact ? 'h-8 ps-6 pe-7 text-xs' : 'h-9 ps-6 pe-8 text-xs sm:text-sm'}`}
      >
        {STATUS_ORDER.map((statusKey) => (
          <option
            key={statusKey}
            value={statusKey}
            className="bg-[#0b1224] text-slate-100"
          >
            {STATUS_META[statusKey].label}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute end-2 size-3.5 text-current opacity-70"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  )
}
