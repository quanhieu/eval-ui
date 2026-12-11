import type { Metadata } from "next";
import Link from "next/link";
import { EvaShell } from "@/registry/evangelion/shell";
import "@/registry/local/evangelion-typeset.css";

export const metadata: Metadata = { title: "Typeset · EVA-UI registry" };

export default function Page() {
  return (
    <EvaShell theme="original">
      <main style={{ minHeight: "100vh", padding: "48px 24px", display: "grid", justifyContent: "center" }}>
        <article className="eu-typeset-article typeset-eva">
          <p className="eu-ts-eyebrow">Unit KESTREL-04 / Sector 07 · <Link href="/">← registry</Link></p>
          <h1>Synchronization log, first descent</h1>
          <p className="eu-ts-jp">同調試験記録</p>
          <p>
            The pilot reached a sync ratio of 41.8 percent before the umbilical cable reported a drop in load.
            The run was held, not aborted.
          </p>
          <h2>Entry conditions</h2>
          <p>
            Telemetry was nominal at launch. Set <code>bus.lock = true</code> before the cage releases, or the first
            frame will arrive out of order.
          </p>
          <pre><code>kestrel.sync({"{"} target: 0.418, hold: 90 {"}"})</code></pre>
          <h3>What changed</h3>
          <ul>
            <li>Entry plug pressure held at 1.02 bar</li>
            <li>Neural link latency fell below 12 ms</li>
            <li>Core temperature rose 3 degrees in the last minute</li>
          </ul>
          <ol>
            <li>Seal the plug and confirm the cage is locked.</li>
            <li>Raise power in 5 percent steps.</li>
            <li>Log the ratio at every step, then release.</li>
          </ol>
          <blockquote>A number that rises on its own is not a result. It is a question.</blockquote>
          <div className="eu-ts-figure"><b>41.8</b><span>SYNC RATIO %</span></div>
          <table>
            <thead><tr><th>Channel</th><th>Value</th><th>Unit</th></tr></thead>
            <tbody>
              <tr><td>SYNC</td><td>41.8</td><td>%</td></tr>
              <tr><td>POWER</td><td>240</td><td>s</td></tr>
              <tr><td>LATENCY</td><td>11.6</td><td>ms</td></tr>
            </tbody>
          </table>
          <hr />
          <p>The second descent is scheduled for the next shift. Until then the cage stays sealed and the log stays open.</p>
        </article>
      </main>
    </EvaShell>
  );
}
