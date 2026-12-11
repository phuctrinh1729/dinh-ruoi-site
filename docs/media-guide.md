# Hướng dẫn thêm ảnh và video cho website Đình Ruối

## 1. Chuẩn bị file
- **Ảnh:** chụp ngang khi có thể. Đặt tên không dấu, không khoảng trắng, ví dụ `dinh-ruoi-cong-vao.jpg`.
- **Video:** định dạng MP4 (H.264). Đoạn giới thiệu nên dưới 30 giây.
- **Quyền sử dụng:** chỉ dùng ảnh và video do bạn chụp, quay, hoặc có giấy phép. Ghi rõ người chụp hoặc nguồn.

## 2. Nén file trước khi đưa vào web
- **Ảnh:** dùng [squoosh.app](https://squoosh.app) (miễn phí, chạy trên trình duyệt). Chọn định dạng WebP, chiều rộng 1600px cho ảnh bìa và 1000px cho ảnh minh họa. Dung lượng mục tiêu dưới 300KB.
- **Video:** độ phân giải 720p, dung lượng dưới 10MB cho đoạn ngắn. Video dài hơn nên đăng lên YouTube dạng "Không công khai" rồi nhúng vào web, để không tốn băng thông của máy chủ.

## 3. Đặt file vào thư mục
- Ảnh: `public/images/` (ví dụ `public/images/hero/`, `public/images/gallery/`)
- Video: `public/video/`

## 4. Khai báo trong `content/media.json`
Mỗi ảnh có một mục riêng:
```json
{
  "hero": {
    "file": "/images/hero/dinh-ruoi-cong-vao.webp",
    "alt": { "vi": "Cổng vào đình Ruối", "en": "Entrance of Đình Ruối" },
    "credit": "Ảnh: tên người chụp, 2026",
    "note": ""
  }
}
```
- `alt` là mô tả ảnh cho người khiếm thị và cho Google. Viết cả hai ngôn ngữ.
- `credit` ghi người chụp hoặc nguồn.

## 5. Kiểm tra
1. Chạy `npm run dev` hoặc build lại Docker: `docker build --no-cache -t dinh-ruoi .`
2. Mở trên điện thoại qua địa chỉ IP của máy (xem hướng dẫn trước).
3. Kiểm tra ảnh có hiển thị đúng, không bị cắt, và tải nhanh trên 4G.

## 6. Video
Khi có file video, gửi cho mình kèm vị trí muốn đặt (trang chủ hay trang lịch sử). Mình sẽ thêm trình phát có ảnh bìa, chỉ tải video khi người xem bấm phát để tiết kiệm dữ liệu.
