export default function StatCard({ label, value, icon: Icon, isDemo }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-xl bg-mint p-2.5 text-forest"><Icon className="size-5" /></span>
        {isDemo && (
          <span className="rounded-md border border-dashed border-[#C9A24B] bg-[#FFF8E6] px-1.5 py-0.5 text-[10px] font-bold text-[#6B4E0B]">
            DEMO DATA
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold text-forest">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  )
}
