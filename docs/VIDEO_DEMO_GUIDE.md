# Kịch bản demo video HW04 (tối thiểu 5 phút)

Video thật cần được sinh viên tự quay, thuyết minh bằng tiếng Việt và tải lên YouTube ở chế độ không công khai. Hướng dẫn này là dàn ý, không thay cho video hoặc bằng chứng thực.

| Thời gian | Nội dung nên quay và trình bày |
|---|---|
| 0:00–0:30 | Chào người xem, giới thiệu MSSV 23120037, EShop, ba tính năng FR-02/FR-08/FR-14. Hiện terminal PowerShell chạy `whoami` và `hostname` (hoặc bật face-cam). |
| 0:30–1:20 | Mở bộ test data JSON, chỉ ra mỗi tính năng có 12 ca. Mở skill `agent-skills/playwright-matrix-testing/SKILL.md` và mô tả cách dùng skill để đi từ yêu cầu đến case, script, review, báo cáo. |
| 1:20–2:20 | Xác nhận API/web/admin đang chạy, sau đó chạy `npm run test:matrix`. Quay kết quả thực tế trên Chromium, Chrome và Edge; không ghép hoặc sửa đầu ra. |
| 2:20–3:15 | Mở FR-02 spec và báo cáo failure: sau một login sai, counter tăng 2, không phải 1. Mở ảnh bằng chứng và giải thích fixture khôi phục lockout state sau ca. |
| 3:15–4:00 | Mở FR-08 C12. Cho thấy tổng checkout có thể thay đổi trực tiếp và vì sao API mock chỉ xác minh UI, chưa kết luận backend. |
| 4:00–4:40 | Mở FR-14 A06 và ảnh: tên rỗng được lưu. Nêu test xóa hàng dữ liệu thử trong cleanup. |
| 4:40–5:20 | Mở một HTML report, chỉ ra `Run by: 23120037`, ISO timestamp, thống kê, screenshot/trace cho failure. Kết thúc bằng các giới hạn và link Issues/video sẽ điền sau. |

Sau khi quay, thêm URL YouTube không công khai vào README và Main Report. Dùng đúng kết quả mà video ghi lại; nếu chạy suite lại thì cập nhật các con số trước khi nộp.
