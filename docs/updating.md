# Cập nhật từ upstream (ff.bio)

Registry này là bản **đóng băng** của EVA-UI. ff.bio có thể đổi mã bất cứ lúc nào, không có số phiên bản: ngay trong ngày tạo repo đã thấy `eva-all` thêm `eva-topo-map`, còn `shell.tsx`, `theme.tsx`, `post/*` bị sửa. Quy trình dưới đây giúp bạn **quyết định** khi nào lấy thay đổi về, thay vì nhận ngầm.

## 1. Kiểm tra (chỉ đọc)

```bash
pnpm upstream:check
```

Script tải registry hiện tại trên ff.bio vào thư mục tạm, so với `registry/` và in ra:
- item mới
- file mới, file bị sửa, file bị xoá
- dependency hoặc registry dependency đổi

Script **không ghi** gì vào repo. Mã thoát: `0` = giống hệt, `1` = có khác, `2` = lỗi tải.

## 2. Lưu bản upstream để review

```bash
python3 -I scripts/check-upstream.py --save /tmp/eva-upstream
```

Đọc các file JSON trong `/tmp/eva-upstream/`, đặc biệt:
- npm dependency mới: ai phát hành? có script cài đặt không?
- mã gọi mạng (`fetch`, `XMLHttpRequest`, `WebSocket`, `new Image().src`, URL `http`)
- `eval`, `new Function`, đọc cookie hay `localStorage`, đoạn mã bị làm rối

## 3. Áp dụng (sau khi đã review)

```bash
pnpm upstream:apply /tmp/eva-upstream    # ghi review/registry-raw/, registry/, review/SHA256SUMS
pnpm registry:generate                   # sinh lại registry.json (gộp cả registry/local/items.json)
pnpm registry:build                      # sinh lại public/r/
pnpm docs:components                     # sinh lại docs/components.md
git diff                                 # xem lại toàn bộ thay đổi
```

Nếu đã tự sửa file nào trong `registry/evangelion/`, bước apply sẽ ghi đè. Dùng `git diff` hoặc `git add -p` để giữ lại phần sửa của bạn.

## 4. Kiểm tra và phát hành

```bash
pnpm build                # app vẫn build được (trang /demo dùng trực tiếp registry/evangelion)
pnpm audit
git commit -am "Update EVA-UI from upstream YYYY-MM-DD"
git tag vYYYY.MM.DD
```

Các dự án đang ghim tag cũ không bị ảnh hưởng cho tới khi chủ động đổi tag trong `components.json` (xem [hosting.md](hosting.md)).

## Sửa mã EVA-UI cho riêng team

Sửa trực tiếp trong `registry/evangelion/`, rồi `pnpm registry:build`. Thêm item mới của riêng team vào `registry/local/items.json` (xem `eva-typeset` làm mẫu), file đặt trong `registry/local/`. Lần sau `upstream:check` sẽ báo các file bạn đã sửa là "CHANGED", đó là bình thường.
