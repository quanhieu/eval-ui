import { EvaFlow, useEvaFlowIntrusion, type EvaFlowGraph } from "@/components/evangelion/flow"

// Stacks hold cells; every cell id is unique in the graph and names its handles.
// Links go "nodeId.cellId" -> "nodeId.cellId" and are drawn as straight lines.
const graph: EvaFlowGraph = {
  nodes: [
    { id: "a", type: "stack", position: { x: 0, y: 0 }, name: "IOQsys",
      tags: [{ at: 0, label: "A-1" }],
      cells: [{ id: "a0", label: "ldwrd" }, { id: "a1" }, { id: "a2", label: "close" }] },
    { id: "b", type: "stack", position: { x: 260, y: 40 }, name: "RXsys",
      cells: [{ id: "b0", label: "popq" }, { id: "b1", label: "rts" }] },
  ],
  links: [{ id: "a-b", from: "a.a2", to: "b.b0", weight: 2 }],
}

const intrusion = useEvaFlowIntrusion(graph, { origin: "b", seed: 4 })
<EvaFlow graph={graph} breached={intrusion.breached} height={360} />

// Wheel scrolls the page; Ctrl/Cmd + wheel or a pinch zooms; drag pans.
// Every other <ReactFlow> prop passes straight through (onInit, minZoom, panOnScroll …).