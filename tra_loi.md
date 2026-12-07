# Bài N1 – Sắp xếp việc theo hạn

## 1. Quyết định đối với kế hoạch của Agent

Chọn **No, keep planning** tại bước 1.

Lý do: Agent đề xuất sử dụng `sort()` trực tiếp trên danh sách hiện tại. Tuy nhiên, `sort()` làm thay đổi thứ tự của mảng ban đầu. Điều này không đáp ứng yêu cầu phải giữ nguyên danh sách gốc để phục vụ màn hình lịch sử. Cần tạo danh sách mới trước khi sắp xếp.

## 2. Những trường hợp kế hoạch chưa đề cập

Kế hoạch của Agent chưa làm rõ các trường hợp:

- Công việc có `due: null` phải được xếp sau tất cả công việc có ngày đến hạn.
- Những công việc có cùng ngày đến hạn phải giữ nguyên thứ tự ban đầu.
- Các công việc đã hoàn thành cũng phải được sắp xếp theo ngày đến hạn.
- Công việc đã hoàn thành nhưng không có ngày đến hạn phải nằm cuối danh sách.
- Danh sách ban đầu phải được giữ nguyên cả thứ tự và nội dung từng công việc.

## 3. Kết quả kiểm tra

Chạy chương trình kiểm tra bằng lệnh `node kiem_tra.js`.

Kết quả: **11/11 mục đạt**, chương trình chạy thành công với exit code 0.