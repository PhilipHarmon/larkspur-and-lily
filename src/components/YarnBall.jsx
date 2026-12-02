// A small ball of yarn with a trailing strand — the site's motif,
// used in the brand mark, stitch dividers, and empty frames.
export default function YarnBall({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      role="img"
      aria-label="A ball of yarn"
      className="yarn-ball"
    >
      <circle cx="56" cy="58" r="34" fill="#7D8F69" />
      <path d="M26 46 C44 34, 70 36, 88 48" fill="none" stroke="#A8B596" strokeWidth="4" strokeLinecap="round" />
      <path d="M23 60 C42 48, 70 50, 89 62" fill="none" stroke="#F3ECD9" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 74 C46 62, 68 64, 84 76" fill="none" stroke="#A8B596" strokeWidth="4" strokeLinecap="round" />
      <path d="M38 32 C34 52, 36 70, 44 88" fill="none" stroke="#2F4A2A" strokeWidth="3.4" strokeLinecap="round" opacity="0.55" />
      <path d="M58 25 C52 46, 54 68, 62 90" fill="none" stroke="#2F4A2A" strokeWidth="3.4" strokeLinecap="round" opacity="0.55" />
      <path d="M84 84 C98 94, 104 88, 102 78 C100 69, 92 70, 93 78" fill="none" stroke="#D9A441" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
