# Kịch bản lời thoại video demo HW04

**Độ dài mục tiêu:** 6 phút  
**Người trình bày:** Nguyễn Thanh Khánh Hà, MSSV 23120037  
**Cách quay:** quay màn hình và nói trực tiếp bằng tiếng Việt; bật face-cam hoặc hiện terminal với `whoami` và `hostname`. Dùng kết quả thật đang có trên máy. Không dựng hoặc chỉnh sửa đầu ra test để làm bằng chứng.

> Chữ trong ngoặc vuông là thao tác quay, không đọc thành lời. Hãy nói tự nhiên; có thể diễn đạt lại nhưng giữ nguyên các kết quả và giới hạn được nêu.

## 0:00–0:40 — Giới thiệu và bằng chứng tác giả

**[Quay màn hình project trong `C:\HW04`. Bật face-cam hoặc mở terminal và chạy `whoami`, sau đó `hostname` để hiện kết quả thật.]**

“Xin chào thầy cô và các bạn. Mình là Nguyễn Thanh Khánh Hà, MSSV 23120037. Đây là phần demo bài HW04 Automation Testing trên ứng dụng EShop. Mình đã tự động hóa ba tính năng web đã chọn từ HW02: FR-02 đăng nhập và khóa tài khoản, FR-08 thanh toán, và FR-14 quản lý danh mục. Ở đầu video mình hiển thị thông tin máy quay để xác nhận nguồn ghi hình.”

## 0:40–1:25 — Cấu trúc data và Agent Skill

**[Mở `test-data/`, một file JSON, một spec và `agent-skills/playwright-matrix-testing/SKILL.md`.]**

“Dữ liệu kiểm thử được tách riêng khỏi code trong ba file JSON; mỗi feature có 12 test case, gồm trường hợp hợp lệ, không hợp lệ và biên. Ba file spec đọc dữ liệu này rồi chạy từng trường hợp bằng Playwright. Skill `playwright-matrix-testing` mô tả lại quy trình tái sử dụng: đọc yêu cầu, lập case, tạo script, rà selector và assertion, chạy trên nhiều browser, rồi lưu report cùng evidence. Trong bài này mình đã dùng AI để tạo bản nháp, sau đó kiểm tra và sửa lại các điểm chưa đúng trước khi chốt.”

## 1:25–1:55 — Khởi động và bắt đầu chạy ma trận

**[Chuyển sang terminal; nếu server đã chạy thì chỉ rõ các cửa sổ API, web và admin. Chạy `npm run test:matrix` và để nguyên đầu ra.]**

“SUT EShop chạy cục bộ với API, web frontend và admin frontend. Mình chạy lệnh `npm run test:matrix`. Script lần lượt chạy mỗi feature trên Chromium, Chrome và Edge; mỗi lần chạy tạo một thư mục Playwright HTML report riêng. Đây là lượt chạy thật. Thời gian chờ khi suite chạy sẽ được giữ trong video hoặc tăng tốc có ghi chú, không thay đổi kết quả.”

## 1:55–2:35 — Giải thích một lần sửa script sau khi review

**[Mở `tests/support.js`; chỉ vào phần chọn `eshop-sut`, `resetLockout` và `readLockout`. Có thể cuộn đến `tests/fr02-login.spec.js` để đối chiếu.]**

“Trong lúc review, mình phát hiện helper reset trạng thái đăng nhập dùng tên `resolve` vừa cho hàm Promise vừa cho hàm nối đường dẫn. Điều đó khiến fixture có thể mở nhầm SQLite thay vì database của SUT, làm trạng thái lockout bị ảnh hưởng giữa các browser. Mình đổi hàm nối đường dẫn thành `pathResolve` để phân biệt rõ. Sau khi sửa, mình chạy lại toàn bộ ma trận và xác nhận ca đăng nhập hợp lệ hoạt động ổn định ở cả ba browser. Đây là ví dụ vì sao code do AI gợi ý vẫn cần được chạy và kiểm tra cả kết quả lẫn fixture.”

## 2:35–3:25 — FR-02 và bug login lockout

**[Mở kết quả FR-02 trong terminal/report, `bug-reports/BUG-FR02-01.md` và ảnh `bug-reports/evidence/FR02-login-attempt-counter.png`.]**

“FR-02 có 12 ca. Ca boundary kiểm tra số lần login sai và thời gian khóa. Test phát hiện sau lần sai đầu, `login_attempts` tăng từ 0 lên 2; tài khoản bị khóa ngay, trong khi yêu cầu nói khóa sau ba lần và kéo dài 30 giây. Rà code backend còn thấy giá trị thời gian khóa là 180 giây. Lỗi này tái hiện trên Chromium, Chrome và Edge. Fixture khôi phục trạng thái tài khoản để ca test không làm nhiễm lượt chạy sau.”

## 3:25–4:10 — FR-08 và giới hạn kiểm tra

**[Mở `tests/fr08-checkout.spec.js`, dữ liệu C12, ảnh `bug-reports/evidence/FR08-editable-checkout-total.png` và report FR-08.]**

“FR-08 kiểm tra nội dung giỏ, số dòng sản phẩm, tổng tiền hiển thị và dữ liệu gửi khi checkout. Ca C12 thử đổi tổng từ 100.000 thành 99.999; trường nhập chấp nhận giá trị mới, nên assertion thất bại. Đây là defect giao diện vì yêu cầu nói tổng phải được tính từ giỏ và không cho sửa trực tiếp. Lưu ý suite mock endpoint checkout để giữ dữ liệu ổn định, vì vậy bằng chứng hiện tại không khẳng định backend tự tính lại tổng tiền. Phần backend cần được kiểm thử tích hợp riêng.”

## 4:10–4:50 — FR-14 và dọn dữ liệu

**[Mở `tests/fr14-categories.spec.js`, test A06, ảnh `bug-reports/evidence/FR14-empty-category-accepted.png` và report.]**

“FR-14 kiểm thử danh sách và thao tác tạo, xóa, làm mới danh mục. Ca A06 gửi form với tên rỗng. Ứng dụng tạo thêm một hàng trống, trái với yêu cầu tên danh mục là bắt buộc. Test lưu ảnh bằng chứng rồi xóa hàng rỗng trong cleanup để dữ liệu thử không tồn tại sau kiểm tra. Lỗi được tái hiện trên cả ba browser.”

## 4:50–5:35 — HTML reports và kết quả ma trận

**[Mở một report HTML trong `playwright-report/`; tìm Run by, timestamp, thống kê và failure details. Có thể mở một screenshot hoặc trace đính kèm.]**

“Kết quả cuối gồm 36 test case khác nhau, chạy trên ba engine qua chín lượt feature/browser, tổng cộng 108 lần thực thi. Có 99 lần đạt và 9 lần không đạt. Chín lần không đạt là ba lỗi nêu trên, mỗi lỗi xuất hiện một lần trên từng browser. Từng HTML report hiển thị `Run by: 23120037` cùng ISO timestamp; report lưu failure detail và evidence để người review lần theo kết quả.”

## 5:35–6:05 — Kết thúc và giới hạn

**[Mở `README.md` hoặc repo GitHub; hiện URL repo và các mục nộp.]**

“Repo công khai chứa script, data, HTML reports, bug reports, AI Audit, AI Critique và Agent Skill. Mình đã tạo chín commit có thay đổi test script. Giới hạn còn lại là FR-08 chưa xác minh backend thật; ngoài ra cần rà soát lần cuối các tài liệu, điền tự đánh giá và hoàn thành video cùng link YouTube không công khai trước khi nộp. Cảm ơn thầy cô và các bạn đã theo dõi.”

## Kiểm tra trước khi tải video

- Video dài ít nhất 5 phút, có lời thuyết minh thật bằng tiếng Việt và có face-cam hoặc `whoami` cùng `hostname`.
- Quay lượt chạy thật; nếu có tăng tốc đoạn chờ suite, giữ nguyên đầu ra gốc và vẫn cho thấy report được sinh.
- Link video phải đặt chế độ **Unlisted**, mở thử link trong cửa sổ riêng tư, rồi thêm link vào README, Main Report và ZIP.
- Nếu chạy lại suite để quay, kiểm tra số liệu report trước khi đọc 99/108; cập nhật kịch bản và tài liệu nếu kết quả khác.
