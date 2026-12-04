import { FlaskConical } from 'lucide-react'

export default function DemoBanner({ children }) {
  return (
    <div role="note" className="mb-6 flex items-start gap-3 rounded-xl border-2 border-dashed border-[#C9A24B] bg-[#FFF8E6] p-4 text-sm text-[#6B4E0B]">
      <FlaskConical className="mt-0.5 size-5 shrink-0" />
      <p><strong className="tracking-wide">DEMO DATA.</strong> {children}</p>
    </div>
  )
}
