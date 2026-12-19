export type QuicksandResponse = "observe" | "struggle" | "stop"

export type QuicksandSnapshot = { walk: number; elapsed: number; encounter: number; effort: number; depth: number; settle: number }

export function startingQuicksand(): QuicksandSnapshot {
  return { walk: 0, elapsed: 0, encounter: 0, effort: 0, depth: 0, settle: 0 }
}

export function foxPose({ walk, elapsed, encounter, effort, depth, settle }: QuicksandSnapshot, moving: boolean) {
  const travel = walk * walk * (3 - 2 * walk)
  const gait = moving && walk < 1 ? Math.sin(Math.PI * walk) ** .45 * Math.sin(elapsed * 8) : 0
  const fatigue = depth / 48
  const alarm = Math.min(1, encounter * 3) * (1 - settle)
  const restless = moving ? effort * (1 - fatigue * .48) * Math.sin(elapsed * 8) : 0
  const concern = alarm * .45 + effort * .55
  const sway = moving ? Math.sin(elapsed * 1.5) : 0
  const leftArm = effort * 30 + restless * 28 - gait * 9 + settle * 66
  const rightArm = -effort * 30 + restless * 28 + gait * 9 - settle * 66
  const visibleDepth = depth * (1 - settle) + 24 * settle
  const kick = restless * 35

  return {
    position: `translate(${67 + 288 * travel + restless * 3} ${161 + visibleDepth - Math.abs(gait) * 4 - Math.abs(restless) * 3}) scale(1.18 ${1.18 - settle * .18}) rotate(${-settle * 8} 75 143)`,
    parts: {
      tail: `rotate(${gait * 7 + sway * 4 + restless * 6} 45 121)`,
      leftLeg: `rotate(${gait * 16 + kick + settle * 72} 55 143)`,
      rightLeg: `rotate(${-gait * 16 - kick - settle * 72} 96 143)`,
      leftArm: `translate(0 ${settle * 8}) rotate(${leftArm} 51 120)`,
      rightArm: `translate(0 ${settle * 8}) rotate(${rightArm} 101 120)`,
      head: `rotate(${alarm * 5 + restless * 5 + gait * 2 + fatigue * effort * 5 - settle * 3} 75 111)`,
      leftEar: `rotate(${sway * 1.6 + gait * 2 - effort * 9} 47 62)`,
      rightEar: `rotate(${sway * 1.3 - gait * 2 + effort * 9} 104 62)`,
      gaze: `translate(${4 * (1 - walk)} ${alarm * 2 + effort * .8 - settle * 2})`,
    },
    eyebrows: `M49 ${79 + concern * 3}q6 ${-concern * 8} 13 ${-concern * 5}m27 0q7 ${-concern * 3} 13 ${concern * 5}`,
    mouth: concern > .25 ? `M69 106q7 ${-5 * concern} 14 0q-7 ${Math.max(0, 7 * concern - fatigue * effort * 7)} -14 0Z` : `M69 105q7 ${2.5 - concern * 6} 14 0`,
    eyeHeight: 4.8 + alarm * 2 - fatigue * effort * 4.4,
    sweat: Math.min(1, effort * (fatigue + .4)),
    ripples: effort,
    surface: Math.min(1, encounter * 4) * (1 - settle),
  }
}
