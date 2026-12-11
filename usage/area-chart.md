import { EvaAreaChart, type AreaSeries } from "@/components/evangelion/area-chart"

const series: AreaSeries[] = [
  { key: "external", label: "EXTERNAL", tone: "blue" },
  { key: "internal", label: "INTERNAL", tone: "amber" },
]

<EvaAreaChart data={rows} xKey="day" series={series} stacked axes legend
  ranges={[{ label: "90 D", points: 90 }, { label: "7 D", points: 7 }]} />