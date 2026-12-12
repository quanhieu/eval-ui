"use client";
// Overview dashboard: same state model as the reference page (ff.bio/ui/evangelion).
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EvaCountdownDigits } from "@/registry/evangelion/seven-seg";
import { EvaConnectors, connectorsPreset, useConnectorsAutoplay, CONNECTORS_TOTAL } from "@/registry/evangelion/connectors";
import { EvaHexField } from "@/registry/evangelion/hex-field";
import { EvaSyncBlock, syncPreset } from "@/registry/evangelion/sync";
import { EvaBarChart, BAR_SHIFT } from "@/registry/evangelion/bar-chart";
import { EvaAreaChart, areaDays } from "@/registry/evangelion/area-chart";
import { EvaWaveform } from "@/registry/evangelion/waveform";
import { EvaLevelBars } from "@/registry/evangelion/level-bars";
import { EvaProgress } from "@/registry/evangelion/progress";
import { EvaMeter } from "@/registry/evangelion/meter";
import { EvaSystemMap, systemMapTriad } from "@/registry/evangelion/system-map";
import { EvaEmergencyTrigger } from "@/registry/evangelion/emergency";
import { playSfx } from "@/registry/evangelion/sfx";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { COMPONENTS } from "../lib/nav";

type Alert = "standby" | "contact" | "critical" | "berserk";
type Power = "internal" | "external";
type Tempo = "stop" | "slow" | "normal" | "racing" | "danger";
type Tone = "mint" | "red" | "amber";

const TRIM: Record<Alert, number> = { standby: 4, contact: 9, critical: 12, berserk: 31 };
const COUNTER: Record<Alert, number> = { standby: 38, contact: 61, critical: 74, berserk: 96 };
const DAYS = areaDays(30);
const STATUS: Record<Alert, { label: string; value: string; tone?: Tone }[]> = {
  standby: [{ label: "SOURCE", value: "UMBILICAL", tone: "mint" }, { label: "HEAT", value: "NOMINAL" }],
  contact: [{ label: "SOURCE", value: "UMBILICAL" }, { label: "HEAT", value: "RISING" }],
  critical: [{ label: "SOURCE", value: "INTERNAL" }, { label: "HEAT", value: "CRITICAL", tone: "red" }],
  berserk: [{ label: "SOURCE", value: "SURGE", tone: "red" }, { label: "LIMITER", value: "RELEASED", tone: "red" }],
};
const PRESET: Record<Alert, [Power, Tempo]> = {
  standby: ["external", "slow"],
  contact: ["external", "normal"],
  critical: ["internal", "racing"],
  berserk: ["internal", "danger"],
};
const CHECKS = [
  { id: "lcl", jp: "LCL注水", label: "LCL Entry Plug Pressurized" },
  { id: "a10", jp: "神経接続", label: "A10 Synapse Bridge Online" },
  { id: "barrier", jp: "隔壁封鎖", label: "GeoFront Armor Plates Raised" },
  { id: "limiter", jp: "制限解除", label: "Release Restraint Bolts" },
];

function useVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const [vis, setVis] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => setVis(e[0]?.isIntersecting ?? true), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, vis] as const;
}

function Countdown({ alert, power, tempo, onPower, onTempo }: { alert: Alert; power: Power; tempo: Tempo; onPower: (p: Power) => void; onTempo: (t: Tempo) => void }) {
  const [left, setLeft] = useState(292.44);
  const [ref, vis] = useVisible<HTMLDivElement>();
  const visRef = useRef(vis);
  visRef.current = vis;
  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.hidden || !visRef.current) return;
      setLeft((v) => {
        if (alert === "berserk") return 0;
        if (power === "external") return Math.min(340, v + 0.3);
        const rate = tempo === "stop" ? 0 : tempo === "slow" ? 0.45 : tempo === "normal" ? 1 : tempo === "racing" ? 1.35 : 2.6;
        const n = v - 0.05 * rate;
        return n <= 0 ? 299.99 : n;
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [alert, power, tempo]);
  const mins = String(Math.floor(left / 60));
  const rest = left - 60 * Math.floor(left / 60);
  const secs = String(Math.floor(rest)).padStart(2, "0");
  const centis = String(Math.floor((rest - Math.floor(rest)) * 100)).padStart(2, "0");
  return (
    <div ref={ref} className="eu-countdown-chassis eu-dash-cd" data-span="6" data-power={power}>
      <div className="eu-cd-beam-top" aria-hidden="true" />
      <div className="eu-cd-grid">
        <div className="eu-cd-left">
          <div className="eu-cd-head">
            <span className="eu-cd-jp">活動限界まで</span>
            <span className="eu-cd-en">ACTIVE TIME REMAINING</span>
          </div>
          <EvaCountdownDigits mins={mins} secs={secs} centis={centis} className="eu-cd-svg" />
          <SegmentedControl
            value={tempo}
            onValueChange={(v) => {
              if (v) {
                playSfx("click");
                onTempo(v as Tempo);
              }
            }}
            aria-label="Power draw tempo"
            className="eu-cd-lamps"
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
          <button type="button" className="eu-cd-power-box" data-lit={power === "internal" ? "true" : "false"} onClick={() => { playSfx("alert"); onPower("internal"); }}>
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
          <button type="button" className="eu-cd-power-box" data-lit={power === "external" ? "true" : "false"} onClick={() => { playSfx("select"); onPower("external"); }}>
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

function ConnectorsCard({ alert, onDocs }: { alert: Alert; onDocs: (slug: string) => void }) {
  const [ref, vis] = useVisible<HTMLDivElement>();
  const preset = useMemo(() => connectorsPreset(alert), [alert]);
  const value = useConnectorsAutoplay(preset, { running: vis });
  return (
    <div ref={ref} className="eu-dash-card" data-span="6">
      <div className="eu-dash-card-head">
        <span className="eu-dash-card-title">
          SYNAPSE CONNECTORS // 神経接続 · {value.length}/{CONNECTORS_TOTAL}
        </span>
        <button type="button" className="eu-crumb-btn" onClick={() => onDocs("connectors")}>DOCS ↗</button>
      </div>
      <div className="eu-dash-card-body eu-dash-cb-body">
        <EvaConnectors value={value} interactive={false} />
      </div>
    </div>
  );
}

function Head({ title, docs, onDocs, wrap = false }: { title: string; docs?: string; onDocs: (s: string) => void; wrap?: boolean }) {
  const t = <span className="eu-dash-card-title">{title}</span>;
  return (
    <div className="eu-dash-card-head">
      {wrap ? <div>{t}</div> : t}
      {docs && (
        <button type="button" className="eu-crumb-btn" onClick={() => onDocs(docs)}>DOCS ↗</button>
      )}
    </div>
  );
}

function Dashboard({ onDocs }: { onDocs: (slug: string) => void }) {
  const [alert, setAlert] = useState<Alert>("critical");
  const [power, setPower] = useState<Power>("internal");
  const [tempo, setTempo] = useState<Tempo>("racing");
  const [checked, setChecked] = useState<string[]>(["lcl", "a10", "barrier"]);
  const trim = TRIM[alert];
  const counter = COUNTER[alert];
  const berserk = alert === "berserk";
  const synchro = berserk ? 400 : Math.max(24, Math.min(99.4, 88 - 0.72 * Math.abs(trim) - 6 * Number(alert === "critical")));
  const neutral = Math.min(100, Math.round(0.88 * counter + 22 * Number(berserk) - 0.18 * Math.abs(trim)));
  const breached = neutral >= 84;
  const toxicity = Math.min(98, Math.max(8, Math.round((berserk ? 92 : alert === "critical" ? 64 : alert === "contact" ? 36 : 12) + 0.35 * Math.abs(trim) - (neutral - 60) * 0.25)));
  const depth = berserk ? -52.4 : alert === "critical" ? -14.6 - 0.25 * Math.abs(trim) : alert === "contact" ? -3.2 : 14.8;
  const hostile = berserk ? 118 : alert === "critical" ? 364 : alert === "contact" ? 690 : 1420;
  const sectors = [
    { code: "K4-01", name: "CRANIAL / A10 LINK", short: "CRAN", integrity: Math.min(98, Math.round(86 - 22 * Number(berserk) + 3.68)), temp: (44 + 0.2 * toxicity).toFixed(1) },
    { code: "K4-03", name: "PORT RESTRAINT PYLON", short: "PYL-L", integrity: Math.max(16, Math.min(96, Math.round(48.56 - 14 * Number(berserk)))), temp: "111.3" },
    { code: "K4-05", name: "STERNAL BIO-CORE", short: "CORE", integrity: Math.max(18, Math.min(96, Math.round(38 + 17.48))), temp: "126.7" },
    { code: "K4-06", name: "THORACIC LCL DUCT", short: "THOR", integrity: Math.min(98, Math.round(75.36)), temp: "67.7" },
    { code: "K4-08", name: "PELVIC GIMBAL SERVO", short: "PELV", integrity: 91, temp: "41.8" },
  ];
  const triad = useMemo(() => systemMapTriad(alert), [alert]);
  const sync = useMemo(() => syncPreset(alert), [alert]);

  return (
    <section className="eu-dash" aria-label="Live Evangelion Component Dashboard Showcase">
      <div className="eu-dash-bar">
        <div className="eu-dash-bar-left">
          <span className="eu-dash-jp">統合戦術盤</span>
          <span className="eu-dash-unit">UNIT KESTREL-04 · ACTIVE</span>
        </div>
        <div className="eu-dash-bar-right">
          <SegmentedControl
            value={alert}
            onValueChange={(v) => {
              if (!v) return;
              const a = v as Alert;
              playSfx(a === "berserk" ? "alert" : "cut");
              setAlert(a);
              setPower(PRESET[a][0]);
              setTempo(PRESET[a][1]);
            }}
            aria-label="Combat alert level"
            className="eu-seg"
          >
            <SegmentedControlItem value="standby" className="eu-seg-item" data-tone="mint">STANDBY</SegmentedControlItem>
            <SegmentedControlItem value="contact" className="eu-seg-item">PATTERN BLUE</SegmentedControlItem>
            <SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</SegmentedControlItem>
            <SegmentedControlItem value="berserk" className="eu-seg-item" data-tone="alert">BERSERK 400%</SegmentedControlItem>
          </SegmentedControl>
          <EvaEmergencyTrigger
            className="eu-btn eu-dash-emg"
            data-variant="emergency"
            emergency={{ code: "K4-ALM-0712 · SECTOR 9", message: "Containment pressure lost in the lower cage. KESTREL-04 restraint bolts are holding on reserve power." }}
          >
            EMERGENCY
          </EvaEmergencyTrigger>
        </div>
      </div>

      <Countdown alert={alert} power={power} tempo={tempo} onPower={setPower} onTempo={setTempo} />

      <div className="eu-kpi-grid" data-span="6">
        <div className="eu-kpi-card">
          <div className="eu-kpi-top"><span>SYNCHRO RATIO</span><span className="eu-kpi-jp">同調率</span></div>
          <div className="eu-kpi-val" data-tone={berserk ? "alert" : "mint"}>{synchro.toFixed(1)}%</div>
          <div className="eu-kpi-sub">{`A10 TRIM ${trim >= 0 ? `+${trim}` : trim}`}</div>
        </div>
        <div className="eu-kpi-card">
          <div className="eu-kpi-top"><span>A.T. NEUTRALIZATION</span><span className="eu-kpi-jp">中和率</span></div>
          <div className="eu-kpi-val" data-tone={breached ? "mint" : "amber"}>{neutral}%</div>
          <div className="eu-kpi-sub">{breached ? "SHIELD BREACHED" : `COUNTER ${counter} KU`}</div>
        </div>
        <div className="eu-kpi-card">
          <div className="eu-kpi-top">
            <span>HOSTILE TARGET</span>
            {alert === "standby" ? (
              <span className="eu-badge">NO CONTACT</span>
            ) : (
              <span className="eu-badge" data-variant={berserk ? "emergency" : "blue"}>PATTERN: BLUE</span>
            )}
          </div>
          <div className="eu-kpi-val">{hostile}M</div>
          <div className="eu-kpi-sub">ENTITY-IX // SERAPHIM-TYPE</div>
        </div>
        <div className="eu-kpi-card">
          <div className="eu-kpi-top"><span>PLUG DEPTH</span><span className="eu-kpi-jp">深度</span></div>
          <div className="eu-kpi-val" data-tone={depth < -20 ? "alert" : "blue"}>{depth >= 0 ? `+${depth.toFixed(1)}` : depth.toFixed(1)}</div>
          <div className="eu-kpi-sub">TOXICITY {toxicity}% · LCL 99.98%</div>
        </div>
      </div>

      <ConnectorsCard alert={alert} onDocs={onDocs} />

      <div className="eu-dash-card" data-span="6">
        <Head title="A.T. FIELD MONITOR // 絶対領域" docs="hex-field" onDocs={onDocs} />
        <div className="eu-dash-atf-wrap">
          <EvaHexField
            mode={berserk ? "spread" : "operation"}
            intensity={neutral}
            nameplate="差し迫った脅威"
            spreadDuration={6}
            spreadCurve="exponential"
            {...(berserk
              ? {
                  title: null,
                  tags: [
                    { code: "SECTOR K4-17", label: "OUTER HULL PLATING" },
                    { code: "SECTOR K4-18", label: "PRIMARY COOLANT LOOP" },
                  ],
                  alarm: { line: "CONTAMINATED AREA", word: "ALERT" },
                }
              : { eyebrow: "KESTREL-04", title: "FIELD IN OPERATION", subtitle: breached ? "PHASE BARRIER NEUTRALIZED" : "FIELD STRENGTH AT ABSOLUTE LIMIT" })}
          />
        </div>
      </div>

      <EvaSyncBlock {...sync} showScope={false} className="eu-dash-sync" />

      <div className="eu-dash-chart" data-span="6">
        <EvaBarChart
          spike={berserk}
          spikeScale={1.7}
          warn={150}
          alert={190}
          title="Core output"
          titleJp="出力観測"
          description="Shift 3 · core draw by hour"
          data={BAR_SHIFT}
          xKey="hour"
          series={[{ key: "core", label: "CORE", tone: "mint" }]}
          highlight={alert === "standby" ? [] : [10, 13]}
          status={STATUS[alert]}
          tags={["SECTOR 9", "KESTREL-04"]}
          height={240}
        />
      </div>
      <div className="eu-dash-chart" data-span="6">
        <EvaAreaChart
          title="Power draw"
          titleJp="電力消費"
          description="Internal battery against the umbilical, last 30 days"
          data={DAYS}
          xKey="day"
          series={[
            { key: "external", label: "EXTERNAL", tone: "blue" },
            { key: "internal", label: "INTERNAL", tone: "amber" },
          ]}
          stacked
          axes
          legend
          height={240}
        />
      </div>

      <div className="eu-dash-card eu-dash-harmonics-card" data-span="6">
        <Head title="PHASE HARMONICS // 同調波形" docs="waveform" onDocs={onDocs} wrap />
        <div className="eu-dash-harmonics">
          <EvaWaveform phase={trim} />
        </div>
      </div>
      <div className="eu-stack-md eu-dash-stack" data-span="6">
        <div className="eu-dash-card">
          <Head title="LIFE & SHIELD METERS // 計器棒" docs="level-bars" onDocs={onDocs} />
          <div className="eu-dash-card-body eu-stack-md">
            <EvaLevelBars segments={7} threshold={55} aria-label="Sector integrity" columns={sectors.map((s) => ({ key: s.code, label: s.short, value: s.integrity }))} />
            <EvaProgress value={neutral} label="FIELD NEUTRALIZATION" showValue />
            <EvaMeter value={toxicity} label="CONTAMINATION" showValue tone="red" />
          </div>
        </div>
        <div className="eu-dash-card">
          <Head title="TRIAD CONSENSUS // 三層決議" onDocs={onDocs} />
          <div className="eu-dash-sysmap">
            <EvaSystemMap {...triad} compact />
          </div>
        </div>
      </div>

      <div className="eu-dash-card" data-span="6">
        <Head title="SECTOR TELEMETRY // 機体各部監視" docs="table" onDocs={onDocs} />
        <div className="eu-table-wrap" style={{ border: 0 }}>
          <table className="eu-table">
            <thead>
              <tr><th>CODE</th><th>SECTOR</th><th>TEMP</th><th>INT</th><th>STATUS</th></tr>
            </thead>
            <tbody>
              {sectors.map((s) => {
                const st = s.integrity < 55 ? "CRITICAL" : s.integrity < 75 ? "ALERT" : "NOMINAL";
                return (
                  <tr key={s.code}>
                    <td className="eu-td-mono">{s.code}</td>
                    <td>{s.name}</td>
                    <td className="eu-td-mono">{s.temp}°C</td>
                    <td className="eu-td-mono">{s.integrity}%</td>
                    <td>
                      <span className="eu-badge" data-variant={st === "CRITICAL" ? "emergency" : st === "ALERT" ? "amber" : "mint"}>{st}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="eu-dash-card" data-span="6">
        <Head title="COMBAT CHECKLIST // 確認項目" docs="checkbox" onDocs={onDocs} />
        <div className="eu-dash-card-body">
          <CheckboxGroup value={checked} onValueChange={(v) => { playSfx("click"); setChecked(v); }} className="eu-check-group" aria-label="Combat readiness checklist">
            {CHECKS.map((c) => (
              <label key={c.id} className="eu-check-row">
                <Checkbox value={c.id} className="eu-check-box">
                  <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
                </Checkbox>
                <span className="eu-check-label">{c.label}</span>
                <span className="eu-check-jp">{c.jp}</span>
              </label>
            ))}
          </CheckboxGroup>
          <div className="eu-inline-meta" style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid var(--eu-border-soft)", display: "flex", justifyContent: "space-between" }}>
            <span>CHECKS ARMED: <strong>{checked.length}/4</strong></span>
            <span>PYLONS: <strong>LOCKED</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Overview() {
  const router = useRouter();
  return (
    <div className="eu-overview">
      <section className="eu-home-hero">
        <h1 className="eu-home-title">
          <span className="eu-hero-jp">新世紀部品体系</span>
          <span className="eu-hero-en">EVANGELION UI</span>
        </h1>
        <p className="eu-home-lede">
          {COMPONENTS.length} accessible React components for alarms, telemetry and control rooms, in three themes. Copy them in and make them yours. MIT licensed.
        </p>
        <div className="eu-home-actions">
          <Link className="eu-btn" data-variant="primary" href="/components" prefetch={false}>COMPONENTS →</Link>
          <Link className="eu-btn" data-variant="secondary" href="/docs/installation" prefetch={false}>INSTALL</Link>
        </div>
      </section>
      <Dashboard
        onDocs={(slug) => {
          if (COMPONENTS.some((c) => c.slug === slug)) router.push(`/components/${slug}`);
        }}
      />
    </div>
  );
}
