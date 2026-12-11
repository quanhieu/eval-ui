"""Compare this registry with the live upstream registry on ff.bio.

Read-only: downloads every upstream item JSON (following registryDependencies
from eva-all and eva-post, plus every eva-* item already in registry.json) into
a temporary folder and reports what differs from registry/. It never writes to
registry/; apply changes by hand after review (see docs/updating.md).

Usage:  python3 -I scripts/check-upstream.py [--save DIR]
  --save DIR   keep the downloaded upstream JSON in DIR for review

Exit code: 0 = identical, 1 = upstream differs, 2 = download error.
"""
import json, os, sys, tempfile, urllib.request

BASE = "https://www.ff.bio/r/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "eva-registry-check"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

def local_path(target):
    t = target.lstrip("@")
    if t.startswith("components/evangelion/"):
        return os.path.join(ROOT, "registry", "evangelion", t[len("components/evangelion/"):])
    return os.path.join(ROOT, "registry", t)

def main():
    save = None
    if "--save" in sys.argv:
        save = sys.argv[sys.argv.index("--save") + 1]
        os.makedirs(save, exist_ok=True)
    reg = json.load(open(os.path.join(ROOT, "registry.json")))
    local_items = {i["name"]: i for i in reg["items"]}
    local_extra = {i["name"] for i in json.load(open(os.path.join(ROOT, "registry", "local", "items.json")))}
    queue = [BASE + n + ".json" for n in ["eva-all", "eva-post"] + sorted(set(local_items) - local_extra)]
    seen, upstream, missing = set(), {}, []
    while queue:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        try:
            raw = fetch(url)
        except Exception as e:  # 404 = removed upstream
            missing.append((os.path.basename(url)[:-5], str(e)))
            continue
        d = json.loads(raw)
        upstream[d["name"]] = d
        if save:
            open(os.path.join(save, d["name"] + ".json"), "wb").write(raw)
        queue += [r for r in d.get("registryDependencies", []) if r.startswith("http")]

    changes = []
    for name, d in sorted(upstream.items()):
        if name not in local_items:
            changes.append(f"NEW ITEM upstream: {name} (deps: {', '.join(d.get('dependencies', [])) or '-'})")
            continue
        li = local_items[name]
        for k in ("dependencies", "devDependencies"):
            if sorted(d.get(k) or []) != sorted(li.get(k) or []):
                changes.append(f"{name}: {k} {li.get(k) or []} -> {d.get(k) or []}")
        up_regdeps = sorted("@eva/" + r[len(BASE) + 4:-5] for r in d.get("registryDependencies", []))
        if up_regdeps != sorted(li.get("registryDependencies", [])):
            changes.append(f"{name}: registryDependencies {sorted(li.get('registryDependencies', []))} -> {up_regdeps}")
        local_targets = {f.get("target") or f["path"] for f in li.get("files", [])}
        for f in d.get("files", []):
            t = f.get("target") or f["path"]
            p = local_path(t)
            if t not in local_targets or not os.path.exists(p):
                changes.append(f"{name}: NEW FILE {t}")
            elif open(p, encoding="utf-8").read() != f.get("content", ""):
                changes.append(f"{name}: CHANGED {t}")
        for t in local_targets - {f.get("target") or f["path"] for f in d.get("files", [])}:
            changes.append(f"{name}: FILE REMOVED upstream {t}")
    for name, err in missing:
        if name in local_items:
            changes.append(f"{name}: not available upstream ({err})")

    print(f"Checked {len(upstream)} upstream items against {len(local_items)} local items.")
    if not changes:
        print("Identical: registry/ matches upstream.")
        return 0
    print("Upstream differs:")
    for c in changes:
        print("  - " + c)
    print("\nNothing was changed locally. See docs/updating.md before applying anything.")
    return 1

if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as e:
        print("error:", e)
        sys.exit(2)
