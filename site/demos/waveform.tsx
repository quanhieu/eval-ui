"use client";
import { useState } from "react";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import { EvaWaveform } from "@/registry/evangelion/waveform";
import { Flag } from "./kit";

export function Playground() {
  const [phase, setPhase] = useState(14);
  const [reference, setReference] = useState(false);
  const [axis, setAxis] = useState(true);
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 620 }}>
      <div className="eu-harmonics-frame">
        <EvaWaveform phase={phase} reference={reference} axis={axis} ariaLabel="KESTREL-04 phase waveform" />
      </div>
      <div className="eu-ctrl-row">
        <span className="eu-ctrl-lbl">PHASE</span>
        <Slider
          value={phase}
          onValueChange={(v: number | number[]) => setPhase(Array.isArray(v) ? v[0] : v)}
          min={-50}
          max={50}
          step={1}
          className="eu-slider"
          aria-label="Phase offset"
        >
          <SliderControl className="eu-slider-ctrl">
            <SliderTrack className="eu-slider-track">
              <SliderIndicator className="eu-slider-fill" />
              <SliderThumb className="eu-slider-thumb" />
            </SliderTrack>
          </SliderControl>
        </Slider>
        <span className="eu-ctrl-val">{phase > 0 ? `+${phase}` : phase}</span>
        <Flag pressed={reference} onChange={setReference}>REFERENCE</Flag>
        <Flag pressed={axis} onChange={setAxis}>AXIS</Flag>
      </div>
    </div>
  );
}

export const examples = {
  bare: () => (
    <div style={{ width: "100%", maxWidth: 520 }}>
      <EvaWaveform phase={8} axis={false} grid={false} height={140} />
    </div>
  ),
  "header-readout-and-legend": () => (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <EvaWaveform
        phase={31}
        title="KESTREL-04"
        subtitle="Phase alignment · out of tolerance"
        readout={{ label: "OFFSET", unit: "°" }}
        legend
      />
    </div>
  ),
  "custom-colours-theme-tokens-and-axis": () => (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <EvaWaveform
        title="Reference carrier"
        reference
        ticks={{ min: 0, max: 100, step: 25, format: (n) => `${n}%` }}
        legend={[
          { label: "REFERENCE", tone: "reference" },
          { label: "CARRIER", tone: "carrier" },
        ]}
        colors={{ reference: ["var(--eu-accent)", "var(--eu-ink)"], carrier: "var(--eu-border-soft)" }}
      />
    </div>
  ),
};
