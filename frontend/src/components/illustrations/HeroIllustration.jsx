export default function HeroIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 480 400" className={className} role="img" aria-label="A magnifying glass examining a photograph">
      <ellipse cx="240" cy="210" rx="220" ry="180" fill="#DCEFE0" opacity="0.6" />
      {/* back card */}
      <rect x="96" y="62" width="250" height="196" rx="16" fill="#A8D5B5" transform="rotate(-7 221 160)" />
      {/* photo */}
      <rect x="106" y="84" width="260" height="206" rx="16" fill="#fff" stroke="#355B46" strokeWidth="3" />
      <rect x="122" y="100" width="228" height="142" rx="8" fill="#DCEFE0" />
      <circle cx="308" cy="132" r="17" fill="#fff" />
      <path d="M122 220l64-70 46 48 30-26 88 70H130a8 8 0 0 1-8-8z" fill="#6FA982" />
      <path d="M122 226c70-30 130 20 228-8v16a8 8 0 0 1-8 8H130a8 8 0 0 1-8-8z" fill="#355B46" />
      <path d="M124 262h108M124 276h70" stroke="#A8D5B5" strokeWidth="7" strokeLinecap="round" />
      {/* magnifier */}
      <circle cx="322" cy="244" r="62" fill="#fff" fillOpacity="0.85" stroke="#355B46" strokeWidth="10" />
      <path d="M368 290l46 46" stroke="#355B46" strokeWidth="18" strokeLinecap="round" />
      <path d="M294 244l20 20 38-40" fill="none" stroke="#6FA982" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      {/* metadata chip */}
      <g>
        <rect x="40" y="188" width="104" height="62" rx="12" fill="#fff" stroke="#A8D5B5" strokeWidth="2" />
        <path d="M56 206h48M56 219h72M56 232h58" stroke="#6FA982" strokeWidth="6" strokeLinecap="round" />
      </g>
      {/* shield */}
      <path d="M394 74l36 13v26c0 25-17 40-36 48-19-8-36-23-36-48V87z" fill="#355B46" />
      <path d="M378 115l12 12 21-23" fill="none" stroke="#DCEFE0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="76" cy="110" r="9" fill="#6FA982" />
      <circle cx="154" cy="342" r="6" fill="#A8D5B5" />
      <circle cx="440" cy="220" r="7" fill="#A8D5B5" />
    </svg>
  )
}
