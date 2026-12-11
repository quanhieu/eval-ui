"use client";
import { useCallback, useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { EvaAlertFlash, type AlertFlashVariant } from "@/registry/evangelion/alert-flash";
import { Seg } from "./kit";

type Align = "center" | "marquee";

export function Playground() {
  const [variant, setVariant] = useState<AlertFlashVariant>("emergency");
  const [align, setAlign] = useState<Align>("center");
  const [fired, setFired] = useState(false);
  const done = useCallback(() => setFired(false), []);
  return (
    <div className="eu-stack-md" style={{ width: "100%" }}>
      <div className="eu-wrap-row" style={{ justifyContent: "space-between", gap: 10 }}>
        <Seg
          label="Alert flash look"
          value={variant}
          onChange={setVariant}
          options={[
            { value: "emergency", label: "EMERGENCY", tone: "alert" },
            { value: "danger", label: "DANGER", tone: "alert" },
            { value: "alert", label: "ALERT" },
          ]}
        />
        <Seg
          label="Word layout"
          value={align}
          onChange={setAlign}
          options={[
            { value: "center", label: "CENTER" },
            { value: "marquee", label: "MARQUEE" },
          ]}
        />
        <Button className="eu-btn" data-variant="emergency" onClick={() => setFired(true)}>
          FIRE FULL SCREEN · 3 S
        </Button>
      </div>
      <div className="eu-af-stage">
        <EvaAlertFlash variant={variant} align={align} contained />
      </div>
      <EvaAlertFlash key={`${variant}-${align}`} variant={variant} align={align} open={fired} duration={3000} onDone={done} />
    </div>
  );
}

const Box = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: "relative", width: "100%", height: 220, overflow: "hidden" }}>{children}</div>
);

export const examples = {
  "danger-with-a-tag": () => (
    <Box>
      <EvaAlertFlash variant="danger" word="OVERHEAT" jp="過熱" tag="CORE" contained />
    </Box>
  ),
  "alert-slow-and-centred": () => (
    <Box>
      <EvaAlertFlash variant="alert" word="LOCKDOWN" tag="SECTOR 7" align="center" rate={1} contained />
    </Box>
  ),
  "emergency-marquee": () => (
    <Box>
      <EvaAlertFlash variant="emergency" word="KESTREL-04" speed={0.3} contained />
    </Box>
  ),
};
