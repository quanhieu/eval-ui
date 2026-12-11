"use client";
import { useEffect, useRef, useState } from "react";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { EvaCountdownDigits } from "@/registry/evangelion/seven-seg";

type Tempo = "stop" | "slow" | "normal" | "racing" | "danger";
type Power = "internal" | "external";

/** seconds drained per real second, per tempo */
const RATE: Record<Tempo, number> = { stop: 0, slow: 0.45, normal: 1, racing: 1.4, danger: 2.8 };
/** external power recharges the reserve to the 5:00 cap */
const CAP = 300;
const RECHARGE = 8;
const START = 4 * 60 + 54.08;

function split(t: number) {
  const cs = Math.max(0, Math.round(t * 100));
  const m = Math.floor(cs / 6000);
  const s = Math.floor((cs % 6000) / 100);
  const c = cs % 100;
  return { mins: String(m), secs: String(s).padStart(2, "0"), centis: String(c).padStart(2, "0") };
}

export function Playground() {
  const [tempo, setTempo] = useState<Tempo>("racing");
  const [power, setPower] = useState<Power>("internal");
  const [left, setLeft] = useState(START);
  const cfg = useRef({ tempo, power });
  useEffect(() => {
    cfg.current = { tempo, power };
  }, [tempo, power]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const { tempo: tp, power: pw } = cfg.current;
      setLeft((t) => (pw === "external" ? Math.min(CAP, t + RECHARGE * dt) : Math.max(0, t - RATE[tp] * dt)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const d = split(left);
  return (
    <div className="eu-countdown-chassis" data-power={power}>
      <div className="eu-cd-beam-top" aria-hidden="true" />
      <div className="eu-cd-grid">
        <div className="eu-cd-left">
          <div className="eu-cd-head">
            <span className="eu-cd-jp">活動限界まで</span>
            <span className="eu-cd-en">ACTIVE TIME REMAINING</span>
          </div>
          <EvaCountdownDigits mins={d.mins} secs={d.secs} centis={d.centis} className="eu-cd-svg" />
          <SegmentedControl
            value={tempo}
            onValueChange={(v) => v && setTempo(v as Tempo)}
            className="eu-cd-lamps"
            aria-label="Countdown drain tempo"
          >
            {(["stop", "slow", "normal", "racing", "danger"] as const).map((t) => (
              <SegmentedControlItem key={t} value={t} className="eu-cd-lamp">
                <span>{t.toUpperCase()}</span>
                <i className="eu-cd-lamp-bar" aria-hidden="true" />
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
        <div className="eu-cd-right">
          <button type="button" className="eu-cd-power-box" data-lit={power === "internal"} onClick={() => setPower("internal")}>
            <span>
              <strong>内部</strong>
              <small>INTERNAL</small>
            </span>
            <i className="eu-cd-stripes" aria-hidden="true" />
          </button>
          <div className="eu-cd-mid-plate">
            <strong>主電源供給システム</strong>
            <small>MAIN ENERGY SUPPLY SYSTEM</small>
          </div>
          <button type="button" className="eu-cd-power-box" data-lit={power === "external"} onClick={() => setPower("external")}>
            <span>
              <strong>外部</strong>
              <small>EXTERNAL</small>
            </span>
            <i className="eu-cd-stripes" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

const W = { width: "100%", maxWidth: 420 } as const;

export const examples = {
  "internal-reserve": () => (
    <div className="eu-countdown-chassis" data-power="internal" style={W}>
      <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
    </div>
  ),
  "external-power": () => (
    <div className="eu-countdown-chassis" data-power="external" style={W}>
      <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
    </div>
  ),
  "final-seconds": () => (
    <div className="eu-countdown-chassis" data-power="internal" style={W}>
      <EvaCountdownDigits mins="0" secs="09" centis="87" className="eu-cd-svg" />
    </div>
  ),
};
