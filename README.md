# Valorant Champion Tour

Game fan tự làm để học HTML/CSS/JavaScript: quay đội, chọn 5 tuyển thủ Valorant từ các đội Masters/Champions 2021–2026, ban/pick map rồi đưa đội đi vô địch.

**Chơi ngay:** https://loss2202z.github.io/dream-team-valorant-champion-tour-/

- Số liệu tuyển thủ: vlr.gg · Ảnh map: valorant-api.com
- Không phải sản phẩm chính thức của Riot Games.

## Cấu trúc thư mục

```
index.html          – trang chính: khung HTML, nạp các file CSS và JS bên dưới theo đúng thứ tự
css/base.css        – biến màu, font, khoảng cách (:root), reset và nền trang
css/layout.css      – bố cục: khung trang, header, thanh tiến trình, chia 2 cột / 3 cột
css/components.css  – thành phần dùng lại: khung, nút, thẻ đội/tuyển thủ, ảnh đại diện, logo, bảng thông số
css/screens.css     – từng màn hình: quay đội, ban/pick map, thi đấu, kết quả
css/mobile.css      – giao diện điện thoại (≤ 640px), thanh đội ở đáy màn hình (nạp cuối cùng)
js/data-teams.js    – dữ liệu 54 đội và tuyển thủ (tên, vai trò, điểm, chỉ số vlr.gg)
js/data-assets.js   – danh sách map, mã ảnh tuyển thủ, logo đội và hàm tạo ảnh
js/config.js        – luật chơi có thể chỉnh: vai trò, các vòng đấu, thứ tự ban/pick, điểm thưởng
js/state.js         – trạng thái game (biến S), newGame() và các hàm tiện ích nhỏ
js/rules.js         – tính toán: ăn ý, sức mạnh, tỉ lệ thắng, tạo đối thủ, ban/pick, mô phỏng trận
js/ui.js            – vẽ giao diện: các hàm render* cho từng màn hình
js/main.js          – xử lý bấm nút / rê chuột và lệnh bắt đầu game (nạp cuối cùng)
img/                – ảnh tuyển thủ, logo đội, ảnh map
```
