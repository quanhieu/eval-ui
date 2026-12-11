"""Generate docs/components.md from registry.json and the usage examples in
review/usage/ (taken from the upstream docs pages).

Usage: python3 -I scripts/gen-components-doc.py ."""
import json, os, sys
root = sys.argv[1]
reg = json.load(open(os.path.join(root, "registry.json")))
usage_dir = os.path.join(root, "review", "usage")
out = ["# Components", "",
       "Danh sách mọi item trong registry, kèm lệnh cài, npm package nó kéo theo, file nó ghi vào dự án và ví dụ dùng.",
       "Ví dụ lấy từ trang docs gốc trên ff.bio (lưu trong `review/usage/`).",
       "", "> Tạo tự động bởi `pnpm docs:components`. Đừng sửa tay.", ""]
out.append("| Lệnh cài | Tên | npm dependency |")
out.append("|---|---|---|")
for it in reg["items"]:
    short = it["name"].removeprefix("eva-")
    deps = ", ".join(d.rsplit("@", 1)[0] if d.count("@") > 1 or not d.startswith("@") else d for d in it.get("dependencies", [])) or "—"
    out.append(f"| [`@eva/{short}`](#eva-{short}) | {it.get('title', '')} | {deps} |")
out.append("")
for it in reg["items"]:
    short = it["name"].removeprefix("eva-")
    out += [f"## @eva/{short}", "", it.get("description", ""), "",
            "```bash", f"pnpm dlx shadcn@latest add @eva/{short}", "```", ""]
    meta = []
    if it.get("dependencies"): meta.append("- **npm:** " + ", ".join(f"`{d}`" for d in it["dependencies"]))
    if it.get("devDependencies"): meta.append("- **npm (dev):** " + ", ".join(f"`{d}`" for d in it["devDependencies"]))
    if it.get("registryDependencies"): meta.append("- **Kéo theo item:** " + ", ".join(f"`{d}`" for d in it["registryDependencies"]))
    files = [f.get("target", f["path"]).lstrip("@") for f in it.get("files", [])]
    meta.append("- **File ghi vào dự án:** " + (", ".join(f"`{f}`" for f in files) if files else "không có (chỉ là markup dùng class CSS của `@eva/ui`)"))
    if it.get("docs"): meta.append(f"- **Ghi chú:** {it['docs']}")
    out += meta + [""]
    u = os.path.join(usage_dir, short + ".md")
    if os.path.exists(u):
        code = open(u).read().strip()
        out += ["Ví dụ:", "", "```tsx", code.replace("\n\n-----\n\n", "\n\n// ---\n\n"), "```", ""]
open(os.path.join(root, "docs", "components.md"), "w").write("\n".join(out) + "\n")
print("docs/components.md:", len(reg["items"]), "items")
