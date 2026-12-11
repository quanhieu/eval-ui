"use client";
import { useState } from "react";
import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle";

const CHANNELS = [
  ["01", "01 AMYGDALA"],
  ["02", "02 HIPPOCAMPUS"],
  ["03", "03 PARIETAL"],
  ["04", "04 MOTOR"],
  ["05", "05 A10 SYNAPSE"],
] as const;

export function Playground() {
  const [active, setActive] = useState<string[]>(["01", "02", "05"]);
  const sorted = CHANNELS.map(([v]) => v).filter((v) => active.includes(v));
  return (
    <div className="eu-stack-sm eu-center">
      <ToggleGroup
        multiple
        value={active}
        onValueChange={(v: string[]) => setActive(v)}
        className="eu-toggle-group"
        aria-label="Active cortical nerve channels"
      >
        {CHANNELS.map(([v, label]) => (
          <Toggle key={v} value={v} className="eu-toggle">
            {label}
          </Toggle>
        ))}
      </ToggleGroup>
      <div className="eu-inline-meta">
        ACTIVE CHANNELS: <strong>{sorted.length ? sorted.join(" · ") : "NONE"}</strong>
      </div>
    </div>
  );
}

export const examples = {};
