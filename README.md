# Topup Control Dashboard

Giao diện quản trị mẫu để theo dõi tiền khách nạp, chi tiêu quảng cáo, thuế, phí thuê tài khoản và số dư cuối tháng.

## Chạy local

```bash
npm run dev
```

Mở `http://127.0.0.1:4173` để xem giao diện.

## Kiểm tra cú pháp

```bash
npm run check
```

## Ghi chú tích hợp Google Stitch/MCP

Môi trường hiện tại chưa expose Stitch MCP resource/template, nên giao diện đang để trạng thái `Google Stitch ready` và nút `Kết nối Google` làm điểm nối UI. Khi có Stitch MCP endpoint hoặc thông tin xác thực, có thể thay phần dữ liệu mẫu trong `src/main.js` bằng adapter lấy dữ liệu từ Google Sheet/Stitch.
