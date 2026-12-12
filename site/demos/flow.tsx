"use client";
import { useRef } from "react";
import { Button } from "@ui-sdk/react/button";
import {
  EvaFlow,
  EVA_FLOW_SAMPLE,
  EVA_FLOW_SAMPLE_FIT,
  useEvaFlowIntrusion,
  type EvaFlowGraph,
  type EvaFlowInstance,
} from "@/registry/evangelion/flow";

export function Playground() {
  const intrusion = useEvaFlowIntrusion(EVA_FLOW_SAMPLE, { origin: "kr", protect: ["main"], seed: 4 });
  const inst = useRef<EvaFlowInstance | null>(null);
  const n = intrusion.breached.length;
  return (
    <div className="eu-flow-demo">
      <div className="eu-wrap-row" style={{ gap: 6 }}>
        <Button className="eu-btn" data-variant="emergency" disabled={n > 0} onClick={intrusion.start}>
          INTRUDE
        </Button>
        <Button className="eu-btn" data-variant="nominal" disabled={n === 0} onClick={intrusion.purge}>
          PURGE
        </Button>
        <Button className="eu-btn" data-variant="secondary" onClick={() => inst.current?.fitView({ ...EVA_FLOW_SAMPLE_FIT, duration: 300 })}>
          FIT
        </Button>
        <span className="eu-flow-demo-meta" data-hot={n > 0 ? "" : undefined}>
          {n > 0 ? `INTRUSION ${n} CELLS` : "LOGIC NOMINAL"}
        </span>
      </div>
      <EvaFlow
        graph={EVA_FLOW_SAMPLE}
        breached={intrusion.breached}
        height={600}
        fitViewOptions={EVA_FLOW_SAMPLE_FIT}
        onInit={(i) => {
          inst.current = i as EvaFlowInstance;
        }}
      />
    </div>
  );
}

const graph: EvaFlowGraph = {
  nodes: [
    {
      id: "a",
      type: "stack",
      position: { x: 0, y: 0 },
      name: "IOQsys",
      tags: [
        { at: 0, label: "A-1" },
        { at: 6, label: "B-1" },
      ],
      cells: ["ldwrd", "", "rdblk", "close", "", "", "stbyte", "header", "", "xchg"].map((label, i) => ({
        id: `a${i}`,
        label: label || undefined,
      })),
    },
    {
      id: "b",
      type: "stack",
      position: { x: 250, y: 30 },
      name: "RXsys",
      tags: [{ at: 0, label: "A-2" }],
      cells: ["popq", "popl", "", "flags", "rts", "", "close"].map((label, i) => ({ id: `b${i}`, label: label || undefined })),
    },
  ],
  links: [
    { id: "a-b", from: "a.a3", to: "b.b0", weight: 2 },
    { id: "a-b2", from: "a.a7", to: "b.b4", double: true },
  ],
};

const TAKEN = ["a3", "b0", "b1"];

export const examples = {
  "two-stacks-one-line-taken": () => (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <EvaFlow graph={graph} defaultBreached={TAKEN} interactive={false} height={300} />
    </div>
  ),
};

/** named parts the reference docs module loads lazily */
export const FF = { FlowDemo: Playground };
