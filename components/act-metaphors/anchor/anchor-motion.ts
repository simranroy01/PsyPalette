export type AnchorStage = "opening" | "acknowledge" | "connect" | "engage"

export const depths: Record<AnchorStage, number> = { opening: 0, acknowledge: .3, connect: .65, engage: 1 }

export type RabbitPose = {
  headX: number; headY: number; headAngle: number; gazeX: number; gazeY: number
  bodyY: number; paws: number; ears: number; bird: number
}

export const poses: Record<AnchorStage, RabbitPose> = {
  opening: { headX: 0, headY: 0, headAngle: -2, gazeX: -2, gazeY: 1, bodyY: 0, paws: 0, ears: 0, bird: 0 },
  acknowledge: { headX: -3, headY: 0, headAngle: -10, gazeX: -5, gazeY: 2, bodyY: 0, paws: 4, ears: -4, bird: 0 },
  connect: { headX: 0, headY: 7, headAngle: 4, gazeX: 0, gazeY: 5, bodyY: 4, paws: 26, ears: 4, bird: 0 },
  engage: { headX: 3, headY: -7, headAngle: 6, gazeX: 5, gazeY: -4, bodyY: -2, paws: 10, ears: -2, bird: 1 },
}

export type OceanSnapshot = { progress: number; elapsed: number; pose: RabbitPose; birdTravel: number }

export function startingSnapshot(stage: AnchorStage): OceanSnapshot {
  return { progress: depths[stage], elapsed: 0, pose: { ...poses[stage] }, birdTravel: stage === "engage" ? 1 : 0 }
}

export function movePose(current: RabbitPose, target: RabbitPose, blend: number) {
  for (const key of Object.keys(target) as (keyof RabbitPose)[]) {
    const difference = target[key] - current[key]
    current[key] = Math.abs(difference) < .015 ? target[key] : current[key] + difference * blend
  }
}

export function rabbitTransforms(pose: RabbitPose, elapsed = 0, ambient = false, opening = false) {
  const sway = ambient ? Math.sin(elapsed * 1.35) * 2 : 0
  const scan = ambient && opening ? Math.sin(elapsed * 1.1) * 3 : 0
  return {
    body: `translate(0 ${pose.bodyY})`,
    head: `translate(${pose.headX} ${pose.headY + pose.bodyY - 8}) rotate(${pose.headAngle + scan * .6} 74 121)`,
    gaze: `translate(${pose.gazeX + scan} ${pose.gazeY})`,
    leftEar: `rotate(${pose.ears + sway} 53 63)`,
    rightEar: `rotate(${-pose.ears + sway * .7} 96 63)`,
    leftPaw: `translate(0 ${pose.bodyY}) rotate(${-pose.paws} 53 117)`,
    rightPaw: `translate(0 ${pose.bodyY}) rotate(${pose.paws} 97 117)`,
  }
}
