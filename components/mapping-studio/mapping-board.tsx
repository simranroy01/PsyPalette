"use client"

import Image from "next/image"
import { useEffect, useReducer, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { canFinishMap, createMapState, reduceMap, type MapAction } from "@/lib/mapping-engine"
import type { MapExercise } from "@/lib/mapping-model"
import { MapCanvas } from "./map-canvas"
import { MapInspector } from "./map-inspector"
import styles from "./mapping-studio.module.css"

export function MappingBoard({ exercise, onChoose }: { exercise: MapExercise; onChoose: () => void }) {
  const [state, dispatch] = useReducer((previous, action: MapAction) => reduceMap(exercise, previous, action), exercise, createMapState)
  const [canvasVersion, setCanvasVersion] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const completion = useRef<HTMLHeadingElement>(null)
  const { graph, selected } = state

  useEffect(() => {
    if (state.finished) completion.current?.focus()
    else heading.current?.focus()
  }, [state.finished])

  function reset() {
    dispatch({ type: "reset" })
    setCanvasVersion((previous) => previous + 1)
  }

  return (
    <div>
      <div className={styles.boardHeader}>
        <h2 ref={heading} tabIndex={-1}>{exercise.title}</h2>
        <Button type="button" variant="ghost" onClick={onChoose}>Choose map</Button>
      </div>

      {state.finished ? (
        <div className={styles.completion}>
          <Image {...exercise.cover} alt="" sizes="220px" />
          <h3 ref={completion} tabIndex={-1}>Map complete</h3>
          <p>You finished {exercise.title}.</p>
          <Button type="button" onClick={reset}>Start again</Button>
        </div>
      ) : (
        <>
          <p className={styles.instructions}>Select a node to edit or connect it.</p>
          <div className={styles.actions}>
            <Button type="button" variant="outline" disabled={!state.past.length} onClick={() => dispatch({ type: "undo" })}>Undo</Button>
            <Button type="button" variant="outline" disabled={!state.future.length} onClick={() => dispatch({ type: "redo" })}>Redo</Button>
            <Button type="button" variant="ghost" onClick={reset}>Reset map</Button>
            <Button type="button" className={styles.finish} disabled={!canFinishMap(exercise, graph)} onClick={() => dispatch({ type: "finish" })}>
              Finish activity
            </Button>
          </div>
          <p className={styles.status} role="status">{state.message}</p>
          <div className={styles.workspace}>
            <MapCanvas
              key={canvasVersion}
              exercise={exercise}
              graph={graph}
              selected={selected}
              onSelect={(id) => dispatch({ type: "select", id })}
              onMove={(id, position) => dispatch({ type: "move", id, position })}
              onNudge={(id, delta) => dispatch({ type: "nudge", id, delta })}
            />
            <MapInspector graph={graph} collection={exercise.collection}
              selected={graph.nodes.find(({ id }) => id === selected)} dispatch={dispatch} />
          </div>
        </>
      )}
    </div>
  )
}
