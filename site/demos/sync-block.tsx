"use client";
import { useState } from "react";
import { EvaSyncBlock } from "@/registry/evangelion/sync/sync-block";
import { syncPreset, type SyncChannel, type SyncReading, type SyncScenario } from "@/registry/evangelion/sync/model";
import { Seg } from "./kit";

const { channels } = syncPreset("critical");
const three = channels.slice(0, 3);
const replicas: SyncChannel[] = [1, 2, 3, 4].map((i) => ({ id: `r${i}`, label: `REPLICA ${i}` }));
const REPLICA_OFFSETS = { r1: 3, r2: -6, r3: 41, r4: 12 };

export function Playground() {
  const [scenario, setScenario] = useState<SyncScenario>("locked");
  const [spread, setSpread] = useState<"1" | "2.5">("1");
  const [plates, setPlates] = useState<"on" | "off">("on");
  const [status, setStatus] = useState<{ state: SyncReading["state"]; out: number }>({ state: "lock", out: 0 });
  const on = plates === "on";
  return (
    <div className="eu-stack-md" style={{ width: "100%" }}>
      <div className="eu-wrap-row" style={{ justifyContent: "space-between" }}>
        <div className="eu-wrap-row">
          <Seg
            label="Sync scenario"
            value={scenario}
            onChange={setScenario}
            options={[
              { value: "locked", label: "LOCKED", tone: "mint" },
              { value: "drifting", label: "DRIFTING" },
              { value: "lost", label: "LOST", tone: "alert" },
            ]}
          />
          <Seg
            label="Spread"
            value={spread}
            onChange={setSpread}
            options={[
              { value: "1", label: "SPREAD 1×" },
              { value: "2.5", label: "2.5×" },
            ]}
          />
          <Seg
            label="Alarm plates"
            value={plates}
            onChange={setPlates}
            options={[
              { value: "on", label: "PLATES ON" },
              { value: "off", label: "OFF" },
            ]}
          />
        </div>
        <span className="eu-inline-meta">
          STATE <strong>{status.state.toUpperCase()}</strong> · OUT{" "}
          <strong>
            {status.out}/{channels.length}
          </strong>
        </span>
      </div>
      <EvaSyncBlock
        channels={channels}
        scenario={scenario}
        threshold={30}
        duration={6000}
        spread={Number(spread)}
        showStatus={on}
        scopeAlarm={on ? undefined : null}
        onStateChange={(r) => setStatus({ state: r.state, out: r.out.length })}
      />
    </div>
  );
}

export const examples = {
  "minimal-plate-and-strips": () => (
    <EvaSyncBlock
      channels={three}
      scenario="drifting"
      title={null}
      titleJp={null}
      meta={null}
      showReadouts={false}
      showPlot={false}
      showScope={false}
    />
  ),
  "controlled-replication-lag-as-phase": () => (
    <EvaSyncBlock
      channels={replicas}
      offsets={REPLICA_OFFSETS}
      frequency={0.25}
      title="REPLICATION"
      titleJp="複製"
      source="PRIMARY K4-DB · 4 REPLICAS"
    />
  ),
  "lost-every-channel-slipping": () => <EvaSyncBlock channels={channels} scenario="lost" duration={3000} />,
};
