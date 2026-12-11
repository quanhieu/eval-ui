"use client";
import { useState } from "react";
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox";

const ITEMS = [
  { value: "lcl", label: "LCL Pressurization (99.998%)", jp: "LCL注水" },
  { value: "a10", label: "A10 Nerve Synapse Bridge", jp: "神経接続" },
  { value: "umbilical", label: "External Umbilical Cable Lock", jp: "外部電源" },
  { value: "bolts", label: "Release Shoulder Restraint Bolts", jp: "拘束具" },
];

export function Playground() {
  const [value, setValue] = useState<string[]>(["lcl", "a10"]);
  return (
    <div className="eu-stack-sm" style={{ width: "100%", maxWidth: 440 }}>
      <CheckboxGroup
        value={value}
        onValueChange={(v: string[]) => setValue(v)}
        className="eu-check-group"
        aria-label="Launch sequence pre-flight checks"
      >
        {ITEMS.map((it) => (
          <label key={it.value} className="eu-check-row">
            <Checkbox value={it.value} className="eu-check-box">
              <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
            </Checkbox>
            <span className="eu-check-label">{it.label}</span>
            <span className="eu-check-jp">{it.jp}</span>
          </label>
        ))}
      </CheckboxGroup>
      <div className="eu-inline-meta">
        VERIFIED STAGES: <strong>{value.length} / {ITEMS.length}</strong>
      </div>
    </div>
  );
}

export const examples = {};
