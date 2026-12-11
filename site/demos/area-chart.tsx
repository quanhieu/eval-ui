"use client";
import { AREA_MONTHS, EvaAreaChart, areaDays } from "@/registry/evangelion/area-chart";

const DAYS90 = areaDays(90);
const DAYS30 = areaDays(30);
const POWER = [
  { key: "external", label: "EXTERNAL", tone: "blue" as const },
  { key: "internal", label: "INTERNAL", tone: "amber" as const },
];

export function Playground() {
  return (
    <div className="eu-ac-gallery">
      <EvaAreaChart
        className="eu-ac-wide"
        height={250}
        title="Power draw"
        titleJp="電力消費"
        description="Internal battery against the external umbilical, last 90 days"
        data={DAYS90}
        xKey="day"
        series={POWER}
        stacked
        axes
        legend
        ranges={[
          { label: "90 D", points: 90 },
          { label: "30 D", points: 30 },
          { label: "7 D", points: 7 },
        ]}
      />
      <EvaAreaChart
        title="Sync ratio"
        titleJp="同調率"
        description="January to June"
        data={AREA_MONTHS}
        xKey="month"
        series={[{ key: "sync", label: "SYNC", tone: "amber" }]}
        footer="Up 5.2% this month"
        footerNote="Pilot trials, unit KESTREL-04"
      />
      <EvaAreaChart
        title="Field output"
        titleJp="出力"
        description="Stacked: sync and field"
        data={AREA_MONTHS}
        xKey="month"
        series={[
          { key: "field", label: "FIELD", tone: "red" },
          { key: "sync", label: "SYNC", tone: "amber" },
        ]}
        stacked
        legend
      />
      <EvaAreaChart
        title="Relay load"
        titleJp="負荷"
        description="Step: the load changes in steps"
        data={AREA_MONTHS}
        xKey="month"
        series={[{ key: "load", label: "LOAD", tone: "mint" }]}
        curve="step"
        axes
      />
      <EvaAreaChart
        title="Share of draw"
        titleJp="比率"
        description="Expanded: each month to 100%"
        data={AREA_MONTHS}
        xKey="month"
        series={[
          { key: "load", label: "LOAD", tone: "blue" },
          { key: "field", label: "FIELD", tone: "red" },
          { key: "sync", label: "SYNC", tone: "amber" },
        ]}
        curve="linear"
        expanded
        legend
      />
    </div>
  );
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%" }}>{children}</div>;

export const examples = {
  stacked: () => (
    <W>
      <EvaAreaChart data={DAYS30} xKey="day" series={POWER} stacked axes legend title="KESTREL-04 POWER DRAW" />
    </W>
  ),
  expanded: () => (
    <W>
      <EvaAreaChart data={DAYS30} xKey="day" series={POWER} expanded legend title="POWER SOURCE SHARE" />
    </W>
  ),
  "single-series-step-curve": () => (
    <W>
      <EvaAreaChart
        data={DAYS30}
        xKey="day"
        series={[{ key: "internal", label: "INTERNAL", tone: "red" }]}
        curve="step"
        height={180}
        title="INTERNAL RESERVE DRAW"
      />
    </W>
  ),
};
