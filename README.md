# Đình Ruối – website giới thiệu di tích

Next.js 14 (App Router), nội dung tĩnh, song ngữ Việt/Anh.

## Chạy trên máy (cần Node.js 20+)
```bash
npm ci
npm run dev          # http://localhost:3000
```

## Build và chạy production
```bash
npm run build
npm start            # http://localhost:3000
```

## Chạy bằng Docker (khuyên dùng)
```bash
./scripts/docker-run.sh            # build và chạy, mở http://localhost:3000
./scripts/docker-run.sh --clean    # build lại từ đầu nếu nghi ngờ cache cũ
```
Script tự gỡ container cũ và báo nếu cổng đang bị tiến trình khác dùng.

## Cấu trúc nội dung
- `content/dinh-ruoi.json`: thông tin chính (song ngữ)
- `content/sources.json`: nguồn tư liệu S1–S10
- `content/activities/*.json`: hoạt động theo năm (demo 2024–2025)
- `src/app/[locale]/`: các trang `/vi/...` và `/en/...`
- `public/images/`: ảnh (hiện là ảnh bìa tạm)

## Trước khi công bố
- Người biết tiếng Anh duyệt lại bản dịch.
- Đặt biến `SITE_URL` theo tên miền thật (dùng cho canonical và hreflang).
- Thay ảnh bìa tạm và thêm video khi có.
- Hoạt động 2024–2025 là dữ liệu demo, cần thay bằng dữ liệu đã xác minh.
