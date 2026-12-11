"use client";
import { EvaStatTile } from "@/registry/evangelion/sync/stat-tile";

export function Playground() {
  return (
    <div className="eu-wrap-row" style={{ gap: 28 }}>
      <EvaStatTile label="QUEUE DEPTH" labelJp="待機" value="1,284" unit="jobs" caption="KESTREL-04 · INGEST" />
      <EvaStatTile label="P99 LATENCY" value="482" unit="ms" caption="BUDGET 400 ms" tone="warn" />
      <EvaStatTile label="ERROR RATE" value="2.4" unit="%" caption="LIMIT 1.0 %" tone="alert" />
      <EvaStatTile label="UPTIME" value="99.98" unit="%" tone="ok" />
    </div>
  );
}

export const examples = {
  "bare-value-only": () => <EvaStatTile value="99.98" unit="%" />,
  "key-and-value": () => <EvaStatTile label="REPLICAS" value="4/4" />,
  "alert-fully-labelled": () => (
    <EvaStatTile label="ERROR RATE" labelJp="異常率" value="2.4" unit="%" caption="LIMIT 1.0 %" tone="alert" />
  ),
};
