export type QuicksandResponse = "observe" | "struggle" | "stop"

export type QuicksandSnapshot = { walk: number; elapsed: number; effort: number }

export function startingQuicksand(): QuicksandSnapshot {
  return { walk: 0, elapsed: 0, effort: 0 }
}

export function foxPose({ walk, elapsed, effort }: QuicksandSnapshot, moving: boolean) {
  const travel = walk * walk * (3 - 2 * walk)
  const gait = moving ? Math.sin(Math.PI * walk) ** .45 * Math.sin(elapsed * 8) : 0
  const restless = moving ? effort * Math.sin(elapsed * 5.5) : 0
  const arrival = Math.max(0, (walk - .75) / .25)
  const concern = arrival * .25 + effort * .75
  const sway = moving ? Math.sin(elapsed * 1.5) : 0
  const leftArm = -effort * 12 - restless * 11 - gait * 9
  const rightArm = effort * 12 - restless * 11 + gait * 9

  return {
    position: `translate(${67 + 288 * travel} ${161 - Math.abs(gait) * 4 + 1.8 * restless}) scale(1.18)`,
    parts: {
      tail: `rotate(${gait * 7 + sway * 4 + restless * 6} 45 121)`,
      leftLeg: `rotate(${gait * 16} 55 143)`,
      rightLeg: `rotate(${-gait * 16} 96 143)`,
      leftArm: `rotate(${leftArm} 51 120)`,
      rightArm: `rotate(${rightArm} 101 120)`,
      head: `rotate(${arrival * 3 + restless * 2 + gait * 2} 75 111)`,
      leftEar: `rotate(${sway * 1.6 + gait * 2} 47 62)`,
      rightEar: `rotate(${sway * 1.3 - gait * 2} 104 62)`,
      gaze: `translate(${4 * (1 - arrival)} ${arrival * 2.4 + effort * .8})`,
    },
    eyebrows: `M49 ${79 + concern * 3}l13 ${-concern * 4}m27 ${-concern} 13 ${concern * 4}`,
    mouth: `M69 105q7 ${2.5 - concern * 6} 14 0`,
    ripples: effort,
  }
}
