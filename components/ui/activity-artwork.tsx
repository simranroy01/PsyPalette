import { PaletteMascot } from "@/components/ui/palette-mascot"

const props = {
  rabbit: "heart",
  cat: "cards",
  bear: "book",
  frog: "basket",
  fox: "map",
} as const

export function ActivityArtwork({ mascot }: { mascot: keyof typeof props }) {
  if (mascot === "rabbit") {
    return (
      <svg className="palette-mascot rabbit-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
        <path fill="#dbcee9" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
        <g fill="#b6a0ca">
          <path d="M25 54c2 9 5 12 14 14-9 3-12 6-14 15-3-9-6-12-15-15 9-2 12-5 15-14Z" />
          <circle cx="54" cy="29" r="4" />
          <circle cx="187" cy="94" r="4" />
        </g>
        <g fill="#f5ead9" stroke="#c5b19e" strokeWidth="1.45">
          <path d="M75 112C62 87 46 56 47 43c0-16 9-20 21-11 16 12 30 39 39 66Z" />
          <path d="M111 107c-4-26-1-62 9-78 10-17 22-10 27 6 7 22 5 47-2 70Z" />
          <path d="M89 177c-8 14-15 29-13 51h103c4-21-2-47-15-63Z" />
          <ellipse cx="112" cy="134" rx="62" ry="52" transform="rotate(-8 112 134)" />
          <ellipse cx="79" cy="200" rx="20" ry="31" transform="rotate(-26 79 200)" />
        </g>
        <g fill="#eac4c1">
          <path d="M73 99C60 76 51 48 59 45c8-3 26 27 32 45Z" />
          <path d="M121 87c-2-22 2-51 11-52 9 1 11 28 5 53Z" />
        </g>
        <g fill="#e8b5af">
          <ellipse cx="76" cy="153" rx="10.5" ry="6.5" transform="rotate(-8 76 153)" />
          <ellipse cx="151" cy="142" rx="10.5" ry="6.5" transform="rotate(-8 151 142)" />
        </g>
        <g fill="#5e4f44">
          <ellipse cx="90" cy="135" rx="4.5" ry="5.8" transform="rotate(-8 90 135)" />
          <ellipse cx="131" cy="129" rx="4.5" ry="5.8" transform="rotate(-8 131 129)" />
        </g>
        <path d="M104 149q10 8 17-3" fill="none" stroke="#5e4f44" strokeWidth="2.6" strokeLinecap="round" />
        <path fill="#e6adc3" d="M123 212c-11-9-36-26-35-40 1-16 22-18 28 0 4-21 28-20 31-6 3 15-15 36-24 46Z" />
      </svg>
    )
  }

  return <PaletteMascot kind={mascot} prop={props[mascot]} scene />
}
