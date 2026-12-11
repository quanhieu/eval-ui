# Theming

Ba theme, các token đứng sau chúng, lớp post-processing, và cách chọn theme.

> Tương đương trang [Theming](https://www.ff.bio/ui/evangelion/docs/theming) của bản gốc, đã đối chiếu với mã trong `registry/evangelion/`.

## Ba theme

Chọn qua prop `theme` của `EvaShell`. Prop này đặt `data-theme` trên `.eu-shell`: `"amber"` (cho Original), `"modern"` hoặc `"mono"`. Riêng Modern và Mono có thêm thuộc tính `data-fui`, bật các rule trong `styles/evangelion-themes.css`.

| Theme | Giá trị | Mô tả |
|---|---|---|
| **Original** (mặc định) | `"original"` | Phong cách truyền hình 1995: số liệu màu amber, cảnh báo đỏ son, trạng thái bình thường màu xanh mint, trên nền gần đen. Font Barlow Condensed, Shippori Mincho (kanji), Newsreader (serif nghiêng), League Gothic (display), Share Tech Mono (số liệu). Phần đang hoạt động có quầng sáng (halation). |
| **Modern** | `"modern"` | Geist và Geist Mono trên nền zinc gần đen, card vuông đặc, nhãn chữ in hoa giãn cách. Dữ liệu giữ màu: số liệu vàng, cảnh báo đỏ, chuỗi dữ liệu thứ hai xanh dịu. |
| **Mono** | `"mono"` | Modern bỏ hết màu: thang xám, Geist, không halation. Cảnh báo hiện màu trắng thay vì đỏ, nên trạng thái phải thể hiện thêm bằng hình dạng và chữ. |

```tsx
<EvaShell theme="modern">…</EvaShell>
```

## Token

Mọi màu component vẽ đều lấy từ custom property trên `.eu-shell`. Giá trị của Original (trong `styles/evangelion.css`):

```css
.eu-shell {
  --eu-bg: #060405;
  --eu-surface: #0b0607;
  --eu-surface-2: #12090a;
  --eu-accent: #f08724;                       /* amber */
  --eu-accent-ink: #060405;                   /* chữ trên nền accent */
  --eu-border: rgba(240, 135, 36, 0.5);
  --eu-border-soft: rgba(240, 135, 36, 0.24);
  --eu-ink: #f4e8dc;
  --eu-muted: rgba(244, 232, 220, 0.62);
  --eu-mint: #5ee39b;                         /* bình thường */
  --eu-alert: #e31c18;                        /* đỏ son */
  --eu-alert-lift: #4a0700;
  --eu-blue: #4c96ff;
  --eu-glow: 0 0 12px rgba(240, 135, 36, 0.42);
  --eu-alert-glow: 0 0 14px rgba(227, 28, 24, 0.55);
  --eu-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --eu-beat: 500ms;
}
```

Modern và Mono định nghĩa lại đúng các tên `--eu-*` đó, tính từ một bộ `--fx-*` nhỏ hơn; Mono ghi đè `--fx-*` bằng màu xám. Token chính của Modern (trong `styles/evangelion-themes.css`):

```css
.eu-shell[data-fui] {
  --fx-ink: #09090b;          /* nền trang */
  --fx-white: #fafafa;        /* chữ */
  --fx-grey: #9f9fa9;         /* chữ phụ */
  --fx-yellow: #d5b465;       /* số liệu */
  --fx-red: #e0361c;          /* cảnh báo */
  --fx-blue: #5a69c4;         /* chuỗi thứ hai */
  --fx-card: #18181b;
  --fx-line: rgba(255, 255, 255, 0.1);
  --fx-line-2: rgba(255, 255, 255, 0.15);
  --fx-radius: 0px;
}
```

Hex Field và biểu đồ harmonics vẽ bằng canvas, không đọc được CSS, nên lấy màu và độ dày nét từ `FIELD_SKIN` và `HARMONICS_SKIN` trong `theme.tsx` (theo từng theme). Font cũng là token: các biến `--eva-telop`, `--eva-mono`, `--eva-display`… được trỏ sang Geist ở Modern và Mono.

Muốn đổi màu riêng cho dự án, ghi đè token trong CSS của bạn:

```css
.eu-shell[data-theme="amber"] {
  --eu-accent: #ffb000;
}
```

## Chọn theme và lưu lựa chọn

Đọc theme đang dùng trong component bằng `useEvaTheme()`. Hàm trả về `"original"`, `"modern"` hoặc `"mono"`, và trả `"original"` nếu nằm ngoài provider:

```tsx
"use client";
import { useEvaTheme } from "@/components/evangelion/theme";

export function ThemeName() {
  const theme = useEvaTheme(); // "original" | "modern" | "mono"
  return <span>{theme}</span>;
}
```

Ưu tiên CSS thay vì hook; chỉ dùng hook cho thứ CSS không với tới, như vẽ canvas.

**Về việc lưu theme:** trang docs trên ff.bio lưu theme bằng cookie `eva-theme` và tham số `?theme=…`, nhưng đó là mã riêng của website, **không có trong gói cài**. Muốn lưu theme trong app, tự làm, ví dụ:

```tsx
// app/layout.tsx (server component): đọc cookie trước khi render để không bị nháy theme
import { cookies } from "next/headers";
import { EvaShell } from "@/components/evangelion/shell";
import type { EvaTheme } from "@/components/evangelion/theme";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const saved = (await cookies()).get("eva-theme")?.value;
  const theme: EvaTheme = saved === "modern" || saved === "mono" ? saved : "original";
  return (
    <html lang="en">
      <body>
        <EvaShell theme={theme}>{children}</EvaShell>
      </body>
    </html>
  );
}
```

```tsx
// nút đổi theme (client): ghi cookie rồi refresh
"use client";
import { useRouter } from "next/navigation";

export function ThemeButton({ to }: { to: "original" | "modern" | "mono" }) {
  const router = useRouter();
  return (
    <button className="eu-btn" onClick={() => {
      document.cookie = `eva-theme=${to}; path=/; max-age=31536000; samesite=lax`;
      router.refresh();
    }}>{to.toUpperCase()}</button>
  );
}
```

Với Next.js có `cacheComponents`, đọc `cookies()` sẽ biến route thành dynamic. Nếu muốn trang tĩnh, giữ theme trong state phía client như trang `/demo` của repo này.

## Post-processing (`@eva/post`)

Modern và Mono có thể thêm một lớp WebGPU phủ lên trang: hạt phim, viền tối nhẹ và bloom từ các khối được đánh dấu, cho cảm giác ảnh chụp một màn hình thật. Lớp này không bao giờ vẽ ở Original; Original dùng halation bằng CSS. Nếu trình duyệt không có WebGPU, hoặc thiết bị GPU bị mất, lớp này bị bỏ qua và trang giữ nguyên.

- Bật/tắt: nhấn phím **P**, hoặc mở trang với `?post=0` để bắt đầu ở trạng thái tắt.
- Tắt cho cả shell: `<EvaShell theme="modern" postProcessing={false}>`. Khi tắt, halation cũng tắt.
- Chia sẻ trạng thái bật/tắt cho cả cây component: `EvaShell` đã bọc sẵn `EvaPostProvider`. Đọc hoặc đổi trạng thái bằng `useEvaPost()` (xuất từ `theme.tsx` và `post/post-layer.tsx`).

Các phần tử tham gia bằng data attribute:

| Attribute | Tác dụng |
|---|---|
| `data-bloom` | Phần tử này phát sáng. Canvas được chép nguyên, SVG được vẽ lại hình, phần tử khác đóng góp nền và viền. `data-bloom="text"` thêm cả chữ, `"box text"` gồm cả hai. |
| `data-bloom-skip` | Loại một phần của SVG đã đánh dấu ra khỏi hiệu ứng, ví dụ tấm sáng có chữ tối mà glow sẽ làm nhoè. |
| `data-bloom-occlude` | Thanh đặc che glow phía sau, như top bar dính. |
| `data-bloom-cover` | Lớp phủ toàn màn hình (như Emergency). Khi đang mở, chỉ phần bên trong nó phát sáng. |

Halation là glow bằng CSS, gồm `--eu-glow` và `--eu-alert-glow`. Mono đặt `data-halation="off"`, khiến cả hai thành `none`.

## Thêm theme mới

Theme chỉ đổi style, nên theme mới là một khối token. Gắn nó với một giá trị `data-theme` mới và ghi đè các tên `--eu-*`:

```css
/* night.css */
.eu-shell[data-theme="night"] {
  --eu-bg: #05070a;
  --eu-surface: #0a0e14;
  --eu-surface-2: #10161f;
  --eu-accent: #7fd1ff;
  --eu-accent-ink: #05070a;
  --eu-border: rgba(127, 209, 255, 0.5);
  --eu-border-soft: rgba(127, 209, 255, 0.24);
  --eu-ink: #e6eef5;
  --eu-muted: rgba(230, 238, 245, 0.62);
  --eu-glow: 0 0 12px rgba(127, 209, 255, 0.4);
}
```

Sau đó, trong `components/evangelion/`:

1. `theme.tsx`: mở rộng kiểu `EvaTheme` và danh sách `EVA_THEMES`, thêm mục vào `FIELD_SKIN` và `HARMONICS_SKIN` cho hai canvas.
2. `shell.tsx`: `EvaShell` đang đổi `"original"` thành `data-theme="amber"`; kiểm tra theme mới ra đúng `data-theme`.
3. Kiểm tra màu cảnh báo ở mọi phần dùng `--eu-alert`. Đặt token glow thành `none` nếu muốn theme phẳng.
