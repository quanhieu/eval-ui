"""Apply an upstream snapshot saved by `check-upstream.py --save DIR`.

Run this only after you have reviewed the saved JSON. It:
  1. copies DIR/*.json into review/registry-raw/ (replacing the old snapshot),
  2. writes every file's content into registry/ (registry/evangelion/... etc.),
  3. rewrites review/SHA256SUMS.
Then run `pnpm registry:generate && pnpm registry:build && pnpm docs:components`,
review `git diff`, commit and tag. Nothing is committed for you.

Usage: python3 -I scripts/apply-upstream.py DIR
"""
import hashlib, json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def local_path(target):
    t = target.lstrip("@")
    if t.startswith("components/evangelion/"):
        return os.path.join(ROOT, "registry", "evangelion", t[len("components/evangelion/"):])
    return os.path.join(ROOT, "registry", t)

def write_sums():
    lines = []
    for base in ("registry", os.path.join("review", "registry-raw")):
        for dirpath, _, files in os.walk(os.path.join(ROOT, base)):
            for f in sorted(files):
                p = os.path.join(dirpath, f)
                rel = os.path.relpath(p, ROOT)
                lines.append(f"{hashlib.sha256(open(p, 'rb').read()).hexdigest()}  {rel}")
    open(os.path.join(ROOT, "review", "SHA256SUMS"), "w").write("\n".join(sorted(lines, key=lambda l: l[66:])) + "\n")

def main():
    if len(sys.argv) < 2:
        print(__doc__); return 2
    src = sys.argv[1]
    raw = os.path.join(ROOT, "review", "registry-raw")
    files = sorted(f for f in os.listdir(src) if f.endswith(".json"))
    if not files:
        print("no JSON in", src); return 2
    shutil.rmtree(raw); os.makedirs(raw)
    written = 0
    for fn in files:
        shutil.copy(os.path.join(src, fn), os.path.join(raw, fn))
        d = json.load(open(os.path.join(src, fn)))
        for f in d.get("files", []):
            p = local_path(f.get("target") or f["path"])
            os.makedirs(os.path.dirname(p), exist_ok=True)
            open(p, "w", encoding="utf-8").write(f.get("content", ""))
            written += 1
    write_sums()
    print(f"{len(files)} items, {written} files written. Now: pnpm registry:generate && pnpm registry:build && pnpm docs:components, then review git diff.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
