# HW04 — Báo cáo kiểm thử tự động

**Sinh viên:** Nguyễn Thanh Khánh Hà  
**MSSV:** 23120037  
**SUT:** EShop, bản trong `eshop-sut`  
**Tính năng:** FR-02 đăng nhập/khóa tài khoản (Pool A), FR-08 thanh toán (Pool B), FR-14 quản lý danh mục (Pool C).

## Phạm vi và cách làm

Ba tính năng này được chọn trong HW02. FR-06 là tính năng mobile nên loại khỏi phạm vi HW04. Mỗi tính năng có 12 ca kiểm thử trong tệp JSON riêng. Playwright chạy trên Chromium, Google Chrome và Microsoft Edge; mỗi cặp tính năng/trình duyệt được chạy riêng để lưu báo cáo HTML.

FR-02 chạy trên giao diện login thật và xác minh cả trạng thái người dùng lẫn bộ đếm/khóa trong SQLite. Fixture đặt lại `login_attempts` và `locked_until` trước mỗi ca để các lượt chạy độc lập; ca khóa luôn dọn lại trạng thái sau khi chạy. FR-08 dùng API giả lập để có giỏ hàng ổn định, xác minh nội dung checkout, tổng giao diện và payload client. Phạm vi này không xác minh backend có tự tính lại tổng tiền. FR-14 đăng nhập admin và thao tác qua giao diện thật; danh mục thử nghiệm có tên duy nhất và được xóa sau khi kiểm tra. Ca tên rỗng lưu ảnh bằng chứng rồi dọn dữ liệu.

## Kết quả thực thi

| Tính năng | Ca khác nhau | Trình duyệt | Lượt chạy bộ | Tổng ca chạy | Đạt | Không đạt |
|---|---:|---|---:|---:|---:|---:|
| FR-02 | 12 | Chromium, Chrome, Edge | 3 | 36 | 33 | 3 |
| FR-08 | 12 | Chromium, Chrome, Edge | 3 | 36 | 33 | 3 |
| FR-14 | 12 | Chromium, Chrome, Edge | 3 | 36 | 33 | 3 |
| **Tổng** | **36** | **3** | **9** | **108** | **99** | **9** |

Mỗi lượt chạy tạo một HTML report trong `playwright-report/`. Tên test hiển thị `Run by: 23120037` và ISO timestamp; trang app được gắn cùng nhãn khi mở. Test results, ảnh lỗi, video và trace được giữ trong `test-results/`.

## Phát hiện và rà soát AI

- **FR-02:** một lần đăng nhập sai làm `login_attempts` tăng từ 0 lên 2, thay vì tăng đúng 1. Điều kiện `>= 3` khiến tài khoản bị khóa ngay từ lần sai đầu; code trong server đặt khóa 180 giây trong khi yêu cầu nói 30 giây. Lỗi bộ đếm đã tái hiện trên cả ba trình duyệt. Xem [BUG-FR02-01](../bug-reports/BUG-FR02-01.md) và ảnh.
- **FR-14:** gửi form với tên rỗng tạo thêm một danh mục rỗng, vi phạm yêu cầu tên bắt buộc. Tái hiện trên cả ba trình duyệt; test dọn danh mục sau khi chụp ảnh. Xem [BUG-FR14-01](../bug-reports/BUG-FR14-01.md) và ảnh.
- **FR-08:** ca kiểm tra tính không thể sửa của tổng tiền thất bại trên cả ba trình duyệt: ô tổng nhận giá trị người dùng nhập. Hai ca khác đạt mỗi browser. API checkout được mock, vì vậy kết quả không chứng minh backend tính lại `total_amount` hay dọn giỏ thật. Xem [BUG-FR08-01](../bug-reports/BUG-FR08-01.md). Bổ sung kiểm thử tích hợp backend trước khi kết luận FR-08 hoàn toàn đúng.

AI tạo bản nháp đầu của test. Rà soát thủ công sửa việc điều hướng checkout bằng `page.goto` làm mất cart state, thay locator không ổn định dựa trên văn bản nhãn bị lỗi encoding, thêm reset lockout để fixture nhất quán, chờ API response trước khi xác nhận thay đổi danh mục, và thêm dọn dữ liệu cùng ảnh chụp khi phát hiện lỗi. Xem [AI Critique](../docs/AI_Critique.md) và [AI Audit](../docs/AI_Audit.md).

Skill tái sử dụng cho quy trình này: [`playwright-matrix-testing`](../agent-skills/playwright-matrix-testing/SKILL.md). Skill đã được kiểm tra cấu trúc; video demo sử dụng skill vẫn cần quay.

## Tài liệu nộp còn phải hoàn thiện

- Bản PDF của báo cáo, AI Audit và AI Critique đã xuất tại `reports/Main_Report.pdf` và `docs/*.pdf`. Bản ZIP theo quy cách Moodle, video demo YouTube không công khai và URL repository công khai chưa có.
- Git repository hiện không khởi tạo ở `C:\HW04`; cần tạo repository cá nhân và ít nhất 8 commit thay đổi test script thật. Không tạo log commit giả.
- Cần đăng hai bug lên GitHub Issues kèm ảnh. Issue chưa được đăng từ môi trường làm việc này.
- Hoàn tất tự đánh giá sau khi xem lại báo cáo; điểm HW02 không tự động chuyển thành điểm HW04.
