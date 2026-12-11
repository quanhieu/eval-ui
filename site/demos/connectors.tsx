"use client";
import { useState } from "react";
import { Button } from "@ui-sdk/react/button";
import {
  CONNECTORS_TOTAL,
  EvaConnectors,
  connectorsPreset,
  useConnectorsAutoplay,
  type ConnectorsLevel,
} from "@/registry/evangelion/connectors";
import { Seg } from "./kit";

const Seated = ({ n }: { n: number }) => (
  <span className="eu-inline-meta">
    SEATED{" "}
    <strong>
      {n}/{CONNECTORS_TOTAL}
    </strong>
  </span>
);

export function Playground() {
  const [level, setLevel] = useState<ConnectorsLevel>("critical");
  const [seated, setSeated] = useState<string[]>(() => connectorsPreset("critical"));
  const [sweep, setSweep] = useState(0);
  const [autoplay, setAutoplay] = useState(false);
  const live = useConnectorsAutoplay(seated, { running: autoplay });
  const shown = autoplay ? live : seated;

  const pick = (next: ConnectorsLevel) => {
    setLevel(next);
    setSeated(connectorsPreset(next));
    setSweep((n) => n + 1);
  };

  return (
    <div className="eu-stack-md" style={{ width: "100%" }}>
      <div className="eu-wrap-row" style={{ justifyContent: "space-between" }}>
        <Seg
          label="Connector state"
          value={level}
          onChange={pick}
          options={[
            { value: "standby", label: "ALL SEATED", tone: "mint" },
            { value: "contact", label: "CONTACT" },
            { value: "critical", label: "CRITICAL", tone: "alert" },
            { value: "berserk", label: "SEVERED", tone: "alert" },
          ]}
        />
        <div className="eu-wrap-row" style={{ gap: 10, alignItems: "center" }}>
          <Seated n={shown.length} />
          <Button className="eu-btn" data-variant="nominal" aria-pressed={autoplay} onClick={() => setAutoplay((a) => !a)}>
            {autoplay ? "STOP AUTOPLAY" : "AUTOPLAY"}
          </Button>
          <Button className="eu-btn" data-variant="nominal" onClick={() => setSweep((n) => n + 1)}>
            REPLAY SWEEP
          </Button>
        </div>
      </div>
      <EvaConnectors value={shown} onValueChange={setSeated} interactive={!autoplay} sweepKey={sweep} />
    </div>
  );
}

function Coupling() {
  const [seated, setSeated] = useState<string[]>(() => connectorsPreset("critical"));
  return (
    <div className="eu-stack-md" style={{ width: "100%" }}>
      <div className="eu-wrap-row" style={{ gap: 10, alignItems: "center" }}>
        <Button className="eu-btn" data-variant="nominal" onClick={() => setSeated(connectorsPreset("standby"))}>
          SEAT ALL
        </Button>
        <Button className="eu-btn" data-variant="emergency" onClick={() => setSeated([])}>
          SEVER ALL
        </Button>
        <Seated n={seated.length} />
      </div>
      <EvaConnectors variant="coupling" value={seated} onValueChange={setSeated} />
    </div>
  );
}

const STANDBY = connectorsPreset("standby");

function CouplingAutoplay() {
  const live = useConnectorsAutoplay(STANDBY);
  return <EvaConnectors variant="coupling" value={live} interactive={false} />;
}

function Autoplay() {
  const live = useConnectorsAutoplay(STANDBY);
  return <EvaConnectors value={live} interactive={false} />;
}

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: "100%" }}>{children}</div>;

export const examples = {
  default: () => (
    <W>
      <EvaConnectors value={connectorsPreset("critical")} interactive={false} />
    </W>
  ),
  "no-border-lines": () => (
    <W>
      <EvaConnectors value={connectorsPreset("critical")} borderLine={false} absoluteLines={false} interactive={false} />
    </W>
  ),
  "absolute-lines-only": () => (
    <W>
      <EvaConnectors value={connectorsPreset("critical")} traces={false} labels="codes" interactive={false} />
    </W>
  ),
  "no-text": () => (
    <W>
      <EvaConnectors
        value={connectorsPreset("contact")}
        traces={false}
        borderLine={false}
        absoluteLines={false}
        labels="none"
        interactive={false}
      />
    </W>
  ),
  coupling: () => <Coupling />,
  "coupling-on-autoplay": () => (
    <W>
      <CouplingAutoplay />
    </W>
  ),
  autoplay: () => (
    <W>
      <Autoplay />
    </W>
  ),
};
