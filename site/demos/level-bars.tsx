"use client";
import { useState } from "react";
import { EvaLevelBars } from "@/registry/evangelion/level-bars";
import { Flag, Range, Row, Stack } from "./kit";

const DISKS = [
  { key: "d1", label: "DISK 1", value: 86 },
  { key: "d2", label: "DISK 2", value: 34 },
  { key: "d3", label: "DISK 3", value: 44 },
  { key: "d4", label: "DISK 4", value: 72 },
  { key: "d5", label: "DISK 5", value: 92 },
];

export function Playground() {
  const [threshold, setThreshold] = useState(55);
  const [line, setLine] = useState(true);
  const [labels, setLabels] = useState(true);
  const [heading, setHeading] = useState(true);
  const [box, setBox] = useState(true);
  return (
    <Stack>
      <EvaLevelBars
        box={box}
        label={heading ? "KESTREL-04 // FREE SPACE" : undefined}
        aria-label={heading ? undefined : "Free space per disk"}
        threshold={threshold}
        thresholdLine={line}
        thresholdLabel={heading ? `MIN ${threshold}%` : undefined}
        labels={labels}
        columns={DISKS}
      />
      <Range label="Threshold" value={threshold} onChange={setThreshold} />
      <Row>
        <Flag pressed={line} onChange={setLine}>LINE</Flag>
        <Flag pressed={labels} onChange={setLabels}>LABELS</Flag>
        <Flag pressed={heading} onChange={setHeading}>HEADING</Flag>
        <Flag pressed={box} onChange={setBox}>BOX</Flag>
      </Row>
    </Stack>
  );
}

export const examples = {
  bare: () => (
    <div style={{ width: "100%", maxWidth: 240 }}>
      <EvaLevelBars
        aria-label="Queue depth"
        columns={[
          { key: "q1", value: 70 },
          { key: "q2", value: 45 },
          { key: "q3", value: 90 },
          { key: "q4", value: 20 },
        ]}
      />
    </div>
  ),
  "threshold-without-the-line-custom-tones": () => (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <EvaLevelBars
        segments={6}
        threshold={40}
        thresholdLine={false}
        columns={[
          { key: "n", label: "NORTH", value: 80 },
          { key: "e", label: "EAST", value: 52, tone: "amber" },
          { key: "s", label: "SOUTH", value: 30 },
          { key: "w", label: "WEST", value: 64, tone: "grey" },
        ]}
      />
    </div>
  ),
  "fully-dressed": () => (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <EvaLevelBars box label="KESTREL-04 // FREE SPACE" threshold={55} thresholdLabel="MIN 55%" columns={DISKS} />
    </div>
  ),
};
