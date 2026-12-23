import { defineWheel, type WheelDefinition } from "./model"

type CategoryShape = { count: number; colours: string[]; weight?: number }

// Geometry-only resource thumbnails keep the review content out of dashboard bundles.
function thumbnail(id: string, startAngle: number, radii: number[], leafCount: number, categories: CategoryShape[]): WheelDefinition {
  function children(depth: number, count: number): { label: string; children: ReturnType<typeof children> }[] {
    if (depth >= radii.length - 1) return []
    return Array.from({ length: count }, (_, index) => ({
      label: String(index + 1),
      children: children(depth + 1, depth === 1 ? leafCount : 1),
    }))
  }
  return defineWheel({ id, title: "", centre: [], sourcePage: 0, startAngle, radii },
    categories.map(({ count, colours, weight }, index) => ({ label: String(index + 1), colours, weight, children: children(1, count) })))
}
export const wheelThumbnails = {
  "ifs-wheel": thumbnail("ifs-thumbnail", -120, [90, 175, 280, 480], 1, [
    { count: 10, colours: ["#b7ccda", "#d3e2eb", "#e0eaf0"] },
    { count: 10, colours: ["#b5d6d3", "#cce3df", "#dcece9"] },
    { count: 10, colours: ["#ded8ad", "#e9e3c6", "#f1edda"] },
  ]),
  "dbt-wheel": thumbnail("dbt-thumbnail", -90, [100, 244, 350, 480], 1, [
    { count: 8, colours: ["#e5b095", "#f0c2a7", "#f5d1ba"] },
    { count: 7, colours: ["#a8bcb6", "#bdcec9", "#d1dfdb"] },
    { count: 6, colours: ["#c9a9b0", "#d9bfc5", "#e8d3d6"] },
    { count: 7, colours: ["#c7bba7", "#d7ccbb", "#e8dfd1"] },
  ]),
  "schema-wheel": thumbnail("schema-thumbnail", -135, [87, 190, 285, 382, 480], 1, [
    { count: 2, weight: 2, colours: ["#f1e3bc", "#f6ebd0", "#f7efdb", "#fbf3e4"] },
    { count: 3, weight: 3, colours: ["#d8cce2", "#e3daea", "#eae2ec", "#f1e9f0"] },
    { count: 5, weight: 5, colours: ["#b9d5d2", "#d1e2df", "#e1ece8", "#ecf2ee"] },
    { count: 2, weight: 2, colours: ["#ebd5c3", "#f2dfcf", "#f6e7da", "#faeee5"] },
  ]),
}
