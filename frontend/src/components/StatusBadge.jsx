import { AlertTriangle, Ban, CircleCheck, CircleDashed, CircleHelp, CircleMinus, CircleX } from 'lucide-react'
import { CLASSIFICATIONS } from '../data/constants.js'

const STATUS_STYLES = {
  'Verified': { icon: CircleCheck, tone: 'bg-forest text-white border-forest' },
  'Supporting Evidence': { icon: CircleCheck, tone: 'bg-mint text-forest border-sage' },
  'Weak Evidence': { icon: AlertTriangle, tone: 'bg-[#FDF1DC] text-[#7A5410] border-[#F0DCB0]' },
  'Not Detected': { icon: CircleMinus, tone: 'bg-[#EEF0EE] text-[#4F5A52] border-[#DADFDA]' },
  'Not Supported': { icon: Ban, tone: 'bg-white text-[#4F5A52] border-[#DADFDA]' },
  'Inconclusive': { icon: CircleHelp, tone: 'bg-[#E5EEF8] text-[#2F5278] border-[#C9DAEE]' },
  'Error': { icon: CircleX, tone: 'bg-[#FBEAE7] text-[#8F3527] border-[#F0CCC5]' },
}

// Pass either an evidence `status` or a result `classification`.
export default function StatusBadge({ status, classification }) {
  const result = classification && CLASSIFICATIONS[classification]
  const style = result ? { tone: result.tone } : STATUS_STYLES[status] ?? { icon: CircleDashed, tone: STATUS_STYLES.Inconclusive.tone }
  const Icon = style.icon
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${style.tone}`}>
      {Icon && <Icon className="size-3.5" />}
      {result ? result.label : status}
    </span>
  )
}
