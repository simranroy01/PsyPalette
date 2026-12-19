"use client"

import { useEffect, useLayoutEffect, useReducer, useRef, type CSSProperties, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { tugContent } from "@/lib/act-metaphor-data"
import { Frog, Grass, Monster, Stone } from "./illustrations"
import { Metaphor, MetaphorControls } from "./metaphor"
import styles from "./metaphors.module.css"

type TugState = {
  phase: "holding" | "dropped" | "watered"
  pull: "idle" | "held" | "toggle"
  paused: boolean
  effort: number
  hasPulled: boolean
}
type TugAction =
  | { type: "hold" | "release" | "toggle" | "stop" | "step" | "pause" | "drop" | "water" }

const initialState: TugState = { phase: "holding", pull: "idle", paused: false, effort: 0, hasPulled: false }
const effortLimit = 10

function tugReducer(state: TugState, { type }: TugAction): TugState {
  switch (type) {
    case "hold": return state.phase === "holding" && !state.paused ? { ...state, pull: "held", hasPulled: true } : state
    case "release": return state.pull === "held" ? { ...state, pull: "idle" } : state
    case "toggle": return state.phase === "holding" && !state.paused
      ? { ...state, pull: state.pull === "toggle" ? "idle" : "toggle", hasPulled: true } : state
    case "stop": return state.pull === "idle" ? state : { ...state, pull: "idle" }
    case "step": return state.pull !== "idle" && !state.paused && state.effort < effortLimit
      ? { ...state, effort: state.effort + 1 } : state
    case "pause": return { ...state, paused: !state.paused, pull: "idle" }
    case "drop": return state.phase === "holding" ? { ...state, phase: "dropped", pull: "idle" } : state
    case "water": return state.phase === "dropped" ? { ...state, phase: "watered" } : state
  }
}

type Grip = { x: number; y: number }
const floorRope: [Grip, Grip] = [{ x: 326, y: 273 }, { x: 550, y: 276 }]

function TugScene({ state = initialState, actions, flowerAction, narration }: { state?: TugState; actions?: ReactNode; flowerAction?: ReactNode; narration?: string }) {
  const active = state.pull !== "idle"
  const dropped = state.phase !== "holding"
  const tired = !dropped && state.effort >= 6
  const watered = state.phase === "watered"
  const canvas = useRef<SVGSVGElement>(null)
  const frogGrip = useRef<SVGCircleElement>(null)
  const monsterGrip = useRef<SVGCircleElement>(null)
  const ropeBase = useRef<SVGPathElement>(null)
  const ropeTwist = useRef<SVGPathElement>(null)
  const lastGrips = useRef<[Grip, Grip]>([{ x: 313, y: 208 }, { x: 546, y: 208 }])

  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const started = performance.now()
    const releaseFrom = lastGrips.current
    let frame = 0

    function draw(now: number) {
      const screen = canvas.current?.getScreenCTM()
      if (!screen) return
      const snap = reduced.matches || state.paused
      const elapsed = now - started
      const progress = snap ? 1 : Math.min(1, elapsed / 550)
      const eased = 1 - (1 - progress) ** 3

      if (!dropped) {
        const left = frogGrip.current?.getScreenCTM()
        const right = monsterGrip.current?.getScreenCTM()
        if (left && right) {
          const inverse = screen.inverse()
          lastGrips.current = [
            new DOMPoint(135, 79).matrixTransform(left).matrixTransform(inverse),
            new DOMPoint(-4, 80).matrixTransform(right).matrixTransform(inverse),
          ]
        }
      }
      const [left, right] = dropped ? releaseFrom.map((point, index) => ({
        x: point.x + (floorRope[index].x - point.x) * eased,
        y: point.y + (floorRope[index].y - point.y) * eased,
      })) : lastGrips.current
      if (dropped) lastGrips.current = [left, right]
      const span = right.x - left.x
      const sag = dropped ? 25 * eased : active ? 2 : 12
      const rope = `M ${left.x} ${left.y} C ${left.x + span / 3} ${left.y + sag} ${right.x - span / 3} ${right.y + (dropped ? -sag * .55 : sag)} ${right.x} ${right.y}`
      ropeBase.current?.setAttribute("d", rope)
      ropeTwist.current?.setAttribute("d", rope)
      if (!snap && ((!dropped && active) || progress < 1)) frame = requestAnimationFrame(draw)
    }

    draw(started)
    return () => cancelAnimationFrame(frame)
  }, [active, dropped, state.effort, state.paused])

  const pose = watered ? "watering" : dropped ? "relaxed" : active ? tired ? "tired pulling" : "pulling" : tired ? "resting by the rope" : "holding the rope"
  return (
    <div className={styles.tugStage} data-pulling={active} data-dropped={dropped} data-paused={state.paused}
      style={{ "--effort": active ? state.effort : 0 } as CSSProperties}>
      {narration && <p role="status" className={styles.sceneNarration}><span key={narration}>{narration}</span></p>}
      <div className={styles.tugPicture}>
      <svg ref={canvas} viewBox="0 0 800 340" className={styles.landscape} role="img"
        aria-label={`The frog is ${pose}. The monster is still here.`}>
        <rect width="800" height="340" fill="#eff2e5" />
        <circle cx="656" cy="87" r="43" fill="#f7edcf" />
        <path fill="#fffdf7" d="M60 83q2-14 22-15 15-24 38 0 22-3 28 15ZM315 56q1-12 17-14 14-18 32 1 19-2 25 13Z" />
        <path fill="#d8e4ce" d="M0 169c156-110 224-62 370-22 152-110 269-31 430-8v201H0Z" />
        <path fill="#e7edda" d="M0 213c163-31 218-26 359-9 181 21 279-44 441-8v144H0Z" />
        <path fill="#f5e7dc" d="M0 294c145-58 275-33 441-30 152 2 226-16 359 12v64H0Z" />
        <Grass x={78} y={192} flower /><Grass x={752} y={191} flower /><Grass x={505} y={170} />
        <Grass x={45} y={315} /><Grass x={760} y={318} /><Stone x={401} y={280} size={.85} />
        <Stone x={430} y={292} size={.55} /><Stone x={715} y={260} />
        <g transform="translate(112 278) scale(1.25)">
          <Grass x={0} y={0} flower />
          {watered && <g fill="#e8ae9e" className={styles.flowerBloom}><circle cx="-13" cy="-19" r="6" /><circle cx="16" cy="-24" r="7" /></g>}
        </g>
        <g fill="none" strokeLinecap="round">
          <path ref={ropeBase} d="M 313 208 Q 430 220 546 208" stroke="#957556" strokeWidth="7" />
          <path ref={ropeTwist} className={styles.ropeTwist} d="M 313 208 Q 430 220 546 208" stroke="#d7b88c" strokeWidth="2" strokeDasharray="3 8" />
        </g>
        <g transform="translate(178 129)">
          <g className={styles.frogPose}>
            <g className={styles.frogHeave}><Frog tired={tired}>
              {!dropped && <g><path fill="#c9d9b0" d="M98 82c15-9 40-12 43-4s-26 17-38 15Z" />
                <circle ref={frogGrip} cx="135" cy="79" r="5" fill="#c9d9b0" /></g>}
              {tired && <path fill="#b3d9e5" stroke="none" d="M101 45c-2 4-8 9-7 14 1 6 10 6 11-1 0-4-2-8-4-13Z" />}
              {watered && <g className={styles.wateringCan} transform="translate(-5 98) scale(-1 1)">
                <path fill="#bad3e0" stroke="#6b8c9c" d="M0-6q-22-16-22 1 0 14 21 7M0-15h34l-3 28H5Zm34 15 14-10 4 5-17 15" />
                <path className={styles.droplets} stroke="#6b98ac" d="m51 2 5 5m-1 0 6 7m-11-3 4 7" />
              </g>}
            </Frog></g>
          </g>
        </g>
        <g transform="translate(550 128)">
          <g className={styles.monsterPose}>
            <g className={styles.monsterHeave}><Monster braced={active}>
              {!dropped && <circle ref={monsterGrip} cx="-4" cy="80" r="5" fill="#a9ac8c" />}
              <path fill="#a9ac8c" d={dropped ? "M21 86C0 97 8 110 25 105l12-10Z" : "M20 81C8 70-4 71-7 79c-2 9 18 15 29 14Z"} />
            </Monster></g>
          </g>
        </g>
      </svg>
      {flowerAction && <div className={styles.flowerAction}>{flowerAction}</div>}
      </div>
      {actions && <div className={styles.sceneActions}>{actions}</div>}
    </div>
  )
}

function TugExercise({ restart, finish }: { restart: () => void; finish: () => void }) {
  const [state, dispatch] = useReducer(tugReducer, initialState)
  const advancing = state.pull !== "idle" && !state.paused && state.effort < effortLimit

  useEffect(() => {
    if (!advancing) return
    const timer = window.setInterval(() => dispatch({ type: "step" }), 330)
    return () => window.clearInterval(timer)
  }, [advancing])

  useEffect(() => {
    const stop = () => dispatch({ type: "stop" })
    window.addEventListener("blur", stop)
    document.addEventListener("visibilitychange", stop)
    return () => {
      window.removeEventListener("blur", stop)
      document.removeEventListener("visibilitychange", stop)
    }
  }, [])

  const holding = state.phase === "holding"
  const canPull = holding && !state.paused
  const narration = state.phase === "watered" ? tugContent.demo.meaning
    : !holding ? tugContent.afterDrop
    : state.paused ? "Animation paused. You can still choose to drop the rope."
    : state.pull === "idle" ? tugContent.during
    : state.effort >= 6 ? `The frog is getting tired. ${tugContent.pulling}` : tugContent.pulling

  return (
    <>
      <TugScene state={state} narration={narration} flowerAction={state.phase === "dropped" &&
        <Button type="button" variant="secondary" onClick={() => dispatch({ type: "water" })}>{tugContent.demo.action}</Button>}
        actions={<>
      {holding && <div className={styles.tugChoices}>
      <div className={styles.pullChoices}>
        <Button type="button" className={styles.hold} variant="outline" disabled={!canPull}
          aria-pressed={state.pull === "held"}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            dispatch({ type: "hold" })
          }}
          onPointerUp={() => dispatch({ type: "release" })}
          onPointerCancel={() => dispatch({ type: "release" })}
          onLostPointerCapture={() => dispatch({ type: "release" })}
          onBlur={() => dispatch({ type: "release" })}
          onKeyDown={(event) => {
            if (event.key !== " " && event.key !== "Enter") return
            event.preventDefault()
            if (!event.repeat) dispatch({ type: "hold" })
          }}
          onKeyUp={(event) => {
            if (event.key !== " " && event.key !== "Enter") return
            event.preventDefault()
            dispatch({ type: "release" })
          }}>Hold to pull the rope</Button>
        <Button type="button" variant="outline" disabled={!canPull} aria-pressed={state.pull === "toggle"}
          onClick={() => dispatch({ type: "toggle" })}>{state.pull === "toggle" ? "Stop pulling" : "Pull without holding"}</Button>
      </div>
        <Button type="button" variant="secondary" className={styles.dropChoice}
          data-prompt={state.hasPulled && !state.paused} onClick={() => dispatch({ type: "drop" })}>Drop the rope</Button>
      </div>}
      <MetaphorControls paused={state.paused} togglePause={() => dispatch({ type: "pause" })} restart={restart} finish={finish} />
      </>} />
    </>
  )
}

export function TugOfWar() {
  return <Metaphor id="tug-of-war-with-a-monster" title={tugContent.title} introduction={tugContent.introduction}
    takeaway={tugContent.takeaway} preview={<TugScene />} completedPreview={<TugScene state={{ ...initialState, phase: "dropped", paused: true }} />}>
    {(controls) => <TugExercise {...controls} />}
  </Metaphor>
}
