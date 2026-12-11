"use client";
import { useState } from "react";

const VOTES = [
  { vote: "approved", label: "APPROVED // 可決" },
  { vote: "rejected", label: "REJECTED // 否決" },
  { vote: "deliberating", label: "DELIBERATING // 審議中" },
] as const;

export function Playground() {
  const [i, setI] = useState(0);
  const cycle = () => setI((n) => (n + 1) % VOTES.length);
  const v = VOTES[i];
  return (
    <div className="eu-card-grid">
      <article className="eu-episode-card">
        <div className="eu-ep-kicker">EPISODE: 01</div>
        <div className="eu-ep-jp">
          <span>使</span>
          <span>徒、襲来</span>
        </div>
        <div className="eu-ep-sub">ANGEL ATTACK // MATISSE EB 800</div>
      </article>
      <article className="eu-monolith-card">
        <div className="eu-mono-top">COUNCIL // 01</div>
        <div className="eu-mono-num" aria-hidden="true">01</div>
        <div className="eu-mono-label">SOUND ONLY</div>
      </article>
      <article
        className="eu-chamber-card"
        data-vote={v.vote}
        role="button"
        tabIndex={0}
        onClick={cycle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            cycle();
          }
        }}
      >
        <div className="eu-chamber-code">NODE-02 · CLICK TO CYCLE</div>
        <div className="eu-chamber-name">CORTEX·2</div>
        <div className="eu-chamber-verdict">{v.label}</div>
      </article>
    </div>
  );
}

export const examples = {};
