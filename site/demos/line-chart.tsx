"use client";
import { EvaLineChart, LINE_MONTHS, lineTrace } from "@/registry/evangelion/line-chart";

const TRACE64 = lineTrace(64);
const DRIFT = lineTrace(24);

export function Playground() {
  return (
    <div className="eu-ac-gallery">
      <EvaLineChart
        className="eu-ac-wide"
        height={340}
        title="Link monitor"
        titleJp="波形表示"
        description="Phase 4 · link A"
        data={TRACE64}
        xKey="t"
        series={[{ key: "link", label: "LINK A", tone: "amber" }]}
        curve="linear"
        max={12}
        ticks={12}
        limit={10.5}
        alarm={["NEAR LIMIT", "DANGER"]}
        formatY={(v) => `+${String(Math.round(v)).padStart(2, "0")}`}
        status={[
          { label: "UNIT", value: "KESTREL-04" },
          { label: "READ BY", value: "NODE 3" },
        ]}
      />
      <EvaLineChart
        title="Sync ratio"
        titleJp="同調率"
        description="January to June"
        data={LINE_MONTHS}
        xKey="month"
        series={[
          { key: "sync", label: "SYNC", tone: "amber" },
          { key: "field", label: "FIELD", tone: "mint" },
        ]}
        max={100}
        ticks={4}
        dots
        legend
        footer="Up 5.2% this month"
        footerNote="Pilot trials, unit KESTREL-04"
      />
      <EvaLineChart
        title="Reference drift"
        titleJp="基準"
        description="Step: the reference moves in steps"
        data={DRIFT}
        xKey="t"
        series={[{ key: "ref", label: "REFERENCE", tone: "blue" }]}
        curve="step"
        max={10}
        ticks={5}
      />
    </div>
  );
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%" }}>{children}</div>;

export const examples = {
  "limit-and-alarm": () => (
    <W>
      <EvaLineChart
        data={lineTrace(48)}
        xKey="t"
        series={[{ key: "link", label: "LINK A", tone: "amber" }]}
        curve="linear"
        max={12}
        ticks={12}
        limit={10.5}
        alarm={["NEAR LIMIT", "DANGER"]}
      />
    </W>
  ),
  "two-series-with-dots": () => (
    <W>
      <EvaLineChart
        data={lineTrace(12)}
        xKey="t"
        series={[
          { key: "link", label: "LINK A", tone: "amber" },
          { key: "ref", label: "REFERENCE", tone: "blue" },
        ]}
        dots
        legend
        height={220}
      />
    </W>
  ),
  "step-curve-with-status": () => (
    <W>
      <EvaLineChart
        data={lineTrace(24)}
        xKey="t"
        series={[{ key: "link", label: "LINK A", tone: "mint" }]}
        curve="step"
        status={[{ label: "UNIT", value: "KESTREL-04" }]}
        height={200}
      />
    </W>
  ),
};
