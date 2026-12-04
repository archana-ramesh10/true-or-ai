export default function UploadIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <ellipse cx="80" cy="64" rx="74" ry="52" fill="#DCEFE0" />
      <rect x="40" y="30" width="80" height="62" rx="9" fill="#fff" stroke="#355B46" strokeWidth="2.5" />
      <circle cx="100" cy="48" r="7" fill="#A8D5B5" />
      <path d="M43 84l24-27 17 18 11-9 22 18v3a3 3 0 0 1-3 3H46a3 3 0 0 1-3-3z" fill="#6FA982" />
      <circle cx="118" cy="88" r="17" fill="#355B46" />
      <path d="M118 96V81m-7 6 7-7 7 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
