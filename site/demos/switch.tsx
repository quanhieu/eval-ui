"use client";
import { Switch, SwitchThumb } from "@ui-sdk/react/switch";

const ITEMS = [
  { label: "DUMMY PLUG OVERRIDE", jp: "ダミーシステム", on: false },
  { label: "RESTRAINT PYLON LOCKS", jp: "拘束翼固定", on: true },
  { label: "TERMINAL BULKHEAD SEAL", jp: "隔壁閉鎖", on: true },
];

export function Playground() {
  return (
    <div className="eu-stack-sm" style={{ width: "100%", maxWidth: 440 }}>
      {ITEMS.map((it) => (
        <label key={it.label} className="eu-switch-row">
          <div>
            <div className="eu-check-label">{it.label}</div>
            <div className="eu-check-jp">{it.jp}</div>
          </div>
          <Switch defaultChecked={it.on} className="eu-switch">
            <SwitchThumb className="eu-switch-thumb" />
          </Switch>
        </label>
      ))}
    </div>
  );
}

export const examples = {};
