import { EvaLineChart } from "@/components/evangelion/line-chart"

<EvaLineChart data={rows} xKey="t"
  series={[{ key: "link", label: "LINK A", tone: "amber" }]}
  curve="linear" max={12} ticks={12} limit={10.5}
  alarm={["NEAR LIMIT", "DANGER"]} />