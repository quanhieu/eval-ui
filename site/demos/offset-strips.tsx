"use client";
import { useState } from "react";
import { EvaOffsetStrips } from "@/registry/evangelion/sync/offset-strips";
import { syncPreset, type SyncChannel, type SyncScenario } from "@/registry/evangelion/sync/model";
import { ScenarioSeg } from "./phase-plot";

const channels = syncPreset("critical").channels.slice(0, 3);

const replicas: SyncChannel[] = [1, 2, 3, 4].map((i) => ({ id: `r${i}`, label: `REPLICA ${i}` }));

export function Playground() {
  const [scenario, setScenario] = useState<SyncScenario>("drifting");
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 720 }}>
      <ScenarioSeg value={scenario} onChange={setScenario} />
      <EvaOffsetStrips channels={channels} scenario={scenario} threshold={30} history={12} />
    </div>
  );
}

const OFFSETS = { r1: 3, r2: -6, r3: 41, r4: 12 };
const TAGS = { lock: { label: "CURRENT" }, drift: { label: "LAGGING" }, out: { label: "BEHIND" } };

export const examples = {
  "bare-sparkline-rows": () => (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <EvaOffsetStrips channels={channels} scenario="drifting" caption={null} unit={null} showTags={false} showValues={false} showTimeAxis={false} />
    </div>
  ),
  "controlled-custom-tags": () => (
    <div style={{ width: "100%", maxWidth: 720 }}>
      <EvaOffsetStrips channels={replicas} offsets={OFFSETS} frequency={0.25} tags={TAGS} />
    </div>
  ),
};
