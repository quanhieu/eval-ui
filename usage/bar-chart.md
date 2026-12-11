import { EvaBarChart } from "@/components/evangelion/bar-chart"

<EvaBarChart data={rows} xKey="hour"
  series={[{ key: "core", label: "CORE", tone: "mint" }]}
  highlight={[3, 10]}
  status={[{ label: "RADIATION", value: "NEGATIVE" }]} />