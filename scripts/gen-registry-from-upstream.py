"""Build registry.json from the upstream snapshot in review/registry-raw.
Keeps every item's name, type, title, description, dependencies, docs and file
targets as upstream had them; file contents are read from registry/ at build
time by `shadcn build`, and links to ff.bio become @eva/<name> references."""
import json, os, sys
root = sys.argv[1]
raw = os.path.join(root, "review", "registry-raw")
UP = "https://www.ff.bio/r/eva-"
def local_path(target):
    t = target.lstrip("@")
    if t.startswith("components/evangelion/"):
        return "registry/evangelion/" + t[len("components/evangelion/"):]
    return "registry/" + t
items = []
for fn in sorted(os.listdir(raw)):
    d = json.load(open(os.path.join(raw, fn)))
    it = {k: d[k] for k in ("name", "type", "title", "description") if k in d}
    for k in ("dependencies", "devDependencies"):
        if d.get(k): it[k] = d[k]
    rd = []
    for r in d.get("registryDependencies", []):
        if r.startswith(UP): rd.append("@eva/" + r[len(UP):-5])
        else: raise SystemExit(f"unexpected registry dependency {r} in {fn}")
    if rd: it["registryDependencies"] = rd
    files = []
    for f in d.get("files", []):
        p = local_path(f.get("target") or f["path"])
        if not os.path.exists(os.path.join(root, p)): raise SystemExit(f"missing {p}")
        e = {"path": p, "type": f["type"]}
        if f.get("target"): e["target"] = f["target"]
        files.append(e)
    it["files"] = files
    if d.get("docs"): it["docs"] = d["docs"]
    items.append(it)
extra = os.path.join(root, "registry", "local", "items.json")
if os.path.exists(extra):
    items += json.load(open(extra))
reg = {"$schema": "https://ui.shadcn.com/schema/registry.json", "name": "eva", "homepage": "https://www.ff.bio/ui/evangelion", "items": items}
json.dump(reg, open(os.path.join(root, "registry.json"), "w"), indent=2, ensure_ascii=False)
print(len(items), "items")
