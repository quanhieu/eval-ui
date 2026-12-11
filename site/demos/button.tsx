"use client";
import { useState } from "react";
import { Button } from "@ui-sdk/react/button";

export function Playground() {
  const [count, setCount] = useState(0);
  const hit = () => setCount((c) => c + 1);
  return (
    <div className="eu-stack-md eu-center">
      <div className="eu-wrap-row">
        <Button className="eu-btn" data-variant="primary" onClick={hit}>EXECUTE DIRECTIVE</Button>
        <Button className="eu-btn" data-variant="secondary" onClick={hit}>STANDBY MODE</Button>
        <Button className="eu-btn" data-variant="nominal" onClick={hit}>INVERT A.T. FIELD</Button>
        <Button className="eu-btn" data-variant="emergency" onClick={hit}>EMERGENCY OVERRIDE</Button>
        <Button className="eu-btn" data-variant="monolith" onClick={hit}>EPISODE: 01</Button>
        <Button className="eu-btn" data-variant="secondary" disabled>LOCKED</Button>
      </div>
      <div className="eu-inline-meta">
        ACTIVATIONS LOGGED: <strong>{String(count).padStart(3, "0")}</strong>
      </div>
    </div>
  );
}

export const examples = {
  "button-variants": () => (
    <div className="eu-wrap-row">
      <Button className="eu-btn" data-variant="primary">PRIMARY</Button>
      <Button className="eu-btn" data-variant="secondary">SECONDARY</Button>
      <Button className="eu-btn" data-variant="nominal">NOMINAL</Button>
      <Button className="eu-btn" data-variant="emergency">EMERGENCY</Button>
      <Button className="eu-btn" data-variant="monolith">MONOLITH</Button>
    </div>
  ),
};
