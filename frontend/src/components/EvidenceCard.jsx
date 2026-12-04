import StatusBadge from './StatusBadge.jsx'

export default function EvidenceCard({ title, icon: Icon, section }) {
  return (
    <section className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-semibold">
          <Icon className="size-5 text-leaf" /> {title}
        </h3>
        <StatusBadge status={section.status} />
      </div>
      <p className="mt-3 text-sm leading-relaxed">{section.summary || 'No summary provided.'}</p>
      {section.details.length > 0 && (
        <dl className="mt-4 divide-y divide-line border-t border-line text-sm">
          {section.details.map((item, index) => (
            <div key={index} className="flex justify-between gap-4 py-2">
              <dt className="text-muted">{item.label}</dt>
              <dd className="min-w-0 break-words text-right font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  )
}
