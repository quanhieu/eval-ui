"use client";

export function Playground() {
  return (
    <div className="eu-wrap-row">
      <span className="eu-badge" data-variant="amber">PRIORITY: AAA</span>
      <span className="eu-badge" data-variant="blue">PATTERN: BLUE</span>
      <span className="eu-badge" data-variant="mint">SYNC 74.2% · NOMINAL</span>
      <span className="eu-badge" data-variant="emergency">APPROACHING LIMITS</span>
      <span className="eu-badge" data-variant="red-plate">REFUSED</span>
      <span className="eu-badge" data-variant="monolith">SOUND ONLY</span>
    </div>
  );
}

export const examples = {
  "status-variants": () => (
    <div className="eu-wrap-row">
      <span className="eu-badge" data-variant="amber">PRIORITY: AAA</span>
      <span className="eu-badge" data-variant="blue">PATTERN: BLUE</span>
      <span className="eu-badge" data-variant="mint">NOMINAL</span>
      <span className="eu-badge" data-variant="emergency">CRITICAL</span>
      <span className="eu-badge" data-variant="red-plate">REFUSED</span>
    </div>
  ),
};
