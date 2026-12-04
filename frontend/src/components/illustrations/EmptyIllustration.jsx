export default function EmptyIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <ellipse cx="80" cy="66" rx="72" ry="48" fill="#DCEFE0" />
      <path d="M38 46h30l9 9h45v40a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z" fill="#A8D5B5" />
      <path d="M38 62h84v33a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6z" fill="#6FA982" />
      <circle cx="106" cy="42" r="18" fill="#fff" stroke="#355B46" strokeWidth="4" />
      <path d="M119 55l12 12" stroke="#355B46" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
