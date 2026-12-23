export type WheelNode = {
  id: string
  parentId: string | null
  label: string
  detail?: string
  colour: string
  sourcePage: number
  weight: number
  children: WheelNode[]
}

export type WheelInput = { label: string; detail?: string; children?: WheelInput[] }
export type WheelCategoryInput = WheelInput & { colours: readonly string[]; weight?: number }
export type WheelDefinition = {
  id: string
  title: string
  centre: string[]
  sourcePage: number
  startAngle: number
  radii: readonly number[]
  curvedCategories?: boolean
  roots: WheelNode[]
}

const slug = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

export function defineWheel(config: Omit<WheelDefinition, "roots">, categories: WheelCategoryInput[]): WheelDefinition {
  function build(input: WheelInput, parentId: string | null, colours: readonly string[], depth: number, weight = 1): WheelNode {
    const id = `${parentId ?? config.id}/${slug(input.label)}`
    return { id, parentId, label: input.label, detail: input.detail, colour: colours[Math.min(depth, colours.length - 1)], sourcePage: config.sourcePage, weight,
      children: (input.children ?? []).map((child) => build(child, id, colours, depth + 1)) }
  }
  return { ...config, roots: categories.map((category) => build(category, null, category.colours, 0, category.weight)) }
}

export function flattenWheel(nodes: WheelNode[]): WheelNode[] {
  return nodes.flatMap((node) => [node, ...flattenWheel(node.children)])
}

export function wheelTrail(nodes: WheelNode[], id: string): WheelNode[] {
  for (const node of nodes) {
    if (node.id === id) return [node]
    const child = wheelTrail(node.children, id)
    if (child.length) return [node, ...child]
  }
  return []
}
