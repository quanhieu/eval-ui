"use client";
import { useMemo, useState } from "react";
import { Button } from "@ui-sdk/react/button";
import {
  EvaSystemMap,
  systemMapFail,
  systemMapFleet,
  systemMapKubernetes,
  systemMapTriad,
  useSystemMapCascade,
  type EvaSystemMapData,
  type SystemMapNode,
} from "@/registry/evangelion/system-map";
import { Seg } from "./kit";

type Sample = "triad" | "cluster" | "fleet";

const TARGET: Record<Sample, string> = { triad: "medulla", cluster: "node-c", fleet: "relay-east" };
const INITIAL: Record<Sample, string[]> = { triad: [], cluster: ["node-c"], fleet: [] };

const triadBase = systemMapTriad("contact");
const clusterBase = systemMapKubernetes([]);
const fleetBase = systemMapFleet([], { regions: 6, units: 40 });

function build(sample: Sample, failed: string[]): EvaSystemMapData {
  if (sample === "triad") return systemMapTriad("contact", failed);
  return systemMapFail(sample === "cluster" ? clusterBase : fleetBase, failed);
}

const nameOf = (n: SystemMapNode | undefined) => (n ? (n.code ? `${n.label}·${n.code}` : n.label) : "");

export function Playground() {
  const [sample, setSample] = useState<Sample>("triad");
  const [failedBy, setFailedBy] = useState<Record<Sample, string[]>>(INITIAL);
  const [picked, setPicked] = useState<string | null>(null);
  const failed = failedBy[sample];
  const data = useMemo(() => build(sample, failed), [sample, failed]);
  const cascade = useSystemMapCascade(data);
  const shown = sample === "fleet" ? cascade.data : data;

  const base = sample === "triad" ? triadBase : sample === "cluster" ? clusterBase : fleetBase;
  const targetId = picked && base.nodes.some((n) => n.id === picked && n.kind !== "core" && n.kind !== "hub") ? picked : TARGET[sample];
  const target = base.nodes.find((n) => n.id === targetId);
  const isFailed = failed.includes(targetId);
  const count = shown.nodes.filter((n) => n.status === "fail").length;
  const cascadeActive = cascade.running || cascade.done;

  const switchSample = (s: Sample) => {
    setSample(s);
    setPicked(null);
    cascade.reset();
  };
  const toggle = () =>
    setFailedBy((f) => ({
      ...f,
      [sample]: isFailed ? f[sample].filter((x) => x !== targetId) : [...f[sample], targetId],
    }));

  return (
    <div className="eu-sysmap-demo">
      <div className="eu-wrap-row" style={{ justifyContent: "space-between", gap: 10 }}>
        <Seg
          label="Sample system"
          value={sample}
          onChange={switchSample}
          options={[
            { value: "triad", label: "TRIAD" },
            { value: "cluster", label: "CLUSTER" },
            { value: "fleet", label: "FLEET" },
          ]}
        />
        <div className="eu-wrap-row" style={{ gap: 10, alignItems: "center" }}>
          <span className="eu-sysmap-demo-meta" data-hot={count > 0 ? "" : undefined}>
            FAILED <strong>{String(count).padStart(2, "0")}</strong>
          </span>
          {sample === "fleet" ? (
            cascadeActive ? (
              <Button className="eu-btn" data-variant="nominal" onClick={cascade.reset}>
                RESET FLEET
              </Button>
            ) : (
              <Button className="eu-btn" data-variant="emergency" onClick={cascade.start}>
                CASCADE
              </Button>
            )
          ) : null}
          <Button className="eu-btn" data-variant={isFailed ? "nominal" : "emergency"} onClick={toggle}>
            {isFailed ? "RESTORE" : "FAIL"} {nameOf(target)}
          </Button>
        </div>
      </div>
      <EvaSystemMap
        key={sample}
        {...shown}
        selected={picked}
        onSelect={(n) => setPicked(n?.id ?? null)}
      />
    </div>
  );
}

export const examples = {
  "triad-berserk-the-third-chamber-rejects": () => (
    <div style={{ width: "100%", maxWidth: 720 }}>
      <EvaSystemMap {...systemMapTriad("berserk")} />
    </div>
  ),
  "kubernetes-a-worker-node-down": () => (
    <div style={{ width: "100%" }}>
      <EvaSystemMap {...systemMapKubernetes(["node-c"])} />
    </div>
  ),
  "fleet-vehicles-by-region-a-relay-lost": () => (
    <div style={{ width: "100%" }}>
      <EvaSystemMap {...systemMapFleet(["relay-east"])} />
    </div>
  ),
};
