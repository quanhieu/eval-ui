"use client";
import { useState } from "react";
import { EvaPhasePlot } from "@/registry/evangelion/sync/phase-plot";
import { EvaStatTile } from "@/registry/evangelion/sync/stat-tile";
import { EvaStatusPlate } from "@/registry/evangelion/sync/status-plate";
import { syncPreset, useSyncModel, type SyncScenario } from "@/registry/evangelion/sync/model";
import { Seg } from "./kit";

const { channels } = syncPreset("critical");
const three = channels.slice(0, 3);

export function ScenarioSeg({ value, onChange }: { value: SyncScenario; onChange: (v: SyncScenario) => void }) {
  return (
    <Seg
      label="Sync scenario"
      value={value}
      onChange={onChange}
      options={[
        { value: "locked", label: "LOCKED", tone: "mint" },
        { value: "drifting", label: "DRIFTING" },
        { value: "lost", label: "LOST", tone: "alert" },
      ]}
    />
  );
}

export function Playground() {
  const [scenario, setScenario] = useState<SyncScenario>("drifting");
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 560 }}>
      <ScenarioSeg value={scenario} onChange={setScenario} />
      <EvaPhasePlot channels={channels} scenario={scenario} threshold={30} />
    </div>
  );
}

function SharedModel() {
  const model = useSyncModel(three, { scenario: "drifting" });
  const r = model.reading;
  const tone = r.state === "out" ? "alert" : r.state === "drift" ? "warn" : "ok";
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 560 }}>
      <div className="eu-wrap-row" style={{ gap: 28 }}>
        <EvaStatTile
          label="WORST"
          value={(r.worst.offset > 0 ? "+" : "") + r.worst.offset.toFixed(1)}
          unit="°"
          caption={r.worst.label}
          tone={r.state === "out" ? "alert" : r.state === "drift" ? "warn" : "default"}
        />
        <EvaStatusPlate tone={tone} label={r.state.toUpperCase()} />
      </div>
      <EvaPhasePlot model={model} />
    </div>
  );
}

export const examples = {
  "bare-leads-and-axis-only": () => (
    <div style={{ width: "100%", maxWidth: 420 }}>
      <EvaPhasePlot channels={channels} scenario="drifting" caption={null} unit={null} showScale={false} showLabels={false} />
    </div>
  ),
  "shared-model-with-a-tile-and-a-plate": () => <SharedModel />,
};
