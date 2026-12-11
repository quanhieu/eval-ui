"use client";
import { useState } from "react";
import { EvaScope } from "@/registry/evangelion/sync/scope";
import { syncPreset, type SyncScenario } from "@/registry/evangelion/sync/model";
import { ScenarioSeg } from "./phase-plot";

const channels = syncPreset("critical").channels.slice(0, 3);

export function Playground() {
  const [scenario, setScenario] = useState<SyncScenario>("drifting");
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 560 }}>
      <ScenarioSeg value={scenario} onChange={setScenario} />
      <EvaScope channels={channels} scenario={scenario} threshold={30} />
    </div>
  );
}

export const examples = {
  "bare-traces-only": () => (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <EvaScope channels={channels} scenario="drifting" caption={null} unit={null} showScale={false} showGrid={false} alarm={null} />
    </div>
  ),
  "lost-with-the-alarm": () => (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <EvaScope channels={channels} scenario="lost" />
    </div>
  ),
};
