"use client"

import Image from "next/image"
import { useId, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { connectionLabelLimit, nodeTitleLimit, type MapAction } from "@/lib/mapping-engine"
import { mapTones, type MapGraph, type MapNode, type NodeTemplate } from "@/lib/mapping-model"
import { movement } from "./map-canvas"
import styles from "./mapping-studio.module.css"

const swatchLabels: Record<(typeof mapTones)[number], string> = {
  sage: "Sage",
  lavender: "Cream",
  blush: "Peach",
  butter: "Butter yellow",
  blue: "Blue-grey",
}

type InspectorProps = {
  graph: MapGraph
  collection: readonly NodeTemplate[]
  selected: MapNode | undefined
  dispatch: (action: MapAction) => void
}

function NodeEditor({ node, graph, dispatch, onRemove }: {
  node: MapNode; graph: MapGraph; dispatch: InspectorProps["dispatch"]; onRemove: () => void
}) {
  const titleId = useId()
  const targetId = useId()
  const connectionId = useId()
  const [draft, setDraft] = useState({ sourceTitle: node.title, sourceTone: node.tone, title: node.title, tone: node.tone })
  if (draft.sourceTitle !== node.title || draft.sourceTone !== node.tone) {
    setDraft({ sourceTitle: node.title, sourceTone: node.tone, title: node.title, tone: node.tone })
  }
  const [target, setTarget] = useState("")
  const [label, setLabel] = useState("")

  const candidates = graph.nodes.filter(({ id }) => id !== node.id && !graph.connections.some((edge) =>
    (edge.from === node.id && edge.to === id) || (edge.from === id && edge.to === node.id),
  ))
  const destination = candidates.find(({ id }) => id === target)

  return (
    <>
      {node.description && <p className={styles.muted}>{node.description}</p>}
      <form className={styles.editorForm} onSubmit={(event) => {
        event.preventDefault()
        dispatch({ type: "edit", id: node.id, title: draft.title, tone: draft.tone })
      }}>
        <label htmlFor={titleId}>Node label</label>
        <Input id={titleId} value={draft.title} maxLength={nodeTitleLimit}
          onChange={(event) => setDraft({ ...draft, title: event.target.value })} required />
        <fieldset>
          <legend>Node colour</legend>
          <div className={styles.swatches}>
            {mapTones.map((colour) => (
              <button type="button" key={colour} data-tone={colour} aria-label={swatchLabels[colour]}
                aria-pressed={draft.tone === colour} onClick={() => setDraft({ ...draft, tone: colour })} />
            ))}
          </div>
        </fieldset>
        <Button type="submit">Save node</Button>
      </form>
      <div className={styles.directionButtons} role="group" aria-label="Move selected node">
        {(["Left", "Up", "Down", "Right"] as const).map((direction) => (
          <Button key={direction} type="button" variant="outline" aria-label={`Move ${direction.toLowerCase()}`}
            onClick={() => dispatch({ type: "nudge", id: node.id, delta: movement[`Arrow${direction}`] })}>
            {direction}
          </Button>
        ))}
      </div>
      <form className={styles.editorForm} onSubmit={(event) => {
        event.preventDefault()
        if (!destination) return
        dispatch({ type: "connect", id: crypto.randomUUID(), from: node.id, to: destination.id, label })
        setTarget("")
        setLabel("")
      }}>
        <label htmlFor={targetId}>Connect to</label>
        <select id={targetId} value={destination?.id ?? ""} onChange={(event) => setTarget(event.target.value)}>
          <option value="">Choose another node</option>
          {candidates.map((entry) => <option key={entry.id} value={entry.id}>{entry.title}</option>)}
        </select>
        <label htmlFor={connectionId}>Connection label (optional)</label>
        <Input id={connectionId} value={label} maxLength={connectionLabelLimit} onChange={(event) => setLabel(event.target.value)} />
        <Button type="submit" variant="outline" disabled={!destination}>Connect nodes</Button>
      </form>
      {node.kind === "added" && (
        <Button type="button" variant="ghost" onClick={onRemove}>Remove node</Button>
      )}
    </>
  )
}

export function MapInspector({ graph, collection, selected, dispatch }: InspectorProps) {
  const editSummary = useRef<HTMLElement>(null)
  const names = new Map(graph.nodes.map(({ id, title }) => [id, title]))

  function add(template: Omit<NodeTemplate, "id">) {
    dispatch({ type: "add", id: crypto.randomUUID(), template })
  }

  return (
    <aside className={styles.inspector} aria-label="Map controls">
      <details className={styles.panel} open>
        <summary>Node collection</summary>
        <div className={styles.panelBody}>
          <ul className={styles.collection}>
            {collection.map((template) => (
              <li key={template.id}>
                <button type="button" data-tone={template.tone} aria-label={`Add ${template.title}`} onClick={() => add(template)}>
                  {template.artwork && <Image {...template.artwork} alt="" sizes="44px" />}
                  <span>{template.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <Button type="button" variant="outline" onClick={() => add({ title: "New idea", tone: "butter" })}>Add text node</Button>
        </div>
      </details>
      <details className={styles.panel} open>
        <summary ref={editSummary}>Edit and connect</summary>
        <div className={styles.panelBody}>
          {selected ? <NodeEditor key={selected.id}
            node={selected} graph={graph} dispatch={dispatch} onRemove={() => {
              dispatch({ type: "remove-node", id: selected.id })
              editSummary.current?.focus()
            }} />
            : <p className={styles.muted}>Select a node on the map or from the node list.</p>}
        </div>
      </details>
      <details className={styles.panel}>
        <summary>Nodes and connections</summary>
        <div className={styles.panelBody}>
          <ul className={styles.nodeList} aria-label="Nodes">
            {graph.nodes.map((node) => (
              <li key={node.id}>
                <Button type="button" variant={selected?.id === node.id ? "secondary" : "outline"}
                  aria-pressed={selected?.id === node.id} onClick={() => dispatch({ type: "select", id: node.id })}>{node.title}</Button>
              </li>
            ))}
          </ul>
          <ul className={styles.linkList} aria-label="Connections">
            {graph.connections.map((edge) => (
              <li key={edge.id}>
                <span>{names.get(edge.from)} — {names.get(edge.to)}{edge.label && ` (${edge.label})`}</span>
                <Button type="button" variant="ghost" aria-label={`Remove connection: ${names.get(edge.from)} and ${names.get(edge.to)}`}
                  onClick={() => dispatch({ type: "remove-connection", id: edge.id })}>Remove</Button>
              </li>
            ))}
          </ul>
          {graph.connections.length === 0 && <p className={styles.muted}>No connections yet.</p>}
        </div>
      </details>
    </aside>
  )
}
