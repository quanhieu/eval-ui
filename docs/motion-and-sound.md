# Motion and Sound

Một nhịp cho mọi lần nháy, ease-out cho mọi chuyển động, và âm thanh ngắn, không gây phiền.

> Tương đương trang [Motion and Sound](https://www.ff.bio/ui/evangelion/docs/motion-and-sound) của bản gốc, đã đối chiếu với mã trong `registry/evangelion/`.

## Nhịp (beat)

Mọi hiệu ứng nháy, chớp, flash đều chạy theo `--eu-beat` (500 ms) hoặc gấp đôi. Các cảnh báo hiện cùng lúc vì vậy luôn đồng bộ, và không bao giờ vượt quá 3 lần chớp mỗi giây (ngưỡng an toàn cho người nhạy cảm với ánh sáng nhấp nháy).

Giới hạn này được ép trong code chứ không chỉ là quy ước: `EvaAlertFlash` kẹp tần số ở `ALERT_FLASH_MAX_RATE` (3 Hz, trong `alert-flash.tsx`).

Khi tự viết hiệu ứng nháy, dùng cùng nhịp:

```css
.my-alarm {
  animation: my-blink calc(var(--eu-beat) * 2) steps(1, end) infinite;
}
@keyframes my-blink { 50% { opacity: 0.2; } }
@media (prefers-reduced-motion: reduce) {
  .my-alarm { animation: none; }
}
```

## Easing và thời lượng

Mọi thứ xuất hiện hoặc phản hồi thao tác dùng `--eu-ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`): nhanh lúc đầu, dừng êm. Chuyển động giao diện ngắn, khoảng 100–200 ms. Chuỗi lớn hơn như lượt quét của Connectors hay đợt xâm nhập của Logic Flow chạy theo từng bước của nhịp, không dùng easing.

## Nhấn và hover

Nút thu nhỏ còn 0.97 khi nhấn (cùng ease-out) để người dùng cảm nhận được thao tác; hàng và trigger rộng thu còn 0.99. Style hover đặt trong `(hover: hover) and (pointer: fine)`, để màn hình cảm ứng không bị kẹt trạng thái hover.

```css
.my-control {
  transition: scale 120ms var(--eu-ease-out);
}
.my-control:not(:disabled):active {
  scale: 0.97;
}
@media (hover: hover) and (pointer: fine) {
  .my-control:hover { color: var(--eu-accent); }
}
@media (prefers-reduced-motion: reduce) {
  .my-control:active { scale: none; }
}
```

## Giảm chuyển động

Mọi hiệu ứng đều có nhánh `prefers-reduced-motion: reduce`: bỏ chuyển động khi nhấn, bỏ transform lúc xuất hiện, giữ hiệu ứng đổi màu để vẫn thấy thay đổi trạng thái. Vòng lặp nháy bị tắt ở những chỗ stylesheet có nhánh giảm chuyển động. Các file CSS có nhánh này: `evangelion.css`, `evangelion-alert-flash.css`, `-charts`, `-connectors`, `-emergency`, `-flow`, `-meter`, `-sync`, `-topo-map`.

## Âm thanh

Âm thanh được tổng hợp bằng Web Audio API (`sfx.ts`), không có file âm thanh nào. **Mặc định tắt**: gọi `setSfxEnabled(true)` để bật. Trình duyệt có thể giữ audio context cho tới lần thao tác đầu tiên của người dùng. Mỗi âm dưới 200 ms và nhỏ.

```tsx
import { playSfx, setSfxEnabled } from "@/components/evangelion/sfx";

setSfxEnabled(true); // âm thanh tắt cho tới khi gọi hàm này
playSfx("confirm");
```

| Âm | Mô tả |
|---|---|
| `click` | Tiếng chirp đi xuống 40 ms khi nhấn. |
| `select` | Hai âm ngắn đi lên khi đổi lựa chọn. |
| `confirm` | Âm hai bậc đi lên khi một thao tác hoàn tất. |
| `alert` | Tiếng buzz đi xuống khi bật cảnh báo, ví dụ khi Emergency mở với prop `sound`. |
| `cut` | Tiếng tick 30 ms cho thay đổi trạng thái dứt khoát, như bật/tắt công tắc. |

Ví dụ một công tắc bật âm thanh cho người dùng:

```tsx
"use client";
import { useState } from "react";
import { playSfx, setSfxEnabled } from "@/components/evangelion/sfx";

export function SoundToggle() {
  const [on, setOn] = useState(false);
  return (
    <button className="eu-btn" onClick={() => {
      setSfxEnabled(!on);
      setOn(!on);
      if (!on) playSfx("confirm");
    }}>
      SOUND: {on ? "ON" : "OFF"}
    </button>
  );
}
```
