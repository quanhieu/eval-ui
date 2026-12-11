"use client";
import { useState } from "react";
import { EvaProgress } from "@/registry/evangelion/progress";
import { Flag, Range, Row, Seg, Stack } from "./kit";

type Tone = "mint" | "amber" | "red" | "grey";

export function Playground() {
  const [value, setValue] = useState(62);
  const [tone, setTone] = useState<Tone>("mint");
  const [label, setLabel] = useState(true);
  const [showValue, setShowValue] = useState(true);
  const [box, setBox] = useState(true);
  const [indeterminate, setIndeterminate] = useState(false);
  return (
    <Stack>
      <EvaProgress
        value={value}
        tone={tone}
        label={label ? "UPLOAD" : undefined}
        aria-label="Upload"
        showValue={showValue}
        box={box}
        indeterminate={indeterminate}
      />
      <Range label="Progress value" value={value} onChange={setValue} />
      <Row>
        <Seg
          label="Tone"
          value={tone}
          onChange={setTone}
          options={[
            { value: "mint", label: "MINT" },
            { value: "amber", label: "AMBER" },
            { value: "red", label: "RED", tone: "alert" },
            { value: "grey", label: "GREY" },
          ]}
        />
        <Flag pressed={label} onChange={setLabel}>LABEL</Flag>
        <Flag pressed={showValue} onChange={setShowValue}>VALUE</Flag>
        <Flag pressed={box} onChange={setBox}>BOX</Flag>
        <Flag pressed={indeterminate} onChange={setIndeterminate}>INDETERMINATE</Flag>
      </Row>
    </Stack>
  );
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%", maxWidth: 360 }}>{children}</div>;

export const examples = {
  bare: () => (
    <W>
      <EvaProgress value={40} aria-label="Upload" />
    </W>
  ),
  "indeterminate-small": () => (
    <W>
      <EvaProgress indeterminate size="sm" label="SYNCING" />
    </W>
  ),
  "custom-readout": () => (
    <W>
      <EvaProgress value={3} max={12} label="FILES" showValue formatValue={(v, { max }) => `${v} OF ${max}`} tone="amber" />
    </W>
  ),
  "fully-dressed": () => (
    <W>
      <EvaProgress value={78} label="KESTREL-04 // UPLOAD" showValue size="lg" box />
    </W>
  ),
};
