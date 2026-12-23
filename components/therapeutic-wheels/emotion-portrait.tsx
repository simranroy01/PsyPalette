const expressions: Record<string, { eyes?: string; brows?: string; mouth: string; tear?: boolean }> = {
  Angry: { brows: "M25 42l9 4M56 46l9-4", mouth: "M40 63q5-8 10 0" },
  Anxious: { brows: "M25 44l9-3M56 41l9 3", mouth: "M39 61q3-3 6 0t6 0" },
  Afraid: { eyes: "M30 48a4 5 0 1 0 0 10a4 5 0 1 0 0-10M60 48a4 5 0 1 0 0 10a4 5 0 1 0 0-10", brows: "M24 43q6-6 11-1M55 42q5-5 11 1", mouth: "M42 61a3 4 0 1 0 6 0a3 4 0 1 0-6 0" },
  Happy: { eyes: "M25 53q5-7 10 0M55 53q5-7 10 0", mouth: "M38 59q7 10 14 0" },
  Calm: { eyes: "M25 51q5 5 10 0M55 51q5 5 10 0", mouth: "M39 60q6 5 12 0" },
  Confused: { brows: "M24 42q6-5 11 0M55 45q5-1 11-1", mouth: "M40 61q5 2 10-2" },
  Sad: { brows: "M25 44l9-4M56 40l9 4", mouth: "M38 63q7-7 14 0", tear: true },
  Hurt: { eyes: "M25 51q5 5 10 0M55 51q5 5 10 0", brows: "M25 44l9-4M56 40l9 4", mouth: "M39 63q6-5 12 0", tear: true },
}

export function EmotionPortrait({ emotion }: { emotion: string }) {
  const face = expressions[emotion] ?? expressions.Calm
  return <svg viewBox="0 0 90 90" aria-hidden="true" focusable="false" stroke="#b49d8a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="29" cy="21" rx="10" ry="21" transform="rotate(-17 29 21)" fill="#f9f0e2" />
    <ellipse cx="60" cy="21" rx="10" ry="21" transform="rotate(14 60 21)" fill="#f9f0e2" />
    <ellipse cx="29" cy="21" rx="4.7" ry="14" transform="rotate(-17 29 21)" fill="#ebc7b8" stroke="none" />
    <ellipse cx="60" cy="21" rx="4.7" ry="14" transform="rotate(14 60 21)" fill="#ebc7b8" stroke="none" />
    <ellipse cx="45" cy="55" rx="34" ry="27" fill="#f9f0e2" />
    <g fill="#e8b5af" stroke="none"><ellipse cx="22" cy="60" rx="6" ry="3.5" /><ellipse cx="68" cy="60" rx="6" ry="3.5" /></g>
    <g fill="none" stroke="#625348" strokeWidth="2.1">
      {face.brows && <path d={face.brows} />}
      {face.eyes ? <path d={face.eyes} /> : <g fill="#625348" stroke="none"><ellipse cx="30" cy="52" rx="2.7" ry="3.5" /><ellipse cx="60" cy="52" rx="2.7" ry="3.5" /></g>}
      <path d={face.mouth} />
    </g>
    <path d="M42 56q3-2 6 0l-3 3Z" fill="#bf8b7d" stroke="none" />
    {face.tear && <path d="M29 57c-6 7-6 9-1 10 5 0 5-5 1-10Z" fill="#b8dce1" stroke="#8fb5c0" strokeWidth="1" />}
  </svg>
}
