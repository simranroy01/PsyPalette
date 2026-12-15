"use client"

import { useEffect, useReducer, type CSSProperties } from "react"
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
}
type TugAction =
  | { type: "hold" | "release" | "toggle" | "stop" | "step" | "pause" | "drop" | "water" }

const initialState: TugState = { phase: "holding", pull: "idle", paused: false, effort: 0 }
const effortLimit = 10

function tugReducer(state: TugState, { type }: TugAction): TugState {
  switch (type) {
    case "hold": return state.phase === "holding" && !state.paused ? { ...state, pull: "held" } : state
    case "release": return state.pull === "held" ? { ...state, pull: "idle" } : state
    case "toggle": return state.phase === "holding" && !state.paused
      ? { ...state, pull: state.pull === "toggle" ? "idle" : "toggle" } : state
    case "stop": return state.pull === "idle" ? state : { ...state, pull: "idle" }
    case "step": return state.pull !== "idle" && !state.paused && state.effort < effortLimit
      ? { ...state, effort: state.effort + 1 } : state
    case "pause": return { ...state, paused: !state.paused, pull: "idle" }
    case "drop": return state.phase === "holding" ? { ...state, phase: "dropped", pull: "idle" } : state
    case "water": return state.phase === "dropped" ? { ...state, phase: "watered" } : state
  }
}

function TugScene({ state = initialState }: { state?: TugState }) {
  const active = state.pull !== "idle"
  const dropped = state.phase !== "holding"
  const tired = !dropped && state.effort >= 6
  const watered = state.phase === "watered"
  const rope = dropped ? "M 326 273 C 402 300 482 261 550 276" : active
    ? "M 310 208 C 381 204 479 204 563 208" : "M 315 208 C 396 214 478 214 552 208"
  const pose = watered ? "watering" : dropped ? "relaxed" : active ? tired ? "tired pulling" : "pulling" : tired ? "resting by the rope" : "holding the rope"
  return (
    <div className={styles.tugStage} data-pulling={active} data-dropped={dropped} data-paused={state.paused}
      style={{ "--effort": active ? state.effort : 0 } as CSSProperties}>
      <svg viewBox="0 0 800 340" className={styles.landscape} role="img"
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
        <path className={styles.rope} d={rope} fill="none" stroke="#957556" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(178 129)">
          <g className={styles.frogPose}>
            <Frog>
              {tired && <path d="m27 42 7 5m53 0 7-5" stroke="#61775b" fill="none" />}
              {!dropped && <path fill="#c9d9b0" d="M98 82c15-9 40-12 43-4s-26 17-38 15Z" />}
              {watered && <g className={styles.wateringCan} transform="translate(-5 98) scale(-1 1)">
                <path fill="#bad3e0" stroke="#6b8c9c" d="M0-6q-22-16-22 1 0 14 21 7M0-15h34l-3 28H5Zm34 15 14-10 4 5-17 15" />
                <path className={styles.droplets} stroke="#6b98ac" d="m51 2 5 5m-1 0 6 7m-11-3 4 7" />
              </g>}
            </Frog>
          </g>
        </g>
        <g transform="translate(550 128)">
          <g className={styles.monsterPose}>
            <Monster tired={tired && active}>
              <path fill="#edd4bd" d={dropped ? "M21 86C0 97 8 110 25 105l12-10Z" : "M20 81C8 70-4 71-7 79c-2 9 18 15 29 14Z"} />
            </Monster>
          </g>
        </g>
      </svg>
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

  return (
    <>
      <TugScene state={state} />
      <div className={styles.controls}>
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
        <Button type="button" disabled={!holding} onClick={() => dispatch({ type: "drop" })}>Drop the rope</Button>
        {!holding && <Button type="button" variant="secondary" disabled={state.phase === "watered"}
          onClick={() => dispatch({ type: "water" })}>{tugContent.demo.action}</Button>}
      </div>
      <p role="status" className={styles.caption}>
        {state.phase === "watered" ? tugContent.demo.feedback : !holding ? "The rope is slack. The monster is still here." :
          state.paused ? "Animation paused." : state.pull === "idle" ? "You can drop the rope at any time." :
            state.effort >= 6 ? "The rope is taut and the frog is getting tired." : "Both characters are pulling."}
      </p>
      <MetaphorControls paused={state.paused} togglePause={() => dispatch({ type: "pause" })} restart={restart} finish={finish} />
    </>
  )
}

export function TugOfWar() {
  return <Metaphor id="tug-of-war-with-a-monster" title={tugContent.title} introduction={tugContent.introduction}
    preview={<TugScene />} completedPreview={<TugScene state={{ ...initialState, phase: "dropped" }} />}>
    {(controls) => <TugExercise {...controls} />}
  </Metaphor>
}
