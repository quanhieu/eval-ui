"use client";
import { useState } from "react";
import { EvaStatusPlate, type EvaStatusTone } from "@/registry/evangelion/sync/status-plate";
import { Row, Seg } from "./kit";

const LIVE: Record<EvaStatusTone, { label?: string; labelJp?: string }> = {
  neutral: {},
  ok: { label: "IN STEP" },
  warn: { label: "LAGGING" },
  alert: { label: "REPLICA BEHIND", labelJp: "遅延" },
};

export function Playground() {
  const [tone, setTone] = useState<EvaStatusTone>("ok");
  return (
    <div className="eu-stack-md eu-center">
      <Row>
        <EvaStatusPlate tone="neutral" live={false} />
        <EvaStatusPlate tone="ok" live={false} />
        <EvaStatusPlate tone="warn" live={false} />
        <EvaStatusPlate tone="alert" live={false} />
      </Row>
      <Row>
        <Seg
          label="Plate tone"
          value={tone}
          onChange={setTone}
          options={[
            { value: "neutral", label: "NEUTRAL" },
            { value: "ok", label: "OK" },
            { value: "warn", label: "WARN" },
            { value: "alert", label: "ALERT", tone: "alert" },
          ]}
        />
        <EvaStatusPlate tone={tone} {...LIVE[tone]} />
      </Row>
    </div>
  );
}

export const examples = {
  "bare-tone-only": () => <EvaStatusPlate tone="ok" live={false} />,
  "with-secondary-text": () => <EvaStatusPlate tone="alert" label="REPLICA BEHIND" labelJp="遅延" live={false} />,
};
