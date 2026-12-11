"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";

const UNITS = [
  { value: "kestrel-04", label: "UNIT KESTREL-04 · ACTIVE", jp: "四号機" },
  { value: "osprey-02", label: "UNIT OSPREY-02 · STANDBY", jp: "二号機" },
  { value: "harrier-00", label: "UNIT HARRIER-00 · PROTOTYPE", jp: "零号機" },
  { value: "dummy-01", label: "DUMMY SYSTEM · SYNTHETIC", jp: "ダミー" },
];

export function Playground() {
  return (
    <div style={{ width: "100%", maxWidth: 340 }}>
      <Select defaultValue="kestrel-04">
        <SelectTrigger className="eu-select-trigger" aria-label="Assigned unit">
          <SelectValue placeholder="SELECT UNIT..." />
          <span aria-hidden="true">▾</span>
        </SelectTrigger>
        <SelectContent className="eu-select-content">
          <SelectList className="eu-select-list">
            {UNITS.map((u) => (
              <SelectItem key={u.value} value={u.value} label={u.label} className="eu-select-item">
                <SelectItemIndicator className="eu-select-ind">▶</SelectItemIndicator>
                <SelectItemText className="eu-select-text">{u.label}</SelectItemText>
                <span className="eu-select-jp">{u.jp}</span>
              </SelectItem>
            ))}
          </SelectList>
        </SelectContent>
      </Select>
    </div>
  );
}

export const examples = {};
