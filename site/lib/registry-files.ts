import "server-only";
import fs from "node:fs";
import path from "node:path";

type RegFile = { path: string; target?: string; content: string; type: string };
type RegItem = { name: string; dependencies?: string[]; devDependencies?: string[]; registryDependencies?: string[]; files: RegFile[] };

const root = process.cwd();
export function readItem(name: string): RegItem | null {
  const p = path.join(root, "public", "r", `${name}.json`);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, "utf8"));
}
export const targetOf = (f: RegFile) =>
  (f.target ?? f.path).replace(/^@components\//, "components/").replace(/^registry\//, "components/");

/** Base files listed in Installation → Manual, read from the shipped eva-ui item. */
export function baseFiles() {
  const it = readItem("eva-ui");
  return (it?.files ?? []).map((f) => ({ name: targetOf(f).replace(/^components\/evangelion\//, ""), code: f.content }));
}
