"use client";
import { useMemo, useState, type CSSProperties } from "react";
import { useSite } from "../shell/site-shell";
import { CopyButton } from "../doc/parts";
import samplesJson from "../content/typeset-samples.json";
import { newsreaderText } from "./fonts";

type Face = { name: string; v: string; stack: string; imp: string; weight: string[]; h?: [string, string, string, string]; b?: [string, string] };
const F: Record<string, Face> = {
  barlow: { name: "Barlow Condensed", v: "--eva-telop", stack: "sans-serif", imp: "Barlow_Condensed", weight: ["400", "700"], h: ["700", "0.04em", "uppercase", "1"], b: ["500", "0.02em"] },
  newsreader: { name: "Newsreader", v: "--eva-serif", stack: "Georgia, serif", imp: "Newsreader", weight: ["400"], h: ["700", "0", "none", "0.84"], b: ["400", "0"] },
  league: { name: "League Gothic", v: "--eva-display", stack: "sans-serif", imp: "League_Gothic", weight: ["400"], h: ["400", "0.06em", "uppercase", "1"] },
  mincho: { name: "Shippori Mincho", v: "--eva-mincho", stack: "serif", imp: "Shippori_Mincho_B1", weight: ["800"], h: ["800", "0.02em", "none", "0.76"] },
  archivo: { name: "Archivo", v: "--eva-wide", stack: "sans-serif", imp: "Archivo", weight: ["400", "700"], h: ["700", "0", "none", "1"], b: ["400", "0"] },
  courier: { name: "Courier Prime", v: "--eva-type", stack: "monospace", imp: "Courier_Prime", weight: ["400", "700"], b: ["400", "0"] },
  share: { name: "Share Tech Mono", v: "--eva-mono", stack: "monospace", imp: "Share_Tech_Mono", weight: ["400"] },
  geist: { name: "Geist", v: "--eva-geist", stack: "ui-sans-serif, system-ui, sans-serif", imp: "Geist", weight: ["400", "600"], h: ["600", "-0.01em", "none", "1"], b: ["400", "0"] },
  geistMed: { name: "Geist Medium", v: "--eva-geist", stack: "ui-sans-serif, system-ui, sans-serif", imp: "Geist", weight: ["400", "500", "600"], h: ["500", "-0.01em", "none", "1"] },
  geistMono: { name: "Geist Mono", v: "--eva-geist-mono", stack: "ui-monospace, monospace", imp: "Geist_Mono", weight: ["400", "600"], h: ["600", "-0.02em", "none", "1"], b: ["400", "0"] },
};
const OPTIONS = {
  original: {
    heading: ["barlow", "newsreader", "league", "mincho", "archivo"],
    body: ["newsreader", "courier", "barlow", "archivo"],
    mono: ["share", "courier"],
    size: [15, 16, 13, 14],
    scale: [
      ["Display", "League Gothic", "44 / 400", "0.06em"],
      ["Title", "Shippori Mincho", "34 / 800", "0.02em"],
      ["Label", "Barlow Condensed", "12 / 700", "0.08em"],
      ["Body", "$body", "$size / 400", "0"],
      ["Mono", "$mono", "13 / 400", "0"],
      ["Numerals", "League Gothic", "64 / 400", "0.04em"],
    ],
    extra: ["league"],
    numeral: ["var(--eva-display), sans-serif", "400"],
  },
  fui: {
    heading: ["geist", "geistMed", "geistMono", "mincho"],
    body: ["geist", "newsreader", "geistMono"],
    mono: ["geistMono", "share", "courier"],
    size: [14, 15, 16, 13],
    scale: [
      ["Display", "Geist", "40 / 600", "-0.02em"],
      ["Title", "Geist", "28 / 600", "-0.01em"],
      ["Label", "Geist", "11 / 500", "0.05em"],
      ["Body", "$body", "$size / 400", "0"],
      ["Mono", "$mono", "13 / 400", "0"],
      ["Numerals", "Geist Mono", "56 / 600", "-0.02em"],
    ],
    extra: [] as string[],
    numeral: ["var(--eva-geist-mono), ui-monospace, monospace", "600"],
  },
};
const MEASURES = ["70ch", "80ch", "60ch"];
const LEADINGS = [1.65, 1.75, 1.5];
const FLOWS = [1.25, 1.5, 1];
const SAMPLES = (samplesJson as { samples: string[] }).samples;

const cssVar = (f: Face) => `var(${f.v}), ${f.stack}`;
const camel = (imp: string) => imp.replace(/_([A-Za-z])/g, (_, c) => c.toUpperCase()).replace(/^./, (c) => c.toLowerCase()).replace(/B1$/, "");

type State = { m: number; h: number; b: number; mo: number; s: number; l: number; f: number };
const ZERO: State = { m: 0, h: 0, b: 0, mo: 0, s: 0, l: 0, f: 0 };

export function TypesetPlayground() {
  const { theme } = useSite();
  const opt = theme === "original" ? OPTIONS.original : OPTIONS.fui;
  const [st, setSt] = useState<State>(ZERO);
  const [sample, setSample] = useState(0);
  const [lastTheme, setLastTheme] = useState(theme);
  if (lastTheme !== theme) {
    setLastTheme(theme);
    setSt(ZERO);
  }
  const heading = F[opt.heading[st.h % opt.heading.length]];
  const body = F[opt.body[st.b % opt.body.length]];
  const mono = F[opt.mono[st.mo % opt.mono.length]];
  const size = opt.size[st.s % opt.size.length];
  const leading = LEADINGS[st.l % 3];
  const flow = FLOWS[st.f % 3];
  const measure = MEASURES[st.m % 3];
  const cycle = (k: keyof State) => setSt((x) => ({ ...x, [k]: x[k] + 1 }));
  const shuffle = () =>
    setSt({
      m: Math.floor(Math.random() * 3),
      h: Math.floor(Math.random() * opt.heading.length),
      b: Math.floor(Math.random() * opt.body.length),
      mo: Math.floor(Math.random() * opt.mono.length),
      s: Math.floor(Math.random() * opt.size.length),
      l: Math.floor(Math.random() * 3),
      f: Math.floor(Math.random() * 3),
    });

  const css = `.typeset-eva {
  --ts-heading: ${cssVar(heading)};
  --ts-body: ${cssVar(body)};
  --ts-mono: ${cssVar(mono)};
  --ts-size: ${size}px;
  --ts-leading: ${leading};
  --ts-flow: ${flow}em;
  --ts-measure: ${measure};
}`;
  const faces = useMemo(() => {
    const list: Face[] = [];
    for (const f of [heading, body, mono, ...opt.extra.map((k) => F[k])]) if (!list.some((x) => x.imp === f.imp)) list.push(f);
    return list;
  }, [heading, body, mono, opt.extra]);
  const fontsCode = `import { ${faces.map((f) => f.imp).join(", ")} } from "next/font/google";

${faces.map((f) => `const ${camel(f.imp)} = ${f.imp}({ variable: "${f.v}", subsets: ["latin"], weight: [${f.weight.map((w) => `"${w}"`).join(", ")}] });`).join("\n")}`;
  const wrap = `<div className="eu-typeset-article typeset-eva">
  {children}
</div>`;

  const hv = heading.h ?? ["700", "0", "none", "1"];
  const bv = body.b ?? ["400", "0"];
  const vars = {
    "--ts-heading": cssVar(heading),
    "--ts-heading-weight": hv[0],
    "--ts-heading-track": hv[1],
    "--ts-heading-case": hv[2],
    "--ts-heading-x": hv[3],
    "--ts-body": cssVar(body),
    "--ts-body-weight": bv[0],
    "--ts-body-track": bv[1],
    "--ts-mono": cssVar(mono),
    "--ts-numeral": opt.numeral[0],
    "--ts-numeral-weight": opt.numeral[1],
    "--ts-size": `${size}px`,
    "--ts-leading": leading,
    "--ts-flow": `${flow}em`,
    "--ts-measure": measure,
  } as CSSProperties;

  const rows: [string, string, string, keyof State | null][] = [
    ["Measure", measure, "↔", "m"],
    ["Heading font", heading.name, "H", "h"],
    ["Body font", body.name, "Aa", "b"],
    ["Mono font", mono.name, "{}", "mo"],
    ["Size", `${size}px`, "↕", "s"],
    ["Leading", String(leading), "≡", "l"],
    ["Flow", `${flow}em`, "¶", "f"],
  ];
  const sub = (s: string) => s.replace("$body", body.name).replace("$mono", mono.name).replace("$size", String(size));

  return (
    <div className="eu-typeset">
      <aside className="eu-ts-panel eu-ts-controls" aria-label="Typeset controls">
        <div className="eu-ts-head">
          <span>Typeset</span>
          <span>{theme.toUpperCase()}</span>
        </div>
        <div className="eu-ts-rows">
          {rows.map(([label, value, glyph, k]) => (
            <button key={label} type="button" className="eu-ts-row" aria-label={`${label}: ${value}. Press to change.`} onClick={() => k && cycle(k)}>
              <span className="eu-ts-row-text">
                <span className="eu-ts-row-label">{label}</span>
                <span className="eu-ts-row-value">{value}</span>
              </span>
              <span className="eu-ts-glyph" aria-hidden="true">
                {glyph}
              </span>
            </button>
          ))}
          <button type="button" className="eu-ts-row eu-ts-shuffle" aria-label="Shuffle: random combination" onClick={shuffle}>
            <span className="eu-ts-row-text">
              <span className="eu-ts-row-label">Shuffle</span>
              <span className="eu-ts-row-value">Random combo</span>
            </span>
            <span className="eu-ts-glyph" aria-hidden="true">
              ⤮
            </span>
          </button>
        </div>
      </aside>
      <section className="eu-ts-panel eu-ts-stage" aria-label="Specimen">
        <div className="eu-ts-scroll">
          <article className={`eu-ts-article ${newsreaderText.variable}`} style={vars} dangerouslySetInnerHTML={{ __html: SAMPLES[sample] }} />
        </div>
        <div className="eu-ts-switch-wrap">
          <div className="eu-ts-switch" role="group" aria-label="Sample">
            {SAMPLES.map((_, i) => (
              <button
                key={i}
                type="button"
                className="eu-ts-switch-btn"
                aria-label={`Sample 0${i + 1}`}
                aria-pressed={sample === i}
                onClick={() => setSample(i)}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
      </section>
      <aside className="eu-ts-panel eu-ts-setup" aria-label="Use it">
        <div className="eu-ts-head">
          <span>Use it</span>
          <span>3 steps</span>
        </div>
        <div className="eu-ts-setup-body">
          <div className="eu-ts-step">
            <div className="eu-ts-step-head">
              <span>1. Copy the CSS</span>
              <CopyButton text={css} />
            </div>
            <pre className="eu-ts-code">
              <code>{css}</code>
            </pre>
          </div>
          <div className="eu-ts-step">
            <div className="eu-ts-step-head">
              <span>2. Load the faces</span>
              <CopyButton text={fontsCode} />
            </div>
            <pre className="eu-ts-code">
              <code>{fontsCode}</code>
            </pre>
          </div>
          <div className="eu-ts-step">
            <div className="eu-ts-step-head">
              <span>3. Wrap your content</span>
            </div>
            <pre className="eu-ts-code">
              <code>{wrap}</code>
            </pre>
          </div>
          <div className="eu-ts-step">
            <div className="eu-ts-step-head">
              <span>Scale</span>
            </div>
            <table className="eu-ts-scale">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Face</th>
                  <th>Size / wt</th>
                  <th>Track</th>
                </tr>
              </thead>
              <tbody>
                {opt.scale.map((r) => (
                  <tr key={r[0]}>
                    {r.map((c, i) => (
                      <td key={i}>{sub(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </aside>
    </div>
  );
}
