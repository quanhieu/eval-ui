"use client";
import { useEffect, useMemo, useState } from "react";
import { EvaShell } from "@/registry/evangelion/shell";
import type { EvaTheme } from "@/registry/evangelion/theme";
import { EvaCountdownDigits } from "@/registry/evangelion/seven-seg";
import { EvaConnectors, connectorsPreset } from "@/registry/evangelion/connectors";
import { EvaAtFieldMonitor } from "@/registry/evangelion/hex-field";
import { EvaSyncBlock, EvaStatTile, syncPreset } from "@/registry/evangelion/sync";
import { EvaBarChart } from "@/registry/evangelion/bar-chart";
import { EvaAreaChart, areaDays } from "@/registry/evangelion/area-chart";
import { EvaWaveform } from "@/registry/evangelion/waveform";
import { EvaLevelBars } from "@/registry/evangelion/level-bars";
import { EvaProgress } from "@/registry/evangelion/progress";
import { EvaSystemMap, systemMapTriad } from "@/registry/evangelion/system-map";
import { EvaAlertFlash } from "@/registry/evangelion/alert-flash";
import { EvaPostLayer } from "@/registry/evangelion/post/post-layer";
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control";
import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Button } from "@ui-sdk/react/button";
import "./demo.css";

type Alert = "standby" | "contact" | "critical" | "berserk";
const ALERTS: { id: Alert; label: string; tone?: string }[] = [
  { id: "standby", label: "STANDBY" },
  { id: "contact", label: "PATTERN BLUE" },
  { id: "critical", label: "CRITICAL", tone: "alert" },
  { id: "berserk", label: "BERSERK 400%", tone: "alert" },
];
const LEVEL = { standby: 0, contact: 1, critical: 2, berserk: 3 } as const;
const SPEEDS = ["STOP", "SLOW", "NORMAL", "RACING", "DANGER"];

const hours = Array.from({ length: 24 }, (_, i) => ({ hour: String(i).padStart(2, "0"), core: Math.round(40 + 30 * Math.sin(i / 3) + (i % 5) * 6 + (i > 17 ? 40 : 0)) }));
const days = areaDays(30, 11).map((d, i) => ({ day: `D-${String(30 - i).padStart(2, "0")}`, external: Math.round(Number(Object.values(d)[1]) * 1.4), internal: Math.round(Number(Object.values(d)[2] ?? Object.values(d)[1]) * 0.9) }));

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

function Card({ title, jp, children, className = "" }: { title: string; jp?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`d-card ${className}`}>
      <header className="d-head"><span>{title}</span>{jp && <span className="d-jp"> // {jp}</span>}</header>
      <div className="d-body">{children}</div>
    </section>
  );
}

function Kpi({ label, jp, value, unit, sub, tone, badge }: { label: string; jp: string; value: string; unit?: string; sub: string; tone?: string; badge?: string }) {
  return (
    <div className="d-kpi">
      <div className="d-kpi-top"><span>{label}</span>{badge ? <span className="eu-badge" data-variant="blue">{badge}</span> : <span className="d-jp">{jp}</span>}</div>
      <div className="d-kpi-val" data-tone={tone}>{value}<small>{unit}</small></div>
      <div className="d-kpi-sub">{sub}</div>
    </div>
  );
}

export default function Demo() {
  const [theme, setTheme] = useState<EvaTheme>("original");
  const [alert, setAlert] = useState<Alert>("critical");
  const [power, setPower] = useState<"internal" | "external">("internal");
  const [speed, setSpeed] = useState(3);
  const [left, setLeft] = useState(297_31); // centiseconds
  const [flash, setFlash] = useState(false);
  const [checked, setChecked] = useState<string[]>(["lcl", "a10", "armor"]);
  const [seated, setSeated] = useState(() => connectorsPreset("critical"));
  const [sweep, setSweep] = useState(0);
  const lvl = LEVEL[alert];

  useEffect(() => { setSeated(connectorsPreset(alert)); setSweep((s) => s + 1); }, [alert]);
  useEffect(() => {
    if (power === "external" || speed === 0) return;
    const step = [0, 0.5, 1, 1.6, 3][speed];
    const t = setInterval(() => setLeft((v) => (v <= 0 ? 299_99 : Math.max(0, v - Math.round(3 * step)))), 30);
    return () => clearInterval(t);
  }, [power, speed]);

  const total = Math.floor(left / 100);
  const mins = String(Math.floor(total / 60));
  const secs = String(total % 60).padStart(2, "0");
  const centis = String(left % 100).padStart(2, "0");
  const sync = useMemo(() => syncPreset(alert), [alert]);
  const triad = useMemo(() => systemMapTriad(alert), [alert]);
  const synchro = [41.2, 58.9, 73.4, 400][lvl];

  return (
    <EvaShell theme={theme}>
      {theme !== "original" && <EvaPostLayer theme={theme} />}
      <EvaAlertFlash variant="emergency" open={flash} duration={2400} onDone={() => setFlash(false)} />
      <div className="d-page">
        <nav className="d-nav">
          <span className="d-logo">弐拾六 <b>EVA-UI</b></span>
          <span className="d-nav-note">Demo dashboard · mã từ registry/evangelion của repo này</span>
          <SegmentedControl value={theme} onValueChange={(v) => v && setTheme(v as EvaTheme)} className="eu-seg">
            {(["original", "modern", "mono"] as const).map((t) => <SegmentedControlItem key={t} value={t} className="eu-seg-item" data-testid={`theme-${t}`}>{t.toUpperCase()}</SegmentedControlItem>)}
          </SegmentedControl>
        </nav>

        <header className="d-hero">
          <h1><span className="d-hero-jp">新世紀部品体系</span> EVANGELION UI</h1>
          <p>Mọi khối bên dưới là component thật vừa cài vào dự án. Đổi mức cảnh báo, công tắc nguồn, tốc độ đồng hồ để thử tương tác.</p>
        </header>

        <div className="d-bar">
          <span className="d-bar-title"><span className="d-jp-lg">統合戦術盤</span> UNIT KESTREL-04 · ACTIVE</span>
          <SegmentedControl value={alert} onValueChange={(v) => v && setAlert(v as Alert)} className="eu-seg">
            {ALERTS.map((a) => <SegmentedControlItem key={a.id} value={a.id} className="eu-seg-item" data-tone={a.tone}>{a.label}</SegmentedControlItem>)}
          </SegmentedControl>
          <Button className="eu-btn" data-variant="emergency" onClick={() => setFlash(true)}>EMERGENCY</Button>
        </div>

        <div className="d-grid d-top">
          <div className="eu-countdown-chassis" data-power={power}>
            <div className="eu-cd-beam-top" />
            <div className="eu-cd-grid">
              <div className="eu-cd-left">
                <div className="eu-cd-head"><span className="eu-cd-jp">活動限界まで</span><span className="eu-cd-en">ACTIVE TIME REMAINING</span></div>
                <EvaCountdownDigits mins={mins} secs={secs} centis={centis} className="eu-cd-svg" />
                <div className="eu-cd-lamps" role="radiogroup" aria-label="Clock speed">
                  {SPEEDS.map((s, i) => (
                    <button key={s} className="eu-cd-lamp" role="radio" aria-checked={speed === i} onClick={() => setSpeed(i)}>
                      <span className="eu-cd-lamp-bar" />{s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="eu-cd-right">
                <button className="eu-cd-power-box" data-lit={power === "internal"} onClick={() => setPower("internal")}>
                  <span><strong>内部</strong><small>INTERNAL</small></span><span className="eu-cd-stripes" />
                </button>
                <div className="eu-cd-mid-plate"><strong>主電源供給システム</strong><small>MAIN ENERGY SUPPLY SYSTEM</small></div>
                <button className="eu-cd-power-box" data-lit={power === "external"} onClick={() => setPower("external")}>
                  <span><strong>外部</strong><small>EXTERNAL</small></span><span className="eu-cd-stripes" />
                </button>
              </div>
            </div>
          </div>
          <div className="d-kpis">
            <Kpi label="SYNCHRO RATIO" jp="同調率" value={synchro.toFixed(1)} unit="%" sub="A10 TRIM +12" tone={lvl === 3 ? "alert" : "mint"} />
            <Kpi label="A.T. NEUTRALIZATION" jp="中和率" value={String([12, 38, 63, 97][lvl])} unit="%" sub="COUNTER 74 KU" tone="amber" />
            <Kpi label="HOSTILE TARGET" jp="" badge="PATTERN: BLUE" value={["—", "1.2K", "364", "88"][lvl]} unit={lvl ? "M" : ""} sub="ENTITY-IX // SERAPHIM-TYPE" />
            <Kpi label="PLUG DEPTH" jp="深度" value={["-4.1", "-9.8", "-17.6", "-31.0"][lvl]} sub="TOXICITY 67% · LCL 99.98%" tone="blue" />
          </div>
        </div>

        <div className="d-grid d-two">
          <Card title="SYNAPSE CONNECTORS" jp={`神経接続 · ${seated.length}/95`}>
            <EvaConnectors value={seated} onValueChange={setSeated} sweepKey={sweep} />
          </Card>
          <Card title="A.T. FIELD MONITOR" jp="絶対領域">
            <div className="d-atf">
              <EvaAtFieldMonitor mode={lvl >= 3 ? "breach" : "operation"} intensity={[30, 55, 92, 100][lvl]} headerJp="差し迫った脅威"
                unitLabel="KESTREL-04" headline={lvl >= 3 ? "FIELD BREACHED" : "FIELD IN OPERATION"} subline="FIELD STRENGTH AT ABSOLUTE LIMIT" />
            </div>
          </Card>
        </div>

        <EvaSyncBlock key={alert} {...sync} title="SYNCHRONIZATION" titleJp="同期" source="KESTREL-04 · PHASE MONITOR" />

        <div className="d-grid d-two">
          <EvaBarChart data={hours} xKey="hour" title="CORE OUTPUT" titleJp="出力観測" series={[{ key: "core", label: "CORE", tone: "mint" }]}
            highlight={lvl >= 2 ? [18, 21] : []} status={[{ label: "SOURCE", value: power.toUpperCase() }, { label: "HEAT", value: lvl >= 2 ? "CRITICAL" : "NOMINAL" }]} tags={["SECTOR 9", "KESTREL-04"]} height={220} />
          <EvaAreaChart data={days} xKey="day" title="POWER DRAW" titleJp="電力消費" description="Internal battery against the umbilical, last 30 days"
            series={[{ key: "external", label: "EXTERNAL", tone: "blue" }, { key: "internal", label: "INTERNAL", tone: "amber" }]} axes legend height={220} />
        </div>

        <div className="d-grid d-two">
          <Card title="PHASE HARMONICS" jp="同調波形"><div style={{ height: 300 }}><EvaWaveform phase={[4, 12, 22, 40][lvl]} /></div></Card>
          <Card title="LIFE & SHIELD METERS" jp="計器棒">
            <div className="eu-stack-md">
              <EvaLevelBars threshold={40} columns={["CRAN", "PYL-L", "CORE", "THOR", "PELV"].map((k, i) => ({ key: k, label: k, value: [88, lvl >= 2 ? 22 : 70, 81, 76, 90][i] }))} />
              <EvaProgress label="FIELD NEUTRALIZATION" value={[12, 38, 63, 97][lvl]} showValue tone="mint" />
              <EvaProgress label="CONTAMINATION" value={[8, 30, 67, 95][lvl]} showValue tone="red" />
            </div>
          </Card>
        </div>

        <div className="d-grid d-two">
          <Card title="SECTOR TELEMETRY" jp="機体各部監視">
            <div className="eu-table-wrap">
              <table className="eu-table">
                <thead><tr><th>CODE</th><th>SECTOR</th><th>TEMP</th><th>INT</th><th>STATUS</th></tr></thead>
                <tbody>
                  {SECTORS.map(([code, name, temp, int]) => {
                    const t = temp + lvl * 9;
                    const st = t > 120 ? ["emergency", "CRITICAL"] : t > 100 ? ["", "ALERT"] : ["mint", "NOMINAL"];
                    return <tr key={code}><td className="eu-td-mono">{code}</td><td>{name}</td><td>{t.toFixed(1)}°C</td><td>{int}%</td><td><span className="eu-badge" data-variant={st[0] || undefined}>{st[1]}</span></td></tr>;
                  })}
                </tbody>
              </table>
            </div>
          </Card>
          <Card title="COMBAT CHECKLIST" jp="確認項目">
            <CheckboxGroup value={checked} onValueChange={setChecked} className="eu-check-group">
              {CHECKS.map(([id, label, jp]) => (
                <label key={id} className="eu-check-row">
                  <Checkbox value={id} className="eu-check-box"><CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator></Checkbox>
                  <span className="eu-check-label">{label}</span><span className="eu-check-jp">{jp}</span>
                </label>
              ))}
            </CheckboxGroup>
            <div className="d-foot"><span>CHECKS ARMED: {checked.length}/4</span><span>PYLONS: {checked.includes("bolts") ? "RELEASED" : "LOCKED"}</span></div>
          </Card>
        </div>

        <Card title="TRIAD CONSENSUS" jp="三層決議"><div className="d-triad"><EvaSystemMap {...triad} compact /></div></Card>
        <div className="d-grid d-three">
          <EvaStatTile label="UPTIME" labelJp="稼働時間" value="99.98" unit="%" caption="30 DAYS" />
          <EvaStatTile label="CORE TEMP" labelJp="炉心温度" value={String(312 + lvl * 40)} unit="K" tone={lvl >= 2 ? "alert" : "default"} caption="SECTOR 9" />
          <EvaStatTile label="PILOTS" labelJp="操縦者" value="3" caption="ALL SEATED" />
        </div>
      </div>
    </EvaShell>
  );
}
