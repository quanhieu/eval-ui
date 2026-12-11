"use client";
import { useState } from "react";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";

function Row({ label, aria, value, onChange }: { label: string; aria: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="eu-ctrl-row">
      <span className="eu-ctrl-lbl">{label}</span>
      <Slider
        value={value}
        onValueChange={(v: number | number[]) => onChange(Array.isArray(v) ? v[0] : v)}
        min={0}
        max={100}
        className="eu-slider"
        aria-label={aria}
      >
        <SliderControl className="eu-slider-ctrl">
          <SliderTrack className="eu-slider-track">
            <SliderIndicator className="eu-slider-fill" />
            <SliderThumb className="eu-slider-thumb" />
          </SliderTrack>
        </SliderControl>
      </Slider>
      <span className="eu-ctrl-val">{value}%</span>
    </div>
  );
}

export function Playground() {
  const [field, setField] = useState(74);
  const [coolant, setCoolant] = useState(48);
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 460 }}>
      <Row label="A.T. FIELD" aria="Counter A.T. Field output" value={field} onChange={setField} />
      <Row label="COOLANT" aria="Bio-core coolant pressure" value={coolant} onChange={setCoolant} />
    </div>
  );
}

export const examples = {};
