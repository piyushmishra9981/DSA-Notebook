import Card from './Card.jsx'

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card className="p-8 sm:p-12 text-center flex flex-col items-center justify-center gap-4">
      {Icon && (
        <div className="size-14 rounded-2xl bg-slate-800/70 border border-slate-700/70 flex items-center justify-center text-blue-300">
          <Icon className="size-7" aria-hidden="true" />
        </div>
      )}
      <div className="max-w-md space-y-1.5">
        <h3 className="text-lg font-bold text-slate-100">{title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
      </div>
      {action && <div className="pt-1">{action}</div>}
    </Card>
  )
}
