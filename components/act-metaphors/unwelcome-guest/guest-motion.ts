export type GuestChoice = "observe" | "keep" | "allow"

const party = { x: 363, y: 389 }
const entrance = { x: 517, y: 367 }
const besideEntrance = { x: 485, y: 382 }
const outside = { x: 637, y: 320 }
const cushion = { x: 565, y: 420 }

export const arrivalTime = 5.5

export type GuestStory = {
  time: number
  host: { x: number; y: number; walking: boolean }
  guest: { x: number; y: number; walking: boolean }
  door: number
}

export function initialGuestStory(): GuestStory {
  return { time: 0, host: { ...party, walking: false }, guest: { ...outside, walking: false }, door: 0 }
}

export function staticGuestStory(choice: GuestChoice): GuestStory {
  return {
    time: arrivalTime + 5,
    host: { ...(choice === "allow" ? party : entrance), walking: false },
    guest: { ...(choice === "allow" ? cushion : outside), walking: false },
    door: choice === "allow" ? 1 : .83,
  }
}

function move(point: GuestStory["host"], target: { x: number; y: number }, distance: number) {
  const dx = target.x - point.x
  const dy = target.y - point.y
  const length = Math.hypot(dx, dy)
  const fraction = length > 0 ? Math.min(1, distance / length) : 1
  return { x: point.x + dx * fraction, y: point.y + dy * fraction, walking: fraction < 1 }
}

export function advanceGuestStory(story: GuestStory, choice: GuestChoice, delta: number): GuestStory {
  const time = story.time + delta
  const opening = time < arrivalTime
  const wantsInside = !opening && choice === "allow"
  const guestInside = Math.hypot(story.guest.x - cushion.x, story.guest.y - cushion.y) < 1
  const guestOutside = Math.hypot(story.guest.x - outside.x, story.guest.y - outside.y) < 1
  const hostTarget = time < 3.2 || (wantsInside && guestInside) ? party : wantsInside ? besideEntrance : entrance
  const host = move(story.host, hostTarget, delta * 112)
  const atEntrance = Math.hypot(host.x - entrance.x, host.y - entrance.y) < 2
  const standingAside = Math.hypot(host.x - besideEntrance.x, host.y - besideEntrance.y) < 2
  const doorTarget = time < 4.7 ? 0 : wantsInside || !guestOutside ? 1 : .83
  const door = story.door + Math.sign(doorTarget - story.door) * Math.min(Math.abs(doorTarget - story.door), delta * 1.7)
  // The host reaches the doorway and opens it before the unexpected guest changes location.
  const canMoveGuest = !opening && door > .78 && (wantsInside ? standingAside || guestInside : atEntrance)
  const guest = canMoveGuest ? move(story.guest, wantsInside ? cushion : outside, delta * 90) : { ...story.guest, walking: false }

  return { time, host, guest, door }
}
