import type { MapArtwork, MapExercise, MapNode, NodeTemplate } from "./mapping-model"

const artwork = (name: string, width = 360, height = 360): MapArtwork => ({
  src: `/mapping/${name}.webp`,
  width,
  height,
})

export const connectionsCover = artwork("connections-cover", 600, 400)

const objects = {
  tree: { id: "tree", title: "Tree", description: "A tree with a rounded green canopy.", tone: "sage", artwork: artwork("tree") },
  flower: { id: "flower", title: "Flower", description: "A small blush-pink flower.", tone: "blush", artwork: artwork("flower") },
  butterfly: { id: "butterfly", title: "Butterfly", description: "A butterfly with lilac wings.", tone: "lavender", artwork: artwork("butterfly") },
  cloud: { id: "cloud", title: "Cloud", description: "A little powder-blue cloud.", tone: "blue", artwork: artwork("cloud") },
  star: { id: "star", title: "Star", description: "A rounded yellow paper star.", tone: "butter", artwork: artwork("star") },
  leaf: { id: "leaf", title: "Leaf", description: "A gently curled green leaf.", tone: "sage", artwork: artwork("leaf") },
  music: { id: "music", title: "Music", description: "A small lyre with cream strings.", tone: "blush", artwork: artwork("music") },
  art: { id: "art", title: "Art", description: "A painter’s palette and brush.", tone: "butter", artwork: artwork("art") },
  discovery: { id: "discovery", title: "Discovery", description: "A magnifying glass with a lavender handle.", tone: "blue", artwork: artwork("discovery") },
} as const satisfies Record<string, NodeTemplate>

function placed(template: NodeTemplate, x: number, y: number, title = template.title, kind: MapNode["kind"] = "preset"): MapNode {
  return { ...template, title, kind, position: { x, y } }
}

// Replaceable, nonclinical examples. Links illustrate the editor, without interpreting the choices.
export const mappingExercises: readonly MapExercise[] = [
  {
    id: "little-connections",
    title: "Little Connections",
    description: "Arrange little things from nature and draw connections between them.",
    cover: connectionsCover,
    tone: "sage",
    layout: { width: 800, height: 520 },
    initial: {
      nodes: [
        placed(objects.tree, 328, 204, "Nature", "central"),
        placed(objects.flower, 96, 75),
        placed(objects.butterfly, 550, 75),
        placed(objects.cloud, 535, 356),
      ],
      connections: [
        { id: "nature-flower", from: "tree", to: "flower" },
        { id: "nature-cloud", from: "tree", to: "cloud" },
      ],
    },
    collection: [objects.leaf, objects.star, objects.tree, objects.flower, objects.butterfly, objects.cloud],
    completion: { mode: "open" },
  },
  {
    id: "my-creative-world",
    title: "My Creative World",
    description: "Build a map of creative ideas using illustrated objects and your own labels.",
    cover: artwork("world-cover", 600, 400),
    tone: "lavender",
    layout: { width: 800, height: 520 },
    initial: {
      nodes: [
        placed(objects.art, 328, 204, "Creativity", "central"),
        placed(objects.tree, 100, 56, "Nature"),
        placed(objects.star, 550, 64, "Imagination"),
        placed(objects.music, 95, 352),
        { id: "art-idea", title: "Art", tone: "blush", kind: "preset", position: { x: 542, y: 354 } },
      ],
      connections: [
        { id: "creativity-nature", from: "art", to: "tree" },
        { id: "creativity-music", from: "art", to: "music" },
      ],
    },
    collection: [objects.discovery, objects.art, objects.music, objects.star, objects.tree, objects.leaf],
    completion: { mode: "open" },
  },
]
