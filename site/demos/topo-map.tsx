"use client";
import { useMemo, useState, type FormEvent } from "react";
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import { Toggle } from "@ui-sdk/react/toggle";
import {
  EvaTopoMap,
  type EvaTopoLayer,
  type EvaTopoMarker,
  type EvaTopoZone,
  type TopoSurface,
  type TopoTone,
} from "@/registry/evangelion/topo-map";
import { Seg } from "./kit";
import "./topo-map.css";

/* ---- playground ------------------------------------------------------------ */

type Region = "himalayas" | "tokyo3" | "hakone" | "fuji" | "flat";
type Geo = { lat: number; lng: number; km: number };
type Pt = [number, number];

const zone = (id: string, label: string, tone: TopoTone, points: Pt[]): EvaTopoZone => ({ id, label, tone, points });
const mk = (id: string, label: string, tone: TopoTone, x: number, z: number, altitude: number): EvaTopoMarker => ({
  id,
  label,
  tone,
  x,
  z,
  altitude,
});

interface RegionSpec {
  jp: string;
  title: string;
  geo?: Geo;
  markers: EvaTopoMarker[];
  zones: EvaTopoZone[];
}

const REGIONS: Record<Region, RegionSpec> = {
  himalayas: {
    jp: "地形図",
    title: "HIMALAYAS · KHUMBU",
    geo: { lat: 27.9881, lng: 86.925, km: 14 },
    markers: [
      { id: "everest", label: "MT. EVEREST", lat: 27.9881, lng: 86.925, altitude: 180, tone: "mint" },
      mk("lhotse", "LHOTSE", "amber", 0.06, 0.21, 140),
      mk("base", "BASE CAMP", "blue", -0.51, -0.12, 90),
    ],
    zones: [
      zone("ridge", "SUMMIT RIDGE", "red", [[-0.19, -0.53], [0.01, -0.62], [0.54, -0.6], [0.79, -0.39], [0.61, 0.02], [0.21, 0.11], [-0.13, -0.03]]),
      zone("glacier", "KHUMBU GLACIER", "blue", [[-0.79, -0.47], [-0.39, -0.46], [-0.22, -0.23], [-0.29, 0.11], [-0.18, 0.54], [-0.7, 0.62], [-0.75, -0.03]]),
      zone("approach", "SOUTH APPROACH", "yellow", [[-0.18, 0.35], [-0.03, 0.16], [0.51, 0.11], [0.75, 0.42], [0.59, 0.62], [-0.13, 0.62]]),
    ],
  },
  tokyo3: {
    jp: "第三新東京市",
    title: "TOKYO-3",
    markers: [
      mk("dogma", "CENTRAL DOGMA", "mint", 0.02, 0.04, 120),
      mk("futago", "MT. FUTAGO", "amber", 0.6, -0.22, 120),
      mk("lake", "LAKE BASIN", "blue", -0.5, 0.4, 80),
    ],
    zones: [
      zone("rim", "NORTH RIM DEFENSE", "red", [[-0.58, -0.62], [0.61, -0.62], [0.57, -0.34], [0.14, -0.41], [-0.22, -0.38], [-0.43, -0.21]]),
      zone("basin", "WEST BASIN", "blue", [[-0.79, -0.08], [-0.43, -0.15], [-0.2, 0.21], [-0.17, 0.62], [-0.74, 0.62], [-0.81, 0.21]]),
      zone("battery", "EAST BATTERY", "yellow", [[0.28, -0.22], [0.89, -0.39], [0.89, 0.62], [0.18, 0.62], [0.23, 0.21]]),
    ],
  },
  hakone: {
    jp: "箱根",
    title: "HAKONE",
    geo: { lat: 35.2324, lng: 139.0246, km: 9 },
    markers: [mk("owakudani", "OWAKUDANI", "mint", -0.04, -0.13, 90), mk("ashi", "LAKE ASHI", "amber", -0.23, 0.35, 60)],
    zones: [
      zone("caldera", "NORTH CALDERA", "red", [[-0.4, -0.62], [0.43, -0.6], [0.5, -0.31], [0.14, -0.17], [-0.26, -0.29]]),
      zone("ashi", "LAKE ASHI BASIN", "blue", [[-0.69, -0.21], [-0.26, -0.15], [-0.05, 0.21], [-0.19, 0.62], [-0.55, 0.62], [-0.74, 0.16]]),
      zone("flank", "EAST FLANK", "yellow", [[0.12, -0.12], [0.69, -0.24], [0.76, 0.35], [0.31, 0.53], [0.05, 0.26]]),
    ],
  },
  fuji: {
    jp: "富士山",
    title: "MOUNT FUJI",
    geo: { lat: 35.3606, lng: 138.7274, km: 12 },
    markers: [mk("kengamine", "KENGAMINE PEAK", "amber", 0, 0, 160), mk("hoei", "HOEI CRATER", "red", 0.11, 0.16, 120)],
    zones: [
      zone("crater", "CRATER SECTOR", "red", [[-0.22, -0.3], [0.21, -0.34], [0.34, 0.01], [0.09, 0.27], [-0.25, 0.18], [-0.26, -0.11]]),
      zone("yoshida", "YOSHIDA APPROACH", "blue", [[-0.63, -0.61], [0.25, -0.61], [0.29, -0.43], [-0.27, -0.34], [-0.64, -0.47]]),
      zone("subashiri", "SUBASHIRI FLANK", "yellow", [[0.36, 0.06], [0.8, -0.05], [0.75, 0.56], [0.23, 0.59], [0.18, 0.32]]),
    ],
  },
  flat: {
    jp: "基準平面",
    title: "FLAT PLANE",
    markers: [
      mk("ne04", "NODE NE-04", "mint", 0.42, -0.36, 14),
      mk("k402", "RELAY K4-02", "amber", -0.46, -0.18, 10),
      mk("s07", "PYLON S-07", "blue", 0.34, 0.44, 12),
    ],
    zones: [
      zone("alpha", "BAY ALPHA", "red", [[-0.68, -0.61], [0.09, -0.61], [0.09, -0.29], [-0.3, -0.29], [-0.3, 0.06], [-0.68, 0.06]]),
      zone("corridor", "CORRIDOR B", "blue", [[0.18, -0.55], [0.7, -0.55], [0.7, 0.14], [0.32, 0.14], [0.18, -0.16]]),
      zone("staging", "STAGING DECK", "yellow", [[-0.42, 0.21], [0.46, 0.21], [0.61, 0.62], [-0.27, 0.62]]),
    ],
  },
};

const LAYERS: Record<"heatmap" | "contours" | "grid", EvaTopoLayer> = {
  heatmap: { id: "heatmap", kind: "heatmap", label: "ELEVATION DENSITY", tone: "amber" },
  contours: { id: "contours", kind: "contours", label: "CONTOUR OVERLAY", tone: "blue" },
  grid: { id: "grid", kind: "grid", label: "COORDINATE GRID", tone: "mint" },
};

const SPIKE = [{ id: "signal", x: 0, z: 0, amplitude: 1.35, gauge: true }];

const tokyoSurface = (seed: number, km: number): TopoSurface => ({
  type: "custom",
  seed,
  radiusKm: km,
  range: [0, 1850],
  roughness: 0.5,
  features: [
    { kind: "caldera", x: 0, z: 0.02, height: 820, radius: 0.42 },
    { kind: "peak", x: 0.6, z: -0.22, height: 1500, radius: 0.32 },
    { kind: "basin", x: -0.5, z: 0.4, height: 520, radius: 0.34 },
    { kind: "ridge", x: 0.05, z: -0.55, height: 1100, radius: 0.36, angle: 90 },
  ],
});

const deg = (v: number, pos: string, neg: string) => `${(Math.round(Math.abs(v) * 100) / 100).toFixed(2)}°${v < 0 ? neg : pos}`;
const geoSub = (g: Geo) => `${deg(g.lat, "N", "S")} ${deg(g.lng, "E", "W")} · ${g.km}KM RADIUS`;
const sameGeo = (a?: Geo, b?: Geo) => !!a && !!b && a.lat === b.lat && a.lng === b.lng && a.km === b.km;

function DeckToggle({ pressed, onChange, tone, children }: { pressed: boolean; onChange: (v: boolean) => void; tone?: string; children: string }) {
  return (
    <Toggle pressed={pressed} onPressedChange={(p: boolean) => onChange(p)} className="eu-toggle" data-tone={tone}>
      {children}
    </Toggle>
  );
}

export function Playground() {
  const [region, setRegion] = useState<Region>("himalayas");
  const [geo, setGeo] = useState<Geo>(REGIONS.himalayas.geo!);
  const [form, setForm] = useState({ lat: "27.9881", lng: "86.9250", km: "14" });
  const [seed, setSeed] = useState(3);
  const [tkm, setTkm] = useState(10);
  const [step, setStep] = useState(44);
  const [range, setRange] = useState<[number, number] | null>(null);
  const [spike, setSpike] = useState(false);
  const [zones, setZones] = useState(false);
  const [markers, setMarkers] = useState(true);
  const [labels, setLabels] = useState(false);
  const [layerOn, setLayerOn] = useState({ heatmap: false, contours: false, grid: false });

  const spec = REGIONS[region];
  const custom = !!spec.geo && !sameGeo(spec.geo, geo);

  const surface = useMemo<TopoSurface>(() => {
    if (region === "flat") return "flat";
    if (region === "tokyo3") return tokyoSurface(seed, tkm);
    return { type: "geo", lat: geo.lat, lng: geo.lng, radiusKm: geo.km };
  }, [region, seed, tkm, geo]);

  const pickRegion = (r: Region) => {
    setRegion(r);
    setRange(null);
    const g = REGIONS[r].geo;
    if (g) {
      setGeo(g);
      setForm({ lat: g.lat.toFixed(4), lng: g.lng.toFixed(4), km: String(g.km) });
    }
  };

  const load = (e: FormEvent) => {
    e.preventDefault();
    const lat = Number(form.lat);
    const lng = Number(form.lng);
    const km = Math.min(250, Math.max(1, Number(form.km)));
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || !Number.isFinite(km)) return;
    setRange(null);
    setGeo({ lat, lng, km });
  };

  const levels = Math.round(44 - 0.36 * step);
  const stepLabel =
    region === "flat" ? `${levels} LVL` : range ? `${Math.max(10, Math.round((range[1] - range[0]) / levels / 10) * 10)}M` : "—";

  const subtitle = region === "flat" ? "0M ELEVATION" : region === "tokyo3" ? `SEED #${seed} · ${tkm}KM RADIUS` : geoSub(geo);
  const layers = (Object.keys(LAYERS) as (keyof typeof LAYERS)[]).filter((k) => layerOn[k]).map((k) => LAYERS[k]);

  return (
    <div style={{ width: "100%" }}>
      <EvaTopoMap
        surface={surface}
        contourLevels={levels}
        markers={custom ? [] : spec.markers}
        showMarkers={markers}
        zones={custom ? [] : spec.zones}
        showZones={zones}
        showLabels={labels}
        spikes={spike ? SPIKE : []}
        layers={layers}
        onSurfaceLoad={(m) => setRange([m.min, m.max])}
        header={{
          title: custom ? "CUSTOM SITE" : spec.title,
          jp: spec.jp,
          subtitle,
          badge: spike ? "SIGNAL SPIKE" : undefined,
          badgeTone: "red",
        }}
        height={520}
      />
      <div className="eu-tm-deck" role="group" aria-label="Topographic map controls">
        <div className="eu-tm-deck-row">
          <div className="eu-tm-deck-group">
            <span className="eu-tm-deck-label">REGION</span>
            <Seg
              label="Terrain region"
              value={region}
              onChange={pickRegion}
              options={[
                { value: "himalayas", label: "HIMALAYAS" },
                { value: "tokyo3", label: "TOKYO-3" },
                { value: "hakone", label: "HAKONE" },
                { value: "fuji", label: "MT. FUJI" },
                { value: "flat", label: "FLAT" },
              ]}
            />
          </div>
          <div className="eu-tm-deck-group eu-tm-deck-group--right eu-tm-deck-step">
            <span className="eu-tm-deck-label">STEP</span>
            <Slider
              value={step}
              onValueChange={(v: number | number[]) => setStep(Array.isArray(v) ? v[0] : v)}
              min={0}
              max={100}
              step={1}
              className="eu-slider"
              aria-label="Contour step interval"
            >
              <SliderControl className="eu-slider-ctrl">
                <SliderTrack className="eu-slider-track">
                  <SliderIndicator className="eu-slider-fill" />
                  <SliderThumb className="eu-slider-thumb" />
                </SliderTrack>
              </SliderControl>
            </Slider>
            <span className="eu-tm-deck-val">{stepLabel}</span>
          </div>
        </div>
        <div className="eu-tm-deck-row">
          <div className="eu-tm-deck-group">
            <span className="eu-tm-deck-label">OVERLAYS</span>
            <div className="eu-tm-deck-toggles">
              <DeckToggle pressed={spike} onChange={setSpike} tone="red">SPIKE</DeckToggle>
              <DeckToggle pressed={zones} onChange={setZones}>ZONES</DeckToggle>
              <DeckToggle pressed={markers} onChange={setMarkers}>MARKERS</DeckToggle>
              <DeckToggle pressed={labels} onChange={setLabels}>LABELS</DeckToggle>
            </div>
          </div>
          <div className="eu-tm-deck-group eu-tm-deck-group--right">
            <span className="eu-tm-deck-label">LAYERS</span>
            <div className="eu-tm-deck-toggles">
              <DeckToggle pressed={layerOn.heatmap} onChange={(v) => setLayerOn((s) => ({ ...s, heatmap: v }))}>HEATMAP</DeckToggle>
              <DeckToggle pressed={layerOn.contours} onChange={(v) => setLayerOn((s) => ({ ...s, contours: v }))}>CONTOURS</DeckToggle>
              <DeckToggle pressed={layerOn.grid} onChange={(v) => setLayerOn((s) => ({ ...s, grid: v }))}>GRID</DeckToggle>
            </div>
          </div>
        </div>
        <div className="eu-tm-deck-row">
          {region === "tokyo3" ? (
            <div className="eu-tm-deck-group">
              <span className="eu-tm-deck-label">TERRAIN</span>
              <div className="eu-tm-deck-coords">
                <label className="eu-tm-deck-field">
                  <span>SEED</span>
                  <input
                    type="number"
                    min={1}
                    max={999}
                    step={1}
                    className="eu-input"
                    aria-label="Terrain seed"
                    value={seed}
                    onChange={(e) => {
                      const v = Math.round(Number(e.target.value));
                      if (v >= 1 && v <= 999) setSeed(v);
                    }}
                    style={{ width: 64 }}
                  />
                </label>
                <label className="eu-tm-deck-field">
                  <span>KM</span>
                  <input
                    type="number"
                    min={2}
                    max={80}
                    step={1}
                    className="eu-input"
                    aria-label="Terrain radius in kilometers"
                    value={tkm}
                    onChange={(e) => {
                      const v = Math.round(Number(e.target.value));
                      if (v >= 2 && v <= 80) setTkm(v);
                    }}
                    style={{ width: 48 }}
                  />
                </label>
                <button type="button" className="eu-btn" onClick={() => setSeed(1 + Math.floor(Math.random() * 999))}>
                  NEW SEED
                </button>
              </div>
            </div>
          ) : (
            <div className="eu-tm-deck-group">
              <span className="eu-tm-deck-label">COORDS</span>
              <form className="eu-tm-deck-coords" onSubmit={load}>
                <label className="eu-tm-deck-field">
                  <span>LAT</span>
                  <input
                    type="number"
                    step="any"
                    className="eu-input"
                    aria-label="Latitude"
                    value={form.lat}
                    onChange={(e) => setForm((f) => ({ ...f, lat: e.target.value }))}
                    style={{ width: 82 }}
                  />
                </label>
                <label className="eu-tm-deck-field">
                  <span>LNG</span>
                  <input
                    type="number"
                    step="any"
                    className="eu-input"
                    aria-label="Longitude"
                    value={form.lng}
                    onChange={(e) => setForm((f) => ({ ...f, lng: e.target.value }))}
                    style={{ width: 86 }}
                  />
                </label>
                <label className="eu-tm-deck-field">
                  <span>KM</span>
                  <input
                    type="number"
                    step="any"
                    min={1}
                    max={250}
                    className="eu-input"
                    aria-label="Radius in kilometers"
                    value={form.km}
                    onChange={(e) => setForm((f) => ({ ...f, km: e.target.value }))}
                    style={{ width: 48 }}
                  />
                </label>
                <button type="submit" className="eu-btn">
                  LOAD
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---- examples -------------------------------------------------------------- */

const stackedSurface: TopoSurface = {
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
};
const stackedLayers: EvaTopoLayer[] = [
  { id: "thermal", kind: "heatmap", label: "L2 · THERMAL FIELD", tone: "amber" },
  { id: "grid", kind: "grid", label: "L3 · SECTOR INDEX", tilt: 18 },
];

/** 24×24 inter-region latency, ms: a hot spot near US-EAST-1 and a second rise round EU-WEST-1 */
const latencyMatrix: number[][] = Array.from({ length: 24 }, (_, r) =>
  Array.from({ length: 24 }, (_, c) => {
    const x = (c / 23) * 2 - 1;
    const z = (r / 23) * 2 - 1;
    const d1 = (x - 0.28) ** 2 + (z + 0.24) ** 2;
    const d2 = (x + 0.42) ** 2 + (z - 0.32) ** 2;
    const ripple = 8 * Math.sin(x * 7.3 + z * 3.1) * Math.cos(z * 5.7 - x * 2.2);
    return Math.round(40 + 230 * Math.exp(-d1 / 0.22) + 120 * Math.exp(-d2 / 0.1) + ripple);
  }),
);
const latencyMarkers: EvaTopoMarker[] = [
  { id: "use1", label: "US-EAST-1", x: 0.28, z: -0.24, altitude: 40, tone: "red" },
  { id: "euw1", label: "EU-WEST-1", x: -0.42, z: 0.32, altitude: 30, tone: "amber" },
];
const latencySurface: TopoSurface = { type: "custom", data: latencyMatrix, range: [0, 420] };
const latencySpikes = [{ x: 0.28, z: -0.24, amplitude: 1.25, gauge: true }];

function MatrixAndSpike() {
  const [active, setActive] = useState(true);
  return (
    <div style={{ width: "100%" }}>
      <EvaTopoMap
        surface={latencySurface}
        unit="MS"
        step={20}
        spikes={active ? latencySpikes : []}
        markers={latencyMarkers}
        header={{
          title: "CLUSTER LATENCY",
          subtitle: "24×24 MATRIX · 20MS STEP",
          badge: active ? "P99 SPIKE" : undefined,
          badgeTone: "red",
        }}
        height={420}
      />
      <div className="eu-tm-deck">
        <div className="eu-tm-deck-row">
          <div className="eu-tm-deck-group">
            <span className="eu-tm-deck-label">SPIKE</span>
            <DeckToggle pressed={active} onChange={setActive} tone="red">ACTIVE</DeckToggle>
          </div>
        </div>
      </div>
    </div>
  );
}

const flatMarkers: EvaTopoMarker[] = [
  { id: "ne", label: "SECTOR NE", x: 0.44, z: -0.34, altitude: 12, tone: "red", shape: "diamond" },
  { id: "gw", label: "GATE WEST", x: -0.52, z: -0.44, altitude: 6, tone: "mint" },
];

export const examples = {
  "stacked-layers": () => (
    <EvaTopoMap
      surface={stackedSurface}
      defaultView="stack"
      layers={stackedLayers}
      header={{ title: "LAYER STACK", subtitle: "PROCEDURAL TERRAIN · 12KM RADIUS", badge: "3 LAYERS", badgeTone: "amber" }}
      height={460}
    />
  ),
  "2d-matrix-and-spike": () => <MatrixAndSpike />,
  "flat-surface": () => (
    <EvaTopoMap surface="flat" elevationRange={[0, 40]} markers={flatMarkers} header={false} height={380} />
  ),
};

/** named parts the reference docs module loads lazily */
export const FF = {
  TopoMapDemo: Playground,
  StackedLayersExample: examples["stacked-layers"],
  LatencySurfaceExample: examples["2d-matrix-and-spike"],
  FlatDatumExample: examples["flat-surface"],
};
