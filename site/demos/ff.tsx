// @ts-nocheck
"use client";
// Ported from the reference docs bundle (ff.bio/ui/evangelion): component demos and examples.
import "@/registry/evangelion/styles/evangelion-alert-flash.css";
import "@/registry/evangelion/styles/evangelion-area-chart.css";
import "@/registry/evangelion/styles/evangelion-charts.css";
import "@/registry/evangelion/styles/evangelion-connectors.css";
import "@/registry/evangelion/styles/evangelion-emergency.css";
import "@/registry/evangelion/styles/evangelion-flow.css";
import "@/registry/evangelion/styles/evangelion-hex-field.css";
import "@/registry/evangelion/styles/evangelion-meter.css";
import "@/registry/evangelion/styles/evangelion-sync.css";
import "@/registry/evangelion/styles/evangelion-system-map.css";
import "@/registry/evangelion/styles/evangelion-topo-map.css";
import "@/registry/evangelion/styles/evangelion-waveform.css";
import * as G from "@ui-sdk/react/input";
import * as K from "@ui-sdk/react/dialog";
import * as L from "@ui-sdk/react/button";
import * as O from "@ui-sdk/react/checkbox";
import * as R from "@ui-sdk/react/alert-dialog";
import * as a0 from "@/registry/evangelion/sync";
import * as a1 from "@/registry/evangelion/sync";
import * as a2 from "@/registry/evangelion/sync";
import * as a4 from "@/registry/evangelion/sync";
import * as aA from "@/registry/evangelion/system-map";
import * as aB from "@/registry/evangelion/level-bars";
import * as aC from "@/registry/evangelion/emergency";
import * as aH from "@/registry/evangelion/meter";
import * as aI from "@/registry/evangelion/hex-field";
import * as aQ from "@/registry/evangelion/sync";
import * as aT from "@/registry/evangelion/seven-seg";
import * as aU from "@/registry/evangelion/progress";
import * as aV from "@/registry/evangelion/waveform";
import * as aX from "@/registry/evangelion/sync";
import * as aZ from "@/registry/evangelion/sync";
import * as ab from "@/registry/evangelion/bar-chart";
import * as af from "@/registry/evangelion/area-chart";
import * as aj from "@/registry/evangelion/sfx";
import * as ak from "@/registry/evangelion/emergency-hex";
import * as am from "react-dom";
import * as ap from "next/dynamic";
import * as aw from "@/registry/evangelion/connectors";
import * as et from "react";
import * as ew from "@ui-sdk/react/segmented-control";
import * as l from "@ui-sdk/react/tabs";
import * as n from "react";
import * as t6 from "@ui-sdk/react/toggle";
import * as tX from "@ui-sdk/react/slider";
import { Accordion as _Component25, AccordionItem as T, AccordionHeader as _Component24, AccordionTrigger as A, AccordionPanel as I } from "@ui-sdk/react/accordion";
import { Collapsible as B, CollapsibleTrigger as H, CollapsiblePanel as U } from "@ui-sdk/react/collapsible";
import { Popover as _Component33, PopoverTrigger as _Component29, PopoverContent as _Component32, PopoverTitle as _Component30, PopoverDescription as _Component31 } from "@ui-sdk/react/popover";
import { RadioGroup as _Component36, Radio as _Component35, RadioIndicator as _Component34 } from "@ui-sdk/react/radio";
import { Select as _Component42, SelectTrigger as _Component37, SelectValue as _Component12, SelectContent as _Component1, SelectList as _Component41, SelectItem as _Component40, SelectItemIndicator as _Component38, SelectItemText as _Component39 } from "@ui-sdk/react/select";
import { Switch as _Component44, SwitchThumb as _Component43 } from "@ui-sdk/react/switch";
import { Tooltip as _Component47, TooltipTrigger as _Component45, TooltipContent as _Component46 } from "@ui-sdk/react/tooltip";
import { Textarea as _Component28 } from "@ui-sdk/react/textarea";
  let ah = {
    emergency: {
      word: "EMERGENCY",
      jp: "非常事態",
      tag: "EMERGENCY",
      speed: 0.55,
      rate: 2
    },
    danger: {
      word: "DANGER",
      jp: "危険",
      tag: "ALERT",
      speed: 0.18,
      rate: 2
    },
    alert: {
      word: "ALERT",
      jp: "警報",
      tag: "CAUTION",
      speed: 0.3,
      rate: 1
    }
  };
  let ag = () => () => {};
  function _Component26({
    variant: e = "emergency",
    open: t = true,
    word: a,
    jp: l,
    tag: r,
    speed: s,
    align: i = "marquee",
    rate: o,
    duration: d,
    onDone: c,
    contained: u = false,
    className: p,
    style: m
  }) {
    let h = ah[e];
    let g = a ?? h.word;
    let v = l ?? h.jp;
    let f = r ?? h.tag;
    let b = Math.max(0, s ?? h.speed);
    let y = Math.min(3, Math.max(0.2, o ?? h.rate));
    let x = (0, et.useSyncExternalStore)(ag, () => true, () => false);
    (0, et.useEffect)(() => {
      if (!t || !d) {
        return;
      }
      let e = window.setTimeout(() => c?.(), d);
      return () => window.clearTimeout(e);
    }, [t, d, c]);
    (0, et.useEffect)(() => {
      if (!t || u) {
        return;
      }
      let e = document.documentElement;
      let a = e.style.overflow;
      e.style.overflow = "hidden";
      let n = e => {
        if (e.key === "Escape") {
          c?.();
        }
      };
      window.addEventListener("keydown", n);
      return () => {
        e.style.overflow = a;
        window.removeEventListener("keydown", n);
      };
    }, [t, u, c]);
    if (!t) {
      return null;
    }
    let E = {
      "--af-blink": `${(1 / y).toFixed(3)}s`,
      "--af-scroll": b > 0 ? `${(1 / b).toFixed(3)}s` : "0s",
      ...m
    };
    let N = i === "center";
    let S = Array.from({
      length: N ? 1 : 6
    }, (e, t) => <span className="eu-af-word" data-bloom="text" key={t}>{g}</span>);
    let w = e => Array.from({
      length: e
    }, (e, t) => <span className="eu-af-plate" data-bloom="text" key={t}>{v}</span>);
    let C = <div className={["eu-af", p].filter(Boolean).join(" ")} data-variant={e} data-contained={u ? "" : undefined} data-bloom-cover={u ? undefined : ""} data-still={b === 0 || N ? "" : undefined} data-align={N ? "center" : undefined} role="alert" aria-label={`${g} ${v}`} style={E}>{e === "emergency" && <n.Fragment><div className="eu-af-row eu-af-row-top"><div className="eu-af-chev eu-af-blinker" data-dir="up" /><div className="eu-af-plates eu-af-drift-r">{w(8)}</div></div><div className="eu-af-band" data-bloom={true}><div className="eu-af-track">{S}</div></div><div className="eu-af-row eu-af-row-bot"><div className="eu-af-chev eu-af-blinker" data-dir="down" /><div className="eu-af-plates eu-af-drift-r">{w(8)}</div></div></n.Fragment>}{e === "danger" && <n.Fragment><span className="eu-af-tag eu-af-blinker" data-corner="tl">{f}</span><div className="eu-af-plates eu-af-plates-solo">{w(1)}</div><div className="eu-af-band" data-bloom={true}><div className="eu-af-blinker"><div className="eu-af-track">{S}</div></div></div><div className="eu-af-plates eu-af-plates-solo">{w(1)}</div><span className="eu-af-tag eu-af-blinker" data-corner="br">{f}</span></n.Fragment>}{e === "alert" && <n.Fragment><div className="eu-af-tape" data-dir="in" data-bloom={true}><span className="eu-af-diamond" data-bloom={true} /></div><div className="eu-af-band" data-bloom={true}><div className="eu-af-fader"><div className="eu-af-track">{S}</div></div><div className="eu-af-caution" aria-hidden={true}><span className="eu-af-caution-bar" data-bloom={true} /><span className="eu-af-caution-tag" data-bloom="text">{f}</span></div></div><div className="eu-af-tape" data-dir="in" data-bloom={true}><span className="eu-af-diamond" data-bloom={true} /></div></n.Fragment>}</div>;
    if (u) {
      return C;
    }
    if (!x) {
      return null;
    }
    let k = document.querySelector(".eu-shell") ?? document.body;
    return (0, am.createPortal)(C, k);
  }


  let ay = ["amber", "mint", "blue", "red"];
  let ax = (e, t) => e.tone ?? ay[t % ay.length];
  function _Component27({
    data: e,
    xKey: t,
    series: a,
    curve: l = "natural",
    limit: r,
    alarm: s = ["NEAR LIMIT", "DANGER"],
    status: i,
    ticks: o = 6,
    max: d,
    dots: c = false,
    legend: u = false,
    height: p = 260,
    title: m,
    titleJp: h,
    description: g,
    footer: v,
    footerNote: f,
    formatX: b = e => String(e),
    formatY: y = e => Math.abs(e) >= 1000 ? `${(e / 1000).toFixed(1)}k` : Number.isInteger(e) ? String(e) : e.toFixed(1),
    className: x
  }) {
    let E = (0, et.useRef)(null);
    let [N, S] = (0, et.useState)(560);
    let [w, C] = (0, et.useState)(null);
    (0, et.useEffect)(() => {
      let e = E.current;
      if (!e) {
        return;
      }
      let t = new ResizeObserver(([e]) => S(Math.max(240, Math.round(e.contentRect.width))));
      t.observe(e);
      return () => t.disconnect();
    }, []);
    let k = (0, et.useMemo)(() => {
      let t = N - 46 - 10;
      let n = p - 10 - 26;
      let l = 10 + n;
      let s = e.length;
      let i = e.map((e, a) => 46 + (s > 1 ? a * t / (s - 1) : t / 2));
      let c = e.map(e => a.map(t => Number(e[t.key]) || 0));
      let u = d ?? (0, af.niceMax)(Math.max(1, r ?? 0, ...c.flat()) * 1.05);
      let m = e => l - Math.min(e, u) / u * n;
      let h = a.map((e, t) => c.map((e, a) => [i[a], m(e[t])]));
      let g = Array.from({
        length: o + 1
      }, (e, t) => u * t / o);
      let v = Array.from({
        length: o * 4 + 1
      }, (e, t) => l - t * n / (o * 4));
      let f = Array.from({
        length: 5
      }, (e, a) => 46 + a * t / 4);
      let b = Array.from({
        length: 8
      }, (e, a) => 46 + (a + 0.5) * t / 8);
      let y = Math.max(1, Math.ceil(s / Math.max(2, Math.floor(t / 64))));
      let x = r != null && c.some(e => e.some(e => e >= r));
      return {
        W: N,
        H: p,
        padL: 46,
        padT: 10,
        iw: t,
        ih: n,
        base: l,
        xs: i,
        y: m,
        lines: h,
        yTicks: g,
        minor: v,
        cols: f,
        crossX: b,
        every: y,
        vals: c,
        tripped: x
      };
    }, [e, a, N, p, r, o, d]);
    let T = w != null ? k.xs[w] : 0;
    let j = w != null && T > k.W * 0.62;
    return <div className={["eu-ac eu-lc", x].filter(Boolean).join(" ")}>{(m || i) && <div className="eu-ac-head"><div className="eu-ac-titles">{m && <div className="eu-ac-title">{m}{h && <span className="eu-ac-jp">{h}</span>}</div>}{g && <div className="eu-ac-desc">{g}</div>}</div>{i && i.length > 0 && <ul className="eu-chart-status" aria-label="Status">{i.map((e, t) => <li data-tone={e.tone ?? "amber"} style={{
            "--i": t
          }} key={e.label}><span>{e.label}</span><b>{e.value}</b></li>)}</ul>}</div>}<div className="eu-ac-plot" ref={E}><svg width={k.W} height={k.H} viewBox={`0 0 ${k.W} ${k.H}`} data-bloom={true} onPointerMove={e => {
          let t = e.currentTarget.getBoundingClientRect();
          let a = e.clientX - t.left;
          let n = 0;
          let l = Infinity;
          k.xs.forEach((e, t) => {
            let r = Math.abs(e - a);
            if (r < l) {
              l = r;
              n = t;
            }
          });
          C(n);
        }} onPointerLeave={() => C(null)} role="img" aria-label={m ?? "Line chart"}>{k.yTicks.map((e, t) => <line className="eu-ac-grid eu-lc-row" x1={k.padL} x2={k.W - 10} y1={k.y(e)} y2={k.y(e)} key={t} />)}<g className="eu-lc-cols">{k.cols.map(e => <line x1={e} x2={e} y1={k.padT - 6} y2={k.base} key={e} />)}</g><g className="eu-lc-cross">{k.crossX.map(e => k.yTicks.slice(1).map(t => {
              let a = k.y(t);
              return <path d={`M${e - 4},${a}H${e + 4}M${e},${a - 4}V${a + 4}`} key={`${e}-${t}`} />;
            }))}</g><g className="eu-lc-ruler"><line className="eu-lc-ruler-spine" x1={k.padL - 8} x2={k.padL - 8} y1={k.padT - 6} y2={k.base} />{k.minor.map((e, t) => <line className="eu-lc-ruler-tick" x1={k.padL - 12} x2={k.padL - 8} y1={e} y2={e} key={t} />)}</g>{k.yTicks.map((e, t) => <text className="eu-ac-tick eu-lc-ylabel" x={k.padL - 14} y={k.y(e)} textAnchor="end" dominantBaseline="central" key={t}>{y(e)}</text>)}<line className="eu-lc-floor" x1={k.padL - 8} x2={k.W - 10} y1={k.base} y2={k.base} />{e.map((e, a) => a % k.every == 0 ? <text className="eu-ac-tick eu-lc-xlabel" x={k.xs[a]} y={k.H - 6} textAnchor={a === 0 ? "start" : "middle"} key={a}>{b(e[t])}</text> : null)}{r != null && <line className="eu-lc-limit" x1={k.padL} x2={k.W - 10} y1={k.y(r)} y2={k.y(r)} />}{k.lines.map((e, t) => <g className="eu-ac-series" data-tone={ax(a[t], t)} key={a[t].key}><path className="eu-lc-line" d={(0, af.linePath)(e, l)} pathLength={1} style={{
              "--k": t
            }} />{c && e.map(([e, t], a) => <circle className="eu-lc-dot" cx={e} cy={t} r={3} key={a} />)}</g>)}{w != null && <g className="eu-ac-cursor"><line x1={T} x2={T} y1={k.padT} y2={k.base} />{k.lines.map((e, t) => <circle cx={T} cy={e[w][1]} r={3.5} data-tone={ax(a[t], t)} key={t} />)}</g>}</svg><div className="eu-lc-alarm" aria-live="polite">{k.tripped && s.map(e => <span key={e}>{e}</span>)}</div>{w != null && <div className="eu-ac-tip" style={j ? {
          right: k.W - T + 12
        } : {
          left: T + 12
        }}><div className="eu-ac-tip-x">{b(e[w][t])}</div>{a.map((e, t) => <div className="eu-ac-tip-row" data-tone={ax(e, t)} key={e.key}><i /><span>{e.label}</span><b>{y(k.vals[w][t])}</b></div>)}</div>}</div>{u && <div className="eu-ac-legend">{a.map((e, t) => <span data-tone={ax(e, t)} key={e.key}><i />{e.label}</span>)}</div>}{(v || f) && <div className="eu-ac-foot">{v && <div className="eu-ac-foot-main">{v}</div>}{f && <div className="eu-ac-foot-note">{f}</div>}</div>}</div>;
  }
  function aN(e = 64, t = 4) {
    let a = t >>> 0;
    let n = () => {
      let e = a = a + 1831565813 >>> 0;
      e = Math.imul(e ^ e >>> 15, e | 1);
      return (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 4294967296;
    };
    let l = [];
    for (let t = 0; t < e; t++) {
      let a;
      let r = t / (e - 1);
      a = r < 0.28 ? 0.3 + Math.pow(r / 0.28, 2.2) * 10.5 : r < 0.5 ? 9.2 + n() * 2.6 : r < 0.62 ? 10.6 : r < 0.72 ? 6.4 : r < 0.78 ? 6.1 : 0.6 + n() * 1.8 * (r < 0.92 ? 1 : 0.4);
      let s = 4 + Math.sin(r * 9) * 1.4 + r * 1.5;
      l.push({
        t: `T+${String(t).padStart(2, "0")}`,
        link: +a.toFixed(2),
        ref: +s.toFixed(2)
      });
    }
    return l;
  }
  let aS = [{
    month: "JAN",
    sync: 41,
    field: 28
  }, {
    month: "FEB",
    sync: 52,
    field: 34
  }, {
    month: "MAR",
    sync: 47,
    field: 39
  }, {
    month: "APR",
    sync: 63,
    field: 36
  }, {
    month: "MAY",
    sync: 58,
    field: 44
  }, {
    month: "JUN",
    sync: 71,
    field: 49
  }];







  let aR = e => ({
    width: "100%",
    maxWidth: e
  });
  let aL = {
    operation: "SHIELD HOLDING",
    breach: "SHIELD BREACHED",
    spread: "FAULT SPREADING"
  };
  let aO = ["linear", "exponential", "logistic", "ease-out"];
  let aD = [{
    id: "hex-field",
    name: "Hex Field",
    jp: "六角場",
    category: "Telemetry",
    primitive: "Canvas 2D lattice, optional label plate and caution bands",
    description: "A live hexagonal field for anything that holds, breaks or spreads: a shield or quota holding, a zone breached, an incident spreading across a fleet. Every piece of chrome is optional.",
    Demo: function () {
      let [e, t] = (0, et.useState)("operation");
      let [a, l] = (0, et.useState)(74);
      let [r, s] = (0, et.useState)(true);
      let [i, o] = (0, et.useState)(true);
      let [d, c] = (0, et.useState)(8);
      let [u, p] = (0, et.useState)("linear");
      let [m, h] = (0, et.useState)(false);
      let [g, v] = (0, et.useState)(0);
      return <div className="eu-stack-md" style={aR(448)}><aI.EvaHexField mode={e} intensity={a} label={r} bands={i} eyebrow="KESTREL-04" title={aL[e]} subtitle={e === "spread" ? `FULL IN ${d}S \xb7 ${u.toUpperCase()}` : `LOAD AT ${a}% OF LIMIT`} nameplate="防壁" tags={e === "operation" ? [] : [{
          code: "ZONE A-17",
          label: "EDGE CACHE"
        }]} alarm={e === "operation" ? null : {
          line: "AFFECTED AREA",
          word: "ALERT"
        }} spreadDuration={d} spreadCurve={u} spreadLoop={m} key={e === "spread" ? `spread-${g}` : "field"} /><div className="eu-ctrl-row"><ew.SegmentedControl value={e} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)(e === "operation" ? "cut" : "alert");
              t(e);
            }
          }} aria-label="Field mode" className="eu-seg"><ew.SegmentedControlItem value="operation" className="eu-seg-item">OPERATION</ew.SegmentedControlItem><ew.SegmentedControlItem value="breach" className="eu-seg-item" data-tone="alert">BREACH</ew.SegmentedControlItem><ew.SegmentedControlItem value="spread" className="eu-seg-item" data-tone="alert">SPREAD</ew.SegmentedControlItem></ew.SegmentedControl>{e !== "spread" && <n.Fragment><tX.Slider value={a} min={20} max={100} step={1} onValueChange={e => l(Array.isArray(e) ? e[0] : e)} aria-label="Field intensity" className="eu-slider"><tX.SliderControl className="eu-slider-ctrl"><tX.SliderTrack className="eu-slider-track"><tX.SliderIndicator className="eu-slider-fill" /><tX.SliderThumb className="eu-slider-thumb" /></tX.SliderTrack></tX.SliderControl></tX.Slider><span className="eu-ctrl-val">{a}%</span></n.Fragment>}<t6.Toggle pressed={r} onPressedChange={e => {
            (0, aj.playSfx)("click");
            s(e);
          }} className="eu-toggle">LABEL</t6.Toggle><t6.Toggle pressed={i} onPressedChange={e => {
            (0, aj.playSfx)("click");
            o(e);
          }} className="eu-toggle">BANDS</t6.Toggle></div>{e === "spread" && <div className="eu-ctrl-row"><ew.SegmentedControl value={u} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)("click");
              p(e);
              v(e => e + 1);
            }
          }} aria-label="Spread curve" className="eu-seg">{aO.map(e => <ew.SegmentedControlItem value={e} className="eu-seg-item" key={e}>{e.toUpperCase()}</ew.SegmentedControlItem>)}</ew.SegmentedControl></div>}{e === "spread" && <div className="eu-ctrl-row"><tX.Slider value={d} min={2} max={20} step={1} onValueChange={e => c(Array.isArray(e) ? e[0] : e)} aria-label="Seconds to cover the field" className="eu-slider"><tX.SliderControl className="eu-slider-ctrl"><tX.SliderTrack className="eu-slider-track"><tX.SliderIndicator className="eu-slider-fill" /><tX.SliderThumb className="eu-slider-thumb" /></tX.SliderTrack></tX.SliderControl></tX.Slider><span className="eu-ctrl-val">{d}s</span><t6.Toggle pressed={m} onPressedChange={e => {
            (0, aj.playSfx)("click");
            h(e);
          }} className="eu-toggle">LOOP</t6.Toggle><button type="button" className="eu-toggle" onClick={() => {
            (0, aj.playSfx)("cut");
            v(e => e + 1);
          }}>REPLAY</button></div>}</div>;
    },
    code: `import { EvaHexField } from "@/components/evangelion/hex-field"

// fully dressed
<EvaHexField
  mode="operation"
  intensity={74}
  eyebrow="KESTREL-04"
  title="SHIELD HOLDING"
  subtitle="LOAD AT 74% OF LIMIT"
  nameplate="防壁"
/>

// just the field
<EvaHexField label={false} bands={false} frame={false} />`
  }];
  let aP = {
    "hex-field": {
      usage: `import { EvaHexField } from "@/components/evangelion/hex-field"

<EvaHexField mode="operation" intensity={74} title="SHIELD HOLDING" />`,
      props: [{
        name: "mode",
        type: "\"operation\" | \"breach\" | \"spread\"",
        defaultValue: "\"operation\"",
        description: "A calm cluster, a fixed breached body, or a front that grows from a seed until it covers a dense mesh."
      }, {
        name: "intensity",
        type: "number",
        defaultValue: "74",
        description: "Field strength, 0 to 100, in operation and breach. Also read out in the default aria label."
      }, {
        name: "label",
        type: "boolean",
        defaultValue: "true",
        description: "Show the labels in any mode: the plate, tags and alarm. false removes all of them."
      }, {
        name: "eyebrow",
        type: "ReactNode",
        description: "Small line above the title. Omit to drop it."
      }, {
        name: "title",
        type: "ReactNode",
        defaultValue: "\"FIELD ACTIVE\"",
        description: "The plate's main line. Pass null to drop it."
      }, {
        name: "subtitle",
        type: "ReactNode",
        description: "Line under the rule. The rule only shows when there is a title and a subtitle."
      }, {
        name: "nameplate",
        type: "ReactNode",
        description: "Plate in the middle of the top band. Omit for a plain band."
      }, {
        name: "bands",
        type: "boolean | \"top\" | \"bottom\"",
        defaultValue: "true",
        description: "Caution bands above and below the field."
      }, {
        name: "frame",
        type: "boolean",
        defaultValue: "true",
        description: "The outer frame line."
      }, {
        name: "tags",
        type: "{ code: string; label: string }[]",
        defaultValue: "[]",
        description: "Callout tags at the top left, in any mode."
      }, {
        name: "alarm",
        type: "{ line?: ReactNode; word: ReactNode } | null",
        defaultValue: "null",
        description: "Alarm plate at the top right, in any mode."
      }, {
        name: "spreadDuration",
        type: "number",
        defaultValue: "8",
        description: "Spread mode: seconds for the front to cover the whole field. Changing it mid-run keeps the front where it is."
      }, {
        name: "spreadCurve",
        type: "\"linear\" | \"exponential\" | \"logistic\" | \"ease-out\" | (t: number) => number",
        defaultValue: "\"linear\"",
        description: "Spread mode: how the front advances. A function maps time (0 to 1) to reach (0 to 1)."
      }, {
        name: "spreadLoop",
        type: "boolean",
        defaultValue: "false",
        description: "Spread mode: once covered, hold briefly and start again from the seed. Off, the field stays covered."
      }, {
        name: "spreadProgress",
        type: "number",
        description: "Spread mode: drive the front yourself, 0 (seed) to 1 (covered), for example from a real incident count. Overrides the clock."
      }, {
        name: "interactive",
        type: "boolean",
        defaultValue: "true",
        description: "Pointer glow and click ripples."
      }, {
        name: "ariaLabel",
        type: "string",
        defaultValue: "\"Hex field, {mode}, {intensity}%\"",
        description: "Accessible name of the canvas."
      }],
      examples: [{
        title: "Bare",
        description: "Turn off the label, bands, frame and pointer to get only the hex pattern.",
        code: "<EvaHexField label={false} bands={false} frame={false} interactive={false} />",
        render: () => <div style={aR(320)}><aI.EvaHexField label={false} bands={false} frame={false} interactive={false} /></div>
      }, {
        title: "Title only, plain bands",
        description: "A title and an intensity give a labelled field between the default caution bands.",
        code: "<EvaHexField title=\"QUOTA HOLDING\" intensity={58} />",
        render: () => <div style={aR(320)}><aI.EvaHexField title="QUOTA HOLDING" intensity={58} /></div>
      }, {
        title: "Breach, fully labelled",
        description: "Breach mode at high intensity, with an eyebrow, title, subtitle and nameplate.",
        code: `<EvaHexField
  mode="breach"
  intensity={86}
  eyebrow="KESTREL-04"
  title="SHIELD BREACHED"
  subtitle="ISOLATE THE ZONE"
  nameplate="防壁"
/>`,
        render: () => <div style={aR(320)}><aI.EvaHexField mode="breach" intensity={86} eyebrow="KESTREL-04" title="SHIELD BREACHED" subtitle="ISOLATE THE ZONE" nameplate="防壁" /></div>
      }, {
        title: "Spread, exponential",
        description: "The front starts slowly from the seed and runs away across the field over 6 seconds, then starts again. No plate, a tag and an alarm.",
        code: `<EvaHexField
  mode="spread"
  spreadDuration={6}
  spreadCurve="exponential"
  spreadLoop
  title={null}
  bands="bottom"
  tags={[{ code: "ZONE A-17", label: "EDGE CACHE" }]}
  alarm={{ line: "AFFECTED AREA", word: "ALERT" }}
/>`,
        render: () => <div style={aR(320)}><aI.EvaHexField mode="spread" spreadDuration={6} spreadCurve="exponential" spreadLoop={true} title={null} bands="bottom" tags={[{
            code: "ZONE A-17",
            label: "EDGE CACHE"
          }]} alarm={{
            line: "AFFECTED AREA",
            word: "ALERT"
          }} /></div>
      }, {
        title: "Spread from real progress",
        description: "Pass spreadProgress to tie the front to your own data, such as the share of hosts affected. Here it is fixed at 40%.",
        code: "<EvaHexField mode=\"spread\" spreadProgress={affected / total} title=\"40% OF HOSTS\" />",
        render: () => <div style={aR(320)}><aI.EvaHexField mode="spread" spreadProgress={0.4} title="40% OF HOSTS" /></div>
      }]
    }
  };

  let aM = [{
    id: "waveform",
    name: "Waveform",
    jp: "波形",
    category: "Telemetry",
    primitive: "Canvas 2D + @ui-sdk/react/slider + toggle",
    description: "Live dual-phase waveform with optional axis, header, readout and legend.",
    Demo: function () {
      let [e, t] = (0, et.useState)(14);
      let [a, l] = (0, et.useState)(false);
      let [r, s] = (0, et.useState)(true);
      return <div className="eu-stack-md" style={{
        width: "100%",
        maxWidth: 620
      }}><div className="eu-harmonics-frame"><aV.EvaWaveform phase={e} reference={a} axis={r} ariaLabel="KESTREL-04 phase waveform" /></div><div className="eu-ctrl-row"><span className="eu-ctrl-lbl">PHASE</span><tX.Slider value={e} min={-50} max={50} step={1} onValueChange={e => t(Array.isArray(e) ? e[0] : e)} aria-label="Phase offset" className="eu-slider"><tX.SliderControl className="eu-slider-ctrl"><tX.SliderTrack className="eu-slider-track"><tX.SliderIndicator className="eu-slider-fill" /><tX.SliderThumb className="eu-slider-thumb" /></tX.SliderTrack></tX.SliderControl></tX.Slider><span className="eu-ctrl-val">{e >= 0 ? `+${e}` : `${e}`}</span><t6.Toggle pressed={a} onPressedChange={e => {
            (0, aj.playSfx)("select");
            l(e);
          }} className="eu-toggle">REFERENCE</t6.Toggle><t6.Toggle pressed={r} onPressedChange={e => {
            (0, aj.playSfx)("select");
            s(e);
          }} className="eu-toggle">AXIS</t6.Toggle></div></div>;
    },
    code: `import { EvaWaveform } from "@/components/evangelion/waveform"

<div style={{ height: 210 }}>
  <EvaWaveform phase={phase} reference={reference} axis={axis} />
</div>
<Slider value={phase} min={-50} max={50} onValueChange={setPhase}>
  <SliderControl><SliderTrack><SliderIndicator /><SliderThumb /></SliderTrack></SliderControl>
</Slider>`
  }];
  let aF = {
    waveform: {
      usage: `import { EvaWaveform } from "@/components/evangelion/waveform"

// bare: fills its parent, no chrome
<div style={{ height: 210 }}>
  <EvaWaveform phase={12} />
</div>

// as a card
<EvaWaveform
  phase={phase}
  title="KESTREL-04"
  subtitle="Phase alignment, live"
  readout={{ label: "OFFSET", unit: "\xb0" }}
  legend
/>`,
      props: [{
        name: "phase",
        type: "number",
        defaultValue: "12",
        description: "Offset of the second tube from the signal, −50 to +50."
      }, {
        name: "tolerance",
        type: "number",
        defaultValue: "22",
        description: "|phase| above this paints the offset tube, and the readout, in the alert colour."
      }, {
        name: "reference",
        type: "boolean",
        defaultValue: "false",
        description: "Show one steady reference tube instead of signal + offset."
      }, {
        name: "amplitude",
        type: "number",
        defaultValue: "0.36",
        description: "Wave height as a share of the plot (0–0.5)."
      }, {
        name: "speed",
        type: "number",
        defaultValue: "1",
        description: "Animation speed multiplier; 0 holds the frame."
      }, {
        name: "cycles",
        type: "number",
        defaultValue: "1.25",
        description: "Wave periods across the width."
      }, {
        name: "paused",
        type: "boolean",
        defaultValue: "false",
        description: "Stop the animation. It also stops offscreen, in hidden tabs and under reduced motion."
      }, {
        name: "axis",
        type: "boolean",
        defaultValue: "true",
        description: "Tick marks and numbers along the bottom."
      }, {
        name: "ticks",
        type: "{ min?, max?, step?, format? }",
        defaultValue: "{ min: -5, max: 5, step: 1 }",
        description: "Axis range, step and label formatter (default signed: −5 … +5)."
      }, {
        name: "grid",
        type: "boolean",
        defaultValue: "true",
        description: "Crosshair marks over the plot."
      }, {
        name: "rails",
        type: "boolean",
        defaultValue: "true",
        description: "Top and bottom rails."
      }, {
        name: "title",
        type: "ReactNode",
        description: "Header title. Any of title, subtitle or readout turns on the header and card chrome."
      }, {
        name: "subtitle",
        type: "ReactNode",
        description: "Line under the title."
      }, {
        name: "readout",
        type: "boolean | { label?, value?, unit? }",
        description: "Value box in the header. true shows PHASE and the signed phase; value defaults to the phase."
      }, {
        name: "legend",
        type: "boolean | { label, tone?, color? }[]",
        defaultValue: "none",
        description: "Swatches under the plot. true lists the visible tubes; tone is signal | offset | carrier | reference."
      }, {
        name: "header",
        type: "boolean",
        defaultValue: "true",
        description: "Set false to hide the header box even when title/readout are given."
      }, {
        name: "colors",
        type: "EvaWaveformColors",
        description: "background, grid, carrier, signal (1 or 3), offset (1 or [ok, alert]), reference (1 or 2), rail, scale. Also settable as CSS variables: --wf-bg, --wf-grid, --wf-back, --wf-main-1/2/3, --wf-offset, --wf-offset-alert, --wf-ref-1/2, --wf-rail, --wf-scale, --wf-font."
      }, {
        name: "height",
        type: "number | string",
        description: "Plot height. Bare, the plot fills its parent; as a card it is 200px."
      }, {
        name: "ariaLabel",
        type: "string",
        description: "Label for the canvas. Defaults to the title, else \"Live dual-phase waveform\"."
      }, {
        name: "className",
        type: "string",
        description: "Class on the root. Card chrome tokens: --wf-card, --wf-border, --wf-ink, --wf-muted, --wf-accent, --wf-alert."
      }, {
        name: "style",
        type: "CSSProperties",
        description: "Inline style on the root; a place to set --wf-* variables."
      }],
      examples: [{
        title: "Bare",
        description: "With no header and axis and grid off, the plot fills its parent.",
        code: "<EvaWaveform phase={8} axis={false} grid={false} height={140} />",
        render: () => <div style={{
          width: "100%",
          maxWidth: 520
        }}><aV.EvaWaveform phase={8} axis={false} grid={false} height={140} /></div>
      }, {
        title: "Header, readout and legend",
        description: "A title, subtitle, offset readout and legend turn the plot into a labelled card.",
        code: `<EvaWaveform
  phase={31}
  title="KESTREL-04"
  subtitle="Phase alignment \xb7 out of tolerance"
  readout={{ label: "OFFSET", unit: "\xb0" }}
  legend
/>`,
        render: () => <div style={{
          width: "100%",
          maxWidth: 560
        }}><aV.EvaWaveform phase={31} title="KESTREL-04" subtitle="Phase alignment · out of tolerance" readout={{
            label: "OFFSET",
            unit: "°"
          }} legend={true} /></div>
      }, {
        title: "Custom colours (theme tokens) and axis",
        description: "The reference traces take theme tokens through colors, and ticks sets the y axis.",
        code: `<EvaWaveform
  title="Reference carrier"
  reference
  ticks={{ min: 0, max: 100, step: 25, format: (n) => \`\${n}%\` }}
  legend={[{ label: "REFERENCE", tone: "reference" }, { label: "CARRIER", tone: "carrier" }]}
  colors={{ reference: ["var(--eu-accent)", "var(--eu-ink)"], carrier: "var(--eu-border-soft)" }}
/>`,
        render: () => <div style={{
          width: "100%",
          maxWidth: 560
        }}><aV.EvaWaveform title="Reference carrier" reference={true} ticks={{
            min: 0,
            max: 100,
            step: 25,
            format: e => `${e}%`
          }} legend={[{
            label: "REFERENCE",
            tone: "reference"
          }, {
            label: "CARRIER",
            tone: "carrier"
          }]} colors={{
            reference: ["var(--eu-accent)", "var(--eu-ink)"],
            carrier: "var(--eu-border-soft)"
          }} /></div>
      }]
    }
  };



  let aK = e => ({
    width: "100%",
    maxWidth: e
  });
  function _Component16({
    value: e,
    onChange: t,
    label: a
  }) {
    return <n.Fragment><tX.Slider value={e} min={0} max={100} step={1} onValueChange={e => t(Array.isArray(e) ? e[0] : e)} aria-label={a} className="eu-slider"><tX.SliderControl className="eu-slider-ctrl"><tX.SliderTrack className="eu-slider-track"><tX.SliderIndicator className="eu-slider-fill" /><tX.SliderThumb className="eu-slider-thumb" /></tX.SliderTrack></tX.SliderControl></tX.Slider><span className="eu-ctrl-val">{e}</span></n.Fragment>;
  }
  function _Component18({
    on: e,
    set: t,
    children: a
  }) {
    return <t6.Toggle pressed={e} onPressedChange={e => {
      (0, aj.playSfx)("click");
      t(e);
    }} className="eu-toggle">{a}</t6.Toggle>;
  }
  function _Component17({
    value: e,
    onChange: t
  }) {
    return <ew.SegmentedControl value={e} onValueChange={e => {
      if (e) {
        (0, aj.playSfx)("select");
        t(e);
      }
    }} aria-label="Tone" className="eu-seg"><ew.SegmentedControlItem value="mint" className="eu-seg-item">MINT</ew.SegmentedControlItem><ew.SegmentedControlItem value="amber" className="eu-seg-item">AMBER</ew.SegmentedControlItem><ew.SegmentedControlItem value="red" className="eu-seg-item" data-tone="alert">RED</ew.SegmentedControlItem><ew.SegmentedControlItem value="grey" className="eu-seg-item">GREY</ew.SegmentedControlItem></ew.SegmentedControl>;
  }
  let aq = [{
    key: "d1",
    label: "DISK 1",
    value: 86
  }, {
    key: "d2",
    label: "DISK 2",
    value: 34
  }, {
    key: "d3",
    label: "DISK 3",
    value: 44
  }, {
    key: "d4",
    label: "DISK 4",
    value: 72
  }, {
    key: "d5",
    label: "DISK 5",
    value: 92
  }];
  let az = [{
    id: "progress",
    name: "Progress",
    jp: "進捗棒",
    category: "Telemetry",
    primitive: "@ui-sdk/react/progress",
    description: "How far a task has come: an upload, a migration, a build. Determinate or indeterminate, in four tones. Label, value and box are all optional.",
    Demo: function () {
      let [e, t] = (0, et.useState)(62);
      let [a, l] = (0, et.useState)("mint");
      let [r, s] = (0, et.useState)(true);
      let [i, o] = (0, et.useState)(true);
      let [d, c] = (0, et.useState)(true);
      let [u, p] = (0, et.useState)(false);
      return <div className="eu-stack-md" style={aK(480)}><aU.EvaProgress value={e} label={r ? "UPLOAD" : undefined} aria-label="Upload" showValue={i} tone={a} box={d} indeterminate={u} /><div className="eu-ctrl-row"><_Component16 value={e} onChange={t} label="Progress value" /></div><div className="eu-wrap-row"><_Component17 value={a} onChange={l} /><_Component18 on={r} set={s}>LABEL</_Component18><_Component18 on={i} set={o}>VALUE</_Component18><_Component18 on={d} set={c}>BOX</_Component18><_Component18 on={u} set={p}>INDETERMINATE</_Component18></div></div>;
    },
    code: `import { EvaProgress } from "@/components/evangelion/progress"

<EvaProgress value={62} label="UPLOAD" showValue box />

<EvaProgress value={62} aria-label="Upload" />`
  }, {
    id: "meter",
    name: "Meter",
    jp: "計器",
    category: "Telemetry",
    primitive: "@ui-sdk/react/meter",
    description: "A scalar reading in a known range, like load, disk or battery. low / high / optimum colour it the way an HTML meter does; ticks and segments are optional.",
    Demo: function () {
      let [e, t] = (0, et.useState)(64);
      let [a, l] = (0, et.useState)(true);
      let [r, s] = (0, et.useState)(true);
      let [i, o] = (0, et.useState)(true);
      let [d, c] = (0, et.useState)(false);
      return <div className="eu-stack-md" style={aK(480)}><aH.EvaMeter value={e} low={60} high={85} optimum={20} label={a ? "CPU LOAD" : undefined} aria-label="CPU load" showValue={a} ticks={i} segments={d ? 20 : undefined} box={r} /><div className="eu-ctrl-row"><_Component16 value={e} onChange={t} label="Meter value" /></div><div className="eu-wrap-row"><_Component18 on={a} set={l}>LABEL</_Component18><_Component18 on={i} set={o}>TICKS</_Component18><_Component18 on={d} set={c}>SEGMENTS</_Component18><_Component18 on={r} set={s}>BOX</_Component18></div></div>;
    },
    code: `import { EvaMeter } from "@/components/evangelion/meter"

<EvaMeter
  value={64}
  low={60}
  high={85}
  optimum={20}
  label="CPU LOAD"
  showValue
  ticks
/>`
  }, {
    id: "level-bars",
    name: "Level Bars",
    jp: "水位柱",
    category: "Telemetry",
    primitive: "Segmented columns, role=meter per column",
    description: "Several levels side by side as segmented columns, with an optional threshold line. Columns below the threshold turn red.",
    Demo: function () {
      let [e, t] = (0, et.useState)(55);
      let [a, l] = (0, et.useState)(true);
      let [r, s] = (0, et.useState)(true);
      let [i, o] = (0, et.useState)(true);
      let [d, c] = (0, et.useState)(true);
      return <div className="eu-stack-md" style={aK(480)}><aB.EvaLevelBars columns={aq} segments={8} threshold={e} thresholdLine={a} thresholdLabel={d ? `MIN ${e}%` : undefined} label={d ? "KESTREL-04 // FREE SPACE" : undefined} aria-label="Free space per disk" labels={r} box={i} /><div className="eu-ctrl-row"><_Component16 value={e} onChange={t} label="Threshold" /></div><div className="eu-wrap-row"><_Component18 on={a} set={l}>LINE</_Component18><_Component18 on={r} set={s}>LABELS</_Component18><_Component18 on={d} set={c}>HEADING</_Component18><_Component18 on={i} set={o}>BOX</_Component18></div></div>;
    },
    code: `import { EvaLevelBars } from "@/components/evangelion/level-bars"

<EvaLevelBars
  label="FREE SPACE"
  threshold={55}
  thresholdLabel="MIN 55%"
  columns={[
    { key: "d1", label: "DISK 1", value: 86 },
    { key: "d2", label: "DISK 2", value: 34 },
    { key: "d3", label: "DISK 3", value: 72 },
  ]}
/>`
  }];
  let a$ = [{
    name: "label",
    type: "ReactNode",
    description: "Text above the bar, left. Omit and nothing is reserved for it."
  }, {
    name: "showValue",
    type: "boolean",
    defaultValue: "false",
    description: "Show the formatted value above the bar, right."
  }, {
    name: "formatValue",
    type: "(value, { min, max, percent }) => ReactNode",
    description: "Replace the default \"62%\" readout. A string result is also what screen readers hear."
  }];
  let aJ = [{
    name: "size",
    type: "\"sm\" | \"md\" | \"lg\"",
    defaultValue: "\"md\"",
    description: "Track thickness."
  }, {
    name: "box",
    type: "boolean",
    defaultValue: "false",
    description: "Draw the framed box around it."
  }, {
    name: "className",
    type: "string",
    description: "Extra classes on the root."
  }, {
    name: "aria-label",
    type: "string",
    description: "Accessible name when there is no text label."
  }];
  let a_ = {
    progress: {
      usage: `import { EvaProgress } from "@/components/evangelion/progress"

<EvaProgress value={62} label="UPLOAD" showValue />`,
      props: [{
        name: "value",
        type: "number | null",
        defaultValue: "null",
        description: "How far the task has come. null is indeterminate."
      }, {
        name: "min",
        type: "number",
        defaultValue: "0",
        description: "Start of the scale."
      }, {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "End of the scale."
      }, ...a$, {
        name: "tone",
        type: "\"mint\" | \"amber\" | \"red\" | \"grey\"",
        defaultValue: "\"mint\"",
        description: "Fill colour. Mono maps tones to greys."
      }, {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "false",
        description: "Sweep an unknown-length bar. Static under reduced motion."
      }, ...aJ],
      examples: [{
        title: "Bare",
        description: "A determinate progress bar needs only a value and an accessible name.",
        code: "<EvaProgress value={40} aria-label=\"Upload\" />",
        render: () => <div style={aK(360)}><aU.EvaProgress value={40} aria-label="Upload" /></div>
      }, {
        title: "Indeterminate, small",
        description: "indeterminate sweeps a bar of unknown length, and the sm size shrinks it.",
        code: "<EvaProgress indeterminate size=\"sm\" label=\"SYNCING\" />",
        render: () => <div style={aK(360)}><aU.EvaProgress indeterminate={true} size="sm" label="SYNCING" /></div>
      }, {
        title: "Custom readout",
        description: "formatValue rewrites the readout, here as a count of files out of 12.",
        code: `<EvaProgress
  value={3}
  max={12}
  label="FILES"
  showValue
  formatValue={(v, { max }) => \`\${v} OF \${max}\`}
  tone="amber"
/>`,
        render: () => <div style={aK(360)}><aU.EvaProgress value={3} max={12} label="FILES" showValue={true} formatValue={(e, {
            max: t
          }) => `${e} OF ${t}`} tone="amber" /></div>
      }, {
        title: "Fully dressed",
        description: "A label, a readout, a large size and the frame box together.",
        code: "<EvaProgress value={78} label=\"KESTREL-04 // UPLOAD\" showValue size=\"lg\" box />",
        render: () => <div style={aK(360)}><aU.EvaProgress value={78} label="KESTREL-04 // UPLOAD" showValue={true} size="lg" box={true} /></div>
      }]
    },
    meter: {
      usage: `import { EvaMeter } from "@/components/evangelion/meter"

<EvaMeter value={64} low={60} high={85} optimum={20} label="CPU LOAD" showValue />`,
      props: [{
        name: "value",
        type: "number",
        description: "The reading. The fill is clamped to min..max."
      }, {
        name: "min",
        type: "number",
        defaultValue: "0",
        description: "Start of the scale."
      }, {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "End of the scale."
      }, {
        name: "low",
        type: "number",
        description: "Upper bound of the low region."
      }, {
        name: "high",
        type: "number",
        description: "Lower bound of the high region."
      }, {
        name: "optimum",
        type: "number",
        defaultValue: "(min + max) / 2",
        description: "Preferred value. Its region reads mint, the next amber, the far one red (HTML meter rules)."
      }, ...a$, {
        name: "ticks",
        type: "boolean | number",
        defaultValue: "false",
        description: "Tick marks under the gauge: true for 10 intervals, or the interval count."
      }, {
        name: "segments",
        type: "number",
        description: "Draw as this many cells instead of a continuous bar."
      }, {
        name: "tone",
        type: "\"mint\" | \"amber\" | \"red\" | \"grey\"",
        description: "Fixed colour, overriding low / high / optimum."
      }, {
        name: "marks",
        type: "boolean",
        defaultValue: "low or high given",
        description: "Mark low and high on the track."
      }, ...aJ],
      examples: [{
        title: "Bare",
        description: "A meter with a value and an accessible name, using the default thresholds.",
        code: "<EvaMeter value={48} aria-label=\"Battery\" />",
        render: () => <div style={aK(360)}><aH.EvaMeter value={48} aria-label="Battery" /></div>
      }, {
        title: "Segmented, high is good",
        description: "segments draws cells, and optimum above high makes a low reading read as bad.",
        code: "<EvaMeter value={28} low={20} high={50} optimum={90} segments={16} label=\"BATTERY\" showValue />",
        render: () => <div style={aK(360)}><aH.EvaMeter value={28} low={20} high={50} optimum={90} segments={16} label="BATTERY" showValue={true} /></div>
      }, {
        title: "Units and ticks",
        description: "formatValue prints units, ticks adds interval marks, and tone fixes the colour.",
        code: `<EvaMeter
  value={412}
  max={512}
  label="DISK"
  showValue
  formatValue={(v, { max }) => \`\${v} / \${max} GB\`}
  ticks={8}
  tone="grey"
/>`,
        render: () => <div style={aK(360)}><aH.EvaMeter value={412} max={512} label="DISK" showValue={true} formatValue={(e, {
            max: t
          }) => `${e} / ${t} GB`} ticks={8} tone="grey" /></div>
      }, {
        title: "Fully dressed",
        description: "Low, high and optimum set the regions, with a label, ticks, a large size and the box.",
        code: `<EvaMeter
  value={91}
  low={60}
  high={85}
  optimum={20}
  label="KESTREL-04 // CPU LOAD"
  showValue
  ticks
  size="lg"
  box
/>`,
        render: () => <div style={aK(360)}><aH.EvaMeter value={91} low={60} high={85} optimum={20} label="KESTREL-04 // CPU LOAD" showValue={true} ticks={true} size="lg" box={true} /></div>
      }]
    },
    "level-bars": {
      usage: `import { EvaLevelBars } from "@/components/evangelion/level-bars"

<EvaLevelBars
  threshold={55}
  columns={[
    { key: "a", label: "A", value: 86 },
    { key: "b", label: "B", value: 34 },
  ]}
/>`,
      props: [{
        name: "columns",
        type: "{ key: string; label?: ReactNode; value: number; max?: number; tone?: EvaGaugeTone }[]",
        description: "One column each. A string label is also the column's accessible name (else the key)."
      }, {
        name: "segments",
        type: "number",
        defaultValue: "8",
        description: "Cells per column."
      }, {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "Scale for columns without their own max."
      }, {
        name: "threshold",
        type: "number",
        description: "Level in max units. Columns below it turn red and a line marks it."
      }, {
        name: "thresholdLine",
        type: "boolean",
        defaultValue: "true",
        description: "Draw the threshold line. false keeps the red columns only."
      }, {
        name: "thresholdLabel",
        type: "ReactNode",
        description: "Text at the right of the heading row."
      }, {
        name: "label",
        type: "ReactNode",
        description: "Heading at the top left. Omit and nothing is reserved."
      }, {
        name: "labels",
        type: "boolean",
        defaultValue: "true",
        description: "Show the column labels row (only if any column has a label)."
      }, {
        name: "box",
        type: "boolean",
        defaultValue: "false",
        description: "Draw the framed box."
      }, {
        name: "className",
        type: "string",
        description: "Extra classes on the root."
      }, {
        name: "aria-label",
        type: "string",
        description: "Group name when there is no text label. Each column is a role=meter."
      }],
      examples: [{
        title: "Bare",
        description: "Four columns with only values and an accessible name.",
        code: `<EvaLevelBars
  aria-label="Queue depth"
  columns={[
    { key: "q1", value: 70 },
    { key: "q2", value: 45 },
    { key: "q3", value: 90 },
    { key: "q4", value: 20 },
  ]}
/>`,
        render: () => <div style={aK(240)}><aB.EvaLevelBars aria-label="Queue depth" columns={[{
            key: "q1",
            value: 70
          }, {
            key: "q2",
            value: 45
          }, {
            key: "q3",
            value: 90
          }, {
            key: "q4",
            value: 20
          }]} /></div>
      }, {
        title: "Threshold without the line, custom tones",
        description: "threshold turns low columns red without a line, and tone overrides a single column.",
        code: `<EvaLevelBars
  segments={6}
  threshold={40}
  thresholdLine={false}
  columns={[
    { key: "n", label: "NORTH", value: 80 },
    { key: "e", label: "EAST", value: 52, tone: "amber" },
    { key: "s", label: "SOUTH", value: 30 },
    { key: "w", label: "WEST", value: 64, tone: "grey" },
  ]}
/>`,
        render: () => <div style={aK(320)}><aB.EvaLevelBars segments={6} threshold={40} thresholdLine={false} columns={[{
            key: "n",
            label: "NORTH",
            value: 80
          }, {
            key: "e",
            label: "EAST",
            value: 52,
            tone: "amber"
          }, {
            key: "s",
            label: "SOUTH",
            value: 30
          }, {
            key: "w",
            label: "WEST",
            value: 64,
            tone: "grey"
          }]} /></div>
      }, {
        title: "Fully dressed",
        description: "A heading, a threshold line with its label, and the frame box around five disks.",
        code: `<EvaLevelBars
  box
  label="KESTREL-04 // FREE SPACE"
  threshold={55}
  thresholdLabel="MIN 55%"
  columns={[
    { key: "d1", label: "DISK 1", value: 86 },
    { key: "d2", label: "DISK 2", value: 34 },
    { key: "d3", label: "DISK 3", value: 44 },
    { key: "d4", label: "DISK 4", value: 72 },
    { key: "d5", label: "DISK 5", value: 92 },
  ]}
/>`,
        render: () => <div style={aK(360)}><aB.EvaLevelBars box={true} label="KESTREL-04 // FREE SPACE" threshold={55} thresholdLabel="MIN 55%" columns={aq} /></div>
      }]
    }
  };








  let a3 = e => ({
    width: "100%",
    maxWidth: e
  });
  let a5 = (0, a4.syncPreset)("critical");
  let a8 = a5.channels.slice(0, 3);
  let a6 = [{
    id: "r1",
    label: "REPLICA 1"
  }, {
    id: "r2",
    label: "REPLICA 2"
  }, {
    id: "r3",
    label: "REPLICA 3"
  }, {
    id: "r4",
    label: "REPLICA 4"
  }];
  let a9 = {
    r1: 3,
    r2: -6,
    r3: 41,
    r4: 12
  };
  function _Component19({
    value: e,
    onChange: t
  }) {
    return <ew.SegmentedControl value={e} onValueChange={e => {
      if (e) {
        (0, aj.playSfx)(e === "lost" ? "alert" : "select");
        t(e);
      }
    }} aria-label="Sync scenario" className="eu-seg"><ew.SegmentedControlItem value="locked" className="eu-seg-item" data-tone="mint">LOCKED</ew.SegmentedControlItem><ew.SegmentedControlItem value="drifting" className="eu-seg-item">DRIFTING</ew.SegmentedControlItem><ew.SegmentedControlItem value="lost" className="eu-seg-item" data-tone="alert">LOST</ew.SegmentedControlItem></ew.SegmentedControl>;
  }
  let ne = ["neutral", "ok", "warn", "alert"];
  function _Component20() {
    let e;
    let t = (0, a4.useSyncModel)(a8, {
      scenario: "drifting",
      threshold: 30
    });
    let a = t.reading;
    return <div className="eu-stack-md" style={a3(560)}><div className="eu-wrap-row" style={{
        gap: 28
      }}><a0.EvaStatTile label="WORST" value={((e = a.worst.offset) > 0.05 ? "+" : e < -0.05 ? "−" : "") + Math.abs(e).toFixed(1)} unit="°" caption={a.worst.label} tone={a.state === "out" ? "alert" : a.state === "drift" ? "warn" : "default"} /><a1.EvaStatusPlate tone={a.state === "out" ? "alert" : a.state === "drift" ? "warn" : "ok"} label={a.state.toUpperCase()} /></div><aQ.EvaPhasePlot model={t} /></div>;
  }
  let na = [{
    id: "stat-tile",
    name: "Stat Tile",
    jp: "数値",
    category: "Display",
    primitive: "HTML: key line, large tabular value with unit, caption",
    description: "One labelled readout: a key, a large value with its unit and a caption under it. The tone colours the value. Every piece is optional, and it is not tied to any model.",
    Demo: function () {
      return <div className="eu-wrap-row" style={{
        gap: 28
      }}><a0.EvaStatTile label="QUEUE DEPTH" labelJp="待機" value="1,284" unit="jobs" caption="KESTREL-04 · INGEST" /><a0.EvaStatTile label="P99 LATENCY" value="482" unit="ms" caption="BUDGET 400 ms" tone="warn" /><a0.EvaStatTile label="ERROR RATE" value="2.4" unit="%" caption="LIMIT 1.0 %" tone="alert" /><a0.EvaStatTile label="UPTIME" value="99.98" unit="%" tone="ok" /></div>;
    },
    code: `import { EvaStatTile } from "@/components/evangelion/sync/stat-tile"

<EvaStatTile label="QUEUE DEPTH" labelJp="待機" value="1,284" unit="jobs" caption="KESTREL-04 \xb7 INGEST" />
<EvaStatTile label="P99 LATENCY" value="482" unit="ms" caption="BUDGET 400 ms" tone="warn" />
<EvaStatTile label="ERROR RATE" value="2.4" unit="%" tone="alert" />`
  }, {
    id: "status-plate",
    name: "Status Plate",
    jp: "状態",
    category: "Display",
    primitive: "HTML badge, role=status",
    description: "A state badge: an outlined plate whose colour follows its tone, filled on alert. It announces changes politely, so it can sit in a header and say what the system is doing.",
    Demo: function () {
      let [e, t] = (0, et.useState)("ok");
      return <div className="eu-stack-md eu-center"><div className="eu-wrap-row">{ne.map(e => <a1.EvaStatusPlate tone={e} live={false} key={e} />)}</div><div className="eu-wrap-row"><ew.SegmentedControl value={e} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)(e === "alert" ? "alert" : "select");
              t(e);
            }
          }} aria-label="Plate tone" className="eu-seg">{ne.map(e => <ew.SegmentedControlItem value={e} className="eu-seg-item" data-tone={e === "alert" ? "alert" : undefined} key={e}>{e.toUpperCase()}</ew.SegmentedControlItem>)}</ew.SegmentedControl><a1.EvaStatusPlate tone={e} label={e === "alert" ? "REPLICA BEHIND" : e === "warn" ? "LAGGING" : e === "ok" ? "IN STEP" : undefined} labelJp={e === "alert" ? "遅延" : undefined} /></div></div>;
    },
    code: `import { EvaStatusPlate } from "@/components/evangelion/sync/status-plate"

<EvaStatusPlate tone="ok" label="IN STEP" />
<EvaStatusPlate tone="warn" label="LAGGING" />
<EvaStatusPlate tone="alert" label="REPLICA BEHIND" labelJp="遅延" />
<EvaStatusPlate tone="neutral" />  // "STANDBY"`
  }, {
    id: "phase-plot",
    name: "Phase Plot",
    jp: "位相収束",
    category: "Telemetry",
    primitive: "SVG, requestAnimationFrame via useSyncModel",
    description: "Phase convergence: one lead per channel bending down to its offset on a signed scale. In step, every line meets at ±0; out of step, they fan out past the limit band.",
    Demo: function () {
      let [e, t] = (0, et.useState)("drifting");
      return <div className="eu-stack-md" style={a3(560)}><_Component19 value={e} onChange={t} /><aQ.EvaPhasePlot channels={a5.channels} threshold={30} scenario={e} duration={e === "lost" ? 3000 : 4000} /></div>;
    },
    code: `import { EvaPhasePlot } from "@/components/evangelion/sync/phase-plot"
import { syncPreset } from "@/components/evangelion/sync/model"

const { channels } = syncPreset("critical")

// runs its own clock
<EvaPhasePlot channels={channels} scenario="drifting" threshold={30} />

// or draws from a model shared with other parts
<EvaPhasePlot model={model} />`
  }, {
    id: "scope",
    name: "Scope",
    jp: "基準波形",
    category: "Telemetry",
    primitive: "SVG oscilloscope, requestAnimationFrame via useSyncModel",
    description: "A reference scope, triggered on the reference: a channel that keeps phase stands still on top of it, a drifting one slides sideways, a lost one tangles. An alarm plate shows while any channel is past the limit.",
    Demo: function () {
      let [e, t] = (0, et.useState)("drifting");
      return <div className="eu-stack-md" style={a3(560)}><_Component19 value={e} onChange={t} /><aZ.EvaScope channels={a8} threshold={30} scenario={e} duration={e === "lost" ? 3000 : 4000} /></div>;
    },
    code: `import { EvaScope } from "@/components/evangelion/sync/scope"

<EvaScope channels={channels} scenario="drifting" threshold={30} />

// trace only
<EvaScope channels={channels} caption={null} unit={null} showScale={false} alarm={null} />`
  }, {
    id: "offset-strips",
    name: "Offset Strips",
    jp: "偏差履歴",
    category: "Telemetry",
    primitive: "SVG strips with clip-path limit bands, requestAnimationFrame via useSyncModel",
    description: "Offset history: one strip per channel, its offset over the last seconds against the limit band, the current value and a stepped state tag. Ink past the limit turns to the alarm colour.",
    Demo: function () {
      let [e, t] = (0, et.useState)("drifting");
      return <div className="eu-stack-md" style={a3(720)}><_Component19 value={e} onChange={t} /><aX.EvaOffsetStrips channels={a8} threshold={30} scenario={e} duration={e === "lost" ? 3000 : 4000} /></div>;
    },
    code: `import { EvaOffsetStrips } from "@/components/evangelion/sync/offset-strips"

<EvaOffsetStrips channels={channels} scenario="drifting" threshold={30} history={12} />

// sparkline rows
<EvaOffsetStrips channels={channels} caption={null} unit={null} showTags={false} showTimeAxis={false} />`
  }, {
    id: "sync-block",
    name: "Sync Block",
    jp: "同期",
    category: "Blocks",
    primitive: "Block: useSyncModel + StatusPlate, StatTile ×4, PhasePlot, Scope, OffsetStrips",
    description: "A synchronization dashboard: whether several repeating or streaming signals stay in step with a reference, and when one drifts past the limit. Replicas against a primary, clocks across a fleet, audio against video, workers in a training run. Built from the parts above on one clock.",
    Demo: function () {
      let [e, t] = (0, et.useState)("locked");
      let [a, l] = (0, et.useState)(null);
      let [r, s] = (0, et.useState)("1");
      let [i, o] = (0, et.useState)("on");
      return <div className="eu-stack-md" style={{
        width: "100%"
      }}><div className="eu-wrap-row" style={{
          justifyContent: "space-between"
        }}><div className="eu-wrap-row"><_Component19 value={e} onChange={t} /><ew.SegmentedControl value={r} onValueChange={e => e && ((0, aj.playSfx)("select"), s(e))} aria-label="Spread" className="eu-seg"><ew.SegmentedControlItem value="1" className="eu-seg-item">SPREAD 1×</ew.SegmentedControlItem><ew.SegmentedControlItem value="2.5" className="eu-seg-item">2.5×</ew.SegmentedControlItem></ew.SegmentedControl><ew.SegmentedControl value={i} onValueChange={e => e && ((0, aj.playSfx)("select"), o(e))} aria-label="Alarm plates" className="eu-seg"><ew.SegmentedControlItem value="on" className="eu-seg-item">PLATES ON</ew.SegmentedControlItem><ew.SegmentedControlItem value="off" className="eu-seg-item">OFF</ew.SegmentedControlItem></ew.SegmentedControl></div><span className="eu-inline-meta">STATE <strong>{(a?.state ?? "lock").toUpperCase()}</strong> · OUT <strong>{a ? a.out.length : 0}/{a5.channels.length}</strong></span></div><a2.EvaSyncBlock channels={a5.channels} threshold={a5.threshold} scenario={e} duration={e === "lost" ? 3000 : 6000} spread={Number(r)} showStatus={i === "on"} scopeAlarm={i === "on" ? undefined : null} onStateChange={l} /></div>;
    },
    code: `"use client"

import { EvaOffsetStrips } from "@/components/evangelion/sync/offset-strips"
import { EvaPhasePlot } from "@/components/evangelion/sync/phase-plot"
import { EvaScope } from "@/components/evangelion/sync/scope"
import { EvaStatTile } from "@/components/evangelion/sync/stat-tile"
import { EvaStatusPlate } from "@/components/evangelion/sync/status-plate"
import { useSyncModel, type SyncChannel, type SyncScenario } from "@/components/evangelion/sync/model"

const PLATE = {
  lock: { tone: "ok", label: "IN PHASE", jp: "同期" },
  drift: { tone: "warn", label: "PHASE DRIFT", jp: "位相偏差" },
  out: { tone: "alert", label: "OUT OF PHASE", jp: "位相逸脱" },
} as const

const fmt = (v: number) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1)

export function SyncBlock({ channels, scenario }: { channels: SyncChannel[]; scenario: SyncScenario }) {
  // one clock for every part
  const model = useSyncModel(channels, { scenario, threshold: 30, duration: 6000 })
  const r = model.reading
  const plate = PLATE[r.state]

  return (
    <div className="eu-sync" data-state={r.state}>
      <div className="eu-sync-head">
        <div className="eu-sync-title">SYNCHRONIZATION</div>
        <div className="eu-sync-source">KESTREL-04 \xb7 PHASE MONITOR</div>
        <EvaStatusPlate tone={plate.tone} label={plate.label} labelJp={plate.jp} />
      </div>

      <div className="eu-sync-readouts">
        <EvaStatTile label="SYNC RATIO" value={r.ratio.toFixed(1)} unit="%" caption="MEAN COS Δφ" />
        <EvaStatTile
          label="WORST OFFSET"
          value={fmt(r.worst.offset)}
          unit="\xb0"
          caption={\`\${fmt(r.worst.ms)} ms \xb7 \${r.worst.label}\`}
          tone={r.state === "out" ? "alert" : r.state === "drift" ? "warn" : "default"}
        />
        <EvaStatTile label="DRIFT RATE" value={fmt(r.drift)} unit="\xb0/s" caption={r.fastest.label} />
        <EvaStatTile
          label="OUT OF PHASE"
          value={\`\${r.out.length}/\${channels.length}\`}
          caption="LIMIT \xb130\xb0"
          tone={r.state === "out" ? "alert" : "default"}
        />
      </div>

      <div className="eu-sync-scroll">
        <div className="eu-sync-plots" data-plot="" data-scope="">
          <EvaPhasePlot model={model} />
          <EvaScope model={model} />
          <EvaOffsetStrips model={model} className="eu-sync-plots-wide" />
        </div>
      </div>
    </div>
  )
}

// or the packaged block: the same layout, every section switchable
// <EvaSyncBlock channels={channels} scenario={scenario} threshold={30} showScope={false} />`
  }];
  let nn = [{
    name: "model",
    type: "SyncModel",
    description: "A model from useSyncModel, shared with other parts. When set, channels and the model options below are ignored."
  }, {
    name: "channels",
    type: "SyncChannel[]",
    description: "Without a model the part runs its own: { id, label, frequency?, amplitude?, phase?, noise?, target?, drift? }."
  }, {
    name: "scenario / duration / offsets / threshold / range / frequency / history / paused / onStateChange",
    type: "SyncModelOptions",
    description: "Options for the part's own model; see useSyncModel under Sync Block."
  }];
  let nl = {
    "stat-tile": {
      usage: `import { EvaStatTile } from "@/components/evangelion/sync/stat-tile"

<EvaStatTile label="P99 LATENCY" value="482" unit="ms" caption="BUDGET 400 ms" tone="warn" />`,
      props: [{
        name: "label",
        type: "ReactNode",
        description: "Key line. Omit to drop it."
      }, {
        name: "labelJp",
        type: "ReactNode",
        description: "Secondary key text after the label, smaller and muted."
      }, {
        name: "value",
        type: "ReactNode",
        description: "The value, already formatted. Set in the display face with tabular figures."
      }, {
        name: "unit",
        type: "ReactNode",
        description: "Unit after the value."
      }, {
        name: "caption",
        type: "ReactNode",
        description: "Small line under the value. Omit to drop it; \"\" keeps its height with no text, so a row of tiles stays aligned."
      }, {
        name: "tone",
        type: "\"default\" | \"ok\" | \"warn\" | \"alert\"",
        defaultValue: "\"default\"",
        description: "Colours the value."
      }, {
        name: "...rest",
        type: "HTMLAttributes<HTMLDivElement>",
        description: "Passed to the root div."
      }],
      examples: [{
        title: "Bare: value only",
        description: "A tile with only a value and a unit, no key line or caption.",
        code: "<EvaStatTile value=\"99.98\" unit=\"%\" />",
        render: () => <a0.EvaStatTile value="99.98" unit="%" />
      }, {
        title: "Key and value",
        description: "label adds the key line above the value.",
        code: "<EvaStatTile label=\"REPLICAS\" value=\"4/4\" />",
        render: () => <a0.EvaStatTile label="REPLICAS" value="4/4" />
      }, {
        title: "Alert, fully labelled",
        description: "The alert tone colours the value, with a Japanese key, a unit and a caption for the limit.",
        code: "<EvaStatTile label=\"ERROR RATE\" labelJp=\"異常率\" value=\"2.4\" unit=\"%\" caption=\"LIMIT 1.0 %\" tone=\"alert\" />",
        render: () => <a0.EvaStatTile label="ERROR RATE" labelJp="異常率" value="2.4" unit="%" caption="LIMIT 1.0 %" tone="alert" />
      }]
    },
    "status-plate": {
      usage: `import { EvaStatusPlate } from "@/components/evangelion/sync/status-plate"

<EvaStatusPlate tone="warn" label="LAGGING" />`,
      props: [{
        name: "tone",
        type: "\"neutral\" | \"ok\" | \"warn\" | \"alert\"",
        defaultValue: "\"neutral\"",
        description: "Colour; alert fills the plate."
      }, {
        name: "label",
        type: "ReactNode",
        defaultValue: "\"STANDBY\" / \"NOMINAL\" / \"WARNING\" / \"ALERT\"",
        description: "Main text; defaults to a word for the tone. null hides it."
      }, {
        name: "labelJp",
        type: "ReactNode",
        description: "Secondary text after the label."
      }, {
        name: "live",
        type: "boolean",
        defaultValue: "true",
        description: "role=\"status\" and aria-live=\"polite\", so a change is announced. false for a static badge."
      }, {
        name: "...rest",
        type: "HTMLAttributes<HTMLDivElement>",
        description: "Passed to the root div."
      }],
      examples: [{
        title: "Bare: tone only",
        description: "A plate with just a tone shows its default wording; live off keeps it still.",
        code: "<EvaStatusPlate tone=\"ok\" live={false} />",
        render: () => <a1.EvaStatusPlate tone="ok" live={false} />
      }, {
        title: "With secondary text",
        description: "label and labelJp add the main and secondary wording to a plate.",
        code: "<EvaStatusPlate tone=\"alert\" label=\"REPLICA BEHIND\" labelJp=\"遅延\" live={false} />",
        render: () => <a1.EvaStatusPlate tone="alert" label="REPLICA BEHIND" labelJp="遅延" live={false} />
      }]
    },
    "phase-plot": {
      usage: `import { EvaPhasePlot } from "@/components/evangelion/sync/phase-plot"
import { useSyncModel } from "@/components/evangelion/sync/model"

// alone: the plot runs its own clock
<EvaPhasePlot channels={channels} scenario="drifting" threshold={30} />

// shared: one model drives several parts
const model = useSyncModel(channels, { scenario })
<EvaPhasePlot model={model} />`,
      props: [...nn, {
        name: "caption / captionJp",
        type: "string | null",
        defaultValue: "\"PHASE CONVERGENCE\" / \"位相収束\"",
        description: "Caption at the top left. null or an empty string hides it."
      }, {
        name: "unit",
        type: "string | null",
        defaultValue: "\"OFFSET Δφ °\"",
        description: "Unit at the top right. null hides it."
      }, {
        name: "showLabels",
        type: "boolean",
        defaultValue: "true",
        description: "Channel labels at the left of each lead."
      }, {
        name: "showScale",
        type: "boolean",
        defaultValue: "true",
        description: "Ticks and numbers under the axis."
      }, {
        name: "showLimit",
        type: "boolean",
        defaultValue: "true",
        description: "The limit band and its edges."
      }, {
        name: "ariaLabel",
        type: "string",
        description: "Accessible name; defaults to a sentence from the caption and limit."
      }],
      examples: [{
        title: "Bare: leads and axis only",
        description: "Caption, unit, scale and labels are off, leaving the leads on the offset axis.",
        code: "<EvaPhasePlot channels={channels} scenario=\"drifting\" caption={null} unit={null} showScale={false} showLabels={false} />",
        render: () => <div style={a3(420)}><aQ.EvaPhasePlot channels={a5.channels} scenario="drifting" caption={null} unit={null} showScale={false} showLabels={false} /></div>
      }, {
        title: "Shared model with a tile and a plate",
        description: "One useSyncModel clock drives a tile, a plate and a plot from the same reading.",
        code: `const model = useSyncModel(channels, { scenario: "drifting" })
const r = model.reading

<EvaStatTile label="WORST" value={r.worst.offset.toFixed(1)} unit="\xb0" caption={r.worst.label} />
<EvaStatusPlate tone={r.state === "out" ? "alert" : r.state === "drift" ? "warn" : "ok"} label={r.state.toUpperCase()} />
<EvaPhasePlot model={model} />`,
        render: () => <_Component20 />
      }]
    },
    scope: {
      usage: `import { EvaScope } from "@/components/evangelion/sync/scope"

<EvaScope channels={channels} scenario="drifting" threshold={30} />`,
      props: [...nn, {
        name: "caption / captionJp",
        type: "string | null",
        defaultValue: "\"REFERENCE SCOPE\" / \"基準波形\"",
        description: "Caption at the top left. null hides it."
      }, {
        name: "unit",
        type: "string | null",
        defaultValue: "\"REF PHASE °\"",
        description: "Unit at the top right. null hides it."
      }, {
        name: "showReference",
        type: "boolean",
        defaultValue: "true",
        description: "The still reference trace under the channels."
      }, {
        name: "showGrid",
        type: "boolean",
        defaultValue: "true",
        description: "The 8 × 4 division grid."
      }, {
        name: "showScale",
        type: "boolean",
        defaultValue: "true",
        description: "Reference phase numbers under the screen."
      }, {
        name: "alarm / alarmJp",
        type: "string | null",
        defaultValue: "\"OUT OF PHASE\" / \"位相逸脱\"",
        description: "Plate shown, blinking in steps, while any channel is past the limit. null hides it."
      }, {
        name: "ariaLabel",
        type: "string",
        description: "Accessible name."
      }],
      examples: [{
        title: "Bare: traces only",
        description: "Caption, unit, scale, grid and alarm are off, leaving the wave traces.",
        code: "<EvaScope channels={channels} caption={null} unit={null} showScale={false} showGrid={false} alarm={null} />",
        render: () => <div style={a3(420)}><aZ.EvaScope channels={a8} scenario="drifting" caption={null} unit={null} showScale={false} showGrid={false} alarm={null} /></div>
      }, {
        title: "Lost, with the alarm",
        description: "The lost scenario lets the channels slip and raises the alarm.",
        code: "<EvaScope channels={channels} scenario=\"lost\" />",
        render: () => <div style={a3(420)}><aZ.EvaScope channels={a8} scenario="lost" /></div>
      }]
    },
    "offset-strips": {
      usage: `import { EvaOffsetStrips } from "@/components/evangelion/sync/offset-strips"

<EvaOffsetStrips channels={channels} scenario="drifting" threshold={30} history={12} />`,
      props: [...nn, {
        name: "caption / captionJp",
        type: "string | null",
        defaultValue: "\"OFFSET HISTORY\" / \"位相偏差履歴\"",
        description: "Caption at the top left. null hides it."
      }, {
        name: "unit",
        type: "string | null",
        defaultValue: "\"±{range}° · LAST {history} s\"",
        description: "Scale note at the top right. null hides it."
      }, {
        name: "showLabels",
        type: "boolean",
        defaultValue: "true",
        description: "Channel labels at the left; off, the strips start at the left edge."
      }, {
        name: "showValues",
        type: "boolean",
        defaultValue: "true",
        description: "The current offset at the right of each strip."
      }, {
        name: "showTags",
        type: "boolean",
        defaultValue: "true",
        description: "The stepped state tag at the far right; off, the strips run to the edge."
      }, {
        name: "showTimeAxis",
        type: "boolean",
        defaultValue: "true",
        description: "Seconds under the last strip."
      }, {
        name: "tags",
        type: "Partial<Record<SyncState, { label: string; jp?: string }>>",
        defaultValue: "LOCK 同期 / DRIFT 偏差 / OUT OF PHASE 位相逸脱",
        description: "Tag wording per state."
      }, {
        name: "ariaLabel",
        type: "string",
        description: "Accessible name."
      }],
      examples: [{
        title: "Bare: sparkline rows",
        description: "Tags, values and the time axis are off, leaving one sparkline per channel.",
        code: "<EvaOffsetStrips channels={channels} caption={null} unit={null} showTags={false} showValues={false} showTimeAxis={false} />",
        render: () => <div style={a3(560)}><aX.EvaOffsetStrips channels={a8} scenario="drifting" caption={null} unit={null} showTags={false} showValues={false} showTimeAxis={false} /></div>
      }, {
        title: "Controlled, custom tags",
        description: "offsets sets exact lag per replica, and tags renames the lock, drift and out states.",
        code: `<EvaOffsetStrips
  channels={replicas}
  offsets={{ r1: 3, r2: -6, r3: 41, r4: 12 }}
  frequency={0.25}
  tags={{ lock: { label: "CURRENT" }, drift: { label: "LAGGING" }, out: { label: "BEHIND" } }}
/>`,
        render: () => <div style={a3(720)}><aX.EvaOffsetStrips channels={a6} offsets={a9} frequency={0.25} tags={{
            lock: {
              label: "CURRENT"
            },
            drift: {
              label: "LAGGING"
            },
            out: {
              label: "BEHIND"
            }
          }} /></div>
      }]
    },
    "sync-block": {
      usage: `import { EvaSyncBlock } from "@/components/evangelion/sync/sync-block"
import { syncPreset, useSyncModel, type SyncChannel } from "@/components/evangelion/sync/model"

// what it is for: several signals that should move in step with a reference.
// Each channel's offset is drawn three ways: where it lands on the \xb1 scale
// (EvaPhasePlot), how its wave sits on the reference (EvaScope), and its
// history against the limit (EvaOffsetStrips), with EvaStatTile readouts and
// an EvaStatusPlate, all on one useSyncModel clock.
const channels: SyncChannel[] = [
  { id: "a", label: "LINK 01", target: 9, drift: 8 },
  { id: "b", label: "LINK 02", target: -17, drift: -12, noise: 2 },
  { id: "c", label: "LINK 03", target: 47, drift: 18 },
]

// scripted: every scenario change eases from where the channels are now
<EvaSyncBlock channels={channels} scenario="drifting" duration={6000} threshold={30} />

// by alert level
<EvaSyncBlock {...syncPreset("critical")} />

// controlled: exact offsets in degrees
<EvaSyncBlock channels={channels} offsets={{ a: 2, b: -4, c: 36 }} />

// your own layout from the parts: see the block's source in the code tab
const model = useSyncModel(channels, { scenario: "drifting" })`,
      props: [{
        name: "channels",
        type: "SyncChannel[]",
        description: "One row per channel: { id, label, frequency?, amplitude?, phase?, noise?, target?, drift? }. frequency (Hz, defaults to the reference) shapes the scope trace and the ms readout; amplitude 0..1; phase is a fixed offset in degrees; noise is jitter in degrees (1.2); target is the offset the channel eases to when drifting or lost; drift is its slip rate in °/s once lost."
      }, {
        name: "scenario",
        type: "\"locked\" | \"drifting\" | \"lost\"",
        defaultValue: "\"locked\"",
        description: "Where the channels are heading. Locked: back to phase. Drifting: out to target. Lost: target, then slipping at drift °/s with 4× noise and a tangled scope. A change eases from the current state."
      }, {
        name: "duration",
        type: "number",
        defaultValue: "6000",
        description: "How long a scenario change takes, in ms. Under prefers-reduced-motion it is 0."
      }, {
        name: "offsets",
        type: "Record<string, number>",
        description: "Controlled mode: the exact offset of each channel in degrees (wrapped to ±180). Overrides scenario and noise; the history still scrolls."
      }, {
        name: "threshold",
        type: "number",
        defaultValue: "30",
        description: "The limit in degrees. Past it a channel is out; past half of it, drifting. States change in steps with a small hysteresis so noise cannot make them chatter."
      }, {
        name: "range",
        type: "number",
        defaultValue: "90",
        description: "The ± scale of the plot axis and the strips, in degrees. Offsets beyond it pin to the edge."
      }, {
        name: "frequency",
        type: "number",
        defaultValue: "1",
        description: "Reference frequency in Hz, for converting degrees to ms."
      }, {
        name: "history",
        type: "number",
        defaultValue: "12",
        description: "Seconds of offset history in each strip (sampled every 50 ms)."
      }, {
        name: "paused",
        type: "boolean",
        defaultValue: "false",
        description: "Hold the current frame."
      }, {
        name: "title / titleJp / source / meta",
        type: "string | null",
        defaultValue: "\"SYNCHRONIZATION\" / \"同期\" / \"KESTREL-04 · PHASE MONITOR\" / \"{n} CH · REF {f} Hz · LIMIT ±{t}°\"",
        description: "The head. null hides each one."
      }, {
        name: "showHeader / showReadouts / showPlot / showScope / showStrips",
        type: "boolean",
        defaultValue: "true",
        description: "Drop whole sections. With only one of plot and scope, it takes the full width."
      }, {
        name: "showStatus",
        type: "boolean",
        defaultValue: "true",
        description: "The IN PHASE / PHASE DRIFT / OUT OF PHASE plate in the header. false keeps the title and source without it."
      }, {
        name: "scopeAlarm / scopeAlarmJp",
        type: "string | null",
        defaultValue: "\"OUT OF PHASE\" / \"位相逸脱\"",
        description: "The scope's alarm plate, drawn over its top left while a channel is past the limit. null hides it."
      }, {
        name: "spread",
        type: "number",
        defaultValue: "1",
        description: "Scales how far the channels fan apart when drifting or lost (their targets and slip). Around 2.5 the scope traces separate into distinct waves instead of a braid. Read live."
      }, {
        name: "onStateChange",
        type: "(reading: SyncReading) => void",
        description: "Called when any channel's stepped state or the aggregate changes, with { ratio, worst: { id, label, offset, ms }, drift, fastest, out, state, states, offsets }."
      }, {
        name: "useSyncModel(channels, options)",
        type: "(SyncChannel[], SyncModelOptions) => SyncModel",
        description: "The clock behind every part. Returns { channels, threshold, range, frequency, history, controlled, reading, subscribe, observe }. reading is React state, refreshed about 8 times a second and at once on a state change; subscribe(fn) gets every frame for drawing. Time comes from requestAnimationFrame and performance.now(); nothing runs offscreen or in a hidden tab."
      }, {
        name: "syncPreset(level)",
        type: "(level: \"standby\" | \"contact\" | \"critical\" | \"berserk\") => { channels, scenario, threshold, duration }",
        description: "Six links and a scenario per level: locked; drifting, all inside the limit; drifting, two links past it; berserk, every link past it. Spread it into the block."
      }, {
        name: "readouts",
        type: "—",
        description: "SYNC RATIO is the mean of max(0, cos offset): 100% in phase, 87% at the 30° limit, 0% at 90° or worse. WORST OFFSET is the channel furthest from the reference, in degrees and ms. DRIFT RATE is the fastest offset change over the last second."
      }, {
        name: "EvaSyncChart",
        type: "deprecated",
        description: "The old name; an alias of EvaSyncBlock with the same props."
      }],
      examples: [{
        title: "Minimal: plate and strips",
        description: "With the header, readouts, plot and scope off, only the plate and strips remain.",
        code: "<EvaSyncBlock channels={channels} scenario=\"drifting\" title={null} titleJp={null} meta={null} showReadouts={false} showPlot={false} showScope={false} />",
        render: () => <a2.EvaSyncBlock channels={a8} scenario="drifting" title={null} titleJp={null} meta={null} showReadouts={false} showPlot={false} showScope={false} />
      }, {
        title: "Controlled: replication lag as phase",
        description: "offsets reads replica lag as phase, where 360 degrees is one four-second checkpoint cycle.",
        code: `// 360\xb0 = one 4 s checkpoint cycle, so 41\xb0 ≈ 455 ms behind
<EvaSyncBlock
  channels={replicas}
  offsets={{ r1: 3, r2: -6, r3: 41, r4: 12 }}
  frequency={0.25}
  title="REPLICATION"
  titleJp="複製"
  source="PRIMARY K4-DB \xb7 4 REPLICAS"
/>`,
        render: () => <a2.EvaSyncBlock channels={a6} offsets={a9} frequency={0.25} title="REPLICATION" titleJp="複製" source="PRIMARY K4-DB · 4 REPLICAS" />
      }, {
        title: "Lost: every channel slipping",
        description: "The lost scenario over three seconds lets every channel drift off the reference.",
        code: "<EvaSyncBlock channels={channels} scenario=\"lost\" duration={3000} />",
        render: () => <a2.EvaSyncBlock channels={a5.channels} scenario="lost" duration={3000} />
      }]
    }
  };
  let nr = (0, ap.default)(() => import("./topo-ff").then(m => m.TopoMapDemo), {
    ssr: false,
    loading: () => <div className="eu-tm" style={{
      minHeight: 540
    }} />
  });
  let _Component21 = (0, ap.default)(() => import("./topo-ff").then(m => m.StackedLayersExample), {
    ssr: false,
    loading: () => <div className="eu-tm" style={{
      minHeight: 420
    }} />
  });
  let _Component22 = (0, ap.default)(() => import("./topo-ff").then(m => m.LatencySurfaceExample), {
    ssr: false,
    loading: () => <div className="eu-tm" style={{
      minHeight: 420
    }} />
  });
  let _Component23 = (0, ap.default)(() => import("./topo-ff").then(m => m.FlatDatumExample), {
    ssr: false,
    loading: () => <div className="eu-tm" style={{
      minHeight: 350
    }} />
  });
  let nd = [{
    id: "topo-map",
    name: "Topographic Map",
    jp: "地形図",
    category: "Telemetry",
    primitive: "Three.js WebGL2 contour shader",
    description: "Interactive 3D topographic contour map built with Three.js. Supports elevation tiles, procedural terrain, 2D matrices, markers, spikes, zones, and stacked layers.",
    Demo: nr,
    code: `import { EvaTopoMap } from "@/components/evangelion/topo-map"

export function TopoMapExample() {
  return (
    <EvaTopoMap
      surface={{ type: "geo", lat: 27.9881, lng: 86.925, radiusKm: 14 }}
      contourLevels={24}
      markers={[
        {
          id: "everest",
          label: "MT. EVEREST",
          lat: 27.9881,
          lng: 86.925,
          altitude: 180,
          tone: "mint",
        },
      ]}
      header={{ title: "HIMALAYAS \xb7 KHUMBU", jp: "地形図" }}
      height={480}
    />
  )
}`
  }];
  let nc = {
    "topo-map": {
      usage: `import { EvaTopoMap } from "@/components/evangelion/topo-map"

// Real-world elevation tiles
<EvaTopoMap
  surface={{ type: "geo", lat: 27.9881, lng: 86.925, radiusKm: 14 }}
/>

// Multi-tile grid
<EvaTopoMap
  surface={{
    type: "tiles",
    tiles: [
      [{ z: 11, x: 1517, y: 856 }, { z: 11, x: 1518, y: 856 }],
      [{ z: 11, x: 1517, y: 857 }, { z: 11, x: 1518, y: 857 }],
    ],
  }}
/>

// Procedural terrain
<EvaTopoMap
  surface={{
    type: "custom",
    seed: 3,
    radiusKm: 10,
    range: [0, 1850],
    features: [
      { kind: "caldera", x: 0, z: 0, height: 1180, radius: 0.46 },
      { kind: "peak", x: 0.6, z: -0.2, height: 1460, radius: 0.38 },
    ],
  }}
/>

// 2D matrix or flat surface
<EvaTopoMap surface={{ type: "custom", data: matrix2d, range: [0, 420] }} step={20} unit="MS" />
<EvaTopoMap surface="flat" header={false} />`,
      props: [{
        name: "surface",
        type: "TopoSurface",
        defaultValue: "required",
        description: "Elevation source: geo coordinates, a tile grid, procedural terrain, a heightmap URL, a 2D matrix, a sampler function, or \"flat\"."
      }, {
        name: "contourLevels",
        type: "number",
        defaultValue: "22",
        description: "Number of contour bands across the elevation range."
      }, {
        name: "step",
        type: "number",
        description: "Physical elevation interval between contours in unit. Overrides contourLevels."
      }, {
        name: "elevationRange",
        type: "[number, number]",
        defaultValue: "auto",
        description: "Physical [min, max] elevation range. Derived from the surface when omitted."
      }, {
        name: "unit",
        type: "string",
        defaultValue: "\"M\"",
        description: "Unit suffix shown in tooltips and readouts."
      }, {
        name: "relief",
        type: "number",
        defaultValue: "1",
        description: "Vertical exaggeration multiplier."
      }, {
        name: "waterLevel",
        type: "number",
        description: "Elevation cutoff in unit. Areas below it render black with a shoreline contour."
      }, {
        name: "spikes",
        type: "EvaTopoSpike[]",
        defaultValue: "[]",
        description: "Up to 6 signal spikes positioned by x/z or lat/lng, with an optional vertical scale gauge."
      }, {
        name: "zones",
        type: "EvaTopoZone[]",
        defaultValue: "[]",
        description: "Up to 8 polygon, circle, or radial regions draped onto the surface."
      }, {
        name: "showZones",
        type: "boolean",
        defaultValue: "true",
        description: "Show or hide zones without clearing them."
      }, {
        name: "layers",
        type: "EvaTopoLayer[]",
        defaultValue: "[]",
        description: "Stacked heatmap, contour, or grid layers floating above the base surface."
      }, {
        name: "layerGap",
        type: "number",
        defaultValue: "1.45",
        description: "Vertical spacing between stacked layers."
      }, {
        name: "markers",
        type: "EvaTopoMarker[]",
        defaultValue: "[]",
        description: "3D markers positioned by x/z or lat/lng."
      }, {
        name: "showMarkers",
        type: "boolean",
        defaultValue: "true",
        description: "Show or hide markers and their tooltips."
      }, {
        name: "showLabels",
        type: "boolean",
        defaultValue: "true",
        description: "Show or hide zone labels and the layer legend."
      }, {
        name: "tooltip",
        type: "\"hover\" | \"click\" | false",
        defaultValue: "\"hover\"",
        description: "Trigger mode for marker tooltips. Clicking pins the active marker."
      }, {
        name: "view",
        type: "\"3d\" | \"top\" | \"low\" | \"stack\"",
        description: "Controlled camera preset. Use defaultView for uncontrolled state."
      }, {
        name: "defaultView",
        type: "\"3d\" | \"top\" | \"low\" | \"stack\"",
        defaultValue: "\"3d\"",
        description: "Initial camera preset."
      }, {
        name: "onViewChange",
        type: "(view: TopoViewPreset) => void",
        description: "Called when the camera preset changes."
      }, {
        name: "frame",
        type: "boolean",
        defaultValue: "false",
        description: "Draw the perimeter frame and edge ticks around the map."
      }, {
        name: "fullscreen",
        type: "boolean",
        defaultValue: "true",
        description: "Show the fullscreen dialog toggle."
      }, {
        name: "fullscreenFooter",
        type: "ReactNode",
        description: "Footer rendered inside the fullscreen dialog."
      }, {
        name: "header",
        type: "false | EvaTopoHeader",
        defaultValue: "false",
        description: "Header strip above the viewport."
      }, {
        name: "controls",
        type: "boolean",
        defaultValue: "true",
        description: "Show camera preset and zoom controls."
      }, {
        name: "elevationRuler",
        type: "boolean",
        defaultValue: "false",
        description: "Show the vertical elevation scale along the right edge."
      }, {
        name: "telemetry",
        type: "boolean",
        defaultValue: "false",
        description: "Show the camera azimuth and elevation readout."
      }, {
        name: "height",
        type: "number | string",
        defaultValue: "520",
        description: "Viewport height in pixels or CSS units."
      }],
      examples: [{
        title: "Stacked layers",
        description: "Stack a heatmap and tilted grid above a procedural terrain surface.",
        code: `<EvaTopoMap
  surface={{
    type: "custom",
    seed: 7,
    radiusKm: 12,
    range: [0, 1800],
    roughness: 0.54,
    features: [
      { kind: "caldera", x: 0, z: 0, height: 1120, radius: 0.48 },
      { kind: "ridge", x: -0.35, z: -0.5, height: 1280, radius: 0.4, angle: 34 },
      { kind: "peak", x: 0.55, z: 0.35, height: 1350, radius: 0.35 },
    ],
  }}
  defaultView="stack"
  layers={[
    { id: "thermal", kind: "heatmap", label: "L2 \xb7 THERMAL FIELD", tone: "amber" },
    { id: "grid", kind: "grid", label: "L3 \xb7 SECTOR INDEX", tilt: 18 },
  ]}
  height={460}
/>`,
        render: () => <_Component21 />
      }, {
        title: "2D matrix and spike",
        description: "Render a 2D numeric matrix with a contour step interval and a signal spike.",
        code: `<EvaTopoMap
  surface={{ type: "custom", data: latencyMatrix, range: [0, 420] }}
  unit="MS"
  step={20}
  spikes={[{ x: 0.28, z: -0.24, amplitude: 1.25, gauge: true }]}
  height={420}
/>`,
        render: () => <_Component22 />
      }, {
        title: "Flat surface",
        description: "Use surface=\"flat\" with markers and header={false} to embed directly inside a card.",
        code: `<EvaTopoMap
  surface="flat"
  elevationRange={[0, 40]}
  markers={[
    { id: "ne", label: "SECTOR NE", x: 0.34, z: -0.34, altitude: 12, tone: "red" },
  ]}
  header={false}
  height={380}
/>`,
        render: () => <_Component23 />
      }]
    }
  };
  let nu = (0, ap.default)(() => import("./flow").then(m => m.FF.FlowDemo), {
    ssr: false,
    loading: () => <div className="eu-flow-demo" style={{
      minHeight: 644
    }} />
  });
  let np = {
    triad: "medulla",
    cluster: "node-c",
    fleet: "relay-east"
  };
  let nm = aN(64);
  let nh = e => `+${String(Math.round(e)).padStart(2, "0")}`;
  let ng = (0, af.areaDays)(90);
  let nv = [{
    id: "accordion",
    name: "Accordion",
    jp: "折畳隔壁",
    category: "Display",
    primitive: "@ui-sdk/react/accordion",
    description: "Expandable stacked sections.",
    Demo: function () {
      return <_Component25 defaultValue={["at-field"]} className="eu-accordion">{[{
          id: "at-field",
          num: "01",
          jp: "絶対恐怖領域",
          title: "A.T. Field Neutralization",
          body: "Deploy opposing phase barrier to erode hostile Pattern Blue field. Maintain harmonics within ±12 trim to prevent phase backlash."
        }, {
          id: "plug-depth",
          num: "02",
          jp: "プラグ深度",
          title: "Entry Plug Depth & LCL Purity",
          body: "Nominal insertion holds at +14.0. Negative depth below −20.0 risks ego-boundary dissolution and requires immediate neural dampening."
        }, {
          id: "internal",
          num: "03",
          jp: "活動限界",
          title: "Internal Reserve Countdown",
          body: "Once the external umbilical cable severs, battery reserve yields 05:00 at standard output or 01:00 at maximum combat draw."
        }].map(e => <T value={e.id} className="eu-acc-item" key={e.id}><_Component24 className="eu-acc-header"><A className="eu-acc-trigger" onClick={() => (0, aj.playSfx)("click")}><span className="eu-acc-num">{e.num}</span><span className="eu-acc-title">{e.title}</span><span className="eu-acc-jp">{e.jp}</span><span className="eu-acc-chevron" aria-hidden={true}>▸</span></A></_Component24><I className="eu-acc-panel">{e.body}</I></T>)}</_Component25>;
    },
    code: `import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion"

export function DossierAccordion() {
  return (
    <Accordion defaultValue={["at-field"]} className="eu-accordion">
      <AccordionItem value="at-field" className="eu-acc-item">
        <AccordionHeader className="eu-acc-header">
          <AccordionTrigger className="eu-acc-trigger">
            <span>01</span>
            <span>A.T. Field Neutralization</span>
            <span className="eu-acc-jp">絶対恐怖領域</span>
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel className="eu-acc-panel">
          Deploy opposing phase barrier to erode hostile Pattern Blue field.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  )
}`
  }, {
    id: "alert",
    name: "Alert",
    jp: "警戒通達",
    category: "Display",
    primitive: "Semantic ARIA role='alert'",
    description: "Status and emergency banners.",
    Demo: function () {
      return <div className="eu-stack-md" style={{
        width: "100%",
        maxWidth: 560
      }}><div className="eu-alert" data-variant="nominal" role="status"><div className="eu-alert-rail" aria-hidden={true} /><div className="eu-alert-body"><div className="eu-alert-head"><span className="eu-alert-jp">通常待機</span><span className="eu-alert-title">EXTERNAL UMBILICAL NOMINAL</span></div><p className="eu-alert-desc">Main energy supply grid synchronized at 99.998% LCL purity. All restraint pylons locked.</p></div></div><div className="eu-alert" data-variant="warning" role="alert"><div className="eu-alert-rail" aria-hidden={true} /><div className="eu-alert-body"><div className="eu-alert-head"><span className="eu-alert-jp">警戒態勢</span><span className="eu-alert-title">BLOOD TYPE: PATTERN BLUE DETECTED</span></div><p className="eu-alert-desc">Unidentified airborne entity approaching Sector 07. Elevate A.T. Field phase scanners.</p></div></div><div className="eu-alert" data-variant="emergency" role="alert"><div className="eu-alert-hazard" aria-hidden={true} /><div className="eu-alert-body"><div className="eu-alert-head"><span className="eu-alert-jp">非常事態</span><span className="eu-alert-title">EMERGENCY · INTERNAL BATTERY ONLY</span></div><p className="eu-alert-desc">Umbilical conduit severed. Active operational limit 04:58 remaining.</p></div></div></div>;
    },
    code: `<div className="eu-alert" data-variant="emergency" role="alert">
  <div className="eu-alert-hazard" aria-hidden />
  <div className="eu-alert-body">
    <div className="eu-alert-head">
      <span className="eu-alert-jp">非常事態</span>
      <span className="eu-alert-title">EMERGENCY \xb7 INTERNAL BATTERY ONLY</span>
    </div>
    <p className="eu-alert-desc">Umbilical conduit severed. Active limit 04:58.</p>
  </div>
</div>`
  }, {
    id: "alert-dialog",
    name: "Alert Dialog",
    jp: "緊急確認",
    category: "Overlay",
    primitive: "@ui-sdk/react/alert-dialog",
    description: "Confirmation modal for destructive actions.",
    Demo: function () {
      let [e, t] = (0, et.useState)("linked");
      let [a, l] = (0, et.useState)(false);
      return <div className="eu-stack-md eu-center"><div className="eu-inline-meta">CABLE STATE: <strong className={e === "severed" ? "eu-txt-alert" : "eu-txt-mint"}>{e === "severed" ? "SEVERED (INTERNAL 05:00)" : "EXTERNAL UMBILICAL LINKED"}</strong></div><R.AlertDialog open={a} onOpenChange={l}><R.AlertDialogTrigger className="eu-btn" data-variant="emergency" onClick={() => (0, aj.playSfx)("alert")}>{e === "severed" ? "RECONNECT UMBILICAL" : "SEVER UMBILICAL CABLE"}</R.AlertDialogTrigger><R.AlertDialogBackdrop className="eu-dialog-backdrop" /><R.AlertDialogContent className="eu-dialog" data-variant="emergency"><div className="eu-dialog-hazard" aria-hidden={true} /><div className="eu-dialog-inner"><div className="eu-dialog-jp" aria-hidden={true}>{e === "severed" ? "外部電源復旧確認" : "電源供給切断確認"}</div><R.AlertDialogTitle className="eu-dialog-title">{e === "severed" ? "RESTORE EXTERNAL POWER CONDUIT?" : "CONFIRM UMBILICAL CABLE SEVERANCE?"}</R.AlertDialogTitle><R.AlertDialogDescription className="eu-dialog-desc">{e === "severed" ? "Re-engaging GeoFront external conduits terminates internal reserve countdown." : "Unit KESTREL-04 will drop immediately to internal battery reserve (05:00 standard / 01:00 max output)."}</R.AlertDialogDescription><div className="eu-dialog-actions"><R.AlertDialogClose className="eu-btn" data-variant="secondary" onClick={() => (0, aj.playSfx)("click")}>ABORT</R.AlertDialogClose><L.Button type="button" className="eu-btn" data-variant="emergency" onClick={() => {
                  (0, aj.playSfx)("confirm");
                  t(e => e === "severed" ? "linked" : "severed");
                  l(false);
                }}>{e === "severed" ? "CONFIRM LINK" : "CONFIRM SEVER"}</L.Button></div></div></R.AlertDialogContent></R.AlertDialog></div>;
    },
    code: `import { AlertDialog, AlertDialogBackdrop, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "@ui-sdk/react/alert-dialog"

export function SeverUmbilicalDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="eu-btn" data-variant="emergency">
        SEVER UMBILICAL CABLE
      </AlertDialogTrigger>
      <AlertDialogBackdrop className="eu-dialog-backdrop" />
      <AlertDialogContent className="eu-dialog" data-variant="emergency">
        <div className="eu-dialog-jp">電源供給切断確認</div>
        <AlertDialogTitle>CONFIRM UMBILICAL CABLE SEVERANCE?</AlertDialogTitle>
        <AlertDialogDescription>Drops unit to 05:00 internal reserve.</AlertDialogDescription>
        <AlertDialogClose className="eu-btn">ABORT</AlertDialogClose>
      </AlertDialogContent>
    </AlertDialog>
  )
}`
  }, {
    id: "alert-flash",
    name: "Alert Flash",
    jp: "警報閃光",
    category: "Overlay",
    primitive: "Portal overlay, CSS scroll + stepped blink (max 3/s)",
    description: "A full-screen alarm card: a huge word scrolls through a band while chevron tapes, kanji plates and tags blink. Three looks: emergency, danger and alert.",
    Demo: function () {
      let [e, t] = (0, et.useState)("emergency");
      let [a, l] = (0, et.useState)("center");
      let [r, s] = (0, et.useState)(false);
      return <div className="eu-stack-md" style={{
        width: "100%"
      }}><div className="eu-wrap-row" style={{
          justifyContent: "space-between",
          gap: 10
        }}><ew.SegmentedControl value={e} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)("cut");
              t(e);
            }
          }} aria-label="Alert flash look" className="eu-seg"><ew.SegmentedControlItem value="emergency" className="eu-seg-item" data-tone="alert">EMERGENCY</ew.SegmentedControlItem><ew.SegmentedControlItem value="danger" className="eu-seg-item" data-tone="alert">DANGER</ew.SegmentedControlItem><ew.SegmentedControlItem value="alert" className="eu-seg-item">ALERT</ew.SegmentedControlItem></ew.SegmentedControl><ew.SegmentedControl value={a} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)("click");
              l(e);
            }
          }} aria-label="Word layout" className="eu-seg"><ew.SegmentedControlItem value="center" className="eu-seg-item">CENTER</ew.SegmentedControlItem><ew.SegmentedControlItem value="marquee" className="eu-seg-item">MARQUEE</ew.SegmentedControlItem></ew.SegmentedControl><L.Button type="button" className="eu-btn" data-variant="emergency" onClick={() => {
            (0, aj.playSfx)("alert");
            s(true);
          }}>FIRE FULL SCREEN · 3 S</L.Button></div><div className="eu-af-stage"><_Component26 variant={e} align={a} contained={true} /></div><_Component26 variant={e} align={a} open={r} duration={3000} onDone={() => s(false)} /></div>;
    },
    code: `import { useState } from "react"
import { EvaAlertFlash } from "@/components/evangelion/alert-flash"

export function ReactorScram() {
  const [on, setOn] = useState(false)
  return (
    <>
      <button className="eu-btn" data-variant="emergency" onClick={() => setOn(true)}>SCRAM</button>
      {/* closes itself after 2.4 s; blink is capped at 3 per second */}
      <EvaAlertFlash
        variant="emergency"         // "emergency" | "danger" | "alert"
        word="EMERGENCY"
        jp="非常事態"
        speed={0.55}                // word lengths per second
        rate={2.4}                  // blinks per second, at most 3
        open={on}
        duration={2400}
        onDone={() => setOn(false)}
      />
    </>
  )
}

// inside a box instead of over the whole screen
<div style={{ position: "relative", aspectRatio: "16 / 9" }}>
  <EvaAlertFlash variant="danger" word="DANGER" jp="危険" tag="ALERT" contained />
</div>`
  }, {
    id: "area-chart",
    name: "Area Chart",
    jp: "面積図",
    category: "Telemetry",
    primitive: "SVG areas: natural, linear and step curves; stacked and expanded",
    description: "Area charts in the manner of shadcn/ui's: curves, stacking, axes, legend, tooltip and a range toggle, recoloured by theme.",
    Demo: function () {
      return <div className="eu-ac-gallery"><af.EvaAreaChart className="eu-ac-wide" title="Power draw" titleJp="電力消費" description="Internal battery against the external umbilical, last 90 days" data={ng} xKey="day" series={[{
          key: "external",
          label: "EXTERNAL",
          tone: "blue"
        }, {
          key: "internal",
          label: "INTERNAL",
          tone: "amber"
        }]} stacked={true} axes={true} legend={true} height={250} ranges={[{
          label: "90 D",
          points: 90
        }, {
          label: "30 D",
          points: 30
        }, {
          label: "7 D",
          points: 7
        }]} /><af.EvaAreaChart title="Sync ratio" titleJp="同調率" description="January to June" data={af.AREA_MONTHS} xKey="month" series={[{
          key: "sync",
          label: "SYNC",
          tone: "amber"
        }]} footer="Up 5.2% this month" footerNote="Pilot trials, unit KESTREL-04" /><af.EvaAreaChart title="Field output" titleJp="出力" description="Stacked: sync and field" data={af.AREA_MONTHS} xKey="month" series={[{
          key: "field",
          label: "FIELD",
          tone: "red"
        }, {
          key: "sync",
          label: "SYNC",
          tone: "amber"
        }]} stacked={true} legend={true} /><af.EvaAreaChart title="Relay load" titleJp="負荷" description="Step: the load changes in steps" data={af.AREA_MONTHS} xKey="month" series={[{
          key: "load",
          label: "LOAD",
          tone: "mint"
        }]} curve="step" axes={true} /><af.EvaAreaChart title="Share of draw" titleJp="比率" description="Expanded: each month to 100%" data={af.AREA_MONTHS} xKey="month" series={[{
          key: "load",
          label: "LOAD",
          tone: "blue"
        }, {
          key: "field",
          label: "FIELD",
          tone: "red"
        }, {
          key: "sync",
          label: "SYNC",
          tone: "amber"
        }]} expanded={true} curve="linear" legend={true} /></div>;
    },
    code: `import { EvaAreaChart } from "@/components/evangelion/area-chart"

const data = [
  { month: "JAN", sync: 186, field: 80 },
  { month: "FEB", sync: 305, field: 200 },
  { month: "MAR", sync: 237, field: 120 },
]

<EvaAreaChart
  title="Field output"
  titleJp="出力"
  description="January to March"
  data={data}
  xKey="month"
  series={[
    { key: "field", label: "FIELD", tone: "red" },    // tones: amber | red | blue | mint | grey
    { key: "sync", label: "SYNC", tone: "amber" },
  ]}
  curve="natural"                                     // "natural" | "linear" | "step"
  stacked                                             // or expanded for 100%
  axes
  legend
  ranges={[{ label: "90 D", points: 90 }, { label: "30 D", points: 30 }]}
  footer="Up 5.2% this month"
/>`
  }, {
    id: "bar-chart",
    name: "Bar Chart",
    jp: "棒図",
    category: "Telemetry",
    primitive: "SVG bars: stacked, highlighted columns, status lines",
    description: "Original: a leaning green energy plate with amber capsule columns and tick rulers. Modern and Mono: a shadcn bar chart card.",
    Demo: function () {
      let [e, t] = (0, et.useState)(false);
      return <div className="eu-ac-gallery"><div className="eu-ctrl-row eu-ac-wide"><L.Button type="button" className="eu-btn" data-variant="emergency" onClick={() => t(true)}>SPIKE</L.Button><L.Button type="button" className="eu-btn" data-variant="secondary" onClick={() => t(false)}>RESET</L.Button></div><ab.EvaBarChart className="eu-ac-wide" spike={e} warn={150} alert={190} title="Energy output" titleJp="出力観測" description="Shift 3 · core draw by hour" data={ab.BAR_SHIFT} xKey="hour" series={[{
          key: "core",
          label: "CORE",
          tone: "mint"
        }]} highlight={[3, 10]} status={e ? [{
          label: "SOURCE",
          value: "SURGE",
          tone: "red"
        }, {
          label: "RADIATION",
          value: "RISING",
          tone: "red"
        }, {
          label: "HEAT",
          value: "CRITICAL",
          tone: "red"
        }] : [{
          label: "SOURCE",
          value: "ANALYZING"
        }, {
          label: "RADIATION",
          value: "NEGATIVE"
        }, {
          label: "HEAT",
          value: "NEGATIVE"
        }]} tags={["SECTOR 9", "KESTREL-04", "CAGE 2"]} height={300} /><ab.EvaBarChart title="Draw by source" titleJp="電源" description="Stacked: core and auxiliary" data={ab.BAR_SHIFT.slice(-8)} xKey="hour" series={[{
          key: "core",
          label: "CORE",
          tone: "mint"
        }, {
          key: "aux",
          label: "AUX",
          tone: "blue"
        }]} axes={true} legend={true} footer="Core peaked at 13:00" footerNote="Hourly, unit KESTREL-04" /><ab.EvaBarChart title="Relay load" titleJp="負荷" description="One hour flagged" data={ab.BAR_SHIFT.slice(0, 8)} xKey="hour" series={[{
          key: "core",
          label: "LOAD",
          tone: "amber"
        }]} highlight={[4]} status={[{
          label: "RELAY",
          value: "HOLDING",
          tone: "mint"
        }]} /></div>;
    },
    code: `import { EvaBarChart } from "@/components/evangelion/bar-chart"

<EvaBarChart
  title="Energy output"
  titleJp="出力観測"
  data={rows}                                   // [{ hour: "00", core: 62 }, ...]
  xKey="hour"
  series={[{ key: "core", label: "CORE", tone: "mint" }]}
  highlight={[3, 10]}                           // capsule columns
  warn={150}                                    // amber at or past 150
  alert={190}                                   // red at or past 190
  spike={surging}                               // false keeps headroom; true surges every column
  status={[
    { label: "SOURCE", value: "ANALYZING" },
    { label: "RADIATION", value: "NEGATIVE" },
  ]}
  tags={["SECTOR 9", "KESTREL-04"]}
/>`
  }, {
    id: "line-chart",
    name: "Line Chart",
    jp: "線図",
    category: "Telemetry",
    primitive: "SVG lines: natural, linear and step; limit line and alarm",
    description: "Original: a monitor trace on a signed amber ruler and mint rules, with red alarm boxes at the limit. Modern and Mono: a shadcn line chart card.",
    Demo: function () {
      return <div className="eu-ac-gallery"><_Component27 className="eu-ac-wide" title="Link monitor" titleJp="波形表示" description="Phase 4 · link A" data={nm} xKey="t" series={[{
          key: "link",
          label: "LINK A",
          tone: "amber"
        }]} curve="linear" max={12} ticks={12} limit={10.5} formatY={nh} status={[{
          label: "UNIT",
          value: "KESTREL-04"
        }, {
          label: "READ BY",
          value: "NODE 3"
        }]} height={340} /><_Component27 title="Sync ratio" titleJp="同調率" description="January to June" data={aS} xKey="month" series={[{
          key: "sync",
          label: "SYNC",
          tone: "amber"
        }, {
          key: "field",
          label: "FIELD",
          tone: "mint"
        }]} dots={true} legend={true} ticks={4} footer="Up 5.2% this month" footerNote="Pilot trials, unit KESTREL-04" /><_Component27 title="Reference drift" titleJp="基準" description="Step: the reference moves in steps" data={nm.filter((e, t) => t % 4 == 0)} xKey="t" series={[{
          key: "ref",
          label: "REF",
          tone: "blue"
        }]} curve="step" ticks={5} /></div>;
    },
    code: `import { EvaLineChart } from "@/components/evangelion/line-chart"

<EvaLineChart
  title="Link monitor"
  titleJp="波形表示"
  description="Phase 4 \xb7 link A"
  data={rows}                                   // [{ t: "T+00", link: 0.3 }, ...]
  xKey="t"
  series={[{ key: "link", label: "LINK A", tone: "amber" }]}
  curve="linear"                                // "natural" | "linear" | "step"
  max={12}
  ticks={12}
  limit={10.5}                                  // reaching it shows the alarm boxes
  alarm={["NEAR LIMIT", "DANGER"]}
  formatY={(v) => \`+\${String(Math.round(v)).padStart(2, "0")}\`}
  status={[{ label: "UNIT", value: "KESTREL-04" }]}
/>`
  }, ...aD, {
    id: "badge",
    name: "Badge",
    jp: "識別標章",
    category: "Display",
    primitive: "Status Token Primitive",
    description: "Status labels.",
    Demo: function () {
      return <div className="eu-wrap-row"><span className="eu-badge" data-variant="amber">PRIORITY: AAA</span><span className="eu-badge" data-variant="blue">PATTERN: BLUE</span><span className="eu-badge" data-variant="mint">SYNC 74.2% · NOMINAL</span><span className="eu-badge" data-variant="emergency">APPROACHING LIMITS</span><span className="eu-badge" data-variant="red-plate">REFUSED</span><span className="eu-badge" data-variant="monolith">SOUND ONLY</span></div>;
    },
    code: `<span className="eu-badge" data-variant="blue">PATTERN: BLUE</span>
<span className="eu-badge" data-variant="mint">SYNC 74.2% \xb7 NOMINAL</span>
<span className="eu-badge" data-variant="emergency">APPROACHING LIMITS</span>
<span className="eu-badge" data-variant="monolith">SOUND ONLY</span>`
  }, {
    id: "button",
    name: "Button",
    jp: "操作釦",
    category: "Inputs",
    primitive: "@ui-sdk/react/button",
    description: "Action buttons.",
    Demo: function () {
      let [e, t] = (0, et.useState)(0);
      let a = (e = "click") => {
        (0, aj.playSfx)(e);
        t(e => e + 1);
      };
      return <div className="eu-stack-md eu-center"><div className="eu-wrap-row"><L.Button type="button" className="eu-btn" data-variant="primary" onClick={() => a("confirm")}>EXECUTE DIRECTIVE</L.Button><L.Button type="button" className="eu-btn" data-variant="secondary" onClick={() => a("click")}>STANDBY MODE</L.Button><L.Button type="button" className="eu-btn" data-variant="nominal" onClick={() => a("select")}>INVERT A.T. FIELD</L.Button><L.Button type="button" className="eu-btn" data-variant="emergency" onClick={() => a("alert")}>EMERGENCY OVERRIDE</L.Button><L.Button type="button" className="eu-btn" data-variant="monolith" onClick={() => a("click")}>EPISODE: 01</L.Button><L.Button type="button" className="eu-btn" data-variant="secondary" disabled={true}>LOCKED</L.Button></div><div className="eu-inline-meta">ACTIVATIONS LOGGED: <strong>{String(e).padStart(3, "0")}</strong></div></div>;
    },
    code: `import { Button } from "@ui-sdk/react/button"

export function ConsoleButtons() {
  return (
    <>
      <Button className="eu-btn" data-variant="primary">EXECUTE DIRECTIVE</Button>
      <Button className="eu-btn" data-variant="nominal">INVERT A.T. FIELD</Button>
      <Button className="eu-btn" data-variant="emergency">EMERGENCY OVERRIDE</Button>
    </>
  )
}`
  }, {
    id: "card",
    name: "Card",
    jp: "表示盤",
    category: "Display",
    primitive: "Fonts In Use #28760 Archetypes",
    description: "Episode title, monolith, and vote cards.",
    Demo: function () {
      let [e, t] = (0, et.useState)("approved");
      return <div className="eu-card-grid"><article className="eu-episode-card"><div className="eu-ep-kicker">EPISODE: 01</div><div className="eu-ep-jp"><span>使</span><span>徒、襲来</span></div><div className="eu-ep-sub">ANGEL ATTACK // MATISSE EB 800</div></article><article className="eu-monolith-card"><div className="eu-mono-top">COUNCIL // 01</div><div className="eu-mono-num" aria-hidden={true}>01</div><div className="eu-mono-label">SOUND ONLY</div></article><article className="eu-chamber-card" data-vote={e} onClick={() => {
          (0, aj.playSfx)("cut");
          t(e => e === "approved" ? "rejected" : e === "rejected" ? "deliberating" : "approved");
        }} role="button" tabIndex={0} onKeyDown={e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            (0, aj.playSfx)("cut");
            t(e => e === "approved" ? "rejected" : "approved");
          }
        }}><div className="eu-chamber-code">NODE-02 · CLICK TO CYCLE</div><div className="eu-chamber-name">CORTEX·2</div><div className="eu-chamber-verdict">{e === "approved" ? "APPROVED // 可決" : e === "rejected" ? "REJECTED // 否決" : "DELIBERATING // 審議中"}</div></article></div>;
    },
    code: `<article className="eu-episode-card">
  <div className="eu-ep-kicker">EPISODE: 01</div>
  <div className="eu-ep-jp"><span>使</span><span>徒、襲来</span></div>
  <div className="eu-ep-sub">ANGEL ATTACK // MATISSE EB 800</div>
</article>

<article className="eu-monolith-card">
  <div className="eu-mono-num">01</div>
  <div className="eu-mono-label">SOUND ONLY</div>
</article>`
  }, {
    id: "checkbox",
    name: "Checkbox",
    jp: "検査項目",
    category: "Inputs",
    primitive: "@ui-sdk/react/checkbox",
    description: "Multi-select checklist switches.",
    Demo: function () {
      let [e, t] = (0, et.useState)(["lcl", "a10"]);
      let a = [{
        id: "lcl",
        jp: "LCL注水",
        label: "LCL Pressurization (99.998%)"
      }, {
        id: "a10",
        jp: "神経接続",
        label: "A10 Nerve Synapse Bridge"
      }, {
        id: "umbilical",
        jp: "外部電源",
        label: "External Umbilical Cable Lock"
      }, {
        id: "bolts",
        jp: "拘束具",
        label: "Release Shoulder Restraint Bolts"
      }];
      return <div className="eu-stack-sm" style={{
        width: "100%",
        maxWidth: 440
      }}><O.CheckboxGroup value={e} onValueChange={e => {
          (0, aj.playSfx)("click");
          t(e);
        }} className="eu-check-group" aria-label="Launch sequence pre-flight checks">{a.map(e => <label className="eu-check-row" key={e.id}><O.Checkbox value={e.id} className="eu-check-box"><O.CheckboxIndicator className="eu-check-ind">■</O.CheckboxIndicator></O.Checkbox><span className="eu-check-label">{e.label}</span><span className="eu-check-jp">{e.jp}</span></label>)}</O.CheckboxGroup><div className="eu-inline-meta">VERIFIED STAGES: <strong>{e.length} / {a.length}</strong></div></div>;
    },
    code: `import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox"

export function LaunchChecklist() {
  return (
    <CheckboxGroup defaultValue={["lcl", "a10"]} className="eu-check-group">
      <label className="eu-check-row">
        <Checkbox value="lcl" className="eu-check-box">
          <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
        </Checkbox>
        <span>LCL Pressurization (99.998%)</span>
      </label>
    </CheckboxGroup>
  )
}`
  }, {
    id: "collapsible",
    name: "Collapsible",
    jp: "機密開示",
    category: "Display",
    primitive: "@ui-sdk/react/collapsible",
    description: "Toggleable content panel.",
    Demo: function () {
      let [e, t] = (0, et.useState)(true);
      return <B open={e} onOpenChange={e => {
        (0, aj.playSfx)("click");
        t(e);
      }} className="eu-collapsible"><div className="eu-coll-head"><div><div className="eu-coll-jp">機密記録 · FILE 4088</div><div className="eu-coll-title">ENTRY PLUG BIO-METRICS</div></div><H className="eu-btn" data-variant="secondary">{e ? "CONCEAL" : "DECLASSIFY"}</H></div><U className="eu-coll-panel"><div className="eu-kv-row"><span>PLUG DEPTH</span><strong className="eu-txt-alert">−14.6 (NEGATIVE)</strong></div><div className="eu-kv-row"><span>LCL OXYGENATION</span><strong className="eu-txt-mint">99.9984%</strong></div><div className="eu-kv-row"><span>EGO BOUNDARY</span><strong>STABLE · MONITOR A10</strong></div></U></B>;
    },
    code: `import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible"

export function DossierCollapsible() {
  return (
    <Collapsible defaultOpen className="eu-collapsible">
      <CollapsibleTrigger className="eu-btn">DECLASSIFY</CollapsibleTrigger>
      <CollapsiblePanel className="eu-coll-panel">
        PLUG DEPTH: −14.6 \xb7 LCL PURITY: 99.9984%
      </CollapsiblePanel>
    </Collapsible>
  )
}`
  }, {
    id: "connectors",
    name: "Connectors",
    jp: "神経接続",
    category: "Telemetry",
    primitive: "Skewed DOM slabs + SVG traces, controlled state",
    description: "A wall of chevron connectors that seat and sever in order, and scrolls sideways.",
    Demo: function () {
      let [e, t] = (0, et.useState)("critical");
      let [a, l] = (0, et.useState)(() => (0, aw.connectorsPreset)("critical"));
      let [r, s] = (0, et.useState)(0);
      let [i, o] = (0, et.useState)(false);
      let d = (0, aw.useConnectorsAutoplay)(a, {
        running: i
      });
      return <div className="eu-stack-md" style={{
        width: "100%"
      }}><div className="eu-wrap-row" style={{
          justifyContent: "space-between"
        }}><ew.SegmentedControl value={e} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)("cut");
              t(e);
              l((0, aw.connectorsPreset)(e));
              s(e => e + 1);
            }
          }} aria-label="Connector state" className="eu-seg"><ew.SegmentedControlItem value="standby" className="eu-seg-item" data-tone="mint">ALL SEATED</ew.SegmentedControlItem><ew.SegmentedControlItem value="contact" className="eu-seg-item">CONTACT</ew.SegmentedControlItem><ew.SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</ew.SegmentedControlItem><ew.SegmentedControlItem value="berserk" className="eu-seg-item" data-tone="alert">SEVERED</ew.SegmentedControlItem></ew.SegmentedControl><div className="eu-wrap-row" style={{
            gap: 10,
            alignItems: "center"
          }}><span className="eu-inline-meta">SEATED <strong>{d.length}/{aw.CONNECTORS_TOTAL}</strong></span><L.Button type="button" className="eu-btn" data-variant={i ? "primary" : "nominal"} aria-pressed={i} onClick={() => {
              (0, aj.playSfx)("click");
              o(e => !e);
            }}>{i ? "STOP AUTOPLAY" : "AUTOPLAY"}</L.Button><L.Button type="button" className="eu-btn" data-variant="nominal" onClick={() => {
              (0, aj.playSfx)("select");
              s(e => e + 1);
            }}>REPLAY SWEEP</L.Button></div></div><aw.EvaConnectors value={i ? d : a} onValueChange={l} sweepKey={r} interactive={!i} /></div>;
    },
    code: `import { useState } from "react"
import { EvaConnectors, connectorsPreset, useConnectorsAutoplay } from "@/components/evangelion/connectors"

export function NerveConnectors({ level }: { level: "standby" | "contact" | "critical" | "berserk" }) {
  const [seated, setSeated] = useState(() => connectorsPreset(level))
  const [sweep, setSweep] = useState(0)
  // on a level change: setSeated(connectorsPreset(next)); setSweep((n) => n + 1)
  return (
    <EvaConnectors
      value={seated}
      onValueChange={setSeated}
      sweepKey={sweep}
    />
  )
}

// hands-free: sever in order, seat in order, loop
export function NerveConnectorsAutoplay() {
  const live = useConnectorsAutoplay(connectorsPreset("critical"))
  return <EvaConnectors value={live} interactive={false} />
}`
  }, {
    id: "countdown",
    name: "Countdown",
    jp: "活動限界",
    category: "Telemetry",
    primitive: "Custom 7-Segment + @ui-sdk/react/segmented-control",
    description: "7-segment timer with power and tempo controls.",
    Demo: function () {
      let [e, t] = (0, et.useState)("internal");
      let [a, l] = (0, et.useState)("racing");
      let [r, s] = (0, et.useState)(294.08);
      (0, et.useEffect)(() => {
        let t = window.setInterval(() => {
          s(t => {
            if (e === "external") {
              return Math.min(340, t + 0.35);
            }
            let n = t - (a === "stop" ? 0 : a === "slow" ? 0.45 : a === "normal" ? 1 : a === "racing" ? 1.4 : 2.8) * 0.05;
            if (n <= 0) {
              return 299.99;
            } else {
              return n;
            }
          });
        }, 50);
        return () => window.clearInterval(t);
      }, [e, a]);
      let i = String(Math.floor(r / 60));
      let o = r - Math.floor(r / 60) * 60;
      let d = String(Math.floor(o)).padStart(2, "0");
      let c = String(Math.floor((o - Math.floor(o)) * 100)).padStart(2, "0");
      return <div className="eu-countdown-chassis" data-power={e}><div className="eu-cd-beam-top" aria-hidden={true} /><div className="eu-cd-grid"><div className="eu-cd-left"><div className="eu-cd-head"><span className="eu-cd-jp">活動限界まで</span><span className="eu-cd-en">ACTIVE TIME REMAINING</span></div><aT.EvaCountdownDigits mins={i} secs={d} centis={c} className="eu-cd-svg" /><ew.SegmentedControl value={a} onValueChange={e => {
              (0, aj.playSfx)("click");
              l(e);
            }} aria-label="Countdown drain tempo" className="eu-cd-lamps">{["stop", "slow", "normal", "racing", "danger"].map(e => <ew.SegmentedControlItem value={e} className="eu-cd-lamp" key={e}><span>{e.toUpperCase()}</span><i className="eu-cd-lamp-bar" aria-hidden={true} /></ew.SegmentedControlItem>)}</ew.SegmentedControl></div><div className="eu-cd-right"><button type="button" className="eu-cd-power-box" data-lit={e === "internal" ? "true" : "false"} onClick={() => {
              (0, aj.playSfx)("alert");
              t("internal");
            }}><span><strong>内部</strong><small>INTERNAL</small></span><i className="eu-cd-stripes" aria-hidden={true} /></button><div className="eu-cd-mid-plate"><strong>主電源供給システム</strong><small>MAIN ENERGY SUPPLY SYSTEM</small></div><button type="button" className="eu-cd-power-box" data-lit={e === "external" ? "true" : "false"} onClick={() => {
              (0, aj.playSfx)("select");
              t("external");
            }}><span><strong>外部</strong><small>EXTERNAL</small></span><i className="eu-cd-stripes" aria-hidden={true} /></button></div></div></div>;
    },
    code: `import { EvaCountdownDigits } from "@/components/evangelion/seven-seg"
import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control"

const [tempo, setTempo] = useState("racing")

<EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
<SegmentedControl value={tempo} onValueChange={setTempo} className="eu-cd-lamps">
  <SegmentedControlItem value="stop" className="eu-cd-lamp">STOP</SegmentedControlItem>
  <SegmentedControlItem value="racing" className="eu-cd-lamp">RACING</SegmentedControlItem>
  <SegmentedControlItem value="danger" className="eu-cd-lamp">DANGER</SegmentedControlItem>
</SegmentedControl>`
  }, {
    id: "dialog",
    name: "Dialog",
    jp: "設定窓",
    category: "Overlay",
    primitive: "@ui-sdk/react/dialog",
    description: "Modal dialog window.",
    Demo: function () {
      let [e, t] = (0, et.useState)("KESTREL-04");
      let [a, l] = (0, et.useState)(false);
      return <div className="eu-stack-md eu-center"><div className="eu-inline-meta">ACTIVE DESIGNATION: <strong>{e}</strong></div><K.Dialog open={a} onOpenChange={l}><K.DialogTrigger className="eu-btn" data-variant="primary" onClick={() => (0, aj.playSfx)("click")}>OPEN PLUG CONFIG</K.DialogTrigger><K.DialogBackdrop className="eu-dialog-backdrop" /><K.DialogContent className="eu-dialog"><div className="eu-dialog-inner"><div className="eu-dialog-jp" aria-hidden={true}>挿入管設定</div><K.DialogTitle className="eu-dialog-title">ENTRY PLUG CONFIGURATION</K.DialogTitle><K.DialogDescription className="eu-dialog-desc">Update unit callsign and neural dampening offset before launch confirmation.</K.DialogDescription><div className="eu-stack-sm" style={{
                marginBottom: 18
              }}><label className="eu-field-label" htmlFor="eva-dlg-unit">UNIT DESIGNATION</label><G.Input id="eva-dlg-unit" value={e} onValueChange={t} className="eu-input" /></div><div className="eu-dialog-actions"><K.DialogClose className="eu-btn" data-variant="secondary" onClick={() => (0, aj.playSfx)("click")}>CLOSE</K.DialogClose><L.Button type="button" className="eu-btn" data-variant="primary" onClick={() => {
                  (0, aj.playSfx)("confirm");
                  l(false);
                }}>COMMIT</L.Button></div></div></K.DialogContent></K.Dialog></div>;
    },
    code: `import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog"

export function PlugConfigDialog() {
  return (
    <Dialog>
      <DialogTrigger className="eu-btn">OPEN PLUG CONFIG</DialogTrigger>
      <DialogBackdrop className="eu-dialog-backdrop" />
      <DialogContent className="eu-dialog">
        <DialogTitle>ENTRY PLUG CONFIGURATION</DialogTitle>
        <DialogClose className="eu-btn">CLOSE</DialogClose>
      </DialogContent>
    </Dialog>
  )
}`
  }, {
    id: "emergency-hex",
    name: "Emergency Hex",
    jp: "警告板",
    category: "Overlay",
    primitive: "SVG flat-top hexagon",
    description: "One emergency tile: a flat-top hexagon with ▲, the word level across the middle, and ▼. The Emergency wall is built from it.",
    Demo: function () {
      return <div className="eu-stack-md eu-center"><div className="eu-hex-cluster" aria-label="Three emergency tiles" role="group"><ak.EvaEmergencyHex decorative={true} style={{
            left: 0,
            top: "25.6%"
          }} size={200} /><ak.EvaEmergencyHex decorative={true} style={{
            left: "38.4%",
            top: 0
          }} size={200} /><ak.EvaEmergencyHex decorative={true} style={{
            left: "38.4%",
            top: "50.4%"
          }} size={200} /></div><div className="eu-hex-row"><ak.EvaEmergencyHex size={96} word="EMERGENCY" /><ak.EvaEmergencyHex size={96} word="EVACUATE" tone="amber" /><ak.EvaEmergencyHex size={96} word="STANDBY" tone="grey" /><ak.EvaEmergencyHex size={96} word="EMERGENCY" lit={true} /></div></div>;
    },
    code: `import { EvaEmergencyHex } from "@/components/evangelion/emergency-hex"

<EvaEmergencyHex />                                   // EMERGENCY, red, 200px wide
<EvaEmergencyHex word="EVACUATE" tone="amber" size={96} />
<EvaEmergencyHex lit />                               // Modern / Mono: filled instead of outlined
<EvaEmergencyHex decorative />                        // aria-hidden, for walls of them`
  }, {
    id: "emergency",
    name: "Emergency",
    jp: "非常事態",
    category: "Overlay",
    primitive: "@ui-sdk/react/alert-dialog + SVG hex wall",
    description: "Full-screen alarm takeover: a flat honeycomb of Emergency Hex tiles pops on in a sweep until the screen is wall.",
    Demo: function () {
      let [e, t] = (0, et.useState)(false);
      let [a, l] = (0, et.useState)(false);
      let [r, s] = (0, et.useState)(0);
      return <div className="eu-stack-md eu-center"><div className="eu-inline-meta">ALARM STATE: <strong className={e ? "eu-txt-alert" : "eu-txt-mint"}>{e ? "RAISED" : r ? `ACKNOWLEDGED \xd7${r}` : "CLEAR"}</strong></div><div className="eu-ctrl-row"><L.Button type="button" className="eu-btn" data-variant="emergency" onClick={() => {
            l(false);
            t(true);
          }}>RAISE EMERGENCY</L.Button><L.Button type="button" className="eu-btn" data-variant="secondary" onClick={() => {
            l(true);
            t(true);
          }}>RAISE WITH MESSAGE</L.Button></div><aC.EvaEmergency open={e} onOpenChange={t} code={a ? "K4-ALM-0712 · SECTOR 9" : undefined} message={a ? "Containment pressure lost in the lower cage. KESTREL-04 restraint bolts are holding on reserve power." : undefined} onAcknowledge={() => s(e => e + 1)} /></div>;
    },
    code: `import { useState } from "react"
import { EvaEmergency } from "@/components/evangelion/emergency"

export function ContainmentAlarm() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="eu-btn" data-variant="emergency" onClick={() => setOpen(true)}>
        RAISE EMERGENCY
      </button>
      <EvaEmergency
        open={open}
        onOpenChange={setOpen}
        code="K4-ALM-0712"
        message="Containment pressure lost in the lower cage."
      />
    </>
  )
}`
  }, {
    id: "flow",
    name: "Logic Flow",
    jp: "論理回路",
    category: "Telemetry",
    primitive: "React Flow (@xyflow/react) custom nodes + edges",
    description: "Pannable register-stack graph whose cells fall to a stepped red intrusion.",
    Demo: nu,
    code: `import { EvaFlow, EVA_FLOW_SAMPLE, useEvaFlowIntrusion } from "@/components/evangelion/flow"

export function LogicBoard() {
  const intrusion = useEvaFlowIntrusion(EVA_FLOW_SAMPLE, {
    origin: "kr",       // the stack that falls first
    protect: ["main"],  // the main stack holds
    seed: 4,
  })
  return (
    <>
      <button className="eu-btn" data-variant="emergency" onClick={intrusion.start}>INTRUDE</button>
      <button className="eu-btn" data-variant="nominal" onClick={intrusion.purge}>PURGE</button>
      <EvaFlow graph={EVA_FLOW_SAMPLE} breached={intrusion.breached} height={560} />
    </>
  )
}`
  }, ...aM, {
    id: "input",
    name: "Input & Textarea",
    jp: "入力欄",
    category: "Inputs",
    primitive: "@ui-sdk/react/input & textarea",
    description: "Text input with clear button and textarea.",
    Demo: function () {
      let [e, t] = (0, et.useState)("CODE: 418-AAA");
      let [a, l] = (0, et.useState)("Pattern Blue detected at 380m. Counter-field standing by.");
      return <div className="eu-stack-md" style={{
        width: "100%",
        maxWidth: 440
      }}><div className="eu-field"><label className="eu-field-label" htmlFor="eva-code-in">DIRECTIVE ACCESS CODE</label><G.InputGroup className="eu-input-group"><G.Input id="eva-code-in" value={e} onValueChange={t} placeholder="ENTER CODE..." className="eu-input" /><G.InputClear className="eu-input-clear" onClick={() => (0, aj.playSfx)("click")}>CLR</G.InputClear></G.InputGroup></div><div className="eu-field"><label className="eu-field-label" htmlFor="eva-report-ta">BRIDGE OPERATOR LOG</label><_Component28 id="eva-report-ta" value={a} onValueChange={l} rows={3} className="eu-textarea" /></div></div>;
    },
    code: `import { Input, InputClear, InputGroup } from "@ui-sdk/react/input"
import { Textarea } from "@ui-sdk/react/textarea"

export function DirectiveFields() {
  return (
    <InputGroup className="eu-input-group">
      <Input placeholder="ENTER ACCESS CODE..." className="eu-input" />
      <InputClear className="eu-input-clear">CLR</InputClear>
    </InputGroup>
  )
}`
  }, ...az, {
    id: "popover",
    name: "Popover",
    jp: "詳細照会",
    category: "Overlay",
    primitive: "@ui-sdk/react/popover",
    description: "Anchored floating panel.",
    Demo: function () {
      return <_Component33><_Component29 className="eu-btn" data-variant="secondary" onClick={() => (0, aj.playSfx)("click")}>INSPECT SECTOR K4-05 ▾</_Component29><_Component32 className="eu-popover" sideOffset={8}><div className="eu-pop-jp">胸部核隔壁</div><_Component30 className="eu-pop-title">K4-05 · STERNAL BIO-CORE</_Component30><_Component31 className="eu-pop-desc">Core containment integrity at 41%. Thermal load 138.4°C. Recommend immediate coolant flood.</_Component31></_Component32></_Component33>;
    },
    code: `import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@ui-sdk/react/popover"

export function SectorPopover() {
  return (
    <Popover>
      <PopoverTrigger className="eu-btn">INSPECT SECTOR K4-05</PopoverTrigger>
      <PopoverContent className="eu-popover" sideOffset={8}>
        <PopoverTitle>K4-05 \xb7 STERNAL BIO-CORE</PopoverTitle>
        <PopoverDescription>Core integrity 41% \xb7 138.4\xb0C.</PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}`
  }, {
    id: "radio",
    name: "Radio Group",
    jp: "選択器",
    category: "Inputs",
    primitive: "@ui-sdk/react/radio",
    description: "Single-choice option list.",
    Demo: function () {
      let [e, t] = (0, et.useState)("internal-std");
      return <_Component36 value={e} onValueChange={e => {
        if (e) {
          (0, aj.playSfx)("select");
          t(e);
        }
      }} className="eu-radio-group" aria-label="Main energy supply mode">{[{
          id: "external",
          jp: "外部電源",
          label: "External Umbilical Cable · Unlimited"
        }, {
          id: "internal-std",
          jp: "内部通常",
          label: "Internal Battery · 05:00 Standard Output"
        }, {
          id: "internal-max",
          jp: "内部最大",
          label: "Internal Battery · 01:00 Maximum Combat Draw"
        }].map(e => <label className="eu-radio-row" key={e.id}><_Component35 value={e.id} className="eu-radio-btn"><_Component34 className="eu-radio-dot" /></_Component35><span className="eu-check-label">{e.label}</span><span className="eu-check-jp">{e.jp}</span></label>)}</_Component36>;
    },
    code: `import { Radio, RadioGroup, RadioIndicator } from "@ui-sdk/react/radio"

export function PowerModeRadio() {
  return (
    <RadioGroup defaultValue="internal-std" className="eu-radio-group">
      <label className="eu-radio-row">
        <Radio value="internal-std" className="eu-radio-btn">
          <RadioIndicator className="eu-radio-dot" />
        </Radio>
        <span>Internal Battery \xb7 05:00 Standard Output</span>
      </label>
    </RadioGroup>
  )
}`
  }, {
    id: "segmented-control",
    name: "Segmented Control",
    jp: "切替盤",
    category: "Inputs",
    primitive: "@ui-sdk/react/segmented-control",
    description: "Segmented mode switch.",
    Demo: function () {
      let [e, t] = (0, et.useState)("critical");
      let [a, l] = (0, et.useState)("lock");
      return <div className="eu-stack-md eu-center"><div className="eu-stack-xs eu-center"><span className="eu-field-label">ALERT CONDITION // 戦闘態勢</span><ew.SegmentedControl value={e} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)(e === "berserk" ? "alert" : "cut");
              t(e);
            }
          }} aria-label="Alert condition" className="eu-seg"><ew.SegmentedControlItem value="standby" className="eu-seg-item" data-tone="mint">STANDBY</ew.SegmentedControlItem><ew.SegmentedControlItem value="contact" className="eu-seg-item">PATTERN BLUE</ew.SegmentedControlItem><ew.SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</ew.SegmentedControlItem><ew.SegmentedControlItem value="berserk" className="eu-seg-item" data-tone="alert">BERSERK 400%</ew.SegmentedControlItem></ew.SegmentedControl></div><div className="eu-stack-xs eu-center"><span className="eu-field-label">TRIAD CONSENSUS ORDER // 三層決議</span><ew.SegmentedControl value={a} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)("click");
              l(e);
            }
          }} aria-label="Triad consensus order" className="eu-seg"><ew.SegmentedControlItem value="lock" className="eu-seg-item">LOCK</ew.SegmentedControlItem><ew.SegmentedControlItem value="release" className="eu-seg-item">RELEASE</ew.SegmentedControlItem><ew.SegmentedControlItem value="purge" className="eu-seg-item" data-tone="alert">PURGE</ew.SegmentedControlItem></ew.SegmentedControl></div></div>;
    },
    code: `import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control"

export function AlertConditionControl() {
  return (
    <SegmentedControl defaultValue="critical" className="eu-seg">
      <SegmentedControlItem value="standby" className="eu-seg-item">STANDBY</SegmentedControlItem>
      <SegmentedControlItem value="contact" className="eu-seg-item">PATTERN BLUE</SegmentedControlItem>
      <SegmentedControlItem value="critical" className="eu-seg-item">CRITICAL</SegmentedControlItem>
    </SegmentedControl>
  )
}`
  }, {
    id: "select",
    name: "Select",
    jp: "割当選択",
    category: "Inputs",
    primitive: "@ui-sdk/react/select",
    description: "Dropdown option selector.",
    Demo: function () {
      let [e, t] = (0, et.useState)("kestrel-04");
      let a = [{
        value: "kestrel-04",
        label: "UNIT KESTREL-04 · ACTIVE",
        jp: "四号機"
      }, {
        value: "osprey-02",
        label: "UNIT OSPREY-02 · STANDBY",
        jp: "二号機"
      }, {
        value: "harrier-00",
        label: "UNIT HARRIER-00 · PROTOTYPE",
        jp: "零号機"
      }, {
        value: "dummy-01",
        label: "DUMMY SYSTEM · SYNTHETIC",
        jp: "ダミー"
      }];
      return <div style={{
        width: "100%",
        maxWidth: 340
      }}><_Component42 value={e} onValueChange={e => {
          if (e) {
            (0, aj.playSfx)("select");
            t(e);
          }
        }}><_Component37 className="eu-select-trigger" aria-label="Assigned unit"><_Component12 placeholder="SELECT UNIT...">{a.find(t => t.value === e)?.label}</_Component12><span aria-hidden={true}>▾</span></_Component37><_Component1 className="eu-select-content" sideOffset={6}><_Component41 className="eu-select-list">{a.map(e => <_Component40 value={e.value} className="eu-select-item" key={e.value}><_Component38 className="eu-select-ind">▶</_Component38><_Component39 className="eu-select-text">{e.label}</_Component39><span className="eu-select-jp">{e.jp}</span></_Component40>)}</_Component41></_Component1></_Component42></div>;
    },
    code: `import { Select, SelectContent, SelectItem, SelectItemIndicator, SelectItemText, SelectList, SelectTrigger, SelectValue } from "@ui-sdk/react/select"

export function UnitSelect() {
  return (
    <Select defaultValue="kestrel-04">
      <SelectTrigger className="eu-select-trigger" aria-label="Assigned unit">
        <SelectValue placeholder="SELECT UNIT..." />
      </SelectTrigger>
      <SelectContent className="eu-select-content">
        <SelectList>
          <SelectItem value="kestrel-04">
            <SelectItemIndicator>▶</SelectItemIndicator>
            <SelectItemText>UNIT KESTREL-04 \xb7 ACTIVE</SelectItemText>
          </SelectItem>
        </SelectList>
      </SelectContent>
    </Select>
  )
}`
  }, {
    id: "slider",
    name: "Slider",
    jp: "調整器",
    category: "Inputs",
    primitive: "@ui-sdk/react/slider",
    description: "Range slider control.",
    Demo: function () {
      let [e, t] = (0, et.useState)(74);
      let [a, l] = (0, et.useState)(48);
      return <div className="eu-stack-md" style={{
        width: "100%",
        maxWidth: 460
      }}><div className="eu-ctrl-row"><span className="eu-ctrl-lbl">A.T. FIELD</span><tX.Slider value={e} min={0} max={100} onValueChange={e => t(Array.isArray(e) ? e[0] : e)} aria-label="Counter A.T. Field output" className="eu-slider"><tX.SliderControl className="eu-slider-ctrl"><tX.SliderTrack className="eu-slider-track"><tX.SliderIndicator className="eu-slider-fill" /><tX.SliderThumb className="eu-slider-thumb" /></tX.SliderTrack></tX.SliderControl></tX.Slider><span className="eu-ctrl-val">{e}%</span></div><div className="eu-ctrl-row"><span className="eu-ctrl-lbl">COOLANT</span><tX.Slider value={a} min={0} max={100} onValueChange={e => l(Array.isArray(e) ? e[0] : e)} aria-label="Bio-core coolant pressure" className="eu-slider"><tX.SliderControl className="eu-slider-ctrl"><tX.SliderTrack className="eu-slider-track"><tX.SliderIndicator className="eu-slider-fill" /><tX.SliderThumb className="eu-slider-thumb" /></tX.SliderTrack></tX.SliderControl></tX.Slider><span className="eu-ctrl-val">{a}%</span></div></div>;
    },
    code: `import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider"

export function AtFieldSlider() {
  return (
    <Slider defaultValue={74} min={0} max={100} className="eu-slider">
      <SliderControl className="eu-slider-ctrl">
        <SliderTrack className="eu-slider-track">
          <SliderIndicator className="eu-slider-fill" />
          <SliderThumb className="eu-slider-thumb" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}`
  }, {
    id: "switch",
    name: "Switch",
    jp: "開閉器",
    category: "Inputs",
    primitive: "@ui-sdk/react/switch",
    description: "Binary toggle switch.",
    Demo: function () {
      let [e, t] = (0, et.useState)(false);
      let [a, l] = (0, et.useState)(true);
      let [r, s] = (0, et.useState)(true);
      return <div className="eu-stack-sm" style={{
        width: "100%",
        maxWidth: 440
      }}>{[{
          label: "DUMMY PLUG OVERRIDE",
          jp: "ダミーシステム",
          val: e,
          set: t
        }, {
          label: "RESTRAINT PYLON LOCKS",
          jp: "拘束翼固定",
          val: a,
          set: l
        }, {
          label: "TERMINAL BULKHEAD SEAL",
          jp: "隔壁閉鎖",
          val: r,
          set: s
        }].map(e => <label className="eu-switch-row" key={e.label}><div><div className="eu-check-label">{e.label}</div><div className="eu-check-jp">{e.jp}</div></div><_Component44 checked={e.val} onCheckedChange={t => {
            (0, aj.playSfx)("select");
            e.set(t);
          }} className="eu-switch"><_Component43 className="eu-switch-thumb" /></_Component44></label>)}</div>;
    },
    code: `import { Switch, SwitchThumb } from "@ui-sdk/react/switch"

export function DummySystemSwitch() {
  return (
    <Switch defaultChecked className="eu-switch">
      <SwitchThumb className="eu-switch-thumb" />
    </Switch>
  )
}`
  }, ...na, {
    id: "system-map",
    name: "System Map",
    jp: "系統図",
    category: "Telemetry",
    primitive: "Data-driven SVG: cut-corner slabs, bar links, stepped scan",
    description: "Nodes, links and groups as slabs and bars, from the triad decision screen to a whole cluster or fleet.",
    Demo: function () {
      let [e, t] = (0, et.useState)("triad");
      let [a, l] = (0, et.useState)({
        triad: [],
        cluster: ["node-c"],
        fleet: []
      });
      let [r, s] = (0, et.useState)(null);
      let i = (0, et.useMemo)(() => (0, aA.systemMapFleet)(a.fleet, {
        regions: 6,
        units: 40
      }), [a.fleet]);
      let o = (0, aA.useSystemMapCascade)(i, {
        origin: "relay-north",
        duration: 2500,
        stage: 300
      });
      let d = e === "triad" ? (0, aA.systemMapTriad)("contact", a.triad) : e === "cluster" ? (0, aA.systemMapKubernetes)(a.cluster) : o.data;
      let c = r?.id ?? np[e];
      let u = d.nodes.find(e => e.id === c);
      let p = u ? u.code ? `${u.label}\xb7${u.code}` : u.label : c;
      let m = a[e].includes(c);
      let h = e === "fleet" ? d.nodes.filter(e => e.status === "fail").length : a[e].length;
      return <div className="eu-sysmap-demo"><div className="eu-wrap-row" style={{
          justifyContent: "space-between",
          gap: 10
        }}><ew.SegmentedControl value={e} onValueChange={e => {
            if (e) {
              (0, aj.playSfx)("cut");
              t(e);
              s(null);
            }
          }} aria-label="Sample system" className="eu-seg"><ew.SegmentedControlItem value="triad" className="eu-seg-item">TRIAD</ew.SegmentedControlItem><ew.SegmentedControlItem value="cluster" className="eu-seg-item">CLUSTER</ew.SegmentedControlItem><ew.SegmentedControlItem value="fleet" className="eu-seg-item">FLEET</ew.SegmentedControlItem></ew.SegmentedControl><div className="eu-wrap-row" style={{
            gap: 10,
            alignItems: "center"
          }}><span className="eu-sysmap-demo-meta" data-hot={h ? "" : undefined}>FAILED <strong>{String(h).padStart(2, "0")}</strong></span>{e === "fleet" ? <L.Button type="button" className="eu-btn" data-variant={o.done || o.running ? "nominal" : "emergency"} onClick={() => {
              if (o.done || o.running) {
                (0, aj.playSfx)("click");
                o.reset();
              } else {
                (0, aj.playSfx)("alert");
                o.start();
              }
            }}>{o.done || o.running ? "RESET FLEET" : "CASCADE"}</L.Button> : null}<L.Button type="button" className="eu-btn" data-variant={m ? "nominal" : "emergency"} onClick={() => {
              (0, aj.playSfx)(m ? "click" : "alert");
              l(t => ({
                ...t,
                [e]: m ? t[e].filter(e => e !== c) : [...t[e], c]
              }));
            }}>{m ? "RESTORE" : "FAIL"} {p}</L.Button></div></div><aA.EvaSystemMap {...d} selected={r?.id ?? null} onSelect={s} /></div>;
    },
    code: `import { useState } from "react"
import { EvaSystemMap, systemMapTriad, systemMapKubernetes, type SystemMapNode } from "@/components/evangelion/system-map"

// the three-chamber decision screen; berserk fails and rejects the third
export function TriadConsensus({ alert }: { alert: "standby" | "contact" | "critical" | "berserk" }) {
  return <EvaSystemMap {...systemMapTriad(alert)} compact />
}

// any graph: nodes, links, groups; a failed node turns red and its bars snap
export function ClusterMap() {
  const [failed, setFailed] = useState<string[]>(["node-c"])
  const [picked, setPicked] = useState<SystemMapNode | null>(null)
  const id = picked?.id
  return (
    <>
      <button
        className="eu-btn"
        disabled={!id}
        onClick={() => id && setFailed((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))}
      >
        FAIL / RESTORE
      </button>
      <EvaSystemMap
        {...systemMapKubernetes(failed)}
        onSelect={setPicked}
        selected={id ?? null}
      />
    </>
  )
}`
  }, {
    id: "tabs",
    name: "Tabs",
    jp: "画面切替",
    category: "Navigation",
    primitive: "@ui-sdk/react/tabs",
    description: "Tabbed view switcher.",
    Demo: function () {
      return <l.Tabs defaultValue="anatomy" onValueChange={() => (0, aj.playSfx)("cut")} className="eu-tabs" style={{
        width: "100%",
        maxWidth: 540
      }}><l.TabsList className="eu-tablist" aria-label="Monitor feed tabs"><l.TabsTab value="anatomy" className="eu-tab">01 ANATOMY</l.TabsTab><l.TabsTab value="harmonics" className="eu-tab">02 HARMONICS</l.TabsTab><l.TabsTab value="core" className="eu-tab">03 CORE HEX</l.TabsTab><l.TabsTab value="triad" className="eu-tab">04 TRIAD</l.TabsTab></l.TabsList><l.TabsPanel value="anatomy" className="eu-tabpanel"><strong>機体診断 // UNIT KESTREL-04:</strong> Port shoulder pylon integrity 34%. Sternal bio-core temperature 139.6°C. Hard-cut transition with zero crossfade.</l.TabsPanel><l.TabsPanel value="harmonics" className="eu-tabpanel"><strong>神経同調 // A10 SYNAPSE:</strong> Synchronization holding at 74.2%. Phase offset +12 rad. Monitor mental contamination below 65%.</l.TabsPanel><l.TabsPanel value="core" className="eu-tabpanel"><strong>隔壁汚染 // BIO-CORE MATRIX:</strong> 82 of 127 hexagonal containment cells breached. Inject coolant flood to halt upward spread.</l.TabsPanel><l.TabsPanel value="triad" className="eu-tabpanel"><strong>三層決議 // TRIAD VOTE:</strong> THALAMUS·1 Approved · CORTEX·2 Approved · MEDULLA·3 Rejected. Majority verdict: 可決.</l.TabsPanel></l.Tabs>;
    },
    code: `import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"

export function MonitorTabs() {
  return (
    <Tabs defaultValue="anatomy" className="eu-tabs">
      <TabsList className="eu-tablist">
        <TabsTab value="anatomy" className="eu-tab">01 ANATOMY</TabsTab>
        <TabsTab value="harmonics" className="eu-tab">02 HARMONICS</TabsTab>
      </TabsList>
      <TabsPanel value="anatomy" className="eu-tabpanel">...</TabsPanel>
      <TabsPanel value="harmonics" className="eu-tabpanel">...</TabsPanel>
    </Tabs>
  )
}`
  }, {
    id: "table",
    name: "Table",
    jp: "戦術一覧",
    category: "Telemetry",
    primitive: "Tabular Telemetry Grid",
    description: "Tabular telemetry data.",
    Demo: function () {
      return <div className="eu-table-wrap"><table className="eu-table"><thead><tr><th>CODE</th><th>SECTOR</th><th>TEMP</th><th>INT</th><th>STATUS</th></tr></thead><tbody>{[{
              id: "K4-01",
              sector: "CRANIAL / A10 LINK",
              temp: "46.2°C",
              integrity: "86%",
              state: "NOMINAL"
            }, {
              id: "K4-03",
              sector: "PORT RESTRAINT PYLON",
              temp: "118.4°C",
              integrity: "34%",
              state: "CRITICAL"
            }, {
              id: "K4-05",
              sector: "STERNAL BIO-CORE",
              temp: "139.6°C",
              integrity: "41%",
              state: "CRITICAL"
            }, {
              id: "K4-06",
              sector: "THORACIC LCL DUCT",
              temp: "74.1°C",
              integrity: "68%",
              state: "ALERT"
            }, {
              id: "K4-08",
              sector: "PELVIC GIMBAL SERVO",
              temp: "42.0°C",
              integrity: "90%",
              state: "NOMINAL"
            }].map(e => <tr key={e.id}><td className="eu-td-mono">{e.id}</td><td>{e.sector}</td><td className="eu-td-mono">{e.temp}</td><td className="eu-td-mono">{e.integrity}</td><td><span className="eu-badge" data-variant={e.state === "CRITICAL" ? "emergency" : e.state === "ALERT" ? "amber" : "mint"}>{e.state}</span></td></tr>)}</tbody></table></div>;
    },
    code: `<table className="eu-table">
  <thead>
    <tr><th>CODE</th><th>SECTOR</th><th>TEMP</th><th>STATUS</th></tr>
  </thead>
  <tbody>
    <tr>
      <td>K4-05</td>
      <td>STERNAL BIO-CORE</td>
      <td>139.6\xb0C</td>
      <td><span className="eu-badge" data-variant="emergency">CRITICAL</span></td>
    </tr>
  </tbody>
</table>`
  }, {
    id: "toast",
    name: "Toast",
    jp: "速報通知",
    category: "Overlay",
    primitive: "ARIA Live Broadcast Telop",
    description: "Dismissible notification banners.",
    Demo: function () {
      let [e, t] = (0, et.useState)([{
        id: 1,
        jp: "使徒識別",
        msg: "BLOOD TYPE CONFIRMED: PATTERN BLUE",
        variant: "amber"
      }]);
      let a = (e, a, n) => {
        (0, aj.playSfx)(n === "emergency" ? "alert" : "confirm");
        let l = Date.now() + Math.random();
        t(t => [{
          id: l,
          jp: e,
          msg: a,
          variant: n
        }, ...t].slice(0, 3));
      };
      return <div className="eu-stack-md" style={{
        width: "100%",
        maxWidth: 500
      }}><div className="eu-wrap-row"><L.Button type="button" className="eu-btn" data-variant="nominal" onClick={() => a("冷却完了", "COOLANT FLOOD COMPLETE (96%)", "mint")}>NOMINAL TELOP</L.Button><L.Button type="button" className="eu-btn" data-variant="primary" onClick={() => a("使徒接近", "TARGET CLOSING · RANGE 280M", "amber")}>WARNING TELOP</L.Button><L.Button type="button" className="eu-btn" data-variant="emergency" onClick={() => a("非常事態", "SYNC EXCEEDS 400% · BERSERK", "emergency")}>EMERGENCY TELOP</L.Button></div><div className="eu-toast-stack" aria-live="polite" style={{
          minHeight: 172
        }}>{e.map(e => <div className="eu-toast" data-variant={e.variant} key={e.id}><span className="eu-toast-jp">{e.jp}</span><span className="eu-toast-msg">{e.msg}</span><button type="button" className="eu-toast-x" onClick={() => t(t => t.filter(t => t.id !== e.id))} aria-label="Dismiss notification">×</button></div>)}</div></div>;
    },
    code: `<div className="eu-toast" data-variant="emergency" role="status">
  <span className="eu-toast-jp">非常事態</span>
  <span className="eu-toast-msg">SYNC EXCEEDS 400% \xb7 BERSERK</span>
</div>`
  }, {
    id: "toggle-group",
    name: "Toggle Group",
    jp: "回路群",
    category: "Inputs",
    primitive: "@ui-sdk/react/toggle",
    description: "Multi-select toggle buttons.",
    Demo: function () {
      let [e, t] = (0, et.useState)(["01", "02", "05"]);
      return <div className="eu-stack-sm eu-center"><t6.ToggleGroup multiple={true} value={e} onValueChange={e => {
          (0, aj.playSfx)("click");
          t(e);
        }} className="eu-toggle-group" aria-label="Active cortical nerve channels">{[{
            id: "01",
            label: "01 AMYGDALA"
          }, {
            id: "02",
            label: "02 HIPPOCAMPUS"
          }, {
            id: "03",
            label: "03 PARIETAL"
          }, {
            id: "04",
            label: "04 MOTOR"
          }, {
            id: "05",
            label: "05 A10 SYNAPSE"
          }].map(e => <t6.Toggle value={e.id} className="eu-toggle" key={e.id}>{e.label}</t6.Toggle>)}</t6.ToggleGroup><div className="eu-inline-meta">ACTIVE CHANNELS: <strong>{e.length ? e.join(" · ") : "NONE"}</strong></div></div>;
    },
    code: `import { Toggle, ToggleGroup } from "@ui-sdk/react/toggle"

export function CorticalChannels() {
  return (
    <ToggleGroup multiple defaultValue={["01", "05"]} className="eu-toggle-group">
      <Toggle value="01" className="eu-toggle">01 AMYGDALA</Toggle>
      <Toggle value="05" className="eu-toggle">05 A10 SYNAPSE</Toggle>
    </ToggleGroup>
  )
}`
  }, {
    id: "tooltip",
    name: "Tooltip",
    jp: "注釈標",
    category: "Overlay",
    primitive: "@ui-sdk/react/tooltip",
    description: "Hover and focus label.",
    Demo: function () {
      return <div className="eu-wrap-row"><_Component47><_Component45 className="eu-btn" data-variant="secondary">A10 NERVE</_Component45><_Component46 className="eu-tooltip" sideOffset={8}>Mesolimbic neural pathway linking pilot psyche to biomechanical core.</_Component46></_Component47><_Component47><_Component45 className="eu-btn" data-variant="nominal">A.T. FIELD</_Component45><_Component46 className="eu-tooltip" sideOffset={8}>Absolute Terror Field — octagonal phase barrier neutralizing hostile force.</_Component46></_Component47><_Component47><_Component45 className="eu-btn" data-variant="emergency">S² ENGINE</_Component45><_Component46 className="eu-tooltip" sideOffset={8}>Super Solenoid perpetual organ removing the 05:00 internal battery limit.</_Component46></_Component47></div>;
    },
    code: `import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip"

export function TelemetryTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger className="eu-btn">A.T. FIELD</TooltipTrigger>
      <TooltipContent className="eu-tooltip" sideOffset={8}>
        Absolute Terror Field — octagonal phase barrier.
      </TooltipContent>
    </Tooltip>
  )
}`
  }, ...nd];
  let nf = [...nv.filter(e => e.category !== "Blocks"), ...nv.filter(e => e.category === "Blocks")].map((e, t) => ({
    ...e,
    index: String(t + 1).padStart(2, "0")
  }));
  function _Component50() {
    let e = (0, aw.useConnectorsAutoplay)((0, aw.connectorsPreset)("standby"));
    return <aw.EvaConnectors value={e} interactive={false} />;
  }
  function _Component48() {
    let [e, t] = (0, et.useState)(() => (0, aw.connectorsPreset)("critical"));
    let a = e.length === aw.CONNECTORS_TOTAL;
    return <div className="eu-stack-md" style={{
      width: "100%"
    }}><div className="eu-wrap-row" style={{
        gap: 10,
        alignItems: "center"
      }}><L.Button type="button" className="eu-btn" data-variant="nominal" disabled={a} onClick={() => {
          (0, aj.playSfx)("click");
          t((0, aw.connectorsPreset)("standby"));
        }}>SEAT ALL</L.Button><L.Button type="button" className="eu-btn" data-variant="emergency" disabled={e.length === 0} onClick={() => {
          (0, aj.playSfx)("cut");
          t([]);
        }}>SEVER ALL</L.Button><span className="eu-inline-meta">SEATED <strong>{e.length}/{aw.CONNECTORS_TOTAL}</strong></span></div><aw.EvaConnectors variant="coupling" value={e} onValueChange={t} /></div>;
  }
  let nx = e => <div style={{
    width: "100%"
  }}>{e}</div>;
  let nE = [{
    title: "Default",
    description: "The full drawing: amber wiring, the BORDER-LINE plate, the red absolute lines and every label.",
    code: "<EvaConnectors value={connectorsPreset(\"critical\")} interactive={false} />",
    render: () => nx(<aw.EvaConnectors value={(0, aw.connectorsPreset)("critical")} interactive={false} />)
  }, {
    title: "No border lines",
    description: "borderLine and absoluteLines off: the plate and the red leads go, the amber wiring stays.",
    code: `<EvaConnectors
  value={connectorsPreset("critical")}
  borderLine={false}
  absoluteLines={false}
  interactive={false}
/>`,
    render: () => nx(<aw.EvaConnectors value={(0, aw.connectorsPreset)("critical")} borderLine={false} absoluteLines={false} interactive={false} />)
  }, {
    title: "Absolute lines only",
    description: "traces off and the codes kept: only the red absolute leads run behind the bars.",
    code: `<EvaConnectors
  value={connectorsPreset("critical")}
  traces={false}
  labels="codes"
  interactive={false}
/>`,
    render: () => nx(<aw.EvaConnectors value={(0, aw.connectorsPreset)("critical")} traces={false} labels="codes" interactive={false} />)
  }, {
    title: "No text",
    description: "labels=\"none\" with no lines: just the connectors, for a backdrop or a small card.",
    code: `<EvaConnectors
  value={connectorsPreset("contact")}
  traces={false}
  borderLine={false}
  absoluteLines={false}
  labels="none"
  interactive={false}
/>`,
    render: () => nx(<aw.EvaConnectors value={(0, aw.connectorsPreset)("contact")} traces={false} borderLine={false} absoluteLines={false} labels="none" interactive={false} />)
  }, {
    title: "Coupling",
    description: "Each connector is a plug and a socket. Click one, or seat and sever them all, to watch it latch.",
    code: `const [seated, setSeated] = useState(() => connectorsPreset("critical"))

<Button onClick={() => setSeated(connectorsPreset("standby"))}>SEAT ALL</Button>
<Button onClick={() => setSeated([])}>SEVER ALL</Button>

<EvaConnectors variant="coupling" value={seated} onValueChange={setSeated} />`,
    render: () => <_Component48 />
  }, {
    title: "Coupling on autoplay",
    description: "useConnectorsAutoplay drives the couplings: they pull apart in wall order, then latch back in.",
    code: `const live = useConnectorsAutoplay(connectorsPreset("standby"))

<EvaConnectors variant="coupling" value={live} interactive={false} />`,
    render: () => nx(<_Component49 />)
  }, {
    title: "Autoplay",
    description: "The slab wall played hands-free: sever in order, rest, seat in order, loop.",
    code: `const live = useConnectorsAutoplay(connectorsPreset("standby"))

<EvaConnectors value={live} interactive={false} />`,
    render: () => nx(<_Component50 />)
  }];
  function _Component49() {
    let e = (0, aw.useConnectorsAutoplay)((0, aw.connectorsPreset)("standby"));
    return <aw.EvaConnectors variant="coupling" value={e} interactive={false} />;
  }
  let _Component51 = (0, ap.default)(() => import("@/registry/evangelion/flow").then(m => m.EvaFlow), {
    ssr: false,
    loading: () => <div style={{
      height: 300
    }} />
  });
  let nw = (0, af.areaDays)(30);
  let nC = aN(48);
  let nk = {
    position: "relative",
    width: "100%",
    height: 220,
    overflow: "hidden"
  };
  let nT = {
    nodes: [{
      id: "a",
      type: "stack",
      position: {
        x: 0,
        y: 0
      },
      name: "IOQsys",
      tags: [{
        at: 0,
        label: "A-1"
      }, {
        at: 6,
        label: "B-1"
      }],
      cells: ["ldwrd", "", "rdblk", "close", "", "", "stbyte", "header", "", "xchg"].map((e, t) => ({
        id: `a${t}`,
        label: e || undefined
      }))
    }, {
      id: "b",
      type: "stack",
      position: {
        x: 250,
        y: 30
      },
      name: "RXsys",
      tags: [{
        at: 0,
        label: "A-2"
      }],
      cells: ["popq", "popl", "", "flags", "rts", "", "close"].map((e, t) => ({
        id: `b${t}`,
        label: e || undefined
      }))
    }],
    links: [{
      id: "a-b",
      from: "a.a3",
      to: "b.b0",
      weight: 2
    }, {
      id: "a-b2",
      from: "a.a7",
      to: "b.b4",
      double: true
    }]
  };
  let nj = {
    ...aP,
    ...aF,
    ...a_,
    ...nl,
    ...nc,
    accordion: {
      usage: `import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionPanel,
} from "@ui-sdk/react/accordion"

<Accordion defaultValue={["item-1"]} className="eu-accordion">
  <AccordionItem value="item-1" className="eu-acc-item">
    <AccordionHeader className="eu-acc-header">
      <AccordionTrigger className="eu-acc-trigger">Title</AccordionTrigger>
    </AccordionHeader>
    <AccordionPanel className="eu-acc-panel">Content</AccordionPanel>
  </AccordionItem>
</Accordion>`,
      props: [{
        name: "value",
        type: "string[]",
        description: "Controlled open item values."
      }, {
        name: "defaultValue",
        type: "string[]",
        defaultValue: "[]",
        description: "Initial open item values."
      }, {
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "Allow multiple panels open at once."
      }, {
        name: "onValueChange",
        type: "(value: string[]) => void",
        description: "Called when open items change."
      }]
    },
    alert: {
      usage: `<div className="eu-alert" data-variant="warning" role="alert">
  <div className="eu-alert-rail" aria-hidden />
  <div className="eu-alert-body">
    <div className="eu-alert-head">
      <span className="eu-alert-jp">警戒態勢</span>
      <span className="eu-alert-title">PATTERN BLUE DETECTED</span>
    </div>
    <p className="eu-alert-desc">Airborne target approaching Sector 07.</p>
  </div>
</div>`,
      props: [{
        name: "data-variant",
        type: "\"nominal\" | \"warning\" | \"emergency\"",
        defaultValue: "\"warning\"",
        description: "Color and hazard rail treatment."
      }, {
        name: "role",
        type: "\"status\" | \"alert\"",
        defaultValue: "\"alert\"",
        description: "ARIA live region role."
      }],
      examples: [{
        title: "Nominal",
        description: "The nominal variant with role=\"status\" reports a healthy condition without interrupting.",
        code: "<div className=\"eu-alert\" data-variant=\"nominal\" role=\"status\">...</div>",
        render: () => <div className="eu-alert" data-variant="nominal" role="status" style={{
          width: "100%",
          maxWidth: 460
        }}><div className="eu-alert-rail" aria-hidden={true} /><div className="eu-alert-body"><div className="eu-alert-head"><span className="eu-alert-jp">通常</span><span className="eu-alert-title">UMBILICAL NOMINAL</span></div><p className="eu-alert-desc">External power grid synchronized.</p></div></div>
      }, {
        title: "Emergency",
        description: "The emergency variant swaps the rail for a hazard stripe and announces itself as an alert.",
        code: "<div className=\"eu-alert\" data-variant=\"emergency\" role=\"alert\">...</div>",
        render: () => <div className="eu-alert" data-variant="emergency" role="alert" style={{
          width: "100%",
          maxWidth: 460
        }}><div className="eu-alert-hazard" aria-hidden={true} /><div className="eu-alert-body"><div className="eu-alert-head"><span className="eu-alert-jp">非常事態</span><span className="eu-alert-title">INTERNAL BATTERY ONLY</span></div><p className="eu-alert-desc">Active limit 04:58 remaining.</p></div></div>
      }]
    },
    "alert-dialog": {
      usage: `import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogBackdrop,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogClose,
} from "@ui-sdk/react/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger className="eu-btn" data-variant="emergency">
    SEVER CABLE
  </AlertDialogTrigger>
  <AlertDialogBackdrop className="eu-dialog-backdrop" />
  <AlertDialogContent className="eu-dialog" data-variant="emergency">
    <AlertDialogTitle>Confirm action?</AlertDialogTitle>
    <AlertDialogDescription>Drops unit to 05:00 reserve.</AlertDialogDescription>
    <AlertDialogClose className="eu-btn">ABORT</AlertDialogClose>
  </AlertDialogContent>
</AlertDialog>`,
      props: [{
        name: "open",
        type: "boolean",
        description: "Controlled open state."
      }, {
        name: "defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "Initial open state."
      }, {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called when open state changes."
      }, {
        name: "data-variant",
        type: "\"default\" | \"emergency\"",
        defaultValue: "\"default\"",
        description: "Border and hazard stripe styling."
      }]
    },
    badge: {
      usage: "<span className=\"eu-badge\" data-variant=\"blue\">PATTERN: BLUE</span>",
      props: [{
        name: "data-variant",
        type: "\"amber\" | \"blue\" | \"mint\" | \"emergency\" | \"red-plate\" | \"monolith\"",
        defaultValue: "\"amber\"",
        description: "Visual status variant."
      }],
      examples: [{
        title: "Status variants",
        description: "Five data-variant values cover priority, pattern, nominal, critical and refused states.",
        code: `<span className="eu-badge" data-variant="amber">PRIORITY: AAA</span>
<span className="eu-badge" data-variant="blue">PATTERN: BLUE</span>
<span className="eu-badge" data-variant="mint">NOMINAL</span>
<span className="eu-badge" data-variant="emergency">CRITICAL</span>
<span className="eu-badge" data-variant="red-plate">REFUSED</span>`,
        render: () => <div className="eu-wrap-row"><span className="eu-badge" data-variant="amber">PRIORITY: AAA</span><span className="eu-badge" data-variant="blue">PATTERN: BLUE</span><span className="eu-badge" data-variant="mint">NOMINAL</span><span className="eu-badge" data-variant="emergency">CRITICAL</span><span className="eu-badge" data-variant="red-plate">REFUSED</span></div>
      }]
    },
    button: {
      usage: `import { Button } from "@ui-sdk/react/button"

<Button className="eu-btn" data-variant="primary">
  EXECUTE DIRECTIVE
</Button>`,
      props: [{
        name: "data-variant",
        type: "\"primary\" | \"secondary\" | \"nominal\" | \"emergency\" | \"monolith\"",
        defaultValue: "\"secondary\"",
        description: "Button visual treatment."
      }, {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disable interaction."
      }, {
        name: "onClick",
        type: "MouseEventHandler",
        description: "Click handler."
      }],
      examples: [{
        title: "Button variants",
        description: "Set data-variant to pick one of five treatments, from primary to monolith.",
        code: `<Button className="eu-btn" data-variant="primary">PRIMARY</Button>
<Button className="eu-btn" data-variant="secondary">SECONDARY</Button>
<Button className="eu-btn" data-variant="nominal">NOMINAL</Button>
<Button className="eu-btn" data-variant="emergency">EMERGENCY</Button>
<Button className="eu-btn" data-variant="monolith">MONOLITH</Button>`,
        render: () => <div className="eu-wrap-row"><L.Button type="button" className="eu-btn" data-variant="primary">PRIMARY</L.Button><L.Button type="button" className="eu-btn" data-variant="secondary">SECONDARY</L.Button><L.Button type="button" className="eu-btn" data-variant="nominal">NOMINAL</L.Button><L.Button type="button" className="eu-btn" data-variant="emergency">EMERGENCY</L.Button><L.Button type="button" className="eu-btn" data-variant="monolith">MONOLITH</L.Button></div>
      }]
    },
    card: {
      usage: `<article className="eu-monolith-card">
  <div className="eu-mono-top">COUNCIL // 01</div>
  <div className="eu-mono-num">01</div>
  <div className="eu-mono-label">SOUND ONLY</div>
</article>`,
      props: [{
        name: "className",
        type: "\"eu-episode-card\" | \"eu-monolith-card\" | \"eu-chamber-card\"",
        description: "Card archetype layout."
      }, {
        name: "data-vote",
        type: "\"approved\" | \"rejected\" | \"deliberating\"",
        defaultValue: "\"approved\"",
        description: "Chamber fill state on eu-chamber-card."
      }]
    },
    checkbox: {
      usage: `import { Checkbox, CheckboxGroup, CheckboxIndicator } from "@ui-sdk/react/checkbox"

<CheckboxGroup value={checked} onValueChange={setChecked} className="eu-check-group">
  <label className="eu-check-row">
    <Checkbox value="lcl" className="eu-check-box">
      <CheckboxIndicator className="eu-check-ind">■</CheckboxIndicator>
    </Checkbox>
    <span className="eu-check-label">LCL Pressurized</span>
  </label>
</CheckboxGroup>`,
      props: [{
        name: "value",
        type: "string[]",
        description: "Controlled checked values on CheckboxGroup."
      }, {
        name: "defaultValue",
        type: "string[]",
        defaultValue: "[]",
        description: "Initial checked values."
      }, {
        name: "onValueChange",
        type: "(value: string[]) => void",
        description: "Called when selection changes."
      }, {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disable checkbox or group."
      }]
    },
    collapsible: {
      usage: `import { Collapsible, CollapsibleTrigger, CollapsiblePanel } from "@ui-sdk/react/collapsible"

<Collapsible defaultOpen className="eu-collapsible">
  <CollapsibleTrigger className="eu-btn">TOGGLE</CollapsibleTrigger>
  <CollapsiblePanel className="eu-coll-panel">Details</CollapsiblePanel>
</Collapsible>`,
      props: [{
        name: "open",
        type: "boolean",
        description: "Controlled open state."
      }, {
        name: "defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "Initial open state."
      }, {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called when open state changes."
      }]
    },
    connectors: {
      usage: `import { EvaConnectors, connectorsPreset } from "@/components/evangelion/connectors"

const [seated, setSeated] = useState(() => connectorsPreset("critical"))
const [sweep, setSweep] = useState(0)

<EvaConnectors
  value={seated}
  onValueChange={setSeated}
  sweepKey={sweep}
/>`,
      props: [{
        name: "value",
        type: "string[]",
        description: "Controlled ids of the seated connectors. Every other connector is severed (red)."
      }, {
        name: "defaultValue",
        type: "string[]",
        defaultValue: "connectorsPreset(\"critical\")",
        description: "Seated ids when uncontrolled."
      }, {
        name: "onValueChange",
        type: "(ids: string[]) => void",
        description: "Called when a connector is clicked in or out."
      }, {
        name: "sweepKey",
        type: "string | number",
        defaultValue: "0",
        description: "Change it to replay the sweep: every connector starts severed and the columns seat left to right (about 2.9 s), ending in value. Skipped under prefers-reduced-motion."
      }, {
        name: "sweepOnMount",
        type: "boolean",
        defaultValue: "false",
        description: "Also play the sweep once when the wall mounts."
      }, {
        name: "interactive",
        type: "boolean",
        defaultValue: "true",
        description: "Let a click seat or sever one connector, with a short stepped flicker."
      }, {
        name: "variant",
        type: "\"slab\" | \"coupling\"",
        defaultValue: "\"slab\"",
        description: "slab: one bar that changes colour. coupling: a plug and a socket; severed they stand apart, seating slides them together (240 ms, a small overshoot) and latches with a tick on the joint."
      }, {
        name: "traces",
        type: "boolean",
        defaultValue: "true",
        description: "The amber wiring behind the wall: buses, crossovers and their nodes."
      }, {
        name: "borderLine",
        type: "boolean",
        defaultValue: "true",
        description: "The BORDER-LINE plate across column c. Its slot stays empty when off."
      }, {
        name: "absoluteLines",
        type: "boolean",
        defaultValue: "true",
        description: "The red ABSOLUTE-LINE leads and feeder, with their captions."
      }, {
        name: "labels",
        type: "\"all\" | \"codes\" | \"none\"",
        defaultValue: "\"all\"",
        description: "all: every label. codes: only row numbers and connector codes (no notes or captions). none: no text."
      }, {
        name: "className",
        type: "string",
        description: "Added to the scroll wrapper. The wall never moves by itself: it scales with its container down to --cb-min (720px by default) and scrolls sideways below that, by scroll, shift + wheel or a mouse drag."
      }, {
        name: "useConnectorsAutoplay(target, options?)",
        type: "(target: string[], options?: { running?: boolean; stepMs?: number; holdMs?: number; severedHoldMs?: number }) => string[]",
        description: "Plays the wall hands-free. From target (the ids seated at rest) it severs the connectors one by one in wall order, rests, seats them again in the same order, rests, and loops. Returns the ids seated right now, for value. Waits while the tab is hidden; does not run under prefers-reduced-motion."
      }, {
        name: "connectorsPreset(level)",
        type: "(level: \"standby\" | \"contact\" | \"critical\" | \"berserk\") => string[]",
        description: "Seated ids for an alert level: all seated, a few severed, the hostile banks severed, mostly severed."
      }, {
        name: "CONNECTORS_TOTAL",
        type: "number",
        description: "How many connectors the wall has."
      }, {
        name: "CONNECTORS_ORDER",
        type: "readonly string[]",
        description: "Every connector id in wall order: column by column from the left, top to bottom inside a column."
      }],
      examples: nE
    },
    countdown: {
      usage: `import { EvaCountdownDigits } from "@/components/evangelion/seven-seg"

<div className="eu-countdown-chassis" data-power="internal">
  <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
</div>`,
      props: [{
        name: "mins",
        type: "string",
        description: "Single-digit minutes string."
      }, {
        name: "secs",
        type: "string",
        description: "Two-digit zero-padded seconds."
      }, {
        name: "centis",
        type: "string",
        description: "Two-digit zero-padded centiseconds."
      }, {
        name: "data-power",
        type: "\"internal\" | \"external\"",
        defaultValue: "\"internal\"",
        description: "Chassis color shift (crimson vs acid yellow/green)."
      }],
      examples: [{
        title: "Internal reserve",
        description: "Pass mins, secs and centis as strings; the internal chassis is crimson.",
        code: `<div className="eu-countdown-chassis" data-power="internal">
  <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
</div>`,
        render: () => <div className="eu-countdown-chassis" data-power="internal" style={{
          width: "100%",
          maxWidth: 420
        }}><aT.EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" /></div>
      }, {
        title: "External power",
        description: "Setting data-power to external shifts the chassis to acid yellow and green.",
        code: `<div className="eu-countdown-chassis" data-power="external">
  <EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" />
</div>`,
        render: () => <div className="eu-countdown-chassis" data-power="external" style={{
          width: "100%",
          maxWidth: 420
        }}><aT.EvaCountdownDigits mins="4" secs="54" centis="08" className="eu-cd-svg" /></div>
      }, {
        title: "Final seconds",
        description: "With minutes at 0 and seconds low, the digits show the last stretch before zero.",
        code: `<div className="eu-countdown-chassis" data-power="internal">
  <EvaCountdownDigits mins="0" secs="09" centis="87" className="eu-cd-svg" />
</div>`,
        render: () => <div className="eu-countdown-chassis" data-power="internal" style={{
          width: "100%",
          maxWidth: 420
        }}><aT.EvaCountdownDigits mins="0" secs="09" centis="87" className="eu-cd-svg" /></div>
      }]
    },
    dialog: {
      usage: `import {
  Dialog,
  DialogTrigger,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "@ui-sdk/react/dialog"

<Dialog>
  <DialogTrigger className="eu-btn" data-variant="primary">OPEN</DialogTrigger>
  <DialogBackdrop className="eu-dialog-backdrop" />
  <DialogContent className="eu-dialog">
    <DialogTitle className="eu-dialog-title">Configuration</DialogTitle>
    <DialogClose className="eu-btn">CLOSE</DialogClose>
  </DialogContent>
</Dialog>`,
      props: [{
        name: "open",
        type: "boolean",
        description: "Controlled open state."
      }, {
        name: "defaultOpen",
        type: "boolean",
        defaultValue: "false",
        description: "Initial open state."
      }, {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called when open state changes."
      }]
    },
    "emergency-hex": {
      usage: `import { EvaEmergencyHex } from "@/components/evangelion/emergency-hex"

<EvaEmergencyHex word="EMERGENCY" size={160} />`,
      props: [{
        name: "word",
        type: "string",
        defaultValue: "\"EMERGENCY\"",
        description: "Runs level across the middle, fitted between the side points; also the tile's accessible name."
      }, {
        name: "size",
        type: "number",
        defaultValue: "200",
        description: "Width in px; the height is sqrt(3)/2 of it (a regular hexagon)."
      }, {
        name: "tone",
        type: "\"red\" | \"amber\" | \"grey\"",
        defaultValue: "\"red\"",
        description: "Plate colour in Original. Modern and Mono draw every tone from their own palette."
      }, {
        name: "lit",
        type: "boolean",
        defaultValue: "false",
        description: "Modern and Mono fill the tile instead of drawing it in outline."
      }, {
        name: "ignite",
        type: "boolean",
        defaultValue: "false",
        description: "Strike once on mount: the plate pops near-white and settles to its fill in about 220ms. Waits for --emg-d if set."
      }, {
        name: "grain",
        type: "boolean | number",
        defaultValue: "true",
        description: "Film grain over the plate and ink: a shared grey fractal-noise texture in hard-light blend, on the plate and the ink. true is 0.26; pass 0 to 1 for the amount, or false for none. Mono stays grey."
      }, {
        name: "decorative",
        type: "boolean",
        defaultValue: "false",
        description: "aria-hidden; use for walls and patterns. Otherwise the tile is role img labelled by its word."
      }, {
        name: "className / style",
        type: "string / CSSProperties",
        description: "Placement."
      }],
      examples: [{
        title: "Default",
        description: "With no props the tile reads EMERGENCY in red at 200 px wide.",
        code: "<EvaEmergencyHex />",
        render: () => <ak.EvaEmergencyHex />
      }, {
        title: "Custom word, size and tone",
        description: "word sets the text across the tile, size sets its width, and tone picks amber or grey.",
        code: `<EvaEmergencyHex word="LOCKDOWN" size={140} tone="amber" />
<EvaEmergencyHex word="STANDBY" size={140} tone="grey" />`,
        render: () => <div className="eu-wrap-row"><ak.EvaEmergencyHex word="LOCKDOWN" size={140} tone="amber" /><ak.EvaEmergencyHex word="STANDBY" size={140} tone="grey" /></div>
      }, {
        title: "Lit, without grain",
        description: "lit fills the tile in Modern and Mono, and grain={false} removes the film texture.",
        code: "<EvaEmergencyHex word=\"KESTREL-04\" size={160} lit grain={false} />",
        render: () => <ak.EvaEmergencyHex word="KESTREL-04" size={160} lit={true} grain={false} />
      }]
    },
    emergency: {
      usage: `import { EvaEmergency, EvaEmergencyTrigger, useEvaEmergency } from "@/components/evangelion/emergency"

// controlled
<EvaEmergency open={open} onOpenChange={setOpen} code="K4-ALM-0712" />

// or a self-contained trigger button
<EvaEmergencyTrigger className="eu-btn" data-variant="emergency" />

// or raise it from any handler
const alarm = useEvaEmergency()
<button onClick={() => alarm.raise({ message: "Cage pressure lost." })}>RAISE</button>
<EvaEmergency {...alarm.props} />`,
      props: [{
        name: "open",
        type: "boolean",
        description: "Whether the takeover is showing (controlled)."
      }, {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called on Escape or ACKNOWLEDGE (only when dismissible)."
      }, {
        name: "label",
        type: "string",
        defaultValue: "\"EMERGENCY\"",
        description: "Word on every EvaEmergencyHex tile; also the dialog's accessible title."
      }, {
        name: "message",
        type: "ReactNode",
        description: "Short operator message in the bottom dock; the dialog's description."
      }, {
        name: "code",
        type: "string",
        description: "Incident code shown beside the title."
      }, {
        name: "dismissible",
        type: "boolean",
        defaultValue: "true",
        description: "Escape and ACKNOWLEDGE close it. When false only the parent can close it."
      }, {
        name: "onAcknowledge",
        type: "() => void",
        description: "Called when ACKNOWLEDGE is pressed, before closing."
      }, {
        name: "sound",
        type: "boolean",
        defaultValue: "true",
        description: "Play the alarm cue on open (only when page sound is on)."
      }, {
        name: "seed",
        type: "number",
        defaultValue: "1995",
        description: "Seed for the jitter in the ignition sweep."
      }, {
        name: "from",
        type: "\"scatter\" | \"right\" | \"left\" | \"center\"",
        defaultValue: "\"scatter\"",
        description: "scatter starts nearly blank and flashes tiles into place in clusters across the screen (one overexposed pop each, then they stay lit); the others sweep from a side or the centre."
      }, {
        name: "igniteMs",
        type: "number",
        defaultValue: "2800",
        description: "How long the wall takes to fill, ms; around 800 fills it in under a second. Reduced motion shows the full wall at once."
      }, {
        name: "pulse",
        type: "\"strobe\" | \"steady\" | \"breathe\" | \"blink\"",
        defaultValue: "\"strobe\"",
        description: "What the full wall does. strobe cuts the whole wall between lit and dark-with-edges twice a second, with no white anywhere (its tiles arrive straight to lit; the other pulses arrive with a white pop); blink runs at 1.25 per second. Both stay under the three-flash limit; reduced motion holds the wall steady."
      }],
      examples: [{
        title: "Trigger button",
        description: "EvaEmergencyTrigger renders a button that raises the takeover with default wording.",
        code: `<EvaEmergencyTrigger className="eu-btn" data-variant="emergency">
  RAISE EMERGENCY
</EvaEmergencyTrigger>`,
        render: () => <aC.EvaEmergencyTrigger className="eu-btn" data-variant="emergency">RAISE EMERGENCY</aC.EvaEmergencyTrigger>
      }, {
        title: "Custom label, message and code",
        description: "Pass an emergency object to set the label, code and message, and to choose the sweep and pulse.",
        code: `<EvaEmergencyTrigger
  className="eu-btn"
  emergency={{
    label: "EVACUATE",
    code: "K4-EVC-0031",
    message: "Lower cage venting. Clear decks 7 through 9.",
    from: "left",
    pulse: "blink",
  }}
>
  RAISE EVACUATION
</EvaEmergencyTrigger>`,
        render: () => <aC.EvaEmergencyTrigger className="eu-btn" emergency={{
          label: "EVACUATE",
          code: "K4-EVC-0031",
          message: "Lower cage venting. Clear decks 7 through 9.",
          from: "left",
          pulse: "blink"
        }}>RAISE EVACUATION</aC.EvaEmergencyTrigger>
      }]
    },
    flow: {
      usage: `import { EvaFlow, useEvaFlowIntrusion, type EvaFlowGraph } from "@/components/evangelion/flow"

// Stacks hold cells; every cell id is unique in the graph and names its handles.
// Links go "nodeId.cellId" -> "nodeId.cellId" and are drawn as straight lines.
const graph: EvaFlowGraph = {
  nodes: [
    { id: "a", type: "stack", position: { x: 0, y: 0 }, name: "IOQsys",
      tags: [{ at: 0, label: "A-1" }],
      cells: [{ id: "a0", label: "ldwrd" }, { id: "a1" }, { id: "a2", label: "close" }] },
    { id: "b", type: "stack", position: { x: 260, y: 40 }, name: "RXsys",
      cells: [{ id: "b0", label: "popq" }, { id: "b1", label: "rts" }] },
  ],
  links: [{ id: "a-b", from: "a.a2", to: "b.b0", weight: 2 }],
}

const intrusion = useEvaFlowIntrusion(graph, { origin: "b", seed: 4 })
<EvaFlow graph={graph} breached={intrusion.breached} height={360} />

// Wheel scrolls the page; Ctrl/Cmd + wheel or a pinch zooms; drag pans.
// Every other <ReactFlow> prop passes straight through (onInit, minZoom, panOnScroll …).`,
      props: [{
        name: "graph",
        type: "EvaFlowGraph",
        description: "Declarative nodes ({ type: \"stack\" | \"listing\" }) and links. A new graph object resets node positions."
      }, {
        name: "breached",
        type: "string[]",
        description: "Controlled breached cell / port ids. Edges touching one turn red and heavy; a listing with a breached port turns red."
      }, {
        name: "defaultBreached",
        type: "string[]",
        defaultValue: "[]",
        description: "Initial breached ids when uncontrolled."
      }, {
        name: "onBreachedChange",
        type: "(ids: string[]) => void",
        description: "When set (and interactive), clicking a cell flips it and reports the new list."
      }, {
        name: "interactive",
        type: "boolean",
        defaultValue: "true",
        description: "Pan, zoom, drag nodes, select. false renders a still picture."
      }, {
        name: "edgeBreach",
        type: "\"both\" | \"either\" | \"source\"",
        defaultValue: "\"both\"",
        description: "When a line turns red: once both ends fall (as on the show's screen), as soon as either does, or when its source does."
      }, {
        name: "controls",
        type: "boolean",
        defaultValue: "interactive",
        description: "Show the zoom / fit buttons, restyled as the page's square buttons."
      }, {
        name: "height",
        type: "number | string",
        defaultValue: "560",
        description: "Frame height. React Flow needs one."
      }, {
        name: "phoneFit",
        type: "boolean",
        defaultValue: "true",
        description: "At 600 px wide or less, the first view frames the leftmost stack so its labels stay readable; pan or use the fit control for the rest."
      }, {
        name: "fitView / fitViewOptions",
        type: "boolean / FitViewOptions",
        defaultValue: "true / { padding: 0.06 }",
        description: "Passed to React Flow; pass { nodes: [...] } to frame a subset and crop the rest, as the sample does."
      }, {
        name: "...ReactFlowProps",
        type: "ReactFlowProps",
        description: "Everything else goes to <ReactFlow> (onInit, onNodeClick, minZoom, panOnScroll …)."
      }, {
        name: "stack node",
        type: "{ name, namePosition, size: \"md\" | \"lg\", tags, cells: { id, label?, state? }[], banner?: { text, sub } }",
        description: "A register stack: boxed tags in the gutter, filled cells, mnemonic labels, slab name. Lines leave from the end of a cell's label."
      }, {
        name: "listing node",
        type: "{ title, lines, seed, width, sideWidth, sections, ports: { id, at }[], state? }",
        description: "Outlined box of generated pseudo-assembly (seeded), underlined section labels on its left, ports on its left edge."
      }, {
        name: "link",
        type: "{ id, from, to, fromSide?, toSide?, double?, weight?: 1 | 2 | 3 }",
        description: "Straight line between two cells; double draws a pair."
      }, {
        name: "useEvaFlowIntrusion(graph, opts)",
        type: "{ seed, origin, protect, interval = 66, extent = 0.9 }",
        description: "Returns { breached, start, stop, purge, complete, running, done, step, total }. Deterministic per seed. Each hit node falls in a cascade outward from where it was hit (interval = ms per flip); each fallen cell sends a packet down its links, and the far cell falls as the packet lands (150 to 250 ms per link). The sample graph is overrun in about 1.1 s. Reduced motion jumps to the end."
      }],
      examples: [{
        title: "Two stacks, one line taken",
        description: "Breached cell ids turn the lines that touch them red, and interactive off keeps the graph still.",
        code: `<EvaFlow
  graph={graph}
  defaultBreached={["a3", "b0", "b1"]}
  interactive={false}
  height={300}
/>`,
        render: () => <div style={{
          width: "100%",
          maxWidth: 560
        }}><_Component51 graph={nT} defaultBreached={["a3", "b0", "b1"]} interactive={false} height={300} /></div>
      }]
    },
    input: {
      usage: `import { Input, InputGroup, InputClear } from "@ui-sdk/react/input"
import { Textarea } from "@ui-sdk/react/textarea"

<InputGroup className="eu-input-group">
  <Input value={val} onValueChange={setVal} className="eu-input" />
  <InputClear className="eu-input-clear">CLR</InputClear>
</InputGroup>`,
      props: [{
        name: "value",
        type: "string",
        description: "Controlled input value."
      }, {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Called on text input."
      }, {
        name: "placeholder",
        type: "string",
        description: "Placeholder text."
      }, {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disable field."
      }]
    },
    popover: {
      usage: `import { Popover, PopoverTrigger, PopoverContent, PopoverTitle } from "@ui-sdk/react/popover"

<Popover>
  <PopoverTrigger className="eu-btn">INSPECT</PopoverTrigger>
  <PopoverContent className="eu-popover" sideOffset={8}>
    <PopoverTitle className="eu-pop-title">K4-05</PopoverTitle>
  </PopoverContent>
</Popover>`,
      props: [{
        name: "open",
        type: "boolean",
        description: "Controlled open state."
      }, {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        description: "Called when open state changes."
      }, {
        name: "sideOffset",
        type: "number",
        defaultValue: "8",
        description: "Distance in px from trigger."
      }]
    },
    radio: {
      usage: `import { RadioGroup, Radio, RadioIndicator } from "@ui-sdk/react/radio"

<RadioGroup value={mode} onValueChange={setMode} className="eu-radio-group">
  <label className="eu-radio-row">
    <Radio value="internal" className="eu-radio-btn">
      <RadioIndicator className="eu-radio-dot" />
    </Radio>
    <span className="eu-check-label">Internal Battery</span>
  </label>
</RadioGroup>`,
      props: [{
        name: "value",
        type: "string",
        description: "Controlled selected value."
      }, {
        name: "defaultValue",
        type: "string",
        description: "Initial selected value."
      }, {
        name: "onValueChange",
        type: "(value: string | null) => void",
        description: "Called when selection changes."
      }]
    },
    "segmented-control": {
      usage: `import { SegmentedControl, SegmentedControlItem } from "@ui-sdk/react/segmented-control"

<SegmentedControl value={state} onValueChange={setState} className="eu-seg">
  <SegmentedControlItem value="standby" className="eu-seg-item">STANDBY</SegmentedControlItem>
  <SegmentedControlItem value="critical" className="eu-seg-item" data-tone="alert">CRITICAL</SegmentedControlItem>
</SegmentedControl>`,
      props: [{
        name: "value",
        type: "string",
        description: "Controlled active segment value."
      }, {
        name: "defaultValue",
        type: "string",
        description: "Initial active segment."
      }, {
        name: "onValueChange",
        type: "(value: string | null) => void",
        description: "Called when active segment changes."
      }, {
        name: "data-tone",
        type: "\"default\" | \"mint\" | \"alert\"",
        defaultValue: "\"default\"",
        description: "Active fill color on SegmentedControlItem."
      }]
    },
    select: {
      usage: `import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectList,
  SelectItem,
  SelectItemText,
} from "@ui-sdk/react/select"

<Select value={unit} onValueChange={setUnit}>
  <SelectTrigger className="eu-select-trigger">
    <SelectValue>{label}</SelectValue>
  </SelectTrigger>
  <SelectContent className="eu-select-content">
    <SelectList className="eu-select-list">
      <SelectItem value="kestrel-04" className="eu-select-item">
        <SelectItemText>UNIT KESTREL-04</SelectItemText>
      </SelectItem>
    </SelectList>
  </SelectContent>
</Select>`,
      props: [{
        name: "value",
        type: "string",
        description: "Controlled selected value."
      }, {
        name: "defaultValue",
        type: "string",
        description: "Initial selected value."
      }, {
        name: "onValueChange",
        type: "(value: string | null) => void",
        description: "Called when selection changes."
      }]
    },
    slider: {
      usage: `import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb } from "@ui-sdk/react/slider"

<Slider value={val} min={0} max={100} onValueChange={setVal} className="eu-slider">
  <SliderControl className="eu-slider-ctrl">
    <SliderTrack className="eu-slider-track">
      <SliderIndicator className="eu-slider-fill" />
      <SliderThumb className="eu-slider-thumb" />
    </SliderTrack>
  </SliderControl>
</Slider>`,
      props: [{
        name: "value",
        type: "number | number[]",
        description: "Controlled slider value."
      }, {
        name: "min",
        type: "number",
        defaultValue: "0",
        description: "Minimum value."
      }, {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "Maximum value."
      }, {
        name: "step",
        type: "number",
        defaultValue: "1",
        description: "Step increment."
      }, {
        name: "onValueChange",
        type: "(value: number | number[]) => void",
        description: "Called continuously while dragging."
      }]
    },
    switch: {
      usage: `import { Switch, SwitchThumb } from "@ui-sdk/react/switch"

<Switch checked={on} onCheckedChange={setOn} className="eu-switch">
  <SwitchThumb className="eu-switch-thumb" />
</Switch>`,
      props: [{
        name: "checked",
        type: "boolean",
        description: "Controlled on/off state."
      }, {
        name: "defaultChecked",
        type: "boolean",
        defaultValue: "false",
        description: "Initial on/off state."
      }, {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        description: "Called when toggled."
      }]
    },
    "area-chart": {
      usage: `import { EvaAreaChart, type AreaSeries } from "@/components/evangelion/area-chart"

const series: AreaSeries[] = [
  { key: "external", label: "EXTERNAL", tone: "blue" },
  { key: "internal", label: "INTERNAL", tone: "amber" },
]

<EvaAreaChart data={rows} xKey="day" series={series} stacked axes legend
  ranges={[{ label: "90 D", points: 90 }, { label: "7 D", points: 7 }]} />`,
      props: [{
        name: "data",
        type: "Record<string, number | string>[]",
        description: "One row per x, left to right."
      }, {
        name: "xKey",
        type: "string",
        description: "The field holding the x label."
      }, {
        name: "series",
        type: "AreaSeries[]",
        description: "{ key, label, tone? }. Tones: amber, red, blue, mint, grey; each theme maps them to its own palette."
      }, {
        name: "curve",
        type: "\"natural\" | \"linear\" | \"step\"",
        defaultValue: "\"natural\"",
        description: "natural is a monotone curve that never overshoots the data."
      }, {
        name: "stacked",
        type: "boolean",
        defaultValue: "false",
        description: "Areas sit on top of each other."
      }, {
        name: "expanded",
        type: "boolean",
        defaultValue: "false",
        description: "Stacked and scaled to 100% at every x."
      }, {
        name: "axes",
        type: "boolean",
        defaultValue: "false",
        description: "Y axis ticks; x labels always show."
      }, {
        name: "legend",
        type: "boolean",
        defaultValue: "false",
        description: "Series swatches under the plot."
      }, {
        name: "ranges",
        type: "{ label, points }[]",
        description: "A range toggle in the header; each keeps the last points rows."
      }, {
        name: "title / titleJp / description / footer / footerNote",
        type: "string | ReactNode",
        description: "Card header and footer text."
      }, {
        name: "formatX / formatY",
        type: "(v) => string",
        description: "Tick and tooltip formatting."
      }, {
        name: "height",
        type: "number",
        defaultValue: "220",
        description: "Plot height in px."
      }, {
        name: "className",
        type: "string",
        description: "Added to the card."
      }],
      examples: [{
        title: "Stacked",
        description: "stacked piles the series on top of each other, with axes and a legend.",
        code: `<EvaAreaChart
  data={areaDays(30)}
  xKey="day"
  series={[
    { key: "external", label: "EXTERNAL", tone: "blue" },
    { key: "internal", label: "INTERNAL", tone: "amber" },
  ]}
  stacked
  axes
  legend
  title="KESTREL-04 POWER DRAW"
/>`,
        render: () => <div style={{
          width: "100%"
        }}><af.EvaAreaChart data={nw} xKey="day" series={[{
            key: "external",
            label: "EXTERNAL",
            tone: "blue"
          }, {
            key: "internal",
            label: "INTERNAL",
            tone: "amber"
          }]} stacked={true} axes={true} legend={true} title="KESTREL-04 POWER DRAW" /></div>
      }, {
        title: "Expanded",
        description: "expanded scales every x to 100%, so the chart shows each series' share of the total.",
        code: `<EvaAreaChart
  data={areaDays(30)}
  xKey="day"
  series={[
    { key: "external", label: "EXTERNAL", tone: "blue" },
    { key: "internal", label: "INTERNAL", tone: "amber" },
  ]}
  expanded
  legend
  title="POWER SOURCE SHARE"
/>`,
        render: () => <div style={{
          width: "100%"
        }}><af.EvaAreaChart data={nw} xKey="day" series={[{
            key: "external",
            label: "EXTERNAL",
            tone: "blue"
          }, {
            key: "internal",
            label: "INTERNAL",
            tone: "amber"
          }]} expanded={true} legend={true} title="POWER SOURCE SHARE" /></div>
      }, {
        title: "Single series, step curve",
        description: "One series with curve=\"step\" draws hard steps between samples instead of a smooth line.",
        code: `<EvaAreaChart
  data={areaDays(30)}
  xKey="day"
  series={[{ key: "internal", label: "INTERNAL", tone: "red" }]}
  curve="step"
  height={180}
  title="INTERNAL RESERVE DRAW"
/>`,
        render: () => <div style={{
          width: "100%"
        }}><af.EvaAreaChart data={nw} xKey="day" series={[{
            key: "internal",
            label: "INTERNAL",
            tone: "red"
          }]} curve="step" height={180} title="INTERNAL RESERVE DRAW" /></div>
      }]
    },
    "bar-chart": {
      usage: `import { EvaBarChart } from "@/components/evangelion/bar-chart"

<EvaBarChart data={rows} xKey="hour"
  series={[{ key: "core", label: "CORE", tone: "mint" }]}
  highlight={[3, 10]}
  status={[{ label: "RADIATION", value: "NEGATIVE" }]} />`,
      props: [{
        name: "data",
        type: "Record<string, number | string>[]",
        description: "One row per column, left to right."
      }, {
        name: "xKey",
        type: "string",
        description: "The field holding the column label."
      }, {
        name: "series",
        type: "AreaSeries[]",
        description: "{ key, label, tone? }, stacked bottom to top. Tones map to each theme's palette; in Original mint is the lime-to-teal plate."
      }, {
        name: "highlight",
        type: "number[]",
        description: "Column indices drawn as amber capsule stacks (Original) or amber bars (Modern, Mono)."
      }, {
        name: "warn / alert",
        type: "number",
        description: "Column totals at or past warn turn amber, at or past alert red (Mono: brighter greys, white at alert)."
      }, {
        name: "spike",
        type: "boolean",
        description: "true slams the columns up left to right in about 300 ms, each rising in a straight line to 94% to 106% of the plot (past the ceiling is clipped) with a white strike where it hits; the readouts count up with them; then the columns jitter a few percent every 2 to 3 frames like live data while the alert columns flash twice a second. Pass false before the spike so the scale already has room for it. Reduced motion jumps to the landed state."
      }, {
        name: "spikeScale",
        type: "number",
        defaultValue: "2.8",
        description: "Headroom for the spike: the tallest resting column sits at 1/spikeScale of the plot."
      }, {
        name: "status",
        type: "{ label, value, tone? }[]",
        description: "Status lines in the header: outlined boxes that come up one by one (Original), badges (Modern, Mono). Tones: amber, red, mint."
      }, {
        name: "tags",
        type: "string[]",
        description: "Outlined tags under the plot."
      }, {
        name: "axes / legend",
        type: "boolean",
        defaultValue: "false",
        description: "Y ticks and series swatches."
      }, {
        name: "ranges",
        type: "{ label, points }[]",
        description: "A range toggle in the header; each keeps the last points rows."
      }, {
        name: "height",
        type: "number",
        defaultValue: "240",
        description: "Plot height in px."
      }, {
        name: "title / titleJp / description / footer / footerNote",
        type: "string | ReactNode",
        description: "Card header and footer text."
      }, {
        name: "formatX / formatY",
        type: "(v) => string",
        description: "Tick and tooltip formatting."
      }],
      examples: [{
        title: "Highlighted columns",
        description: "highlight takes column indices to draw in amber, here with a status line in the header.",
        code: `<EvaBarChart
  data={BAR_SHIFT}
  xKey="hour"
  series={[{ key: "core", label: "CORE", tone: "mint" }]}
  highlight={[3, 10]}
  status={[{ label: "RADIATION", value: "NEGATIVE" }]}
  title="CORE OUTPUT"
/>`,
        render: () => <div style={{
          width: "100%"
        }}><ab.EvaBarChart data={ab.BAR_SHIFT} xKey="hour" series={[{
            key: "core",
            label: "CORE",
            tone: "mint"
          }]} highlight={[3, 10]} status={[{
            label: "RADIATION",
            value: "NEGATIVE"
          }]} title="CORE OUTPUT" /></div>
      }, {
        title: "Warn and alert thresholds",
        description: "Columns at or past warn turn amber and past alert turn red, shown with axes and a legend.",
        code: `<EvaBarChart
  data={BAR_SHIFT}
  xKey="hour"
  series={[
    { key: "core", label: "CORE", tone: "mint" },
    { key: "aux", label: "AUX", tone: "blue" },
  ]}
  warn={100}
  alert={130}
  axes
  legend
  title="SHIFT OUTPUT"
/>`,
        render: () => <div style={{
          width: "100%"
        }}><ab.EvaBarChart data={ab.BAR_SHIFT} xKey="hour" series={[{
            key: "core",
            label: "CORE",
            tone: "mint"
          }, {
            key: "aux",
            label: "AUX",
            tone: "blue"
          }]} warn={100} alert={130} axes={true} legend={true} title="SHIFT OUTPUT" /></div>
      }, {
        title: "Range toggle and tags",
        description: "ranges adds a header toggle that keeps the last N columns, and tags prints labels under the plot.",
        code: `<EvaBarChart
  data={BAR_SHIFT}
  xKey="hour"
  series={[{ key: "core", label: "CORE", tone: "mint" }]}
  ranges={[{ label: "14 H", points: 14 }, { label: "6 H", points: 6 }]}
  tags={["UNIT KESTREL-04", "SHIFT B"]}
  height={180}
/>`,
        render: () => <div style={{
          width: "100%"
        }}><ab.EvaBarChart data={ab.BAR_SHIFT} xKey="hour" series={[{
            key: "core",
            label: "CORE",
            tone: "mint"
          }]} ranges={[{
            label: "14 H",
            points: 14
          }, {
            label: "6 H",
            points: 6
          }]} tags={["UNIT KESTREL-04", "SHIFT B"]} height={180} /></div>
      }]
    },
    "line-chart": {
      usage: `import { EvaLineChart } from "@/components/evangelion/line-chart"

<EvaLineChart data={rows} xKey="t"
  series={[{ key: "link", label: "LINK A", tone: "amber" }]}
  curve="linear" max={12} ticks={12} limit={10.5}
  alarm={["NEAR LIMIT", "DANGER"]} />`,
      props: [{
        name: "data",
        type: "Record<string, number | string>[]",
        description: "One row per x, left to right."
      }, {
        name: "xKey",
        type: "string",
        description: "The field holding the x label."
      }, {
        name: "series",
        type: "AreaSeries[]",
        description: "{ key, label, tone? }. Each line draws itself in on mount."
      }, {
        name: "curve",
        type: "\"natural\" | \"linear\" | \"step\"",
        defaultValue: "\"natural\"",
        description: "natural is a monotone curve that never overshoots."
      }, {
        name: "limit",
        type: "number",
        description: "A dashed value line. While any value reaches it the alarm boxes show (announced politely to screen readers)."
      }, {
        name: "alarm",
        type: "string[]",
        defaultValue: "[\"NEAR LIMIT\", \"DANGER\"]",
        description: "Alarm box words. Original blinks them once a second."
      }, {
        name: "status",
        type: "{ label, value, tone? }[]",
        description: "Status lines in the header."
      }, {
        name: "ticks",
        type: "number",
        defaultValue: "6",
        description: "Labelled y marks; Original adds four minor ruler ticks between each."
      }, {
        name: "max",
        type: "number",
        description: "Fixed y maximum; otherwise a round number over the data."
      }, {
        name: "dots / legend",
        type: "boolean",
        defaultValue: "false",
        description: "Point markers and series swatches."
      }, {
        name: "height",
        type: "number",
        defaultValue: "260",
        description: "Plot height in px."
      }, {
        name: "formatX / formatY",
        type: "(v) => string",
        description: "Tick and tooltip formatting."
      }],
      examples: [{
        title: "Limit and alarm",
        description: "limit draws a dashed line, and the alarm boxes show while any value reaches it.",
        code: `<EvaLineChart
  data={lineTrace(48)}
  xKey="t"
  series={[{ key: "link", label: "LINK A", tone: "amber" }]}
  curve="linear"
  max={12}
  ticks={12}
  limit={10.5}
  alarm={["NEAR LIMIT", "DANGER"]}
/>`,
        render: () => <div style={{
          width: "100%"
        }}><_Component27 data={nC} xKey="t" series={[{
            key: "link",
            label: "LINK A",
            tone: "amber"
          }]} curve="linear" max={12} ticks={12} limit={10.5} alarm={["NEAR LIMIT", "DANGER"]} /></div>
      }, {
        title: "Two series with dots",
        description: "Two series share one plot, with dots on every point and a legend under it.",
        code: `<EvaLineChart
  data={lineTrace(12)}
  xKey="t"
  series={[
    { key: "link", label: "LINK A", tone: "amber" },
    { key: "ref", label: "REFERENCE", tone: "blue" },
  ]}
  dots
  legend
  height={220}
/>`,
        render: () => <div style={{
          width: "100%"
        }}><_Component27 data={aN(12)} xKey="t" series={[{
            key: "link",
            label: "LINK A",
            tone: "amber"
          }, {
            key: "ref",
            label: "REFERENCE",
            tone: "blue"
          }]} dots={true} legend={true} height={220} /></div>
      }, {
        title: "Step curve with status",
        description: "curve=\"step\" holds each value until the next sample, and status adds a line to the header.",
        code: `<EvaLineChart
  data={lineTrace(24)}
  xKey="t"
  series={[{ key: "link", label: "LINK A", tone: "mint" }]}
  curve="step"
  status={[{ label: "UNIT", value: "KESTREL-04" }]}
  height={200}
/>`,
        render: () => <div style={{
          width: "100%"
        }}><_Component27 data={aN(24)} xKey="t" series={[{
            key: "link",
            label: "LINK A",
            tone: "mint"
          }]} curve="step" status={[{
            label: "UNIT",
            value: "KESTREL-04"
          }]} height={200} /></div>
      }]
    },
    "alert-flash": {
      usage: `import { EvaAlertFlash } from "@/components/evangelion/alert-flash"

// full screen, closes itself; a change of open to true restarts it
<EvaAlertFlash variant="emergency" open={tripped} duration={2400} onDone={() => setTripped(false)} />

// your own words; danger corners and the alert caution bar use tag
<EvaAlertFlash variant="danger" word="OVERHEAT" jp="過熱" tag="CORE" />

// one centred word instead of the marquee
<EvaAlertFlash variant="danger" align="center" />
<EvaAlertFlash variant="alert" word="LOCKDOWN" tag="SECTOR 7" speed={0.2} rate={1} />`,
      props: [{
        name: "variant",
        type: "\"emergency\" | \"danger\" | \"alert\"",
        defaultValue: "\"emergency\"",
        description: "emergency: black field, red chevron tapes that blink, kanji plates, an orange word band scrolling left. danger: flat red field, a black band with the word in red, kanji plates above and below, outlined corner tags that blink with the word. alert: orange-red field, black arrow tapes running inward, a black word that fades out while a caution bar takes its place."
      }, {
        name: "open",
        type: "boolean",
        defaultValue: "true",
        description: "Shown or not."
      }, {
        name: "word",
        type: "string",
        description: "The big word. Defaults to the variant name in capitals."
      }, {
        name: "jp",
        type: "string",
        description: "Kanji on the plates. Defaults: 非常事態, 危険, 警報."
      }, {
        name: "tag",
        type: "string",
        description: "Small label: the danger corner tags and the alert caution bar."
      }, {
        name: "speed",
        type: "number",
        description: "Word band scroll speed in word lengths per second; 0 holds it still. Defaults 0.55, 0.18, 0.3."
      }, {
        name: "align",
        type: "\"marquee\" | \"center\"",
        defaultValue: "\"marquee\"",
        description: "marquee repeats the word across the band; center sets it once, centred and still, between the kanji plates. It still blinks at rate."
      }, {
        name: "rate",
        type: "number",
        description: "Blinks per second, clamped to 3 (photosensitivity guidance). Defaults 2, 2 and 1: the site's alarm beat (two per second) or every other beat."
      }, {
        name: "duration",
        type: "number",
        description: "Milliseconds before onDone fires. Omit to stay up until open is false."
      }, {
        name: "onDone",
        type: "() => void",
        description: "Called after duration, or when Escape dismisses a full-screen flash early."
      }, {
        name: "contained",
        type: "boolean",
        defaultValue: "false",
        description: "Draw inside the nearest positioned parent instead of over the whole screen."
      }],
      examples: [{
        title: "Danger with a tag",
        description: "The danger variant takes a custom word, kanji and corner tag, drawn inside its parent.",
        code: `<div style={{ position: "relative", height: 220 }}>
  <EvaAlertFlash variant="danger" word="OVERHEAT" jp="過熱" tag="CORE" contained />
</div>`,
        render: () => <div style={nk}><_Component26 variant="danger" word="OVERHEAT" jp="過熱" tag="CORE" contained={true} /></div>
      }, {
        title: "Alert, slow and centred",
        description: "The alert variant with align=\"center\" sets the word once, with a slow blink rate.",
        code: `<div style={{ position: "relative", height: 220 }}>
  <EvaAlertFlash variant="alert" word="LOCKDOWN" tag="SECTOR 7" align="center" rate={1} contained />
</div>`,
        render: () => <div style={nk}><_Component26 variant="alert" word="LOCKDOWN" tag="SECTOR 7" align="center" rate={1} contained={true} /></div>
      }, {
        title: "Emergency marquee",
        description: "The default emergency variant scrolls its word across the band, here at a slower speed.",
        code: `<div style={{ position: "relative", height: 220 }}>
  <EvaAlertFlash variant="emergency" word="KESTREL-04" speed={0.3} contained />
</div>`,
        render: () => <div style={nk}><_Component26 variant="emergency" word="KESTREL-04" speed={0.3} contained={true} /></div>
      }]
    },
    "system-map": {
      usage: `import { EvaSystemMap, type EvaSystemMapData } from "@/components/evangelion/system-map"

// Nodes, links, optional groups. A group is a cluster round its hub
// (hub: true, else its first node); the groups sit round the centre plate.
const system: EvaSystemMapData = {
  center: "gw",
  nodes: [
    { id: "gw", label: "GATEWAY" },
    { id: "db", label: "DB", code: "1", group: "data", hub: true, value: "PRIMARY" },
    { id: "db2", label: "DB", code: "2", group: "data", value: "REPLICA" },
    { id: "api", label: "API", code: "1", group: "app", status: "warn", value: "P99 480MS" },
    { id: "api2", label: "API", code: "2", group: "app", status: "fail" },
  ],
  links: [
    { from: "gw", to: "db", weight: 3 },
    { from: "gw", to: "api", weight: 3 },
    { from: "db", to: "db2", label: "REPL" },
    { from: "api", to: "api2" },
  ],
  groups: [{ id: "data", label: "DATA" }, { id: "app", label: "APP" }],
  plate: { code: "SYS-01", lines: ["ENV : PROD"], title: "系統図" },
}

<EvaSystemMap {...system} onSelect={(node) => console.log(node?.id)} />`,
      props: [{
        name: "nodes",
        type: "SystemMapNode[]",
        description: "{ id, label, code?, kind?, status?, verdict?, group?, hub?, value?, meta? }. A slab reads label·code; value prints under it when the slab is tall enough; kind, value and meta read out in the file block when the node is selected."
      }, {
        name: "links",
        type: "SystemMapLink[]",
        defaultValue: "[]",
        description: "{ from, to, status?, label?, weight?: 1 | 2 | 3 }. Thick bars. A link with status \"fail\", or one that touches a failed node, snaps: two red stubs with slanted ends and a gap. \"offline\" (or an offline end) leaves only a dashed trace; \"warn\" turns the bar amber."
      }, {
        name: "groups",
        type: "SystemMapGroup[]",
        description: "{ id, label, code? }. Clusters, regions, namespaces: a dashed frame with a tab label round each group. Undeclared group ids still cluster."
      }, {
        name: "center",
        type: "string",
        description: "Id of the node drawn as the centre plate the bars run into."
      }, {
        name: "layout",
        type: "\"auto\" | \"triad\" | \"clusters\" | \"ring\"",
        defaultValue: "\"auto\"",
        description: "triad: three slabs round the centre plate, slots counter-clockwise from the lower right, each with a vertical verdict plate. clusters: each group round its own hub, the groups round the centre. ring: one ring. auto picks triad for three ungrouped nodes, clusters when any node has a group, else ring."
      }, {
        name: "plate",
        type: "{ code?, lines?, title?, result?: { label, tone? } }",
        description: "The file block in the corner (CODE : …, then lines) and the kanji title with its boxed result in the opposite corner."
      }, {
        name: "status",
        type: "\"ok\" | \"warn\" | \"fail\" | \"offline\" | \"idle\"",
        defaultValue: "\"ok\"",
        description: "Per node and per link. ok is mint, warn amber, fail red with breach blocks, offline a dashed outline, idle blue. A change flickers between the old and new fill for a few steps."
      }, {
        name: "verdict",
        type: "\"approve\" | \"reject\" | \"pending\"",
        description: "Per node: 可決 / 否決 / 審議. A vertical plate beside the slab in the triad, a small mark above it elsewhere."
      }, {
        name: "selected / defaultSelected",
        type: "string | null",
        description: "Controlled or initial selected node id. The selected slab takes a light frame and the file block reads it out."
      }, {
        name: "onSelect",
        type: "(node: SystemMapNode | null) => void",
        description: "Click, Enter or Space on a slab. Selecting the selected node again clears it (null)."
      }, {
        name: "compact",
        type: "boolean",
        defaultValue: "false",
        description: "Shorter frame and file block, for a dashboard card."
      }, {
        name: "animate",
        type: "boolean",
        defaultValue: "true",
        description: "Packets step along the live bars (from → to) and status changes flicker. Stepped, never eased; requestAnimationFrame + performance.now(); paused offscreen and in a hidden tab; off under prefers-reduced-motion."
      }, {
        name: "minScale",
        type: "number",
        defaultValue: "0.62",
        description: "Below this many CSS px per drawing unit the map scrolls sideways instead of shrinking, so large graphs stay legible on narrow screens."
      }, {
        name: "systemMapTriad(alert, failed?)",
        type: "(alert: \"standby\" | \"contact\" | \"critical\" | \"berserk\", failed?: string[]) => EvaSystemMapData",
        description: "THALAMUS·1, CORTEX·2, MEDULLA·3 round the TRIAD plate. Critical runs CORTEX·2 amber; berserk fails MEDULLA·3, which rejects. The result plate counts the votes."
      }, {
        name: "systemMapKubernetes(failed?)",
        type: "(failed?: string[] = [\"node-c\"]) => EvaSystemMapData",
        description: "Control plane, four worker nodes, 17 pods, one replication link. A failed worker severs its bars and its pods go offline."
      }, {
        name: "systemMapFleet(failed?, size?)",
        type: "(failed?: string[], size?: { regions?: number; units?: number }) => EvaSystemMapData",
        description: "Ground hub, four regional relays, 20 vehicles; degraded and lost radio links. With size, a generated all-healthy fleet instead: regions 2 to 8 (default 6), units shared among them (default 40)."
      }, {
        name: "useSystemMapCascade(data, opts)",
        type: "{ origin?, duration = 2500, stage = 300 }",
        description: "A failure that spreads link by link from origin (default: the first relay) until everything is down: each node goes amber as the wave arrives, red stage ms later, and its links sever. Returns { data, start, reset, running, done }; pass data to EvaSystemMap. Stepped; reduced motion jumps to the end."
      }, {
        name: "systemMapFail(data, ids)",
        type: "(data: EvaSystemMapData, ids: string[]) => EvaSystemMapData",
        description: "Fails nodes: status \"fail\", a verdict turns \"reject\", and a failed group hub takes the rest of its group offline."
      }],
      examples: [{
        title: "Triad, berserk: the third chamber rejects",
        description: "The triad preset at berserk fails the third node, and its verdict plate flips to reject.",
        code: "<EvaSystemMap {...systemMapTriad(\"berserk\")} />",
        render: () => <div style={{
          width: "100%",
          maxWidth: 720
        }}><aA.EvaSystemMap {...(0, aA.systemMapTriad)("berserk")} animate={false} /></div>
      }, {
        title: "Kubernetes: a worker node down",
        description: "Passing a failed node id severs that worker's bars and takes its pods offline.",
        code: "<EvaSystemMap {...systemMapKubernetes([\"node-c\"])} />",
        render: () => <div style={{
          width: "100%"
        }}><aA.EvaSystemMap {...(0, aA.systemMapKubernetes)(["node-c"])} /></div>
      }, {
        title: "Fleet: vehicles by region, a relay lost",
        description: "Vehicles cluster under regional relays, and failing one relay drops its radio links.",
        code: "<EvaSystemMap {...systemMapFleet([\"relay-east\"])} />",
        render: () => <div style={{
          width: "100%"
        }}><aA.EvaSystemMap {...(0, aA.systemMapFleet)(["relay-east"])} /></div>
      }]
    },
    tabs: {
      usage: `import { Tabs, TabsList, TabsTab, TabsPanel } from "@ui-sdk/react/tabs"

<Tabs defaultValue="tab-1" className="eu-tabs">
  <TabsList className="eu-tablist">
    <TabsTab value="tab-1" className="eu-tab">01 FEED</TabsTab>
  </TabsList>
  <TabsPanel value="tab-1" className="eu-tabpanel">Panel</TabsPanel>
</Tabs>`,
      props: [{
        name: "value",
        type: "string",
        description: "Controlled active tab value."
      }, {
        name: "defaultValue",
        type: "string",
        description: "Initial active tab."
      }, {
        name: "onValueChange",
        type: "(value: string) => void",
        description: "Called when active tab changes."
      }]
    },
    table: {
      usage: `<div className="eu-table-wrap">
  <table className="eu-table">
    <thead>
      <tr><th>CODE</th><th>SECTOR</th><th>STATUS</th></tr>
    </thead>
    <tbody>
      <tr>
        <td className="eu-td-mono">K4-05</td>
        <td>STERNAL BIO-CORE</td>
        <td><span className="eu-badge" data-variant="emergency">CRITICAL</span></td>
      </tr>
    </tbody>
  </table>
</div>`,
      props: [{
        name: "className",
        type: "\"eu-table\"",
        description: "Hairline grid with tabular monospace numbers."
      }, {
        name: "eu-td-mono",
        type: "class",
        description: "Locks numeric cells to tabular-nums."
      }]
    },
    toast: {
      usage: `<div className="eu-toast" data-variant="emergency" role="status">
  <span className="eu-toast-jp">非常事態</span>
  <span className="eu-toast-msg">SYNC EXCEEDS 400%</span>
</div>`,
      props: [{
        name: "data-variant",
        type: "\"amber\" | \"mint\" | \"emergency\"",
        defaultValue: "\"amber\"",
        description: "Border and kanji highlight tone."
      }, {
        name: "role",
        type: "\"status\" | \"alert\"",
        defaultValue: "\"status\"",
        description: "ARIA live announcement role."
      }]
    },
    "toggle-group": {
      usage: `import { ToggleGroup, Toggle } from "@ui-sdk/react/toggle"

<ToggleGroup multiple value={channels} onValueChange={setChannels} className="eu-toggle-group">
  <Toggle value="01" className="eu-toggle">01 AMYGDALA</Toggle>
  <Toggle value="05" className="eu-toggle">05 A10 SYNAPSE</Toggle>
</ToggleGroup>`,
      props: [{
        name: "multiple",
        type: "boolean",
        defaultValue: "false",
        description: "Allow multiple active toggles."
      }, {
        name: "value",
        type: "string[]",
        description: "Controlled pressed values."
      }, {
        name: "onValueChange",
        type: "(value: string[]) => void",
        description: "Called when pressed set changes."
      }]
    },
    tooltip: {
      usage: `import { Tooltip, TooltipTrigger, TooltipContent } from "@ui-sdk/react/tooltip"

<Tooltip>
  <TooltipTrigger className="eu-btn">A.T. FIELD</TooltipTrigger>
  <TooltipContent className="eu-tooltip" sideOffset={8}>
    Octagonal phase barrier.
  </TooltipContent>
</Tooltip>`,
      props: [{
        name: "sideOffset",
        type: "number",
        defaultValue: "8",
        description: "Distance in px from trigger."
      }, {
        name: "delay",
        type: "number",
        defaultValue: "300",
        description: "Hover open delay in ms."
      }]
    }
  };
export { nf as FF_ENTRIES, nj as FF_DOCS };
