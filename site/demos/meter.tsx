"use client";
import { useState } from "react";
import { EvaMeter } from "@/registry/evangelion/meter";
import { Flag, Range, Row, Stack } from "./kit";

export function Playground() {
  const [value, setValue] = useState(64);
  const [label, setLabel] = useState(true);
  const [ticks, setTicks] = useState(true);
  const [segments, setSegments] = useState(false);
  const [box, setBox] = useState(true);
  return (
    <Stack>
      <EvaMeter
        value={value}
        low={60}
        high={85}
        optimum={20}
        label={label ? "CPU LOAD" : undefined}
        aria-label={label ? undefined : "CPU load"}
        showValue={label}
        ticks={ticks}
        segments={segments ? 20 : undefined}
        box={box}
      />
      <Range label="Meter value" value={value} onChange={setValue} />
      <Row>
        <Flag pressed={label} onChange={setLabel}>LABEL</Flag>
        <Flag pressed={ticks} onChange={setTicks}>TICKS</Flag>
        <Flag pressed={segments} onChange={setSegments}>SEGMENTS</Flag>
        <Flag pressed={box} onChange={setBox}>BOX</Flag>
      </Row>
    </Stack>
  );
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%", maxWidth: 360 }}>{children}</div>;

export const examples = {
  bare: () => (
    <W>
      <EvaMeter value={48} aria-label="Battery" />
    </W>
  ),
  "segmented-high-is-good": () => (
    <W>
      <EvaMeter value={28} low={20} high={50} optimum={90} segments={16} label="BATTERY" showValue />
    </W>
  ),
  "units-and-ticks": () => (
    <W>
      <EvaMeter
        value={412}
        max={512}
        label="DISK"
        showValue
        formatValue={(v, { max }) => `${v} / ${max} GB`}
        ticks={8}
        tone="grey"
      />
    </W>
  ),
  "fully-dressed": () => (
    <W>
      <EvaMeter value={91} low={60} high={85} optimum={20} label="KESTREL-04 // CPU LOAD" showValue ticks size="lg" box />
    </W>
  ),
};
