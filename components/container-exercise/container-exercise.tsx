"use client"

import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { useConfirmation } from "@/components/ui/confirmation-dialog"
import { containerContent as content, paperColours } from "@/lib/container-content"
import { Metaphor, MetaphorControls } from "@/components/act-metaphors/metaphor"
import { useAccount } from "@/components/account/account-session"
import { JarIllustration } from "./container-illustration"
import { SavedJarPanel, useSavedJar } from "./saved-jars"
import { containerReducer, initialContainer, MAX_SLIPS, MAX_TEXT, paperVisuals, type ContainerOperation, type PaperSlip, type PaperVisual } from "./container-state"
import styles from "./container.module.css"

function ContainerScene({ slips = [], open = true, operation = null, selectedId = null, onSelect, children }: {
  slips?: readonly PaperVisual[]; open?: boolean; operation?: ContainerOperation | null; selectedId?: number | null; onSelect?: (id: number) => void; children?: ReactNode
}) {
  return <div className={styles.scene} data-container-state={open ? "open" : "closed"} data-container-operation={operation?.kind ?? "idle"} data-container-progress={operation?.progress ?? 0}>
    <svg viewBox="0 0 760 510" role={onSelect ? "group" : "img"} aria-label={`${open ? "An open" : "A closed"} glass jar with ${slips.length} paper ${slips.length === 1 ? "slip" : "slips"}.`}>
      <rect width="760" height="510" fill="#fbf5e9" />
      <path d="M0 414Q380 397 760 414V510H0Z" fill="#eee3d1" />
      <path d="M0 416Q380 397 760 416" fill="none" stroke="#e1d6c2" strokeWidth="2" />
      <JarIllustration slips={slips} open={open} operation={operation} selectedId={selectedId} onSelect={onSelect} />
    </svg>
    {children}
  </div>
}

function useDiscardWarning(dirty: boolean) {
  const router = useRouter()
  const { registerLeaveGuard, confirmLeave } = useConfirmation()
  useEffect(() => {
    if (!dirty) return
    const unregister = registerLeaveGuard({ title: "Leave this exercise?", description: "Unsaved changes to your current jar will be discarded. Your saved jar will remain in your account.", confirmLabel: "Leave exercise", destructive: true })
    const beforeNavigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return
      const destination = new URL(link.href, window.location.href)
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return
      event.preventDefault()
      event.stopPropagation()
      void confirmLeave().then((accepted) => {
        if (accepted) router.push(`${destination.pathname}${destination.search}${destination.hash}`)
      })
    }
    document.addEventListener("click", beforeNavigate, true)
    return () => {
      unregister()
      document.removeEventListener("click", beforeNavigate, true)
    }
  }, [dirty, registerLeaveGuard, confirmLeave, router])
}

function ContainerRun({ restart, finish }: { restart: () => void; finish: (scene?: ReactNode) => void }) {
  const [state, dispatch] = useReducer(containerReducer, undefined, initialContainer)
  const { confirm } = useConfirmation()
  const { profile } = useAccount()
  const restore = useCallback((slips: PaperSlip[]) => dispatch({ type: "restore", slips }), [])
  const storage = useSavedJar(profile.id, state.slips, restore)
  const clearSavedState = storage.clearCurrent
  const [writing, setWriting] = useState(false)
  const selected = state.slips.find((slip) => slip.id === state.selectedId)
  const busy = state.operation !== null || storage.pending
  const full = state.slips.length >= MAX_SLIPS
  const dirty = storage.changed || state.draft.length > 0
  const paperColour = paperColours.find((colour) => colour.id === state.colour) ?? paperColours[0]
  const selectionHeading = useRef<HTMLHeadingElement>(null)
  const editor = useRef<HTMLTextAreaElement>(null)
  const previousOperation = useRef<ContainerOperation["kind"] | undefined>(undefined)
  const previousPaper = useRef(false)
  const addButton = useRef<HTMLButtonElement>(null)
  const operationKind = state.operation?.kind
  useDiscardWarning(dirty)

  useLayoutEffect(() => {
    const clear = () => { dispatch({ type: "clear" }); setWriting(false); clearSavedState() }
    window.addEventListener("pagehide", clear)
    return () => window.removeEventListener("pagehide", clear)
  }, [clearSavedState])

  useLayoutEffect(() => {
    if (!operationKind) return
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0
    let last = performance.now()
    function draw(now: number) {
      const elapsed = (now - last) / 1000
      if (elapsed >= 1 / 30) {
        last = now
        dispatch({ type: "tick", elapsed: Math.min(.08, elapsed) })
      }
      request = requestAnimationFrame(draw)
    }
    function sync() {
      cancelAnimationFrame(request)
      if (reducedMotion.matches) dispatch({ type: "complete" })
      else if (!state.paused) {
        last = performance.now()
        request = requestAnimationFrame(draw)
      }
    }
    sync()
    reducedMotion.addEventListener("change", sync)
    return () => {
      cancelAnimationFrame(request)
      reducedMotion.removeEventListener("change", sync)
    }
  }, [operationKind, state.paused])

  useEffect(() => {
    if (state.selectedId !== null) selectionHeading.current?.focus()
    else if (writing) editor.current?.focus()
    else if (!operationKind && (previousPaper.current || previousOperation.current === "return" || previousOperation.current === "add")) addButton.current?.focus()
    previousPaper.current = writing || state.selectedId !== null
    previousOperation.current = operationKind
  }, [state.selectedId, operationKind, writing])

  const status = state.paused && busy ? "Animation paused. Resume to continue." : operationKind === "add" || operationKind === "return" ? "Folding and placing the slip inside." : operationKind === "retrieve" ? "Lifting and unfolding the selected slip." : operationKind === "close" ? "Closing the container." : operationKind === "open" ? "Opening the container." : selected ? "The selected slip is open for reading." : state.open ? `${state.slips.length} ${state.slips.length === 1 ? "slip" : "slips"} in the open container.` : "Your container is closed."

  async function finishRun() {
    if (storage.pending) return
    if (dirty && !await confirm({ title: "Finish this exercise?", description: "Any unsaved changes will be discarded. Your saved jar will remain in your account.", confirmLabel: "Finish exercise", destructive: true })) return
    finish(<div className={styles.finalScene}><ContainerScene open={false} slips={paperVisuals(state.slips)} /></div>)
  }

  return <>
    <div className={styles.exerciseArea}>
      <div className={styles.layout}>
        <ContainerScene slips={paperVisuals(state.slips)} open={state.open} operation={state.operation} selectedId={state.selectedId} onSelect={writing || storage.pending ? undefined : (id) => dispatch({ type: "retrieve", id })}>
          {writing && <div className={styles.paperLayer}>
            <form className={`${styles.paperSheet} ${styles.writeSheet}`} style={{ background: paperColour.value }} onSubmit={(event) => { event.preventDefault(); dispatch({ type: "add" }); setWriting(false) }}>
              <label htmlFor="container-slip-text">{content.writingLabel}</label>
              <textarea ref={editor} id="container-slip-text" value={state.draft} onChange={(event) => dispatch({ type: "draft", text: event.target.value })}
                maxLength={MAX_TEXT} autoComplete="off" spellCheck={false} placeholder={content.writingPlaceholder} aria-describedby="container-demo-privacy" />
              <span className={styles.counter}>{state.draft.length} / {MAX_TEXT}</span>
              <div className={styles.paperActions}>
                <Button type="button" variant="outline" onClick={() => { dispatch({ type: "draft", text: "" }); setWriting(false) }}>Cancel</Button>
                <Button type="submit">Fold and add to jar</Button>
              </div>
            </form>
          </div>}
          {selected && <div className={styles.paperLayer}>
            <section className={`${styles.paperSheet} ${styles.readSheet}`} aria-labelledby="opened-slip-title" style={{ background: paperColours.find((colour) => colour.id === selected.colour)?.value }}>
              <h3 id="opened-slip-title" tabIndex={-1} ref={selectionHeading}>Slip {selected.id}</h3>
              <div className={styles.readPaper} tabIndex={0}>{selected.text || "Blank slip"}</div>
              <div className={styles.paperActions}>
                <Button variant="outline" onClick={async () => {
                  if (await confirm({ title: "Remove this slip?", description: "This slip will be removed from your current jar. Save your changes if you want the removal to be remembered.", confirmLabel: "Remove slip", destructive: true })) dispatch({ type: "remove", id: selected.id })
                }}>Remove slip</Button>
                <Button onClick={() => dispatch({ type: "return" })}>Return to jar</Button>
              </div>
            </section>
          </div>}
        </ContainerScene>
        <section className={styles.panel} aria-label="Write and manage paper slips">
          <h2>{selected ? "Read your slip" : state.open ? "Add a paper slip" : "Container closed"}</h2>
          <p className={styles.status} role="status">{status}</p>
          {selected ? <p>Read the unfolded paper, then choose whether to return it or remove it.</p> : state.open ? <div className={styles.writeForm}>
            <p className={styles.small}>Choose a colour, then open a paper slip to write on it.</p>
            <div className={styles.colours} role="group" aria-label="Paper colour">
              {paperColours.map((colour) => <button key={colour.id} type="button" aria-label={colour.label} aria-pressed={state.colour === colour.id} disabled={busy || full}
                className={styles.swatch} style={{ background: colour.value }} onClick={() => dispatch({ type: "colour", colour: colour.id })}>{state.colour === colour.id && <span aria-hidden="true">✓</span>}</button>)}
            </div>
            <Button ref={addButton} disabled={busy || full || writing} onClick={() => setWriting(true)}>Write on a paper slip</Button>
            {full && <p className={styles.small}>This demo holds up to {MAX_SLIPS} slips. Remove one to add another.</p>}
          </div> : <p>Open the container whenever you feel ready to add, read or remove a slip.</p>}
          <Button variant="outline" disabled={busy || writing || selected !== undefined} onClick={() => dispatch({ type: "lid" })}>{state.open ? "Close container" : "Open container"}</Button>
          <div className={styles.listArea}>
            <h3>Paper slips ({state.slips.length})</h3>
            {state.slips.length ? <><p className={styles.small}>Click an envelope in the jar or select it below to open it.</p><ul className={styles.slipList} aria-label="Paper slips">
              {state.slips.map((slip) => <li key={slip.id}><button type="button" disabled={!state.open || busy || writing || selected !== undefined} onClick={() => dispatch({ type: "retrieve", id: slip.id })}>
                <span className={styles.paperDot} style={{ background: paperColours.find((colour) => colour.id === slip.colour)?.value }} aria-hidden="true" />
                <span>Read slip {slip.id}</span>
              </button></li>)}
            </ul></> : <p className={styles.small}>Your container is empty.</p>}
          </div>
          <div className={styles.privacy} id="container-demo-privacy"><p>{content.demoNotice}</p><p>{content.privacy}</p><p>{content.saving}</p></div>
        </section>
        <SavedJarPanel storage={storage} blocked={busy || writing || selected !== undefined} dirty={dirty} />
      </div>
    </div>
    <MetaphorControls paused={state.paused} togglePause={() => dispatch({ type: "pause" })} restart={restart} finish={finishRun} disabled={storage.pending} />
  </>
}

export function ContainerExercise() {
  return <Metaphor id="container-exercise" title={content.title} category="EMDR" introduction={content.introduction} introNotice={`${content.demoNotice} ${content.privacy}`}
    takeaway={content.takeaway} completionNotice={content.completionNotice} preview={<ContainerScene />} completedPreview={<div className={styles.finalScene}><ContainerScene open={false} /></div>}>
    {(controls) => <ContainerRun {...controls} />}
  </Metaphor>
}
