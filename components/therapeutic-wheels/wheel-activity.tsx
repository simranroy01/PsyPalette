"use client"

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SectionHeader } from "@/components/ui/section-header"
import { PaletteMascot } from "@/components/ui/palette-mascot"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { libraryHref, type ActivityCategory } from "@/lib/resource-library"
import { flattenWheel, wheelTrail, type WheelDefinition, type WheelNode } from "@/lib/therapeutic-wheels/model"
import { TherapeuticWheel } from "./wheel"
import { EmotionPortrait } from "./emotion-portrait"
import styles from "./wheels.module.css"

function NodeButton({ node, selectedId, onSelect }: { node: WheelNode; selectedId: string | null; onSelect: (id: string) => void }) {
  return <button type="button" className={styles.nodeButton} aria-pressed={selectedId === node.id} onClick={() => onSelect(node.id)}>
    <span className={styles.nodeDot} style={{ background: node.colour }} aria-hidden="true" />{node.label}{selectedId === node.id && <span aria-hidden="true" className={styles.check}>✓</span>}
  </button>
}

function Details({ node }: { node: WheelNode }) {
  return <>
    {node.detail && <section className={styles.detail}><h3>{node.label}</h3><p>{node.detail}</p></section>}
    {node.children.filter((child) => child.detail).map((child) => <Details key={child.id} node={child} />)}
  </>
}

function ListNavigator({ wheel, trail, selectedId, onSelect }: { wheel: WheelDefinition; trail: WheelNode[]; selectedId: string | null; onSelect: (id: string) => void }) {
  return <div className={styles.listNavigator}>
    <fieldset><legend>Categories</legend><div>{wheel.roots.map((node) => <NodeButton key={node.id} node={node} selectedId={selectedId} onSelect={onSelect} />)}</div></fieldset>
    {trail.filter((node) => node.children.length).map((node) => <fieldset key={node.id}><legend>{node.label}</legend><div>{node.children.map((child) => <NodeButton key={child.id} node={child} selectedId={selectedId} onSelect={onSelect} />)}</div></fieldset>)}
  </div>
}

export function WheelActivity({ wheel, category }: { wheel: WheelDefinition; category: ActivityCategory }) {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [focusedRootId, setFocusedRootId] = useState<string | undefined>()
  const [zoom, setZoom] = useState(100)
  const [listView, setListView] = useState(false)
  const [query, setQuery] = useState("")
  const [intensity, setIntensity] = useState(5)
  const [mapped, setMapped] = useState<string[]>([])
  const viewport = useRef<HTMLDivElement>(null)
  const selectionTitle = useId()
  const intensityId = useId()
  const nodes = useMemo(() => flattenWheel(wheel.roots), [wheel])
  const trail = selectedId ? wheelTrail(wheel.roots, selectedId) : []
  const selected = trail.at(-1)
  const root = trail[0]
  const isEmotion = wheel.id === "emotion-explorer"
  const isIFS = wheel.id === "ifs-parts-mapping-wheel"
  const part = isIFS ? trail[1] : undefined
  const search = query.trim().toLowerCase()
  const results = search ? nodes.filter((node) => `${node.label} ${node.detail ?? ""}`.toLowerCase().includes(search)) : []

  useEffect(() => { recordOpened(wheel.id) }, [wheel.id, recordOpened])
  useLayoutEffect(() => {
    const clear = () => { setSelectedId(null); setFocusedRootId(undefined); setZoom(100); setQuery(""); setIntensity(5); setMapped([]); setListView(false) }
    window.addEventListener("pagehide", clear)
    return () => { window.removeEventListener("pagehide", clear); clear() }
  }, [])

  function choose(id: string) {
    const next = wheelTrail(wheel.roots, id)
    if (!next.length) return
    if (focusedRootId && next[0].id !== focusedRootId) setFocusedRootId(next[0].id)
    setSelectedId(id)
    setIntensity(5)
  }

  function reset() {
    setSelectedId(null); setFocusedRootId(undefined); setZoom(100); setQuery(""); setIntensity(5); setMapped([])
    viewport.current?.scrollTo(0, 0)
  }

  const related = selected?.children.length ? selected.children : trail.at(-2)?.children ?? wheel.roots
  return <section ref={sectionRef} aria-labelledby={`${wheel.id}-heading`}>
    <SectionHeader id={`${wheel.id}-heading`} title={wheel.title} as="h1">
      <div className={styles.actions}><Button variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>{sessionView ? "Exit session view" : "Session view"}</Button>
        <Button variant="ghost" nativeButton={false} render={<Link href={libraryHref({ category })} />}>{category === "General Tools" ? "All resources" : `${category} activities`}</Button></div>
    </SectionHeader>
    <p className={styles.notice}>Client reference preview · Therapist-guided exploration · ScienceBasedHealings</p>
    <div className={styles.workspace}>
      <div className={styles.visualPanel}>
        <div className={styles.toolbar}>
          <div className={styles.actions} role="group" aria-label="Wheel view">
            <Button variant={!focusedRootId && !listView ? "default" : "outline"} aria-pressed={!focusedRootId && !listView} onClick={() => { setFocusedRootId(undefined); setListView(false); setZoom(100) }}>Full wheel</Button>
            <Button variant={focusedRootId && !listView ? "default" : "outline"} disabled={!root} aria-pressed={Boolean(focusedRootId && !listView)} onClick={() => { setFocusedRootId(root?.id); setListView(false); setZoom(100) }}>Focused view</Button>
            <Button variant={listView ? "default" : "outline"} aria-pressed={listView} onClick={() => setListView(true)}>List</Button>
          </div>
          <div className={styles.actions} role="group" aria-label="Wheel zoom">
            <Button variant="outline" aria-label="Zoom out" disabled={zoom <= 100 || listView} onClick={() => setZoom((value) => value - 25)}>−</Button>
            <span className={styles.zoom} aria-live="polite">{zoom}%</span>
            <Button variant="outline" aria-label="Zoom in" disabled={zoom >= 200 || listView} onClick={() => setZoom((value) => value + 25)}>+</Button>
            <Button variant="ghost" onClick={reset}>Reset</Button>
          </div>
        </div>
        {listView ? <ListNavigator wheel={wheel} trail={trail} selectedId={selectedId} onSelect={choose} /> : <div className={styles.viewport} ref={viewport} tabIndex={0} aria-label="Interactive wheel, scroll when zoomed">
          <div key={focusedRootId ?? "full"} className={styles.wheelScale} style={{ width: `${zoom}%` }}><TherapeuticWheel wheel={wheel} selectedId={selectedId} focusedRootId={focusedRootId} onSelect={choose} /></div>
        </div>}
        {focusedRootId && !listView && <Button variant="outline" onClick={() => { setFocusedRootId(undefined); setZoom(100) }}>Back to full wheel</Button>}
      </div>
      <aside className={styles.panel} aria-labelledby={selectionTitle}>
        <div className={styles.panelHeader}>
          <div><p className={styles.breadcrumb}>{trail.map((node) => node.label).join(" / ") || "Explore a category"}</p><h2 id={selectionTitle} aria-live="polite">{selected?.label ?? "Choose a category"}</h2></div>
          <div className={styles.portrait} style={{ background: root?.colour }}>
            {isEmotion && root ? <EmotionPortrait emotion={root.label} /> : <PaletteMascot kind={isIFS ? "fox" : isEmotion ? "rabbit" : "bear"} prop={isIFS ? "map" : isEmotion ? "heart" : "book"} />}
          </div>
        </div>
        {isIFS && <p className={styles.hint}>Example parts for exploration with a therapist.</p>}
        {wheel.id === "dbt-skills-wheel" && <p className={styles.hint}>Educational reference for therapist-guided discussion.</p>}
        {selected && <Details node={selected} />}
        {isEmotion && selected && <div className={styles.intensity}><label htmlFor={intensityId}>Intensity <strong>{intensity} / 10</strong></label><input id={intensityId} type="range" min="1" max="10" value={intensity} onChange={(event) => setIntensity(event.target.valueAsNumber)} /></div>}
        {part && <Button variant="outline" disabled={mapped.includes(part.id)} onClick={() => setMapped((previous) => [...previous, part.id])}>{mapped.includes(part.id) ? "Added to My Parts Map" : "Add to My Parts Map"}</Button>}
        <section className={styles.related}><h3>{selected ? "Related items" : "Categories"}</h3><div>{related.map((node) => <NodeButton key={node.id} node={node} selectedId={selectedId} onSelect={choose} />)}</div></section>
        {trail.length > 1 && <Button variant="ghost" onClick={() => choose(trail[trail.length - 2].id)}>Previous level</Button>}
        <section className={styles.search}><label htmlFor={`${wheel.id}-search`}>Search this wheel</label><Input id={`${wheel.id}-search`} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a category or item" autoComplete="off" />
          {search && <div className={styles.results} aria-label="Search results">{results.length ? results.map((node) => <button key={node.id} type="button" onClick={() => { choose(node.id); setQuery("") }}><strong>{node.label}</strong><small>{wheelTrail(wheel.roots, node.id).slice(0, -1).map((item) => item.label).join(" / ")}{node.detail ? ` · ${node.detail.slice(0, 75)}${node.detail.length > 75 ? "…" : ""}` : ""}</small></button>) : <p>No matching items.</p>}</div>}
        </section>
      </aside>
    </div>
    {isIFS && mapped.length > 0 && <section className={styles.map}><div className={styles.toolbar}><h2>My Parts Map</h2><Button variant="outline" onClick={() => setMapped([])}>Clear map</Button></div><ul>{mapped.map((id) => { const path = wheelTrail(wheel.roots, id); return <li key={id} style={{ background: path[0].colour }}><div><small>{path[0].label}</small><strong>{path[1].label}</strong></div><Button variant="ghost" onClick={() => setMapped((previous) => previous.filter((item) => item !== id))} aria-label={`Remove ${path[1].label}`}>Remove</Button></li> })}</ul></section>}
    <p className={styles.privacy}>Wheel selections stay within this exercise and are cleared when you leave or reset. Source: ScienceBasedHealings, page {wheel.sourcePage}.</p>
  </section>
}
