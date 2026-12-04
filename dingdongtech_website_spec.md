# Bản Đặc Tả Kỹ Thuật & Giao Diện Website DingDongTech (Cho Codex)

Tài liệu này mô tả đầy đủ kiến trúc giao diện, hệ thống thiết kế (Design System), hiệu ứng chuyển động, nội dung chuẩn hóa và logic tương tác cho trang web chính của hệ sinh thái **DingDongTech** (lấy cảm hứng từ phong cách biên tập công nghệ cao của **aves.tech**). Codex có thể sử dụng trực tiếp tài liệu này để triển khai bằng **Next.js (App Router) + Tailwind CSS + Lucide Icons** hoặc **HTML/CSS/JS** chuẩn production.

---

## 1. Tổng quan dự án & Định vị thương hiệu

- **Tên thương hiệu:** **DingDongTech**
- **Định vị:** Hệ sinh thái giáo dục công nghệ và đào tạo trí tuệ nhân tạo ứng dụng dành cho học sinh THPT tại Việt Nam.
- **Sản phẩm trọng tâm (Flagship):** Chương trình **Đào tạo AI & Vibecoding THPT** (học sinh lớp 10–12 xây dựng ứng dụng web, trợ lý AI và hồ sơ dự án công nghệ thực tế trong 08 tuần mà không yêu cầu nền tảng lập trình trước).
- **Hệ sinh thái kết nối:**
  - **DingDongSpeak** (`https://dingdongspeak.com`): Nền tảng luyện giao tiếp và phát âm tiếng Anh tích hợp AI thời gian thực.
  - **DingDong LMS Portal:** Hệ thống quản trị học tập, lưu trữ học liệu, theo dõi tiến độ dự án và kết nối Cố vấn – Học viên – Phụ huynh.
- **Ngôn ngữ & Văn phong:** Tiếng Việt chuẩn mực, sắc gọn, mang sắc thái tổ chức công nghệ giáo dục chuyên nghiệp (có hỗ trợ nút chuyển đổi nhanh `VIE / ENG` cho thanh điều hướng và banner đầu trang).

---

## 2. Hệ thống Thiết kế (Design System & Visual Tokens)

### 2.1. Bảng màu chuẩn

| Vai trò (Token) | Mã màu HEX | Ứng dụng cụ thể |
| :--- | :--- | :--- |
| `bg-page` | `#FFFFFF` | Nền trắng tinh gọn chủ đạo của toàn bộ trang |
| `bg-softgray` | `#F5F6F8` | Nền thẻ số liệu, thẻ tin tức, khung Câu hỏi thường gặp, nền input |
| `border-soft` | `#E6E8EE` | Đường viền mảnh `1px` cho thẻ, nút phụ, thanh phân cách |
| `text-ink` | `#0B0F19` | Chữ tiêu đề và nội dung chính trên nền sáng |
| `text-muted` | `#5E6675` | Chữ mô tả phụ, nhãn mục, ngày đăng bài |
| `bg-darkfooter` | `#070B14` | Nền chân trang bo tròn 4 góc, khung Terminal Vibecode Lab, thẻ Đầu ra |
| `accent-lime` | `#D4F638` | Nền logo vuông đặc, nút CTA chính (`ĐĂNG KÝ`, `KHÁM PHÁ NGAY`), badge nổi bật |
| `accent-lime-hover` | `#C5EB20` | Trạng thái hover của nút CTA màu xanh chanh |
| `accent-olive-num` | `#9BC110` | Màu chữ cho các con số thống kê lớn trên nền xám nhạt `#F5F6F8` |
| `brand-orange` | `#FF6B00` | Màu riêng cho phần chữ **`Tech`** trong wordmark **DingDongTech** |

### 2.2. Quy chuẩn Logo thương hiệu

- **Biểu tượng (Logomark):** Khối vuông bo góc nền xanh chanh đặc (`#D4F638`, `rounded-lg` ở header, `rounded-xl` ở footer), bên trong chứa **duy nhất** biểu tượng chiếc chuông tối giản màu đen đặc (`#0B0F19`) — **tuyệt đối không thêm chữ cái phụ bên trong ô xanh**.
- **Chữ thương hiệu (Wordmark):** `DingDong` (màu `#0B0F19` trên nền trắng, màu `#FFFFFF` trên nền tối) liền kề `Tech` (màu cam `#FF6B00`), kiểu chữ `font-bold tracking-tight`.

### 2.3. Kiểu chữ & Tỷ lệ không gian

- **Font chính:** `Inter` (fallback `system-ui, -apple-system, sans-serif`).
- **Font kỹ thuật / nhãn mã:** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.
- **Độ rộng khung nội dung:** `max-w-[1380px]` cho các section nội dung; `max-w-[1440px]` cho thanh menu nổi và khối chân trang.
- **Bo góc chuẩn:** `rounded-2xl` (`16px`) cho thẻ, ảnh lưới và thanh menu nổi; `rounded-[28px] sm:rounded-[34px]` cho khối chân trang tối.

---

## 3. Hệ thống Hiệu ứng & Chuyển động (Motion Specification)

1. **Thanh menu nổi bo góc (Floating Pill Navbar):**
   - Cố định bằng `fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 lg:inset-x-8 z-40`.
   - Khung bên trong nền trắng đặc (`bg-white`), bo góc `rounded-2xl`, có bóng đổ nhẹ (`shadow-[0_8px_28px_rgba(0,0,0,0.12)]`) nổi trực tiếp phía trên ảnh Hero (Hero bắt đầu từ `top: 0`, không đẩy xuống).
   - Khi `window.scrollY > 16`, tăng độ nổi bóng đổ (`shadow-[0_12px_36px_rgba(11,15,25,0.14)]`).
2. **Banner Hero chuyển slide mượt (Crossfade + Ken Burns + Progress Bar):**
   - 03 slide tự động chuyển sau mỗi `6000ms` (hỗ trợ bấm trực tiếp vào 3 thanh chỉ báo để chuyển ngay).
   - Ảnh nền crossfade (`opacity` chuyển trong `1s cubic-bezier(0.22, 1, 0.36, 1)`) kết hợp hiệu ứng thu phóng chậm từ `scale(1.06)` về `scale(1)` trong `6.5s`.
   - Thanh tiến trình ở góc dưới bên phải chạy từ `width: 0%` đến `100%` đồng bộ với chu kỳ `6s`.
3. **Hiệu ứng cuộn trang xuất hiện (Scroll Reveal):**
   - Dùng `IntersectionObserver` (`threshold: 0.12`, `rootMargin: '0px 0px -40px 0px'`).
   - Trạng thái ban đầu: `opacity: 0; transform: translateY(34px)`.
   - Khi vào khung nhìn: chuyển sang `opacity: 1; transform: translateY(0)` trong `0.8s cubic-bezier(0.16, 1, 0.3, 1)` kèm độ trễ so le `0.08s / 0.16s / 0.24s` giữa các thẻ.
4. **Vi tương tác (Micro-interactions):**
   - Ảnh trong thẻ phóng nhẹ `scale(1.05)` trong `0.65s cubic-bezier(0.16, 1, 0.3, 1)` khi hover.
   - Mũi tên chéo `↗` trên nút CTA dịch chuyển `translate-x-0.5 -translate-y-0.5` khi hover.
   - Accordion mở mượt bằng kỹ thuật CSS Grid (`grid-template-rows: 0fr` sang `1fr` trong `0.35s`).

---

## 4. Đặc tả chi tiết từng Section

### Section 0: Thanh điều hướng nổi (`#siteHeader`)

- **Bên trái:** Logo **DingDongTech** (bấm cuộn về `#hero`).
- **Bên phải (Desktop `lg:flex`):**
  - 5 liên kết điều hướng: `Hệ sinh thái` (`#ecosystem`), `Đào tạo AI` (`#vibecode`), `Vibecode Lab` (`#playground`), `Tin tức` (`#ai-hub`), `LMS Portal` (nút mở Modal xem trước LMS).
  - Nút chuyển ngôn ngữ dạng viên thuốc viền mảnh: icon `globe` + nhãn `VIE` / `ENG`.
  - Nút CTA xanh chanh (`bg-[#D4F638] text-[#0B0F19]`): **`ĐĂNG KÝ ↗`** (mở Modal đăng ký tư vấn).
- **Mobile (`< lg`):** Nút hamburger mở ngăn kéo bo góc trắng nổi ngay dưới thanh menu.

### Section 1: Hero Slider toàn màn hình (`#hero`)

- **Chiều cao:** `h-[92vh] min-h-[600px] max-h-[880px]`, phủ lớp gradient tối từ trái sang phải (`from-black/75 via-black/45 to-black/25`) và từ dưới lên (`from-black/70 via-transparent`) để chữ trắng đạt độ tương phản cao.
- **Nội dung 3 Slide (Tiếng Việt / Tiếng Anh):**
  - **Slide 1:**
    - Tiêu đề: `Cùng DingDongTech / kiến tạo thế hệ tiên phong AI`
    - Mô tả góc dưới trái: `Với định hướng chuẩn hóa năng lực trí tuệ nhân tạo cho học sinh THPT, DingDongTech phát triển chương trình đào tạo Vibecoding thực chiến cùng hệ sinh thái nền tảng học tập thông minh, kiến tạo lợi thế cạnh tranh bền vững cho thế hệ trẻ.`
  - **Slide 2:**
    - Tiêu đề: `Tư duy hệ thống. / Làm chủ Vibecoding thực chiến`
    - Mô tả góc dưới trái: `Vượt qua rào cản ghi nhớ cú pháp thuần túy. Học viên được rèn luyện tư duy thiết kế sản phẩm, điều phối mô hình AI chuyên sâu và triển khai ứng dụng vận hành thực tế trong 08 tuần.`
  - **Slide 3:**
    - Tiêu đề: `Từ ý tưởng học thuật / đến sản phẩm công nghệ thực tiễn`
    - Mô tả góc dưới trái: `Kết nối đồng bộ giữa chương trình đào tạo AI THPT, cổng quản trị học tập DingDong LMS và nền tảng ngoại ngữ AI DingDongSpeak trong một hệ sinh thái duy nhất.`
- **Thành phần tương tác:**
  - Nút CTA chính ngay dưới tiêu đề: **`KHÁM PHÁ NGAY ↗`** (mở Modal đăng ký).
  - Liên kết mép phải giữa màn hình: **`KHÁM PHÁ THÊM ↓`** (cuộn mượt xuống `#ecosystem`).
  - Cụm 3 thanh chỉ báo slide có hoạt ảnh tiến trình ở góc dưới phải.

### Section 2: Ba trụ cột. Một hệ sinh thái (`#ecosystem`)

- **Nền:** Trắng `#FFFFFF`, tiêu đề căn giữa `Ba trụ cột. Một hệ sinh thái` kèm mô tả tổng quan hệ sinh thái.
- **Bố cục:** Lưới 3 cột bằng nhau (`grid-cols-1 md:grid-cols-3 gap-6`), nền thẻ `#F5F6F8`, viền `#E6E8EE`, ảnh tỷ lệ `16/10` phía trên có badge góc trên trái:
  1. **Đào tạo AI & Vibecoding THPT** (`01 • Chương trình trọng tâm`) — Liên kết cuộn xuống `#vibecode`.
  2. **DingDongSpeak** (`02 • AI Speaking`) — Nút `Khám phá sản phẩm ↗` mở Modal chi tiết + liên kết ngoài `https://dingdongspeak.com`.
  3. **DingDong LMS Portal** (`03 • Learning OS`) — Nút `Mở bản xem trước LMS ↗` mở Modal giới thiệu LMS.

### Section 3: Chuẩn mực từ thực chiến / Dẫn lối đến tương lai (Bố cục 1 cột số liệu + Lưới 6 ảnh 3×2)

- **Tiêu đề căn giữa 2 dòng:** `Chuẩn mực từ thực chiến` / `Dẫn lối đến tương lai`.
- **Lưới bất đối xứng 12 cột (`lg:grid-cols-12 gap-5 items-stretch`):**
  - **Cột trái (`lg:col-span-3`):** 01 thẻ thống kê cao bằng đúng chiều cao 2 hàng ảnh bên phải, nền `#F5F6F8`, bo góc `rounded-2xl`, gồm 3 khối phân tách bằng viền mảnh `#E6E8EE`, số liệu hiển thị bằng màu xanh ô-liu `#9BC110`:
    - `Thời lượng khóa học`: **`08 tuần`** | `trong đó Thực hành dự án`: **`12 buổi`**
    - `Sản phẩm đầu ra`: **`từ 03+ dự án`** (`triển khai thực tế / khóa`)
    - `Hình thức & Địa điểm`: **`Hà Nội & Online`**
  - **Cột phải (`lg:col-span-9`):** Lưới **3 cột × 2 hàng** (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`) gồm **6 thẻ ảnh ngang (`aspect-[16/10]`)** bo góc `rounded-2xl`, mặc định hiển thị ảnh sạch không che chữ, di chuột vào hiện dải chú thích mượt ở đáy ảnh.
- **Chân section:** Nút CTA căn giữa màu xanh chanh **`KHÁM PHÁ ↗`**.

### Section 4: Lộ trình Đào tạo AI & Vibecoding THPT (`#vibecode`)

- **Nền:** `#F5F6F8/70`, phân tách bằng viền trên/dưới `#E6E8EE`.
- **Bộ chuyển đổi 3 lộ trình (Tab Switcher):**
  1. **`Vibecode Zero-to-One`** (`08 Tuần • 16 Buổi` — Tiêu chuẩn THPT, không yêu cầu nền tảng lập trình).
  2. **`AI Agent & Full-Stack Lab`** (`10 Tuần • 20 Buổi` — Chuyên sâu, phòng lab tối đa 08 học viên).
  3. **`Cố vấn 1-1 KHKT & Du học`** (`Linh hoạt 06–12 Tuần` — Cá nhân hóa cho cuộc thi KHKT & hồ sơ du học).
- **Bố cục nội dung (`lg:grid-cols-12 gap-6`):**
  - **Trái (`lg:col-span-8`):** Thẻ trắng chứa badge trình độ, tiêu đề, thời lượng, mô tả, lưới 4 học phần (`01`–`04`), danh sách công cụ (`Gemini`, `Cursor AI`, `Tailwind CSS`, `GitHub`, `Vercel`, `Supabase`...) và nút **`NHẬN TƯ VẤN LỘ TRÌNH NÀY ↗`**.
  - **Phải (`lg:col-span-4`):** Thẻ nền tối `#070B14` liệt kê 04 chuẩn đầu ra cụ thể của lộ trình đang chọn.

### Section 5: Mô phỏng kiến trúc sản phẩm Vibecoding (`#playground`)

- **Bố cục 2 cột (`lg:grid-cols-12 gap-6`):**
  - **Trái (`lg:col-span-5`, nền `#F5F6F8`):**
    - 4 nút đề tài mẫu: `App Ôn Thi THPT AI`, `Web Portfolio Cá Nhân`, `Gia Sư Giải Toán / Anh`, `Mini Game 2D Trình Duyệt`.
    - Ô nhập liệu tự do cho phép người dùng gõ đề tài dự án riêng + nút **`TẠO`** (hỗ trợ nhấn `Enter`).
  - **Phải (`lg:col-span-7`, nền tối `#070B14` dạng Terminal):**
    - Thanh tiêu đề hiển thị tên tệp động (`blueprint_<slug>.md`) + nút **`Copy Prompt`** (dùng `navigator.clipboard.writeText` kèm fallback `document.execCommand('copy')` và hiện Toast thông báo).
    - Hiển thị Đặc tả khởi tạo chuẩn Vibecoding (monospace xanh chanh), danh sách AI & Tech Stack và Lộ trình triển khai 4 bước.

### Section 6: Tin tức & Góc nhìn chuyên môn (`#ai-hub`)

- **Tiêu đề căn giữa** + bộ lọc danh mục dạng viên thuốc (`Tất cả`, `Vibecoding`, `AI cho THPT`, `Hệ sinh thái`).
- **Lưới 3 cột (`grid-cols-1 md:grid-cols-3 gap-5`):** Thẻ nền xám nhạt `#F5F6F8` (hover `#ECEFF4`), góc trên trái là nhãn viết hoa, góc trên phải là biểu tượng sao `★` cho bài nổi bật hoặc ngày đăng, tiêu đề đậm, đoạn trích và dòng `Đọc chi tiết ↗`. Bấm vào bất kỳ thẻ nào sẽ mở **Modal đọc bài viết đầy đủ**.

### Section 7: Câu hỏi thường gặp (`#faq`)

- **Kiểu hiển thị đặc trưng AVES:** 01 thanh ngang rộng toàn khung nền `#F5F6F8`, bo góc `rounded-2xl`, tiêu đề `Câu hỏi thường gặp` bên trái và dấu `+` bên phải.
- Khi bấm vào thanh chính, toàn bộ danh sách 04 câu hỏi thường gặp cho học sinh và phụ huynh trượt mở mượt mà; mỗi câu hỏi con có thể đóng/mở độc lập.

### Section 8: Chân trang tối bo tròn 4 góc (Spacious Rounded Footer)

- **Khung ngoài:** Bọc trong nền trắng có lề `px-3 sm:px-6 lg:px-8 pb-6`, khối footer chính dùng `bg-[#070B14] rounded-[28px] sm:rounded-[34px] max-w-[1440px] mx-auto px-8 sm:px-14 lg:px-20 pt-16 sm:pt-20 pb-10 sm:pb-12`.
- **Lưới 5 nhóm cột (`lg:grid-cols-12`, khoảng thở đáy `pb-20 sm:pb-28`):**
  - Cột 1 (`lg:col-span-4`): Logo **DingDongTech** cỡ lớn (`w-11 h-11` + `text-2xl`).
  - Cột 2 (`lg:col-span-2`): **Menu** (`Về DingDongTech`, `Lớp AI Vibecode`, `Vibecode Lab`, `Tin tức`).
  - Cột 3 (`lg:col-span-2`): **Hỗ trợ** (`Câu hỏi thường gặp`, `DingDong LMS`, `DingDongSpeak`, `Liên hệ`).
  - Cột 4 (`lg:col-span-2`): **Tư vấn học viên** (`Hà Nội & Online`, `hello@dingdongtech.vn`).
  - Cột 5 (`lg:col-span-2`): **Đăng ký** + mô tả ngắn + nút CTA xanh chanh **`KHÁM PHÁ THÊM ↗`**.
- **Hàng bản quyền:** Đặt ngay phía trên đường kẻ ngang (`DingDongTech. Bảo lưu mọi quyền. © 2026`).
- **Đáy chân trang (dưới đường kẻ `border-white/15`):**
  - Trái: `Điều khoản và Điều kiện`, `Chính sách bảo mật`, `Cài đặt cookie` (mỗi mục bấm mở Modal nội dung pháp lý tương ứng).
  - Phải: 05 nút icon mạng xã hội hình vuông bo góc nền `bg-white/15` (`YouTube`, `Facebook`, `Instagram`, `GitHub`, `LinkedIn`, hover chuyển xanh chanh `#D4F638`).

---

## 5. Hệ thống Modal, Trạng thái & Gợi ý Cấu trúc Thư mục cho Codex

### 5.1. Modal & Thông báo (Không dùng `alert()` / `confirm()`)

- **Registration Modal (`#registerModal`):** Tự động điền tên chương trình/nguồn bấm; gồm các trường Họ và tên (`required`), Số điện thoại/Zalo (`required`), Khối lớp (`Lớp 10`, `Lớp 11`, `Lớp 12`, `THCS`, `Sinh viên / Khác`), Mục tiêu. Submit thành công đóng modal, reset form và hiện Toast xác nhận.
- **Info / Reader Modal (`#infoModal`):** Dùng chung cho đọc bài viết Tin tức, xem trước DingDong LMS, giới thiệu DingDongSpeak và nội dung Pháp lý/Cookie.
- **Đóng Modal:** Hỗ trợ nút `X`, bấm ra nền mờ (backdrop) và phím `Escape`.

### 5.2. Danh sách 06 tệp ảnh cần chuẩn bị (`public/images/`)

| Tên tệp gợi ý | Tỷ lệ | Vị trí sử dụng |
| :--- | :--- | :--- |
| `hero-studio.webp` | `16:9` | Hero Slide 1 + Ô ảnh 1 lưới 3×2 (Phòng Lab AI kính hiện đại) |
| `hero-vibecode.webp` | `16:9` | Hero Slide 2 + Ô ảnh 4 lưới 3×2 (Trạm thực hành Vibecoding) |
| `students-collab.webp` | `4:3` | Hero Slide 3 + Trụ cột 1 + Ô ảnh 2 lưới 3×2 (Học sinh thực hành nhóm) |
| `student-demoday.webp` | `4:3` | Ô ảnh 3 lưới 3×2 (Học sinh THPT thuyết trình Demo Day) |
| `lms-modules.webp` | `4:3` | Trụ cột 3 + Ô ảnh 5 lưới 3×2 (Đồ họa 3D module AI / LMS) |
| `dingdongspeak-ai.webp` | `4:3` | Trụ cột 2 + Ô ảnh 6 lưới 3×2 (Đồ họa 3D sóng âm DingDongSpeak) |

### 5.3. Cấu trúc mã nguồn gợi ý (Next.js App Router + TypeScript)

```text
src/
├── app/
│   ├── layout.tsx          # Font Inter, metadata SEO tiếng Việt
│   ├── globals.css         # Biến màu, keyframe Ken Burns, scroll-reveal, accordion
│   └── page.tsx            # Trang chủ kết nối toàn bộ section & modal state
├── data/
│   └── content.ts          # Dữ liệu HERO_SLIDES, TRACKS, PRESETS, ARTICLES, FAQS
└── components/
    ├── FloatingNavbar.tsx  # Thanh menu nổi bo góc + VIE/ENG + Mobile drawer
    ├── HeroCarousel.tsx    # Slider 3 ảnh toàn màn hình + progress bar
    ├── EcosystemGrid.tsx   # Ba trụ cột. Một hệ sinh thái
    ├── BentoShowcase.tsx   # 1 cột số liệu (#9BC110) + lưới 6 ảnh 3x2
    ├── CurriculumTabs.tsx  # 3 lộ trình học AI Vibecode + thẻ đầu ra tối
    ├── VibecodeLab.tsx     # Mô phỏng đặc tả Vibecoding + Copy Prompt
    ├── NewsSection.tsx     # Bộ lọc danh mục + lưới 3 cột Tin tức
    ├── FaqBar.tsx          # Thanh Câu hỏi thường gặp bấm mở rộng (+)
    ├── DarkFooter.tsx      # Chân trang tối bo tròn 4 góc cỡ lớn
    └── ModalsAndToast.tsx  # RegistrationModal, InfoModal, Toast
```

---

## 6. One-Shot Prompt để dán trực tiếp vào Codex

```text
Hãy xây dựng website chính thức cho hệ thống DingDongTech theo đúng toàn bộ đặc tả trong file `dingdongtech-website-spec.md`.

Yêu cầu bắt buộc:
1. Tuân thủ chính xác bảng màu (#FFFFFF, #F5F6F8, #0B0F19, #070B14, #D4F638, #9BC110, #FF6B00) và quy chuẩn logo DingDongTech (ô vuông nền xanh đặc #D4F638 chứa biểu tượng chuông đen #0B0F19 không kèm chữ cái phụ, chữ DingDong kèm Tech màu cam #FF6B00).
2. Thanh điều hướng là dạng thẻ trắng bo góc (rounded-2xl) nổi cố định phía trên ảnh Hero toàn màn hình (Hero bắt đầu từ top: 0), có nút chuyển VIE/ENG và nút CTA xanh chanh ĐĂNG KÝ ↗.
3. Cài đặt đầy đủ hiệu ứng chuyển slide Hero tự động 6s (crossfade + Ken Burns zoom + progress bar), hiệu ứng cuộn trượt lên (IntersectionObserver reveal-up), phóng ảnh mượt khi hover và accordion mượt bằng CSS Grid.
4. Giữ đúng bố cục Section "Chuẩn mực từ thực chiến": 1 cột số liệu nền #F5F6F8 chữ xanh #9BC110 bên trái (chiếm 3/12 cột) và lưới 3x2 gồm 6 ảnh ngang bên phải (chiếm 9/12 cột).
5. Chân trang là khối tối #070B14 bo tròn 4 góc cỡ lớn, khoảng thở rộng phía trên dòng bản quyền, bên dưới đường kẻ ngang là các liên kết pháp lý bên trái và cụm icon mạng xã hội bên phải.
6. Mọi nút bấm, tab lộ trình, mô phỏng Vibecode Lab (kèm Copy Prompt), bộ lọc tin tức, đọc bài viết, FAQ và biểu mẫu đăng ký tư vấn đều hoạt động đầy đủ với Modal và Toast (không dùng alert/confirm), tương thích tốt trên Mobile, Tablet và Desktop.
```
