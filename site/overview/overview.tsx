"use client";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EvaCountdownDigits } from "@/registry/evangelion/seven-seg";
import { EvaConnectors, connectorsPreset } from "@/registry/evangelion/connectors";
import { EvaAtFieldMonitor } from "@/registry/evangelion/hex-field";
import { EvaSyncBlock, syncPreset } from "@/registry/evangelion/sync";
import { EvaBarChart } from "@/registry/evangelion/bar-chart";
import { EvaAreaChart, areaDays } from "@/registry/evangelion/area-chart";
import { EvaWaveform } from "@/registry/evangelion/waveform";
import { EvaLevelBars } from "@/registry/evangelion/level-bars";
import { EvaProgress } from "@/registry/evangelion/progress";
import { EvaSystemMap, systemMapTriad } from "@/registry/evangelion/system-map";
import { EvaEmergency } from "@/registry/evangelion/emergency";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Button } from "@ui-sdk/react/button";
import { COMPONENTS } from "../lib/nav";

type Alert = "standby" | "contact" | "critical" | "berserk";
const ALERTS: { id: Alert; label: string; tone?: string }[] = [
  { id: "standby", label: "STANDBY", tone: "mint" },
  { id: "contact", label: "PATTERN BLUE" },
  { id: "critical", label: "CRITICAL", tone: "alert" },
  { id: "berserk", label: "BERSERK 400%", tone: "alert" },
];
const LEVEL = { standby: 0, contact: 1, critical: 2, berserk: 3 } as const;
const TEMPOS = ["stop", "slow", "normal", "racing", "danger"] as const;
type Tempo = (typeof TEMPOS)[number];

const hours = Array.from({ length: 24 }, (_, i) => ({
  hour: String(i).padStart(2, "0"),
  core: Math.round(40 + 30 * Math.sin(i / 3) + (i % 5) * 6 + (i > 17 ? 40 : 0)),
}));
const days = areaDays(30, 11).map((d, i) => ({
  day: `D-${String(30 - i).padStart(2, "0")}`,
  external: Math.round(Number(Object.values(d)[1]) * 1.4),
  internal: Math.round(Number(Object.values(d)[2] ?? Object.values(d)[1]) * 0.9),
}));
const SECTORS = [
  ["K4-01", "CRANIAL / A10 LINK", 57.4, 90],
  ["K4-03", "PORT RESTRAINT PYLON", 111.3, 49],
  ["K4-05", "STERNAL BIO-CORE", 126.7, 55],
  ["K4-06", "THORACIC LCL DUCT", 67.7, 75],
  ["K4-08", "PELVIC GIMBAL SERVO", 41.8, 91],
] as const;
const CHECKS = [
  ["lcl", "LCL Entry Plug Pressurized", "LCL注水"],
  ["a10", "A10 Synapse Bridge Online", "神経接続"],
  ["armor", "GeoFront Armor Plates Raised", "隔壁封鎖"],
  ["bolts", "Release Restraint Bolts", "制限解除"],
];

function DocsCrumb({ slug }: { slug: string }) {
  const router = useRouter();
  if (!COMPONENTS.some((c) => c.slug === slug)) return null;
  return (
    <button type="button" className="eu-crumb-btn" onClick={() => router.push(`/components/${slug}`)}>
      DOCS ↗
    </button>
  );
}

function Card({ title, docs, children, className = "", bodyClass = "eu-dash-card-body", wrapTitle = false }: { title: ReactNode; docs?: string; children: ReactNode; className?: string; bodyClass?: string | null; wrapTitle?: boolean }) {
  return (
    <div className={`eu-dash-card ${className}`.trim()} data-span="6">
      <div className="eu-dash-card-head">
        {wrapTitle ? <div><span className="eu-dash-card-title">{title}</span></div> : <span className="eu-dash-card-title">{title}</span>}
        {docs && <DocsCrumb slug={docs} />}
      </div>
      {bodyClass === null ? children : <div className={bodyClass}>{children}</div>}
    </div>
  );
}

function Kpi({ label, jp, badge, value, unit, sub, tone }: { label: string; jp?: string; badge?: string; value: string; unit?: string; sub: string; tone?: string }) {
  return (
    <div className="eu-kpi-card">
      <div className="eu-kpi-top">
        <span>{label}</span>
        {badge ? (
          <span className="eu-badge" data-variant="blue">
            {badge}
          </span>
        ) : (
          <span className="eu-kpi-jp">{jp}</span>
        )}
      </div>
      <div className="eu-kpi-val" data-tone={tone}>
        {value}
        {unit}
      </div>
      <div className="eu-kpi-sub">{sub}</div>
    </div>
  );
}

export function Overview() {
  const [alert, setAlert] = useState<Alert>("critical");
  const [power, setPower] = useState<"internal" | "external">("internal");
  const [tempo, setTempo] = useState<Tempo>("racing");
  const [left, setLeft] = useState(29_731);
  const [flash, setFlash] = useState(false);
  const [checked, setChecked] = useState<string[]>(["lcl", "a10", "armor"]);
  const [seated, setSeated] = useState(() => connectorsPreset("critical"));
  const [sweep, setSweep] = useState(0);
  const lvl = LEVEL[alert];

  useEffect(() => {
    setSeated(connectorsPreset(alert));
    setSweep((s) => s + 1);
  }, [alert]);
  useEffect(() => {
    if (power === "external" || tempo === "stop") return;
    const step = { stop: 0, slow: 0.5, normal: 1, racing: 1.6, danger: 3 }[tempo];
    const t = setInterval(() => setLeft((v) => (v <= 0 ? 29_999 : Math.max(0, v - Math.round(3 * step)))), 30);
    return () => clearInterval(t);
  }, [power, tempo]);

  const total = Math.floor(left / 100);
  const mins = String(Math.floor(total / 60));
  const secs = String(total % 60).padStart(2, "0");
  const centis = String(left % 100).padStart(2, "0");
  const sync = useMemo(() => syncPreset(alert), [alert]);
  const triad = useMemo(() => systemMapTriad(alert), [alert]);
  const synchro = [41.2, 58.9, 73.4, 400][lvl];
  const total95 = 95;

  return (
    <div className="eu-overview">
      <EvaEmergency
        open={flash}
        onOpenChange={setFlash}
        code="K4-ALM-0712 · SECTOR 9"
        message="Containment pressure lost in the lower cage. KESTREL-04 restraint bolts are holding on reserve power."
      />
      <section className="eu-home-hero">
        <h1 className="eu-home-title">
          <span className="eu-hero-jp">新世紀部品体系</span>
          <span className="eu-hero-en">EVANGELION UI</span>
        </h1>
        <p className="eu-home-lede">
          {COMPONENTS.length} accessible React components for alarms, telemetry and control rooms, in three themes. Copy them in and make them yours. MIT licensed.
        </p>
        <div className="eu-home-actions">
          <Link className="eu-btn" data-variant="primary" href="/components">
            COMPONENTS →
          </Link>
          <Link className="eu-btn" href="/docs/installation">
            INSTALL
          </Link>
        </div>
      </section>

      <section className="eu-dash" aria-label="Overview dashboard">
        <div className="eu-dash-bar">
          <div className="eu-dash-bar-left">
            <span className="eu-dash-jp">統合戦術盤</span>
            <span className="eu-dash-unit">UNIT KESTREL-04 · ACTIVE</span>
          </div>
          <div className="eu-dash-bar-right">
            <SegmentedControl value={alert} onValueChange={(v) => v && setAlert(v as Alert)} className="eu-seg" aria-label="Combat alert level">
              {ALERTS.map((a) => (
                <SegmentedControlItem key={a.id} value={a.id} className="eu-seg-item" data-tone={a.tone}>
                  {a.label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <Button className="eu-btn eu-dash-emg" data-variant="emergency" onClick={() => setFlash(true)}>
              EMERGENCY
            </Button>
          </div>
        </div>

        <div className="eu-countdown-chassis eu-dash-cd" data-span="6" data-power={power}>
          <div className="eu-cd-beam-top" aria-hidden="true" />
          <div className="eu-cd-grid">
            <div className="eu-cd-left">
              <div className="eu-cd-head">
                <span className="eu-cd-jp">活動限界まで</span>
                <span className="eu-cd-en">ACTIVE TIME REMAINING</span>
              </div>
              <EvaCountdownDigits mins={mins} secs={secs} centis={centis} className="eu-cd-svg" />
              <SegmentedControl value={tempo} onValueChange={(v) => v && setTempo(v as Tempo)} className="eu-cd-lamps" aria-label="Power draw tempo">
                {TEMPOS.map((t) => (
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

        <div className="eu-kpi-grid" data-span="6">
          <Kpi label="SYNCHRO RATIO" jp="同調率" value={synchro.toFixed(1)} unit="%" sub="A10 TRIM +12" tone={lvl === 3 ? "alert" : "mint"} />
          <Kpi label="A.T. NEUTRALIZATION" jp="中和率" value={String([12, 38, 63, 97][lvl])} unit="%" sub="COUNTER 74 KU" tone="amber" />
          <Kpi label="HOSTILE TARGET" badge="PATTERN: BLUE" value={["—", "1.2K", "364", "88"][lvl]} unit={lvl ? "M" : ""} sub="ENTITY-IX // SERAPHIM-TYPE" />
          <Kpi label="PLUG DEPTH" jp="深度" value={["-4.1", "-9.8", "-17.6", "-31.0"][lvl]} sub="TOXICITY 67% · LCL 99.98%" tone="blue" />
        </div>

        <Card title={`SYNAPSE CONNECTORS // 神経接続 · ${seated.length}/${total95}`} docs="connectors" bodyClass="eu-dash-card-body eu-dash-cb-body">
          <EvaConnectors value={seated} onValueChange={setSeated} sweepKey={sweep} />
        </Card>
        <Card title="A.T. FIELD MONITOR // 絶対領域" docs="hex-field" bodyClass="eu-dash-atf-wrap">
          <EvaAtFieldMonitor
            mode={lvl >= 3 ? "breach" : "operation"}
            intensity={[30, 55, 63, 100][lvl]}
            headerJp="差し迫った脅威"
            unitLabel="KESTREL-04"
            headline={lvl >= 3 ? "FIELD BREACHED" : "FIELD IN OPERATION"}
            subline="FIELD STRENGTH AT ABSOLUTE LIMIT"
          />
        </Card>

        <EvaSyncBlock key={alert} {...sync} showScope={false} className="eu-dash-sync" title="SYNCHRONIZATION" titleJp="同期" source="KESTREL-04 · PHASE MONITOR" />

        <div className="eu-dash-chart" data-span="6">
          <EvaBarChart
            data={hours}
            xKey="hour"
            title="Core output"
            titleJp="出力観測"
            description="Shift 3 · core draw by hour"
            series={[{ key: "core", label: "CORE", tone: "mint" }]}
            highlight={lvl >= 2 ? [18, 21] : []}
            status={[
              { label: "SOURCE", value: power.toUpperCase(), tone: "amber" },
              { label: "HEAT", value: lvl >= 2 ? "CRITICAL" : "NOMINAL", tone: lvl >= 2 ? "red" : "mint" },
            ]}
            tags={["SECTOR 9", "KESTREL-04"]}
            height={240}
          />
        </div>
        <div className="eu-dash-chart" data-span="6">
          <EvaAreaChart
            data={days}
            xKey="day"
            title="Power draw"
            titleJp="電力消費"
            description="Internal battery against the umbilical, last 30 days"
            series={[
              { key: "external", label: "EXTERNAL", tone: "blue" },
              { key: "internal", label: "INTERNAL", tone: "amber" },
            ]}
            axes
            legend
            height={240}
          />
        </div>

        <Card title="PHASE HARMONICS // 同調波形" docs="waveform" className="eu-dash-harmonics-card" bodyClass="eu-dash-harmonics" wrapTitle>
          <EvaWaveform phase={[4, 12, 22, 40][lvl]} />
        </Card>
        <div className="eu-stack-md eu-dash-stack" data-span="6">
          <Card title="LIFE & SHIELD METERS // 計器棒" docs="level-bars" bodyClass="eu-dash-card-body eu-stack-md">
            <EvaLevelBars
              aria-label="Sector integrity"
              segments={7}
              threshold={55}
              columns={["CRAN", "PYL-L", "CORE", "THOR", "PELV"].map((k, i) => ({ key: k, label: k, value: [90, lvl >= 2 ? 30 : 70, 70, 75, 90][i] }))}
            />
            <EvaProgress label="FIELD NEUTRALIZATION" value={[12, 38, 63, 97][lvl]} showValue tone="mint" />
            <EvaProgress label="CONTAMINATION" value={[8, 30, 67, 95][lvl]} showValue tone="red" />
          </Card>
          <Card title="TRIAD CONSENSUS // 三層決議" bodyClass="eu-dash-sysmap">
            <EvaSystemMap {...triad} compact />
          </Card>
        </div>

        <Card title="SECTOR TELEMETRY // 機体各部監視" docs="table" bodyClass={null}>
          <div className="eu-table-wrap" style={{ border: 0 }}>
            <table className="eu-table">
              <thead>
                <tr>
                  <th>CODE</th>
                  <th>SECTOR</th>
                  <th>TEMP</th>
                  <th>INT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {SECTORS.map(([code, name, temp, int]) => {
                  const t = temp + (lvl - 2) * 9;
                  const st = t > 120 ? ["emergency", "CRITICAL"] : t > 100 ? ["warn", "ALERT"] : ["mint", "NOMINAL"];
                  return (
                    <tr key={code}>
                      <td className="eu-td-mono">{code}</td>
                      <td>{name}</td>
                      <td className="eu-td-mono">{t.toFixed(1)}°C</td>
                      <td className="eu-td-mono">{int}%</td>
                      <td>
                        <span className="eu-badge" data-variant={st[0]}>
                          {st[1]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="COMBAT CHECKLIST // 確認項目" docs="checkbox">
          <CheckboxGroup value={checked} onValueChange={setChecked} className="eu-check-group" aria-label="Combat readiness checklist">
            {CHECKS.map(([id, label, jp]) => (
              <label key={id} className="eu-check-row">
                <Checkbox value={id} className="eu-check-box">
                  <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
                </Checkbox>
                <span className="eu-check-label">{label}</span>
                <span className="eu-check-jp">{jp}</span>
              </label>
            ))}
          </CheckboxGroup>
          <div className="eu-inline-meta" style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--eu-border-soft)", display: "flex", justifyContent: "space-between" }}>
            <span>
              CHECKS ARMED: <strong>{checked.length}/4</strong>
            </span>
            <span>
              PYLONS: <strong>{checked.includes("bolts") ? "RELEASED" : "LOCKED"}</strong>
            </span>
          </div>
        </Card>
      </section>
    </div>
  );
}
