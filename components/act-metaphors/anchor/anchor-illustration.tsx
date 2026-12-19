import { poses, rabbitTransforms, type RabbitPose } from "./anchor-motion"

export function BoatAndRabbit({ pose = poses.engage }: { pose?: RabbitPose }) {
  const transform = rabbitTransforms(pose)
  return (
    <g stroke="#ac9581" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 142q55-13 315-1l-12 21H38Z" fill="#d6b994" />
      <path d="M79 140h195l-8 9H84Z" fill="#f7edcf" stroke="#b49b80" />
      <g transform="translate(104 -4) scale(1.06)" strokeWidth="1.8">
        <g data-rabbit-part="body" transform={transform.body}>
          <path d="M57 107c-21 10-29 28-21 48 8 13 66 13 76-1 8-20-1-38-23-47Z" fill="#f5ead9" />
          <path d="M59 124q16-8 32 0 10 19-16 24-26-5-16-24Z" fill="#f9f0e2" stroke="none" />
        </g>
      </g>
      <path d="M12 144q156 13 328 0c-13 37-43 52-94 57H101c-44-1-76-16-89-57Z" fill="#dfbc98" />
      <path d="M31 171q137 17 289 0m-267 15q123 13 242 0" fill="none" stroke="#c49f80" strokeWidth="2.1" />
      <path d="M12 143q151 13 328 0l-3 10q-168 14-320 0Z" fill="#f4dfb9" stroke="#ad9277" />
      <g transform="translate(104 -4) scale(1.06)" strokeWidth="1.8">
        <g data-rabbit-part="leftPaw" transform={transform.leftPaw} fill="#f5ead9">
          <path d="M53 117c-10 3-14 12-9 22 4 8 14 10 20 3 5-6 0-12-6-14" />
        </g>
        <g data-rabbit-part="rightPaw" transform={transform.rightPaw} fill="#f5ead9">
          <path d="M97 117c10 3 14 12 9 22-4 8-14 10-20 3-5-6 0-12 6-14" />
        </g>
        <g data-rabbit-part="head" transform={transform.head}>
          <g data-rabbit-part="leftEar" transform={transform.leftEar}>
            <path d="M44 69C33 57 27 30 32 15c4-12 13-12 21 0 7 10 11 25 12 37l3 12Z" fill="#f9f0e2" />
            <path d="M48 53c-9-9-14-36-8-38 5-3 15 16 16 36Z" fill="#ebc7b8" stroke="none" />
          </g>
          <g data-rabbit-part="rightEar" transform={transform.rightEar}>
            <path d="M81 64c1-20 5-43 11-52 8-11 18-8 20 6 4 15-1 37-12 51Z" fill="#f9f0e2" />
            <path d="M90 51c2-16 8-36 14-35 6 1 1 27-6 37Z" fill="#ebc7b8" stroke="none" />
          </g>
          <path d="M44 66c8-8 20-12 30-12 16 0 28 5 38 18 7 9 9 15 9 25 0 21-18 34-47 34S25 116 25 96c0-13 7-24 19-30Z" fill="#f9f0e2" />
          <g fill="#e8b5af" stroke="none"><ellipse cx="44" cy="101" rx="7" ry="4" /><ellipse cx="107" cy="101" rx="7" ry="4" /></g>
          <g data-rabbit-part="gaze" transform={transform.gaze}>
            <g data-anchor-eyes="" fill="#5e4f44" stroke="none"><ellipse cx="57" cy="91" rx="3.4" ry="4.7" /><ellipse cx="94" cy="91" rx="3.4" ry="4.7" /></g>
            <ellipse cx="75.5" cy="99" rx="3" ry="1.9" fill="#b77f73" stroke="none" />
            <path d="M75.5 101q-3 4-7 2m7-2q3 4 7 2" fill="none" stroke="#5e4f44" />
          </g>
        </g>
      </g>
      <path d="M322 144q-8-11-15-4c-5 5 4 9 11 8" fill="none" stroke="#927c68" strokeWidth="3" />
      <circle cx="326" cy="144" r="4" fill="#e3d3b3" stroke="#927c68" strokeWidth="2" />
    </g>
  )
}

export function AnchorShape() {
  return (
    <g stroke="#6e8889" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4 6h8v30c7-1 13-5 15-12l-7 3 10-12 10 15-8-2C21 41 10 48 0 48S-21 41-24 28l-8 2 10-15 10 12-7-3c2 7 8 11 15 12Z" fill="#9cb7b9" />
      <rect x="-17" y="14" width="34" height="7" rx="3.5" fill="#bcd0d1" />
      <circle r="7" fill="none" strokeWidth="4.3" />
      <path d="M-1 24v11" stroke="#d9e5e2" strokeWidth="2" />
    </g>
  )
}

export function AnchorBird() {
  return (
    <g stroke="#a58e80" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-14 0q-9-8-15-5-3 3 4 8-6 3-1 6 7 2 14-3Z" fill="#c2d4db" />
      <g transform="translate(-2 -2)">
        <g data-bird-wing="far">
          <path d="M0 0c-7-13-17-15-18-8-1 5 5 12 13 14Q0 6 0 0Z" fill="#b9ccd3" />
        </g>
      </g>
      <g data-bird-feet="" fill="none" stroke="#b39a70" strokeWidth="1.6" opacity="0">
        <path d="M-7 9v7m0 0-4 1m4-1 3 1M4 9v6m0 0-3 2m3-2 4 1" />
      </g>
      <path d="M-20 1c-1-9 8-15 18-13 12 1 20 8 18 16-2 9-12 12-22 10-9-2-14-6-14-13Z" fill="#d1e0e4" />
      <path d="M-12 8q9 7 22 1c-4 5-12 6-19 4Z" fill="#f1f0e2" stroke="none" />
      <g transform="translate(0 -1)">
        <g data-bird-wing="near">
          <path d="M0 0c-8-8-18-10-20-4-2 6 7 14 15 12C0 7 3 3 0 0Z" fill="#b4cbd3" />
        </g>
      </g>
      <circle cx="15" cy="-9" r="11" fill="#dce7e8" />
      <path d="M25-10q5 0 8 4l-8 2Z" fill="#e6c798" />
      <circle cx="18" cy="-10" r="2.1" fill="#5e4f44" stroke="none" />
      <ellipse cx="17" cy="-3" rx="3.5" ry="1.9" fill="#e8b5af" stroke="none" />
    </g>
  )
}

export function AnchorArtwork() {
  return (
    <svg className="palette-mascot activity-portrait act-card-art anchor-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
      <g className="mascot-sparkle"><path d="M28 65q3 11 14 14-11 3-14 14-3-11-14-14 11-3 14-14Z" /><circle cx="65" cy="45" r="4" /><circle cx="184" cy="85" r="3" /></g>
      <path d="M0 163q51-16 105 1t105-4v58H0Z" fill="#bcd5e1" />
      <g className="mascot-character">
        <g transform="translate(9 65) scale(.51)"><BoatAndRabbit /></g>
        <path d="M0 176q53-8 103 4t107-5v43H0Z" fill="#d2e5e9" opacity=".6" />
        <path d="M175 138q12 20 6 39" stroke="#a39276" strokeWidth="2" fill="none" />
        <g transform="translate(181 177) scale(.6)"><AnchorShape /></g>
      </g>
      <path d="M20 195q21-3 36 0m43 12q17-3 35-2" stroke="#f4f8f5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
