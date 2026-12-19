import { heads } from "@/components/ui/palette-mascot"

const fur = { cat: "#ebd5b8", rabbit: "#fff8e9", bear: "#e7c8a3", panda: "#fff8e9" } as const
type Animal = keyof typeof fur
const outline = "#a58e80"

export function Cupcake({ color = "#e9b8ad" }: { color?: string }) {
  return <g stroke={outline} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-12 0h24l-4 15H-8Z" fill="#d8b28b" />
    <path d="M-13 1c-5-8 1-13 7-13 1-9 13-10 15 0 8 0 11 8 4 13Z" fill={color} />
    <path d="m-5 5 2 7m8-7-2 7" fill="none" stroke="#b58e70" />
    <circle cy="-18" r="3" fill="#d99883" stroke="none" />
  </g>
}

export function TeaCup() {
  return <g stroke={outline} strokeWidth="1.6" strokeLinecap="round">
    <path d="M13-7q15-3 12 5-2 6-12 5" fill="none" strokeWidth="3" />
    <path d="M-14-10H14L11 7Q0 14-11 7Z" fill="#d7e2c2" />
    <ellipse cy="-10" rx="14" ry="4" fill="#f8ecda" />
    <ellipse cy="-10" rx="10" ry="2" fill="#c9aa88" stroke="none" />
  </g>
}

export function PartyAnimal({ animal, step = 0, gesture = 0, gaze = 0, blink = false, prop, propSide = "right", concerned = false }: {
  animal: Animal; step?: number; gesture?: number; gaze?: number; blink?: boolean; prop?: "cup" | "cake"; propSide?: "left" | "right"; concerned?: boolean
}) {
  const coat = fur[animal]
  const dark = animal === "panda" ? "#77736a" : coat
  return <g stroke={outline} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="75" cy="174" rx="43" ry="5" fill="#8d7867" opacity=".12" stroke="none" />
    {animal === "cat" && <path d="M44 149c-26 10-41-7-31-21 5-8 10-2 7 5-3 8 11 10 23 4Z" transform={`rotate(${step * 8} 44 143)`} fill={coat} />}
    <g fill={dark}>
      <path d="M46 145q-8 13-5 22c4 9 22 10 26 0l1-20Z" transform={`rotate(${step * 21} 56 148) translate(0 ${-Math.max(0, step) * 4})`} />
      <path d="M84 147v20c4 10 22 9 26 0q3-9-5-22Z" transform={`rotate(${-step * 21} 96 148) translate(0 ${-Math.max(0, -step) * 4})`} />
    </g>
    <path d="M59 110c-19 4-28 22-22 40 5 14 25 16 38 16s34-2 38-16c6-18-3-36-22-40Z" fill={coat} />
    <ellipse cx="75" cy="142" rx="20" ry="17" fill="#fff3df" stroke="none" opacity=".8" />
    <g transform={`rotate(${step * 17 + gesture * (propSide === "left" ? 20 : -24)} 49 122)`}>
      <path d="M46 119c-9 2-13 11-11 21 2 8 11 12 18 6 5-5 7-12 3-18" fill={dark} />
      {prop && propSide === "left" && <><g transform="translate(38 134) scale(.75)">{prop === "cup" ? <TeaCup /> : <Cupcake />}</g><ellipse cx="45" cy="140" rx="8" ry="6" fill={dark} /></>}
    </g>
    <g transform={`rotate(${-step * 17 - gesture * (animal === "panda" ? 55 : 30)} 101 122)`}>
      <path d="M103 118c9 2 13 11 11 21-2 9-11 12-18 6-5-5-7-12-3-18" fill={dark} />
      {prop && propSide === "right" && <><g transform="translate(111 134) scale(.72)">{prop === "cup" ? <TeaCup /> : <Cupcake color="#f3dec0" />}</g><ellipse cx="103" cy="140" rx="8" ry="6" fill={dark} /></>}
    </g>
    <g transform={`rotate(${gaze * 5} 75 111)`}>
      {animal === "panda" && <g fill={dark}><circle cx="34" cy="54" r="16" /><circle cx="116" cy="54" r="16" /></g>}
      <path d={heads[animal === "panda" ? "bear" : animal]} fill={coat} />
      {animal === "panda" && <><g fill={dark} stroke="none"><circle cx="34" cy="48" r="13" /><circle cx="115" cy="48" r="13" /><ellipse cx="55" cy="90" rx="13" ry="16" transform="rotate(19 55 90)" /><ellipse cx="95" cy="90" rx="13" ry="16" transform="rotate(-19 95 90)" /></g></>}
      {animal === "rabbit" && <path d="M48 51c-9-9-14-36-8-38 5-3 15 16 16 36Zm42-3c2-16 8-36 14-35 6 1 1 27-6 37Z" fill="#edc0b5" stroke="none" />}
      {animal === "cat" && <path d="M33 57 35 40l18 15m54 2 7-16 3 18" fill="#e8bcb0" stroke="none" />}
      <g fill="#e8ad9f" stroke="none" opacity=".75"><ellipse cx="43" cy="104" rx="7" ry="4" /><ellipse cx="107" cy="104" rx="7" ry="4" /></g>
      <g transform={`translate(${gaze * 3} 0)`}>
        <g fill={animal === "panda" ? "#fff8e9" : "#58433e"} stroke="none">
          <ellipse cx="57" cy="91" rx="3.6" ry={blink ? .7 : 4.9} /><ellipse cx="94" cy="91" rx="3.6" ry={blink ? .7 : 4.9} />
        </g>
        {animal === "panda" && !blink && <g fill="#58433e" stroke="none"><circle cx="57" cy="91" r="1.7" /><circle cx="94" cy="91" r="1.7" /></g>}
        <ellipse cx="75.5" cy="100" rx="3.5" ry="2.2" fill="#58433e" stroke="none" />
        <path d={concerned ? "M69 107q7-3 14 0" : "M75 102q-3 7-8 3m8-3q3 7 8 3"} fill="none" stroke="#756052" strokeWidth="1.7" />
        {concerned && <path d="M51 83l11-3m26 0 11 3" fill="none" stroke="#967264" strokeWidth="1.5" />}
      </g>
      {animal === "cat" && <path d="M25 99l-8-3m9 9-9 2m107-8 8-3m-9 9 9 2" stroke="#a58e80" strokeWidth="1.3" />}
    </g>
  </g>
}

export function LittleGuest({ step = 0, blink = false }: { step?: number; blink?: boolean }) {
  return <g stroke="#a397af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="65" cy="136" rx="45" ry="6" fill="#8d7867" opacity=".13" stroke="none" />
    <ellipse cx="42" cy="126" rx="15" ry="10" fill="#cbbcd7" transform={`rotate(${step * 16} 42 117)`} />
    <ellipse cx="89" cy="126" rx="15" ry="10" fill="#cbbcd7" transform={`rotate(${-step * 16} 89 117)`} />
    <path d="M28 49Q11 30 25 13q8 20 26 23m30 0q17-4 26-23 11 17-3 36" fill="#e7d7c8" />
    <path d="M17 92C8 69 16 43 36 34c6-2 13-2 18-7 6-7 17-6 22 1 34-2 49 23 43 61 12 22 1 38-16 39H30C9 126 6 111 17 92Z" fill="#cbbcd7" />
    <ellipse cx="66" cy="103" rx="28" ry="22" fill="#e6dce9" stroke="none" />
    <path d="M21 88q-11 11-2 19 8 5 15-3m76-16q11 11 2 19-8 5-15-3" fill="#cbbcd7" />
    <g fill="#685d70" stroke="none"><ellipse cx="45" cy="69" rx="3.5" ry={blink ? .7 : 5} /><ellipse cx="86" cy="69" rx="3.5" ry={blink ? .7 : 5} /></g>
    <g fill="#e6b9c0" stroke="none"><ellipse cx="30" cy="81" rx="7" ry="4" /><ellipse cx="101" cy="81" rx="7" ry="4" /></g>
    <path d="M58 83q8 4 15 0" fill="none" stroke="#75667e" strokeWidth="2" />
    <path d="M42 43q7-3 13-2m24 0q7 0 13 3" fill="none" stroke="#ad9cb8" strokeWidth="1.4" />
  </g>
}

export function GuestArtwork() {
  return <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
    <g className="mascot-sparkle"><path d="M25 54q3 11 14 14-11 3-14 14-2-11-14-14 12-3 14-14Z" /><circle cx="66" cy="48" r="4" /><circle cx="192" cy="85" r="3" /></g>
    <g className="mascot-character">
      <path d="M17 198q95-25 193-5v25H17Z" fill="#e8d3bf" />
      <g transform="translate(18 74) scale(.79)"><PartyAnimal animal="cat" gaze={1} prop="cake" /></g>
      <g transform="translate(111 116) scale(.68)"><LittleGuest /></g>
    </g>
  </svg>
}
