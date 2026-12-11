"use client";
import { EvaEmergencyHex } from "@/registry/evangelion/emergency-hex";

export function Playground() {
  return (
    <div className="eu-stack-md eu-center">
      <div className="eu-hex-cluster" role="group" aria-label="Three emergency tiles">
        <EvaEmergencyHex decorative style={{ left: 0, top: "25.6%" }} />
        <EvaEmergencyHex decorative style={{ left: "38.4%", top: 0 }} />
        <EvaEmergencyHex decorative style={{ left: "38.4%", top: "50.4%" }} />
      </div>
      <div className="eu-hex-row">
        <EvaEmergencyHex size={96} />
        <EvaEmergencyHex word="EVACUATE" tone="amber" size={96} />
        <EvaEmergencyHex word="STANDBY" tone="grey" size={96} />
        <EvaEmergencyHex size={96} lit />
      </div>
    </div>
  );
}

export const examples = {
  default: () => <EvaEmergencyHex />,
  "custom-word-size-and-tone": () => (
    <div className="eu-wrap-row">
      <EvaEmergencyHex word="LOCKDOWN" size={140} tone="amber" />
      <EvaEmergencyHex word="STANDBY" size={140} tone="grey" />
    </div>
  ),
  "lit-without-grain": () => <EvaEmergencyHex word="KESTREL-04" size={160} lit grain={false} />,
};
