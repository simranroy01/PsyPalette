"use client"

import Image from "next/image"
import { useEffect, useId, useReducer, useRef, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import { Illustration, type IllustrationTone } from "@/components/ui/illustration"
import type { SortingArtwork, SortingExercise, SortingItem } from "@/lib/sorting-data"
import { canFinish, createSortingState, reduceSorting } from "@/lib/sorting-engine"
import { usePointerSorting } from "./use-pointer-sorting"
import styles from "./sorting-studio.module.css"

const originalCollection = "original-collection"

type TrayProps = {
  id: string
  title: string
  count: number
  capacity?: number
  tone: IllustrationTone
  artwork?: SortingArtwork
  active: boolean
  canPlace: boolean
  onPlace: () => void
  children: ReactNode
}

function SortingTray({ id, title, count, capacity, tone, artwork, active, canPlace, onPlace, children }: TrayProps) {
  const heading = useId()
  return (
    <Illustration tone={tone} className={styles.tray} data-sort-zone={id} data-active={active}>
      <section aria-labelledby={heading}>
        <div className={styles.trayHeader}>
          {artwork && <Image {...artwork} alt="" sizes="56px" />}
          <div>
            <h3 id={heading}>{title}</h3>
            <p>{capacity === undefined ? `${count} ${count === 1 ? "piece" : "pieces"}` : `${count} / ${capacity} pieces`}</p>
          </div>
        </div>
        <ul className={styles.pieces}>{children}</ul>
        <Button type="button" variant="outline" className={styles.destination} disabled={!canPlace} onClick={onPlace}>
          {id === originalCollection ? "Return to collection" : `Place in ${title}`}
        </Button>
      </section>
    </Illustration>
  )
}

type SortingBoardProps = { exercise: SortingExercise; onChooseExercise: () => void }

export function SortingBoard({ exercise, onChooseExercise }: SortingBoardProps) {
  const descriptionPrefix = useId()
  const [state, dispatch] = useReducer((previous, action: Parameters<typeof reduceSorting>[2]) =>
    reduceSorting(exercise, previous, action), undefined, createSortingState)
  const heading = useRef<HTMLHeadingElement>(null)
  const completionHeading = useRef<HTMLHeadingElement>(null)
  const { boardRef, drag, start, move, end, shouldSelect } = usePointerSorting((itemId, target) => {
    if (target === undefined) {
      dispatch({ type: "cancel-drop" })
      return
    }
    dispatch({ type: "place", itemId, destination: target === originalCollection ? null : target })
  }, (itemId) => dispatch({ type: "select", itemId }))

  useEffect(() => {
    if (state.finished) completionHeading.current?.focus()
    else heading.current?.focus()
  }, [state.finished])

  useEffect(() => {
    if (state.focusItem) {
      boardRef.current?.querySelector<HTMLButtonElement>(`[data-sort-item="${CSS.escape(state.focusItem)}"]`)?.focus({ preventScroll: true })
    }
  }, [boardRef, state.focusItem, state.placements])

  const ready = canFinish(exercise, state.placements)
  const collection = exercise.items.filter((item) => !state.placements.has(item.id))
  const preview = drag && exercise.items.find((item) => item.id === drag.itemId)
  const open = exercise.completion.mode === "open"
  const goal = exercise.completion
  const finishedHint = ready ? "Finish when you’re ready."
    : goal.mode === "open" ? `Place at least ${goal.minimumPlaced} ${goal.minimumPlaced === 1 ? "piece" : "pieces"} to finish.`
    : goal.mode === "all-placed" ? "Place all pieces in any collection to finish."
    : "Arrange the pieces into their corresponding collections to finish."

  function selectDestination(destination: string | null) {
    if (state.selected) dispatch({ type: "place", itemId: state.selected, destination })
  }

  function tile(item: SortingItem) {
    const descriptionId = `${descriptionPrefix}-${item.id}`
    return (
      <li key={item.id}>
        <button
          type="button"
          className={styles.piece}
          aria-label={item.label}
          aria-describedby={descriptionId}
          aria-pressed={state.selected === item.id}
          data-sort-item={item.id}
          data-dragging={drag?.itemId === item.id}
          onPointerDown={(event) => start(event, item.id)}
          onPointerMove={move}
          onPointerUp={(event) => end(event)}
          onPointerCancel={(event) => end(event, true)}
          onLostPointerCapture={(event) => end(event, true)}
          onClick={(event) => {
            if (shouldSelect(event, item.id)) dispatch({ type: "select", itemId: item.id })
          }}
        >
          <Image {...item.artwork} alt="" draggable={false} sizes="72px" />
          <span>{item.label}</span>
          <span id={descriptionId} className="sr-only">{item.description}</span>
        </button>
      </li>
    )
  }

  return (
    <div className={styles.board} ref={boardRef}>
      <div className={styles.boardHeader}>
        <h2 ref={heading} tabIndex={-1}>{exercise.title}</h2>
        <Button type="button" variant="ghost" onClick={onChooseExercise}>Choose another activity</Button>
      </div>

      {state.finished ? (
        <div className={styles.completion}>
          <Image {...exercise.cover} alt="" sizes="220px" />
          <h3 ref={completionHeading} tabIndex={-1}>Collection complete</h3>
          <p>You arranged {state.placements.size} {state.placements.size === 1 ? "piece" : "pieces"} in {exercise.title}.</p>
          <Button type="button" onClick={() => dispatch({ type: "reset" })}>Play again</Button>
        </div>
      ) : (
        <>
          <p className={styles.instructions}>Drag a piece, or select it and choose a destination.{open && " Arrange the colours however you like."}</p>
          <div className={styles.progressRow}>
            <span>{state.placements.size} of {exercise.items.length} placed</span>
            <progress className="studio-progress" aria-label="Pieces placed" value={state.placements.size} max={exercise.items.length} />
          </div>
          <p className={styles.feedback} role="status">{state.message}</p>

          <div className={styles.workspace}>
            <div className={styles.collection}>
              <SortingTray
                id={originalCollection}
                title="Original collection"
                count={collection.length}
                tone="sage"
                active={drag?.target === originalCollection}
                canPlace={state.selected !== null}
                onPlace={() => selectDestination(null)}
              >
                {collection.map(tile)}
              </SortingTray>
            </div>
            <div className={styles.destinations}>
              {exercise.zones.map((zone) => {
                const pieces = exercise.items.filter((item) => state.placements.get(item.id) === zone.id)
                return (
                  <SortingTray
                    key={zone.id}
                    id={zone.id}
                    title={zone.title}
                    tone={zone.tone}
                    artwork={zone.artwork}
                    capacity={zone.capacity}
                    count={pieces.length}
                    active={drag?.target === zone.id}
                    canPlace={state.selected !== null}
                    onPlace={() => selectDestination(zone.id)}
                  >
                    {pieces.map(tile)}
                  </SortingTray>
                )
              })}
            </div>
          </div>

          <div className={styles.actions}>
            <div className={styles.editActions}>
              <Button type="button" variant="outline" disabled={!state.history.length} onClick={() => dispatch({ type: "undo" })}>Undo</Button>
              <Button type="button" variant="ghost" onClick={() => dispatch({ type: "reset" })}>Reset activity</Button>
            </div>
            <Button type="button" disabled={!ready} onClick={() => dispatch({ type: "finish" })}>Finish activity</Button>
          </div>
          <p className={styles.finishHint}>{finishedHint}</p>
        </>
      )}
      {drag && preview && createPortal(
        <div className={styles.dragPreview} style={{ left: drag.point.x, top: drag.point.y }} aria-hidden="true">
          <Image {...preview.artwork} alt="" draggable={false} sizes="72px" />
          <span>{preview.label}</span>
        </div>,
        document.body,
      )}
    </div>
  )
}
