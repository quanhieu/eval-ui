"use client";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";

const FEEDS = [
  {
    value: "anatomy",
    tab: "01 ANATOMY",
    head: "機体診断 // UNIT KESTREL-04:",
    body: "Port shoulder pylon integrity 34%. Sternal bio-core temperature 139.6°C. Hard-cut transition with zero crossfade.",
  },
  {
    value: "harmonics",
    tab: "02 HARMONICS",
    head: "神経同調 // A10 SYNAPSE:",
    body: "Synchronization holding at 74.2%. Phase offset +12 rad. Monitor mental contamination below 65%.",
  },
  {
    value: "core",
    tab: "03 CORE HEX",
    head: "隔壁汚染 // BIO-CORE MATRIX:",
    body: "82 of 127 hexagonal containment cells breached. Inject coolant flood to halt upward spread.",
  },
  {
    value: "triad",
    tab: "04 TRIAD",
    head: "三層決議 // TRIAD VOTE:",
    body: "THALAMUS·1 Approved · CORTEX·2 Approved · MEDULLA·3 Rejected. Majority verdict: 可決.",
  },
];

export function Playground() {
  return (
    <Tabs defaultValue="anatomy" className="eu-tabs" style={{ width: "100%", maxWidth: 540 }}>
      <TabsList className="eu-tablist" aria-label="Monitor feed tabs">
        {FEEDS.map((f) => (
          <TabsTab key={f.value} value={f.value} className="eu-tab">
            {f.tab}
          </TabsTab>
        ))}
      </TabsList>
      {FEEDS.map((f) => (
        <TabsPanel key={f.value} value={f.value} className="eu-tabpanel">
          <strong>{f.head}</strong> {f.body}
        </TabsPanel>
      ))}
    </Tabs>
  );
}

export const examples = {};
