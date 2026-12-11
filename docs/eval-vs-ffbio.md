# Eval: site demo so với ff.bio/ui/evangelion

Ngày đo: 2026-12-11. Viewport 1440×900, Chromium (Playwright). Ở mỗi phép đo, trang gốc và trang local được mở cùng lúc, với cùng cookie theme.

## 1. Khung preview của từng component (43 trang, 114 khung)

Mỗi khung `.eu-preview-stage` (playground cùng các example) được chụp ở cả hai bên sau khi demo đã render xong.

| Chỉ số | Kết quả |
|---|---|
| Khung có mặt ở cả hai bên | 114 / 114 |
| Kích thước khung khớp (lệch ≤ 2×4 px) | 114 / 114 |
| Tập class `eu-*` trong khung giống hệt | 113 / 114 (khung còn lại giống ≥ 0.9) |
| Text tab Code giống hệt bản gốc | 114 / 114 |
| Pixel diff (trung vị, p75, p90) | 0.7%, 2.7%, 7.5% |
| Lỗi console | 0 |

Các khung có pixel diff lớn nhất là topo-map (3D), waveform, connectors, hex-field và sync-block. Phần chênh lệch đến từ animation đang chạy ở pha khác nhau (sóng, sweep, nhấp nháy); bố cục, dữ liệu và nhãn vẫn giống nhau.

## 2. Trang tổng thể (pixel diff toàn trang và so computed style của từng phần tử)

| Trang | Original | Modern | Mono |
|---|---|---|---|
| / (Overview) | 1.1% | 4.0% | ~4% |
| /docs/introduction | 1.4% | 3.0% | 3.0% |
| /docs/installation | 1.2% | 1.7% | 1.7% |
| /docs/theming | 0.6% | 1.2% | 1.2% |
| /docs/motion-and-sound | 0.7% | 1.5% | 1.5% |
| /components | 0.4% | 1.3% | 1.3% |
| /blocks | 0.3% | 1.1% | 1.1% |
| /typeset | 3.3% | 3.0% | 3.1% |
| /components/progress | 5.9% | 4.2% | 3.9% |
| /blocks/sync-block | 8.2% | 5.4% | 5.2% |

Những khác biệt còn lại đã biết:

- Font chữ Nhật: bản gốc dùng một font tên `mincho` (bản subset riêng), còn ở đây là Shippori Mincho B1. Hình chữ gần như giống nhau.
- Trang có demo động (progress, sync-block, overview) lệch chủ yếu do animation.
- Topo Map:
  - Polygon zone và địa hình Tokyo-3 được vẽ lại theo ảnh chụp.
  - Ở example "flat", demo đi theo hình đang hiển thị trên trang gốc (SECTOR NE x=0.44, hình kim cương), trong khi tab Code của trang gốc ghi 0.34.

## 3. Flow đã test (bản build tĩnh, cả bản có basePath `/eva-ui`)

51 route đều trả về 200, không có lỗi console và không có request lỗi.

Các flow sau đều PASS:
- Tìm kiếm: ⌘K/Ctrl+K mở hộp tìm kiếm, Enter điều hướng đến kết quả.
- Tab Preview/Code; nút COPY đổi thành COPIED.
- Tab pnpm/npm/bun; tab CLI/Manual.
- Chuyển theme, theme được lưu vào cookie và giữ sau khi reload.
- Bật/tắt FX bằng nút và bằng phím P, kèm cookie.
- Điều hướng prev/next.
- Typeset: các nút xoay vòng giá trị, chuyển giữa 5 bài mẫu.
- Overview: đổi mức báo động; nút EMERGENCY mở overlay `EvaEmergency`.
- Menu mobile.
