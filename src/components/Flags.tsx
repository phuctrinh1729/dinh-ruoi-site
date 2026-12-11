export function FlagVN({ width = 30 }: { width?: number }) {
  return (
    <svg width={width} height={(width * 2) / 3} viewBox="0 0 30 20" aria-hidden="true" style={{ borderRadius: 3, display: "block" }}>
      <rect width="30" height="20" fill="#DA251D" />
      <polygon fill="#FFFF00" points="15,4 16.8,9.2 22.3,9.2 17.8,12.4 19.5,17.6 15,14.4 10.5,17.6 12.2,12.4 7.7,9.2 13.2,9.2" />
    </svg>
  );
}

export function FlagUK({ width = 30, id = "uk" }: { width?: number; id?: string }) {
  return (
    <svg width={width} height={(width * 2) / 3} viewBox="0 0 60 30" aria-hidden="true" style={{ borderRadius: 3, display: "block" }}>
      <clipPath id={`${id}-s`}><path d="M0,0 v30 h60 v-30 z" /></clipPath>
      <clipPath id={`${id}-t`}><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <g clipPath={`url(#${id}-s)`}>
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${id}-t)`} stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}
