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