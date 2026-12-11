"use client";
import { useState } from "react";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import { EvaHexField, type EvaHexFieldMode } from "@/registry/evangelion/hex-field";
import { Flag, Seg } from "./kit";

const HEADLINE: Record<EvaHexFieldMode, string> = {
  operation: "SHIELD HOLDING",
  breach: "SHIELD BREACHED",
  spread: "FAULT SPREADING",
};

export function Playground() {
  const [mode, setMode] = useState<EvaHexFieldMode>("operation");
  const [intensity, setIntensity] = useState(74);
  const [label, setLabel] = useState(true);
  const [bands, setBands] = useState(true);
  const alerting = mode !== "operation";
  return (
    <div className="eu-stack-md" style={{ width: "100%", maxWidth: 448 }}>
      <EvaHexField
        mode={mode}
        intensity={intensity}
        label={label}
        bands={bands}
        eyebrow="KESTREL-04"
        title={HEADLINE[mode]}
        subtitle={mode === "spread" ? "FULL IN 8S · LINEAR" : `LOAD AT ${intensity}% OF LIMIT`}
        nameplate="防壁"
        tags={alerting ? [{ code: "ZONE A-17", label: "EDGE CACHE" }] : []}
        alarm={alerting ? { line: "AFFECTED AREA", word: "ALERT" } : null}
      />
      <div className="eu-ctrl-row">
        <Seg
          label="Field mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "operation", label: "OPERATION" },
            { value: "breach", label: "BREACH", tone: "alert" },
            { value: "spread", label: "SPREAD", tone: "alert" },
          ]}
        />
        <Slider
          value={intensity}
          onValueChange={(v: number | number[]) => setIntensity(Array.isArray(v) ? v[0] : v)}
          min={20}
          max={100}
          step={1}
          className="eu-slider"
          aria-label="Field intensity"
        >
          <SliderControl className="eu-slider-ctrl">
            <SliderTrack className="eu-slider-track">
              <SliderIndicator className="eu-slider-fill" />
              <SliderThumb className="eu-slider-thumb" />
            </SliderTrack>
          </SliderControl>
        </Slider>
        <span className="eu-ctrl-val">{intensity}%</span>
        <Flag pressed={label} onChange={setLabel}>LABEL</Flag>
        <Flag pressed={bands} onChange={setBands}>BANDS</Flag>
      </div>
    </div>
  );
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%", maxWidth: 320 }}>{children}</div>;

// 4 of 10 hosts affected
const affected = 4;
const total = 10;

export const examples = {
  bare: () => (
    <W>
      <EvaHexField label={false} bands={false} frame={false} interactive={false} />
    </W>
  ),
  "title-only-plain-bands": () => (
    <W>
      <EvaHexField title="QUOTA HOLDING" intensity={58} />
    </W>
  ),
  "breach-fully-labelled": () => (
    <W>
      <EvaHexField
        mode="breach"
        intensity={86}
        eyebrow="KESTREL-04"
        title="SHIELD BREACHED"
        subtitle="ISOLATE THE ZONE"
        nameplate="防壁"
      />
    </W>
  ),
  "spread-exponential": () => (
    <W>
      <EvaHexField
        mode="spread"
        spreadDuration={6}
        spreadCurve="exponential"
        spreadLoop
        title={null}
        bands="bottom"
        tags={[{ code: "ZONE A-17", label: "EDGE CACHE" }]}
        alarm={{ line: "AFFECTED AREA", word: "ALERT" }}
      />
    </W>
  ),
  "spread-from-real-progress": () => (
    <W>
      <EvaHexField mode="spread" spreadProgress={affected / total} title="40% OF HOSTS" />
    </W>
  ),
};
