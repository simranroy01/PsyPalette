import { foxPose, startingQuicksand, type QuicksandSnapshot } from "./quicksand-motion"

const coat = "#dfb896"
const outline = "#ac9483"

export function WoodlandFox({ snapshot = startingQuicksand() }: { snapshot?: QuicksandSnapshot }) {
  const { parts, eyebrows, mouth, eyeHeight, sweat } = foxPose(snapshot, false)

  return (
    <g fill={coat} stroke={outline} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <g data-fox-part="tail" transform={parts.tail}>
        <path d="M47 119C29 136 5 125-3 105-10 87 0 70 13 73c12 3 15 16 13 26-2 12 7 17 21 13Z" />
        <path d="M-3 105C-10 87 0 70 13 73c10 3 14 12 13 22-8-4-17 0-29 10Z" fill="#fff1dc" stroke="none" />
      </g>
      <g data-fox-part="leftLeg" transform={parts.leftLeg}>
        <path d="M45 139c-4 11-4 26-1 31 6 7 21 7 26 0 4-6 1-20-2-28Z" />
        <path d="M44 166q12 4 26 0" fill="none" stroke="#ba9a82" strokeWidth="1.3" />
      </g>
      <g data-fox-part="rightLeg" transform={parts.rightLeg}>
        <path d="M84 142c-3 8-6 22-2 28 5 7 20 7 26 0 3-5 3-20-1-31Z" />
        <path d="M82 166q12 4 26 0" fill="none" stroke="#ba9a82" strokeWidth="1.3" />
      </g>
      <path d="M55 108c-16 8-24 23-19 40 4 13 20 16 39 16 21 0 37-3 41-16 5-17-3-32-19-40Z" />
      <path d="M58 122q17-9 34 0c13 12 11 29-17 29s-30-17-17-29Z" fill="#fff1dc" stroke="none" />
      <g data-fox-part="leftArm" transform={parts.leftArm}>
        <path d="M49 118c-9 1-14 12-12 21 1 8 8 11 15 7 6-4 7-10 4-17" />
      </g>
      <g data-fox-part="rightArm" transform={parts.rightArm}>
        <path d="M103 118c9 1 14 12 12 21-1 8-8 11-15 7-6-4-7-10-4-17" />
      </g>
      <g data-fox-part="head" transform={parts.head}>
        <g data-fox-part="leftEar" transform={parts.leftEar}>
          <path d="M30 74c-7-18-8-38-2-46 5-7 25 7 39 19l-3 20Z" />
          <path d="M36 63c-4-12-5-23-2-26 3-2 15 7 24 16Z" fill="#eac0b0" stroke="none" />
        </g>
        <g data-fox-part="rightEar" transform={parts.rightEar}>
          <path d="M88 47c13-11 32-23 37-15 6 11 1 30-5 44l-32-10Z" />
          <path d="M99 53c10-9 20-15 22-10 2 5-1 15-5 22Z" fill="#eac0b0" stroke="none" />
        </g>
        <path d="M30 72c8-15 23-24 38-24 7-2 14-2 21 0 15 1 26 10 31 27 7 9 10 16 8 26-4 16-22 27-53 29-27-2-49-12-52-28-2-11 1-22 7-30Z" />
        <path d="M26 91c12-3 21 0 30 7 9 6 15 5 19 6 10-2 15-1 23-7 10-7 19-8 28-6 2 20-20 35-51 37-31-2-51-16-49-37Z" fill="#fff1dc" stroke="none" />
        <g fill="#e8ad9f" stroke="none" opacity=".75"><ellipse cx="43" cy="101" rx="7.2" ry="4" /><ellipse cx="108" cy="101" rx="7.2" ry="4" /></g>
        <g data-fox-part="gaze" transform={parts.gaze}>
          <g fill="#58433e" stroke="none" data-fox-eyes=""><ellipse cx="57" cy="91" rx="3.5" ry={eyeHeight} /><ellipse cx="94" cy="91" rx="3.5" ry={eyeHeight} /></g>
          <path data-fox-brows="" d={eyebrows} fill="none" stroke="#967264" strokeWidth="1.6" />
          <ellipse cx="75.5" cy="100" rx="3.4" ry="2.1" fill="#58433e" stroke="none" />
          <path data-fox-mouth="" d={mouth} fill="none" stroke="#756052" strokeWidth="1.7" />
        </g>
        <g data-fox-sweat="" opacity={sweat} fill="#c5dce1" stroke="#89a8af" strokeWidth="1.2">
          <path d="M111 68q-8 10-2 13c7 2 8-5 2-13Z" />
          <path d="M34 80q-6 8-2 10c5 2 7-4 2-10Z" />
        </g>
      </g>
    </g>
  )
}

export function QuicksandArtwork() {
  return (
    <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
      <g className="mascot-sparkle"><path d="M25 54q3 11 14 14-11 3-14 14-2-11-14-14 12-3 14-14Z" /><circle cx="62" cy="48" r="4" /><circle cx="189" cy="86" r="3" /></g>
      <g className="mascot-character">
        <path d="M0 192q66-30 126-16t84 6v36H0Z" fill="#d6dfc2" />
        <path d="M27 197q-2-13 38-17 61-9 110 10 31 12-7 22-75 13-119 0-20-6-22-15Z" fill="#e9d0a8" stroke="#c6ad86" strokeWidth="1.5" />
        <g transform="translate(61 55) scale(.79)"><WoodlandFox snapshot={{ ...startingQuicksand(), walk: 1 }} /></g>
        <path d="M55 196q18-7 31-4m51 5q18-2 29-8m-63 17q13 2 26-1" fill="none" stroke="#b6a382" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}
