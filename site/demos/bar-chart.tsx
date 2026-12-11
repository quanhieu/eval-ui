"use client";
import { useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { BAR_SHIFT, EvaBarChart } from "@/registry/evangelion/bar-chart";

const RELAY = [61, 69, 57, 82, 96, 73, 65, 102].map((load, i) => ({ hour: String(6 + i).padStart(2, "0"), load }));

export function Playground() {
  const [surging, setSurging] = useState(false);
  return (
    <div className="eu-ac-gallery">
      <div className="eu-ctrl-row eu-ac-wide">
        <Button className="eu-btn" data-variant="emergency" onClick={() => setSurging(true)}>
          SPIKE
        </Button>
        <Button className="eu-btn" data-variant="secondary" onClick={() => setSurging(false)}>
          RESET
        </Button>
      </div>
      <EvaBarChart
        className="eu-ac-wide"
        height={300}
        title="Energy output"
        titleJp="出力観測"
        description="Shift 3 · core draw by hour"
        data={BAR_SHIFT}
        xKey="hour"
        series={[{ key: "core", label: "CORE", tone: "mint" }]}
        highlight={[3, 10]}
        warn={150}
        alert={190}
        spike={surging}
        status={[
          { label: "SOURCE", value: "ANALYZING" },
          { label: "RADIATION", value: "NEGATIVE" },
          { label: "HEAT", value: "NEGATIVE" },
        ]}
        tags={["SECTOR 9", "KESTREL-04", "CAGE 2"]}
      />
      <EvaBarChart
        title="Draw by source"
        titleJp="電源"
        description="Stacked: core and auxiliary"
        data={BAR_SHIFT.slice(6)}
        xKey="hour"
        series={[
          { key: "core", label: "CORE", tone: "mint" },
          { key: "aux", label: "AUX", tone: "blue" },
        ]}
        axes
        legend
        footer="Core peaked at 13:00"
        footerNote="Hourly, unit KESTREL-04"
      />
      <EvaBarChart
        title="Relay load"
        titleJp="負荷"
        description="One hour flagged"
        data={RELAY}
        xKey="hour"
        series={[{ key: "load", label: "LOAD", tone: "amber" }]}
        highlight={[4]}
        status={[{ label: "RELAY", value: "HOLDING", tone: "mint" }]}
      />
    </div>
  );
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%" }}>{children}</div>;

export const examples = {
  "highlighted-columns": () => (
    <W>
      <EvaBarChart
        data={BAR_SHIFT}
        xKey="hour"
        series={[{ key: "core", label: "CORE", tone: "mint" }]}
        highlight={[3, 10]}
        status={[{ label: "RADIATION", value: "NEGATIVE" }]}
        title="CORE OUTPUT"
      />
    </W>
  ),
  "warn-and-alert-thresholds": () => (
    <W>
      <EvaBarChart
        data={BAR_SHIFT}
        xKey="hour"
        series={[
          { key: "core", label: "CORE", tone: "mint" },
          { key: "aux", label: "AUX", tone: "blue" },
        ]}
        warn={100}
        alert={130}
        axes
        legend
        title="SHIFT OUTPUT"
      />
    </W>
  ),
  "range-toggle-and-tags": () => (
    <W>
      <EvaBarChart
        data={BAR_SHIFT}
        xKey="hour"
        series={[{ key: "core", label: "CORE", tone: "mint" }]}
        ranges={[
          { label: "14 H", points: 14 },
          { label: "6 H", points: 6 },
        ]}
        tags={["UNIT KESTREL-04", "SHIFT B"]}
        height={180}
      />
    </W>
  ),
};
