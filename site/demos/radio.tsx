"use client";
import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio";

const ITEMS = [
  { value: "external", label: "External Umbilical Cable · Unlimited", jp: "外部電源" },
  { value: "internal-std", label: "Internal Battery · 05:00 Standard Output", jp: "内部通常" },
  { value: "internal-max", label: "Internal Battery · 01:00 Maximum Combat Draw", jp: "内部最大" },
];

export function Playground() {
  return (
    <RadioGroup defaultValue="internal-std" className="eu-radio-group" aria-label="Main energy supply mode">
      {ITEMS.map((it) => (
        <label key={it.value} className="eu-radio-row">
          <Radio value={it.value} className="eu-radio-btn">
            <RadioIndicator className="eu-radio-dot" />
          </Radio>
          <span className="eu-check-label">{it.label}</span>
          <span className="eu-check-jp">{it.jp}</span>
        </label>
      ))}
    </RadioGroup>
  );
}

export const examples = {};
