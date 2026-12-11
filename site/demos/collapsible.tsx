"use client";
import { useState } from "react";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";

export function Playground() {
  const [open, setOpen] = useState(true);
  return (
    <Collapsible open={open} onOpenChange={(o: boolean) => setOpen(o)} className="eu-collapsible">
      <div className="eu-coll-head">
        <div>
          <div className="eu-coll-jp">機密記録 · FILE 4088</div>
          <div className="eu-coll-title">ENTRY PLUG BIO-METRICS</div>
        </div>
        <CollapsibleTrigger className="eu-btn" data-variant="secondary">
          {open ? "CONCEAL" : "DECLASSIFY"}
        </CollapsibleTrigger>
      </div>
      <CollapsiblePanel className="eu-coll-panel">
        <div className="eu-kv-row">
          <span>PLUG DEPTH</span>
          <strong className="eu-txt-alert">−14.6 (NEGATIVE)</strong>
        </div>
        <div className="eu-kv-row">
          <span>LCL OXYGENATION</span>
          <strong className="eu-txt-mint">99.9984%</strong>
        </div>
        <div className="eu-kv-row">
          <span>EGO BOUNDARY</span>
          <strong>STABLE · MONITOR A10</strong>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}

export const examples = {};
