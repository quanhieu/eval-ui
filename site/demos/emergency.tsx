"use client";
import { useState } from "react";
import { Button } from "@ui-sdk/react/button";
import { EvaEmergency, EvaEmergencyTrigger } from "@/registry/evangelion/emergency";

type Alarm = { open: boolean; withMessage: boolean };

export function Playground() {
  const [alarm, setAlarm] = useState<Alarm>({ open: false, withMessage: false });
  const [acks, setAcks] = useState(0);
  const state = alarm.open ? "RAISED" : acks > 0 ? `ACKNOWLEDGED ×${acks}` : "CLEAR";
  return (
    <div className="eu-stack-md eu-center">
      <div className="eu-inline-meta">
        ALARM STATE: <strong className={alarm.open ? "eu-txt-alert" : "eu-txt-mint"}>{state}</strong>
      </div>
      <div className="eu-ctrl-row">
        <Button className="eu-btn" data-variant="emergency" onClick={() => setAlarm({ open: true, withMessage: false })}>
          RAISE EMERGENCY
        </Button>
        <Button className="eu-btn" data-variant="secondary" onClick={() => setAlarm({ open: true, withMessage: true })}>
          RAISE WITH MESSAGE
        </Button>
      </div>
      <EvaEmergency
        open={alarm.open}
        onOpenChange={(open) => setAlarm((a) => ({ ...a, open }))}
        onAcknowledge={() => setAcks((n) => n + 1)}
        code={alarm.withMessage ? "K4-ALM-0712 · SECTOR 9" : undefined}
        message={
          alarm.withMessage
            ? "Containment pressure lost in the lower cage. KESTREL-04 restraint bolts are holding on reserve power."
            : undefined
        }
      />
    </div>
  );
}

export const examples = {
  "trigger-button": () => (
    <EvaEmergencyTrigger className="eu-btn" data-variant="emergency">
      RAISE EMERGENCY
    </EvaEmergencyTrigger>
  ),
  "custom-label-message-and-code": () => (
    <EvaEmergencyTrigger
      className="eu-btn"
      emergency={{
        label: "EVACUATE",
        code: "K4-EVC-0031",
        message: "Lower cage venting. Clear decks 7 through 9.",
        from: "left",
        pulse: "blink",
      }}
    >
      RAISE EVACUATION
    </EvaEmergencyTrigger>
  ),
};
