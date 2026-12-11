# Components

Danh sách mọi item trong registry, kèm lệnh cài, npm package nó kéo theo, file nó ghi vào dự án và ví dụ dùng.
Ví dụ lấy từ trang docs gốc trên ff.bio (lưu trong `review/usage/`).

> Tạo tự động bởi `pnpm docs:components`. Đừng sửa tay.

| Lệnh cài | Tên | npm dependency |
|---|---|---|
| [`@eva/accordion`](#eva-accordion) | Accordion | @ui-sdk/react, @ui-sdk/core |
| [`@eva/alert-dialog`](#eva-alert-dialog) | Alert Dialog | @ui-sdk/react, @ui-sdk/core |
| [`@eva/alert-flash`](#eva-alert-flash) | Alert Flash | — |
| [`@eva/alert`](#eva-alert) | Alert | @ui-sdk/react, @ui-sdk/core |
| [`@eva/all`](#eva-all) | Every EVA-UI component | — |
| [`@eva/area-chart`](#eva-area-chart) | Area Chart | — |
| [`@eva/badge`](#eva-badge) | Badge | @ui-sdk/react, @ui-sdk/core |
| [`@eva/bar-chart`](#eva-bar-chart) | Bar Chart | — |
| [`@eva/button`](#eva-button) | Button | @ui-sdk/react, @ui-sdk/core |
| [`@eva/card`](#eva-card) | Card | @ui-sdk/react, @ui-sdk/core |
| [`@eva/chart-styles`](#eva-chart-styles) | Chart styles | — |
| [`@eva/checkbox`](#eva-checkbox) | Checkbox | @ui-sdk/react, @ui-sdk/core |
| [`@eva/collapsible`](#eva-collapsible) | Collapsible | @ui-sdk/react, @ui-sdk/core |
| [`@eva/connectors`](#eva-connectors) | Connectors | — |
| [`@eva/countdown`](#eva-countdown) | Countdown | — |
| [`@eva/dialog`](#eva-dialog) | Dialog | @ui-sdk/react, @ui-sdk/core |
| [`@eva/emergency-hex`](#eva-emergency-hex) | Emergency Hex | — |
| [`@eva/emergency`](#eva-emergency) | Emergency | @ui-sdk/core, @ui-sdk/react |
| [`@eva/flow`](#eva-flow) | Logic Flow | @xyflow/react |
| [`@eva/hex-field`](#eva-hex-field) | Hex Field | — |
| [`@eva/input`](#eva-input) | Input & Textarea | @ui-sdk/react, @ui-sdk/core |
| [`@eva/level-bars`](#eva-level-bars) | Level Bars | — |
| [`@eva/line-chart`](#eva-line-chart) | Line Chart | — |
| [`@eva/meter`](#eva-meter) | Meter | @ui-sdk/core, @ui-sdk/react |
| [`@eva/offset-strips`](#eva-offset-strips) | Offset Strips | — |
| [`@eva/phase-plot`](#eva-phase-plot) | Phase Plot | — |
| [`@eva/popover`](#eva-popover) | Popover | @ui-sdk/react, @ui-sdk/core |
| [`@eva/post`](#eva-post) | Post-processing | vgpu |
| [`@eva/progress`](#eva-progress) | Progress | @ui-sdk/core, @ui-sdk/react |
| [`@eva/radio`](#eva-radio) | Radio Group | @ui-sdk/react, @ui-sdk/core |
| [`@eva/scope`](#eva-scope) | Scope | — |
| [`@eva/segmented-control`](#eva-segmented-control) | Segmented Control | @ui-sdk/react, @ui-sdk/core |
| [`@eva/select`](#eva-select) | Select | @ui-sdk/react, @ui-sdk/core |
| [`@eva/slider`](#eva-slider) | Slider | @ui-sdk/react, @ui-sdk/core |
| [`@eva/stat-tile`](#eva-stat-tile) | Stat Tile | — |
| [`@eva/status-plate`](#eva-status-plate) | Status Plate | — |
| [`@eva/switch`](#eva-switch) | Switch | @ui-sdk/react, @ui-sdk/core |
| [`@eva/sync-block`](#eva-sync-block) | Sync Block | — |
| [`@eva/sync-model`](#eva-sync-model) | Sync model | — |
| [`@eva/sync-styles`](#eva-sync-styles) | Sync styles | — |
| [`@eva/system-map`](#eva-system-map) | System Map | — |
| [`@eva/table`](#eva-table) | Table | @ui-sdk/react, @ui-sdk/core |
| [`@eva/tabs`](#eva-tabs) | Tabs | @ui-sdk/react, @ui-sdk/core |
| [`@eva/toast`](#eva-toast) | Toast | @ui-sdk/react, @ui-sdk/core |
| [`@eva/toggle-group`](#eva-toggle-group) | Toggle Group | @ui-sdk/react, @ui-sdk/core |
| [`@eva/tooltip`](#eva-tooltip) | Tooltip | @ui-sdk/react, @ui-sdk/core |
| [`@eva/topo-map`](#eva-topo-map) | Topographic Map | @ui-sdk/core, @ui-sdk/react, three |
| [`@eva/ui`](#eva-ui) | EVA-UI base | — |
| [`@eva/waveform`](#eva-waveform) | Waveform | — |
| [`@eva/typeset`](#eva-typeset) | Typeset (local, not upstream) | — |

## @eva/accordion

Expandable stacked sections. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/accordion
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/accordion

Ví dụ:

```tsx
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionPanel,
} from "@ui-sdk/react/accordion"

<Accordion defaultValue={["item-1"]} className="eu-accordion">
  <AccordionItem value="item-1" className="eu-acc-item">
    <AccordionHeader className="eu-acc-header">
      <AccordionTrigger className="eu-acc-trigger">Title</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel className="eu-acc-panel">Content</AccordionPanel>
  </AccordionItem>
</Accordion>
```

## @eva/alert-dialog

Confirmation modal for destructive actions. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/alert-dialog
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/alert-dialog

Ví dụ:

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogClose,
} from "@ui-sdk/react/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger className="eu-btn" data-variant="emergency">
    SEVER CABLE
  </AlertDialogTrigger>
  <AlertDialogBackdrop className="eu-dialog-backdrop" />
  <AlertDialogContent className="eu-dialog" data-variant="emergency">
    <AlertDialogTitle>Confirm action?</AlertDialogTitle>
    <AlertDialogDescription>Drops unit to 05:00 reserve.</AlertDialogDescription>
    <AlertDialogClose className="eu-btn">ABORT</AlertDialogClose>
  </AlertDialogContent>
</AlertDialog>
```

## @eva/alert-flash

A full-screen alarm card: a huge word scrolls through a band while chevron tapes, kanji plates and tags blink. Three looks: emergency, danger and alert.

```bash
pnpm dlx shadcn@latest add @eva/alert-flash
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/alert-flash.tsx`, `components/evangelion/styles/evangelion-alert-flash.css`

Ví dụ:

```tsx
import { EvaAlertFlash } from "@/components/evangelion/alert-flash"

// full screen, closes itself; a change of open to true restarts it
<EvaAlertFlash variant="emergency" open={tripped} duration={2400} onDone={() => setTripped(false)} />

// your own words; danger corners and the alert caution bar use tag
<EvaAlertFlash variant="danger" word="OVERHEAT" jp="過熱" tag="CORE" />

// one centred word instead of the marquee
<EvaAlertFlash variant="danger" align="center" />
<EvaAlertFlash variant="alert" word="LOCKDOWN" tag="SECTOR 7" speed={0.2} rate={1} />
```

## @eva/alert

Status and emergency banners. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/alert
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/alert

Ví dụ:

```tsx
<div className="eu-alert" data-variant="warning" role="alert">
  <div className="eu-alert-rail" aria-hidden />
  <div className="eu-alert-body">
    <div className="eu-alert-head">
      <span className="eu-alert-jp">警戒態勢</span>
      <span className="eu-alert-title">PATTERN BLUE DETECTED</span>
    </div>
    <p className="eu-alert-desc">Airborne target approaching Sector 07.</p>
  </div>
</div>
```

## @eva/all

All components and blocks, without the optional post-processing pass.

```bash
pnpm dlx shadcn@latest add @eva/all
```

- **Kéo theo item:** `@eva/area-chart`, `@eva/chart-styles`, `@eva/bar-chart`, `@eva/line-chart`, `@eva/alert-flash`, `@eva/hex-field`, `@eva/connectors`, `@eva/countdown`, `@eva/emergency-hex`, `@eva/emergency`, `@eva/flow`, `@eva/waveform`, `@eva/progress`, `@eva/meter`, `@eva/level-bars`, `@eva/sync-styles`, `@eva/sync-model`, `@eva/stat-tile`, `@eva/status-plate`, `@eva/phase-plot`, `@eva/scope`, `@eva/offset-strips`, `@eva/sync-block`, `@eva/system-map`, `@eva/topo-map`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)

## @eva/area-chart

Area charts in the manner of shadcn/ui's: curves, stacking, axes, legend, tooltip and a range toggle, recoloured by theme.

```bash
pnpm dlx shadcn@latest add @eva/area-chart
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/area-chart.tsx`, `components/evangelion/styles/evangelion-area-chart.css`

Ví dụ:

```tsx
import { EvaAreaChart, type AreaSeries } from "@/components/evangelion/area-chart"

const series: AreaSeries[] = [
  { key: "external", label: "EXTERNAL", tone: "blue" },
  { key: "internal", label: "INTERNAL", tone: "amber" },
]

<EvaAreaChart data={rows} xKey="day" series={series} stacked axes legend
  ranges={[{ label: "90 D", points: 90 }, { label: "7 D", points: 7 }]} />
```

## @eva/badge

Status labels. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/badge
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/badge

Ví dụ:

```tsx
<span className="eu-badge" data-variant="blue">PATTERN: BLUE</span>
```

## @eva/bar-chart

Original: a leaning green energy plate with amber capsule columns and tick rulers. Modern and Mono: a shadcn bar chart card.

```bash
pnpm dlx shadcn@latest add @eva/bar-chart
```

- **Kéo theo item:** `@eva/area-chart`, `@eva/chart-styles`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/bar-chart.tsx`

Ví dụ:

```tsx
import { EvaBarChart } from "@/components/evangelion/bar-chart"

<EvaBarChart data={rows} xKey="hour"
  series={[{ key: "core", label: "CORE", tone: "mint" }]}
  highlight={[3, 10]}
  status={[{ label: "RADIATION", value: "NEGATIVE" }]} />
```

## @eva/button

Action buttons. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/button
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/button

Ví dụ:

```tsx
import { Button } from "@ui-sdk/react/button"

<Button className="eu-btn" data-variant="primary">
  EXECUTE DIRECTIVE
</Button>
```

## @eva/card

Episode title, monolith, and vote cards. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/card
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/card

Ví dụ:

```tsx
<article className="eu-monolith-card">
  <div className="eu-mono-top">COUNCIL // 01</div>
  <div className="eu-mono-num">01</div>
  <div className="eu-mono-label">SOUND ONLY</div>
</article>
```

## @eva/chart-styles

Shared styles for EvaBarChart and EvaLineChart.

```bash
pnpm dlx shadcn@latest add @eva/chart-styles
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/styles/evangelion-charts.css`

## @eva/checkbox

Multi-select checklist switches. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/checkbox
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/checkbox

Ví dụ:

```tsx
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox"

<CheckboxGroup value={checked} onValueChange={setChecked} className="eu-check-group">
  <label className="eu-check-row">
    <Checkbox value="lcl" className="eu-check-box">
      <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
    </Checkbox>
    <span className="eu-check-label">LCL Pressurized</span>
  </label>
</CheckboxGroup>
```

## @eva/collapsible

Toggleable content panel. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/collapsible
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/collapsible

Ví dụ:

```tsx
import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from "@ui-sdk/react/collapsible"

<Collapsible defaultOpen className="eu-collapsible">
  <CollapsibleTrigger className="eu-btn">TOGGLE</CollapsibleTrigger>
  <CollapsiblePanel className="eu-coll-panel">Details</CollapsiblePanel>
</Collapsible>
```

## @eva/connectors

A wall of chevron connectors that seat and sever in order, and scrolls sideways.

```bash
pnpm dlx shadcn@latest add @eva/connectors
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/connectors.tsx`, `components/evangelion/styles/evangelion-connectors.css`

Ví dụ:

```tsx
import { EvaConnectors, connectorsPreset } from "@/components/evangelion/connectors"

const [seated, setSeated] = useState(() => connectorsPreset("critical"))
const [sweep, setSweep] = useState(0)

<EvaConnectors
  value={seated}
  onValueChange={setSeated}
  sweepKey={sweep}
/>
```

## @eva/countdown

7-segment timer with power and tempo controls.

```bash
pnpm dlx shadcn@latest add @eva/countdown
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/seven-seg.tsx`

Ví dụ:

```tsx
import { EvaCountdownDigits } from "@/components/evangelion/seven-seg"

<div className="eu-countdown-chassis" data-power="internal">
  <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
</div>
```

## @eva/dialog

Modal dialog window. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/dialog
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/dialog

Ví dụ:

```tsx
import {
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@ui-sdk/react/dialog"

<Dialog>
  <DialogTrigger className="eu-btn" data-variant="primary">OPEN</DialogTrigger>
  <DialogBackdrop className="eu-dialog-backdrop" />
  <DialogContent className="eu-dialog">
    <DialogTitle className="eu-dialog-title">Configuration</DialogTitle>
    <DialogClose className="eu-btn">CLOSE</DialogClose>
  </DialogContent>
</Dialog>
```

## @eva/emergency-hex

One emergency tile: a flat-top hexagon with ▲, the word level across the middle, and ▼. The Emergency wall is built from it.

```bash
pnpm dlx shadcn@latest add @eva/emergency-hex
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/emergency-hex.tsx`, `components/evangelion/styles/evangelion-emergency.css`

Ví dụ:

```tsx
import { EvaEmergencyHex } from "@/components/evangelion/emergency-hex"

<EvaEmergencyHex word="EMERGENCY" size={160} />
```

## @eva/emergency

Full-screen alarm takeover: a flat honeycomb of Emergency Hex tiles pops on in a sweep until the screen is wall.

```bash
pnpm dlx shadcn@latest add @eva/emergency
```

- **npm:** `@ui-sdk/core@0.1.0-beta.24`, `@ui-sdk/react@0.1.0-beta.24`
- **Kéo theo item:** `@eva/emergency-hex`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/emergency.tsx`

Ví dụ:

```tsx
import { EvaEmergency, EvaEmergencyTrigger, useEvaEmergency } from "@/components/evangelion/emergency"

// controlled
<EvaEmergency open={open} onOpenChange={setOpen} code="K4-ALM-0712" />

// or a self-contained trigger button
<EvaEmergencyTrigger className="eu-btn" data-variant="emergency" />

// or raise it from any handler
const alarm = useEvaEmergency()
<button onClick={() => alarm.raise({ message: "Cage pressure lost." })}>RAISE</button>
<EvaEmergency {...alarm.props} />
```

## @eva/flow

Pannable register-stack graph whose cells fall to a stepped red intrusion.

```bash
pnpm dlx shadcn@latest add @eva/flow
```

- **npm:** `@xyflow/react@^13.0.3`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/flow.tsx`, `components/evangelion/styles/evangelion-flow.css`

Ví dụ:

```tsx
import { EvaFlow, useEvaFlowIntrusion, type EvaFlowGraph } from "@/components/evangelion/flow"

// Stacks hold cells; every cell id is unique in the graph and names its handles.
// Links go "nodeId.cellId" -> "nodeId.cellId" and are drawn as straight lines.
const graph: EvaFlowGraph = {
  nodes: [
    { id: "a", type: "stack", position: { x: 0, y: 0 }, name: "IOQsys",
      tags: [{ at: 0, label: "A-1" }],
      cells: [{ id: "a0", label: "ldwrd" }, { id: "a1" }, { id: "a2", label: "close" }] },
    { id: "b", type: "stack", position: { x: 260, y: 40 }, name: "RXsys",
      cells: [{ id: "b0", label: "popq" }, { id: "b1", label: "rts" }] },
  ],
  links: [{ id: "a-b", from: "a.a2", to: "b.b0", weight: 2 }],
}

const intrusion = useEvaFlowIntrusion(graph, { origin: "b", seed: 4 })
<EvaFlow graph={graph} breached={intrusion.breached} height={360} />

// Wheel scrolls the page; Ctrl/Cmd + wheel or a pinch zooms; drag pans.
// Every other <ReactFlow> prop passes straight through (onInit, minZoom, panOnScroll …).
```

## @eva/hex-field

A live hexagonal field for anything that holds, breaks or spreads: a shield or quota holding, a zone breached, an incident spreading across a fleet. Every piece of chrome is optional.

```bash
pnpm dlx shadcn@latest add @eva/hex-field
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/hex-field.tsx`, `components/evangelion/styles/evangelion-hex-field.css`

Ví dụ:

```tsx
import { EvaHexField } from "@/components/evangelion/hex-field"

<EvaHexField mode="operation" intensity={74} title="SHIELD HOLDING" />
```

## @eva/input

Text input with clear button and textarea. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/input
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/input

Ví dụ:

```tsx
import { Input, InputGroup, InputClear } from "@ui-sdk/react/input"
import { Textarea } from "@ui-sdk/react/textarea"

<InputGroup className="eu-input-group">
  <Input value={val} onValueChange={setVal} className="eu-input" />
  <InputClear className="eu-input-clear">CLR</InputClear>
</InputGroup>
```

## @eva/level-bars

Several levels side by side as segmented columns, with an optional threshold line. Columns below the threshold turn red.

```bash
pnpm dlx shadcn@latest add @eva/level-bars
```

- **Kéo theo item:** `@eva/progress`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/level-bars.tsx`

Ví dụ:

```tsx
import { EvaLevelBars } from "@/components/evangelion/level-bars"

<EvaLevelBars
  threshold={55}
  columns={[
    { key: "a", label: "A", value: 86 },
    { key: "b", label: "B", value: 34 },
  ]}
/>
```

## @eva/line-chart

Original: a monitor trace on a signed amber ruler and mint rules, with red alarm boxes at the limit. Modern and Mono: a shadcn line chart card.

```bash
pnpm dlx shadcn@latest add @eva/line-chart
```

- **Kéo theo item:** `@eva/area-chart`, `@eva/bar-chart`, `@eva/chart-styles`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/line-chart.tsx`

Ví dụ:

```tsx
import { EvaLineChart } from "@/components/evangelion/line-chart"

<EvaLineChart data={rows} xKey="t"
  series={[{ key: "link", label: "LINK A", tone: "amber" }]}
  curve="linear" max={12} ticks={12} limit={10.5}
  alarm={["NEAR LIMIT", "DANGER"]} />
```

## @eva/meter

A scalar reading in a known range, like load, disk or battery. low / high / optimum colour it the way an HTML meter does; ticks and segments are optional.

```bash
pnpm dlx shadcn@latest add @eva/meter
```

- **npm:** `@ui-sdk/core@0.1.0-beta.24`, `@ui-sdk/react@0.1.0-beta.24`
- **Kéo theo item:** `@eva/progress`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/meter.tsx`

Ví dụ:

```tsx
import { EvaMeter } from "@/components/evangelion/meter"

<EvaMeter value={64} low={60} high={85} optimum={20} label="CPU LOAD" showValue />
```

## @eva/offset-strips

Offset history: one strip per channel, its offset over the last seconds against the limit band, the current value and a stepped state tag. Ink past the limit turns to the alarm colour.

```bash
pnpm dlx shadcn@latest add @eva/offset-strips
```

- **Kéo theo item:** `@eva/sync-model`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/offset-strips.tsx`

Ví dụ:

```tsx
import { EvaOffsetStrips } from "@/components/evangelion/sync/offset-strips"

<EvaOffsetStrips channels={channels} scenario="drifting" threshold={30} history={12} />
```

## @eva/phase-plot

Phase convergence: one lead per channel bending down to its offset on a signed scale. In step, every line meets at ±0; out of step, they fan out past the limit band.

```bash
pnpm dlx shadcn@latest add @eva/phase-plot
```

- **Kéo theo item:** `@eva/sync-model`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/phase-plot.tsx`

Ví dụ:

```tsx
import { EvaPhasePlot } from "@/components/evangelion/sync/phase-plot"
import { useSyncModel } from "@/components/evangelion/sync/model"

// alone: the plot runs its own clock
<EvaPhasePlot channels={channels} scenario="drifting" threshold={30} />

// shared: one model drives several parts
const model = useSyncModel(channels, { scenario })
<EvaPhasePlot model={model} />
```

## @eva/popover

Anchored floating panel. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/popover
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/popover

Ví dụ:

```tsx
import { Popover, PopoverTrigger, PopoverContent, PopoverTitle } from "@ui-sdk/react/popover"

<Popover>
  <PopoverTrigger className="eu-btn">INSPECT</PopoverTrigger>
  <PopoverContent className="eu-popover" sideOffset={8}>
    <PopoverTitle className="eu-pop-title">K4-05</PopoverTitle>
  </PopoverContent>
</Popover>
```

## @eva/post

The optional WebGPU glow pass for the Modern and Mono themes (vgpu). Mount <EvaPostLayer /> inside EvaShell.

```bash
pnpm dlx shadcn@latest add @eva/post
```

- **npm:** `vgpu@0.6.0`
- **npm (dev):** `@vgpu/wgsl@0.6.0`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/post/post-layer.tsx`, `components/evangelion/post/post-engine.ts`, `components/evangelion/post/shaders/combine.wgsl`, `components/evangelion/post/shaders/down.wgsl`, `components/evangelion/post/shaders/light.wgsl`, `components/evangelion/post/shaders/prefilter.wgsl`, `components/evangelion/post/shaders/shade.wgsl`, `wgsl-env.d.ts`
- **Ghi chú:** Add the WGSL loader to next.config.ts: import { wgslTurbopackRule } from "@vgpu/wgsl/next"; then turbopack: { rules: { "*.wgsl": wgslTurbopackRule({ minify: true }) } }.

## @eva/progress

How far a task has come: an upload, a migration, a build. Determinate or indeterminate, in four tones. Label, value and box are all optional.

```bash
pnpm dlx shadcn@latest add @eva/progress
```

- **npm:** `@ui-sdk/core@0.1.0-beta.24`, `@ui-sdk/react@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/progress.tsx`, `components/evangelion/styles/evangelion-meter.css`

Ví dụ:

```tsx
import { EvaProgress } from "@/components/evangelion/progress"

<EvaProgress value={62} label="UPLOAD" showValue />
```

## @eva/radio

Single-choice option list. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/radio
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/radio

Ví dụ:

```tsx
import { RadioGroup, Radio, RadioIndicator } from "@ui-sdk/react/radio"

<RadioGroup value={mode} onValueChange={setMode} className="eu-radio-group">
  <label className="eu-radio-row">
    <Radio value="internal" className="eu-radio-btn">
      <RadioIndicator className="eu-radio-dot" />
    </Radio>
    <span className="eu-check-label">Internal Battery</span>
  </label>
</RadioGroup>
```

## @eva/scope

A reference scope, triggered on the reference: a channel that keeps phase stands still on top of it, a drifting one slides sideways, a lost one tangles. An alarm plate shows while any channel is past the limit.

```bash
pnpm dlx shadcn@latest add @eva/scope
```

- **Kéo theo item:** `@eva/sync-model`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/scope.tsx`

Ví dụ:

```tsx
import { EvaScope } from "@/components/evangelion/sync/scope"

<EvaScope channels={channels} scenario="drifting" threshold={30} />
```

## @eva/segmented-control

Segmented mode switch. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/segmented-control
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/segmented-control

Ví dụ:

```tsx
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control"

<SegmentedControl value={state} onValueChange={setState} className="eu-seg">
  <SegmentedControlItem value="standby" className="eu-seg-item">STANDBY</SegmentedControlItem>
  <SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</SegmentedControlItem>
</SegmentedControl>
```

## @eva/select

Dropdown option selector. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/select
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/select

Ví dụ:

```tsx
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectList,
  SelectItem,
  SelectItemText,
} from "@ui-sdk/react/select"

<Select value={unit} onValueChange={setUnit}>
  <SelectTrigger className="eu-select-trigger">
    <SelectValue>{label}</SelectValue>
  </SelectTrigger>
  <SelectContent className="eu-select-content">
    <SelectList className="eu-select-list">
      <SelectItem value="kestrel-04" className="eu-select-item">
        <SelectItemText>UNIT KESTREL-04</SelectItemText>
      </SelectItem>
    </SelectList>
  </SelectContent>
</Select>
```

## @eva/slider

Range slider control. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/slider
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/slider

Ví dụ:

```tsx
import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb } from "@ui-sdk/react/slider"

<Slider value={val} min={0} max={100} onValueChange={setVal} className="eu-slider">
  <SliderControl className="eu-slider-ctrl">
    <SliderTrack className="eu-slider-track">
      <SliderIndicator className="eu-slider-fill" />
      <SliderThumb className="eu-slider-thumb" />
    </SliderTrack>
  </SliderControl>
</Slider>
```

## @eva/stat-tile

One labelled readout: a key, a large value with its unit and a caption under it. The tone colours the value. Every piece is optional, and it is not tied to any model.

```bash
pnpm dlx shadcn@latest add @eva/stat-tile
```

- **Kéo theo item:** `@eva/sync-styles`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/stat-tile.tsx`

Ví dụ:

```tsx
import { EvaStatTile } from "@/components/evangelion/sync/stat-tile"

<EvaStatTile label="P99 LATENCY" value="482" unit="ms" caption="BUDGET 400 ms" tone="warn" />
```

## @eva/status-plate

A state badge: an outlined plate whose colour follows its tone, filled on alert. It announces changes politely, so it can sit in a header and say what the system is doing.

```bash
pnpm dlx shadcn@latest add @eva/status-plate
```

- **Kéo theo item:** `@eva/sync-styles`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/status-plate.tsx`

Ví dụ:

```tsx
import { EvaStatusPlate } from "@/components/evangelion/sync/status-plate"

<EvaStatusPlate tone="warn" label="LAGGING" />
```

## @eva/switch

Binary toggle switch. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/switch
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/switch

Ví dụ:

```tsx
import { Switch, SwitchThumb } from "@ui-sdk/react/switch"

<Switch checked={on} onCheckedChange={setOn} className="eu-switch">
  <SwitchThumb className="eu-switch-thumb" />
</Switch>
```

## @eva/sync-block

A synchronization dashboard: whether several repeating or streaming signals stay in step with a reference, and when one drifts past the limit. Replicas against a primary, clocks across a fleet, audio against video, workers in a training run. Built from the parts above on one clock.

```bash
pnpm dlx shadcn@latest add @eva/sync-block
```

- **Kéo theo item:** `@eva/offset-strips`, `@eva/phase-plot`, `@eva/scope`, `@eva/stat-tile`, `@eva/status-plate`, `@eva/sync-model`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/sync-block.tsx`, `components/evangelion/sync/index.ts`

Ví dụ:

```tsx
import { EvaSyncBlock } from "@/components/evangelion/sync/sync-block"
import { syncPreset, useSyncModel, type SyncChannel } from "@/components/evangelion/sync/model"

// what it is for: several signals that should move in step with a reference.
// Each channel's offset is drawn three ways: where it lands on the ± scale
// (EvaPhasePlot), how its wave sits on the reference (EvaScope), and its
// history against the limit (EvaOffsetStrips), with EvaStatTile readouts and
// an EvaStatusPlate, all on one useSyncModel clock.
const channels: SyncChannel[] = [
  { id: "a", label: "LINK 01", target: 9, drift: 8 },
  { id: "b", label: "LINK 02", target: -17, drift: -12, noise: 2 },
  { id: "c", label: "LINK 03", target: 47, drift: 18 },
]

// scripted: every scenario change eases from where the channels are now
<EvaSyncBlock channels={channels} scenario="drifting" duration={6000} threshold={30} />

// by alert level
<EvaSyncBlock {...syncPreset("critical")} />

// controlled: exact offsets in degrees
<EvaSyncBlock channels={channels} offsets={{ a: 2, b: -4, c: 36 }} />

// your own layout from the parts: see the block's source in the code tab
const model = useSyncModel(channels, { scenario: "drifting" })
```

## @eva/sync-model

The shared clock and channel model behind the Sync parts and the Sync Block.

```bash
pnpm dlx shadcn@latest add @eva/sync-model
```

- **Kéo theo item:** `@eva/sync-styles`, `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/sync/model.ts`

## @eva/sync-styles

Shared styles for the Sync parts and Sync Block.

```bash
pnpm dlx shadcn@latest add @eva/sync-styles
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/styles/evangelion-sync.css`

## @eva/system-map

Nodes, links and groups as slabs and bars, from the triad decision screen to a whole cluster or fleet.

```bash
pnpm dlx shadcn@latest add @eva/system-map
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/system-map.tsx`, `components/evangelion/styles/evangelion-system-map.css`

Ví dụ:

```tsx
import { EvaSystemMap, type EvaSystemMapData } from "@/components/evangelion/system-map"

// Nodes, links, optional groups. A group is a cluster round its hub
// (hub: true, else its first node); the groups sit round the centre plate.
const system: EvaSystemMapData = {
  center: "gw",
  nodes: [
    { id: "gw", label: "GATEWAY" },
    { id: "db", label: "DB", code: "1", group: "data", hub: true, value: "PRIMARY" },
    { id: "db2", label: "DB", code: "2", group: "data", value: "REPLICA" },
    { id: "api", label: "API", code: "1", group: "app", status: "warn", value: "P99 480MS" },
    { id: "api2", label: "API", code: "2", group: "app", status: "fail" },
  ],
  links: [
    { from: "gw", to: "db", weight: 3 },
    { from: "gw", to: "api", weight: 3 },
    { from: "db", to: "db2", label: "REPL" },
    { from: "api", to: "api2" },
  ],
  groups: [{ id: "data", label: "DATA" }, { id: "app", label: "APP" }],
  plate: { code: "SYS-01", lines: ["ENV : PROD"], title: "系統図" },
}

<EvaSystemMap {...system} onSelect={(node) => console.log(node?.id)} />
```

## @eva/table

Tabular telemetry data. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/table
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/table

Ví dụ:

```tsx
<div className="eu-table-wrap">
  <table className="eu-table">
    <thead>
      <tr><th>CODE</th><th>SECTOR</th><th>STATUS</th></tr>
    </thead>
    <tbody>
      <tr>
        <td className="eu-td-mono">K4-05</td>
        <td>STERNAL BIO-CORE</td>
        <td><span className="eu-badge" data-variant="emergency">CRITICAL</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

## @eva/tabs

Tabbed view switcher. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/tabs
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/tabs

Ví dụ:

```tsx
import { Tabs, TabsList, TabsTab, TabsPanel } from "@ui-sdk/react/tabs"

<Tabs defaultValue="tab-1" className="eu-tabs">
  <TabsList className="eu-tablist">
    <TabsTab value="tab-1" className="eu-tab">01 FEED</TabsTab>
  </TabsList>
  <TabsPanel value="tab-1" className="eu-tabpanel">Panel</TabsPanel>
</Tabs>
```

## @eva/toast

Dismissible notification banners. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/toast
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/toast

Ví dụ:

```tsx
<div className="eu-toast" data-variant="emergency" role="status">
  <span className="eu-toast-jp">非常事態</span>
  <span className="eu-toast-msg">SYNC EXCEEDS 400%</span>
</div>
```

## @eva/toggle-group

Multi-select toggle buttons. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/toggle-group
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/toggle-group

Ví dụ:

```tsx
import { ToggleGroup, Toggle } from "@ui-sdk/react/toggle"

<ToggleGroup multiple value={channels} onValueChange={setChannels} className="eu-toggle-group">
  <Toggle value="01" className="eu-toggle">01 AMYGDALA</Toggle>
  <Toggle value="05" className="eu-toggle">05 A10 SYNAPSE</Toggle>
</ToggleGroup>
```

## @eva/tooltip

Hover and focus label. Styled markup on @ui-sdk/react primitives; the styles come with eva-ui. Copy the markup from the docs page.

```bash
pnpm dlx shadcn@latest add @eva/tooltip
```

- **npm:** `@ui-sdk/react@0.1.0-beta.24`, `@ui-sdk/core@0.1.0-beta.24`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** không có (chỉ là markup dùng class CSS của `@eva/ui`)
- **Ghi chú:** Copy the markup from https://www.ff.bio/ui/evangelion/components/tooltip

Ví dụ:

```tsx
import { Tooltip, TooltipTrigger, TooltipContent } from "@ui-sdk/react/tooltip"

<Tooltip>
  <TooltipTrigger className="eu-btn">A.T. FIELD</TooltipTrigger>
  <TooltipContent className="eu-tooltip" sideOffset={8}>
    Octagonal phase barrier.
  </TooltipContent>
</Tooltip>
```

## @eva/topo-map

Interactive 3D topographic contour map built with Three.js. Supports elevation tiles, procedural terrain, 2D matrices, markers, spikes, zones, and stacked layers.

```bash
pnpm dlx shadcn@latest add @eva/topo-map
```

- **npm:** `@ui-sdk/core@0.1.0-beta.24`, `@ui-sdk/react@0.1.0-beta.24`, `three@0.170.0`
- **npm (dev):** `@types/three@0.170.0`
- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/topo-map.tsx`, `components/evangelion/styles/evangelion-topo-map.css`

Ví dụ:

```tsx
import { EvaTopoMap } from "@/components/evangelion/topo-map"

// Real-world elevation tiles
<EvaTopoMap
  surface={{ type: "geo", lat: 27.9881, lng: 86.925, radiusKm: 14 }}
/>

// Multi-tile grid
<EvaTopoMap
  surface={{
    type: "tiles",
    tiles: [
      [{ z: 11, x: 1517, y: 856 }, { z: 11, x: 1518, y: 856 }],
      [{ z: 11, x: 1517, y: 857 }, { z: 11, x: 1518, y: 857 }],
    ],
  }}
/>

// Procedural terrain
<EvaTopoMap
  surface={{
    type: "custom",
    seed: 3,
    radiusKm: 10,
    range: [0, 1850],
    features: [
      { kind: "caldera", x: 0, z: 0, height: 1180, radius: 0.46 },
      { kind: "peak", x: 0.6, z: -0.2, height: 1460, radius: 0.38 },
    ],
  }}
/>

// 2D matrix or flat surface
<EvaTopoMap surface={{ type: "custom", data: matrix2d, range: [0, 420] }} step={20} unit="MS" />
<EvaTopoMap surface="flat" header={false} />
```

## @eva/ui

EvaShell, the theme context, fonts, sound cues, base tokens, primitives and theme overrides (MIT licensed). Every component installs it automatically.

```bash
pnpm dlx shadcn@latest add @eva/ui
```

- **File ghi vào dự án:** `components/evangelion/shell.tsx`, `components/evangelion/theme.tsx`, `components/evangelion/fonts.ts`, `components/evangelion/sfx.ts`, `components/evangelion/styles/index.ts`, `components/evangelion/styles/evangelion.css`, `components/evangelion/styles/evangelion-themes.css`
- **Ghi chú:** MIT License. Wrap your UI in <EvaShell theme="original"> (or "modern", "mono") from @/components/evangelion/shell.

## @eva/waveform

Live dual-phase waveform with optional axis, header, readout and legend.

```bash
pnpm dlx shadcn@latest add @eva/waveform
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/waveform.tsx`, `components/evangelion/styles/evangelion-waveform.css`

Ví dụ:

```tsx
import { EvaWaveform } from "@/components/evangelion/waveform"

// bare: fills its parent, no chrome
<div style={{ height: 210 }}>
  <EvaWaveform phase={12} />
</div>

// as a card
<EvaWaveform
  phase={phase}
  title="KESTREL-04"
  subtitle="Phase alignment, live"
  readout={{ label: "OFFSET", unit: "°" }}
  legend
/>
```

## @eva/typeset

Long-form text styles in the EVA type system: .eu-typeset-article with the .typeset-eva preset. Written for this registry; not part of upstream EVA-UI.

```bash
pnpm dlx shadcn@latest add @eva/typeset
```

- **Kéo theo item:** `@eva/ui`
- **File ghi vào dự án:** `components/evangelion/styles/evangelion-typeset.css`
- **Ghi chú:** Import "@/components/evangelion/styles/evangelion-typeset.css" once, then wrap text in <div className="eu-typeset-article typeset-eva"> inside <EvaShell>. See docs/typeset.md.

