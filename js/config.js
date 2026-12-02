/* =========================================================
   config.js – LUẬT CHƠI & CÁC CON SỐ CÓ THỂ CHỈNH
   Chứa: vai trò, các vòng đấu (STAGES), thứ tự ban/pick, điểm thưởng ăn ý / easter egg,
   thưởng lượt quay lại, tên đội đối thủ, các câu bình luận trận đấu.
   Người mới muốn chỉnh độ khó, điểm thưởng hay thêm câu bình luận thì sửa ở đây.
   ========================================================= */
/* =========================================================
   1. DỮ LIỆU
   Chủ nhân có thể tự thêm đội, sửa chỉ số ở đây.
   Vai trò: D = Duelist, I = Initiator, C = Controller, S = Sentinel, F = Flex
   ========================================================= */
const ROLES = ["Duelist", "Initiator", "Controller", "Sentinel", "Flex"];
const ROLE_CODE = { D: "Duelist", I: "Initiator", C: "Controller", S: "Sentinel", F: "Flex" };

const STAGES = [
  { name: "Vòng bảng", bo: 3, boost: 0 },
  { name: "Tứ kết",    bo: 3, boost: 1 },
  { name: "Bán kết",   bo: 3, boost: 2 },
  { name: "Chung kết", bo: 5, boost: 3 },
];

/* Thứ tự ban/pick. "me" = bạn, "op" = đối thủ */
const VETO_BO3 = [["me","ban"],["op","ban"],["me","pick"],["op","pick"],["me","ban"],["op","ban"],["-","decider"]];
const VETO_BO5 = [["me","ban"],["op","ban"],["me","pick"],["op","pick"],["me","pick"],["op","pick"],["-","decider"]];

/* EASTER EGG: gom đủ 5 người của CÙNG một đội, CÙNG một năm → +1.5 sức mạnh */
const FULL_TEAM_BONUS = 1.5;

/* ĂN Ý (áp dụng cho CẢ đội bạn và đối thủ):
   mỗi người có đồng đội cùng tổ chức → thưởng 0.5 × hệ số
     - cùng tổ chức, khác năm (vd Sentinels 2021 + Sentinels 2024) → × 1.5 = +0.75
     - cùng tổ chức, cùng năm  (vd 2 người LOUD 2022)              → × 2   = +1.0 */
const SYNERGY_BASE = 0.5, SAME_ORG = 1.5, SAME_TEAM_YEAR = 2;

/* Thưởng lượt quay lại khi gom người cùng đội, cùng năm (xem hàm pickPlayer trong rules.js):
   đủ 2 người → +1,  đủ 3 người → +2,  đủ 4 người → +3 */
const ROLL_BONUS = { 2: 1, 3: 2, 4: 3 };

/* IGL được cộng thêm điểm vì Rating của vlr.gg chỉ đo khả năng bắn,
   không tính công chỉ huy. Muốn đổi mức thưởng thì sửa số này. */
const IGL_BONUS = 5;

/* Tên các đội đối thủ (đội hình trộn ngẫu nhiên, xem hàm makeOpp trong rules.js) */
const OPP_NAMES = ["Team Phantom", "Team Vandal", "Team Operator", "Team Spectre", "Team Odin", "Team Sheriff", "Team Outlaw"];

/* Câu bình luận trận đấu: {p} = tên tuyển thủ, {s} = site, {r} = số round, {n} = số đối thủ */
const GOOD = [
  "{p} hạ 4 mạng giữ site {s} ở round {r}",
  "{p} clutch 1v{n} lật kèo round {r}",
  "{p} ACE ngay round súng lục",
  "{p} mở giao tranh cực đẹp, đội ăn 5 round liên tiếp",
  "Retake site {s} thành công nhờ {p}",
  "{p} thắng pha đấu Operator quyết định ở round {r}",
  "{p} gánh round eco, lấy lại kinh tế cho cả đội",
];
const BAD = [
  "{p} bên đối thủ chơi quá hay ở hiệp hai",
  "{p} (đối thủ) clutch 1v{n} ở round {r}",
  "Đối thủ đọc bài chuẩn, chặn đứng đợt vào site {s}",
  "{p} bên kia lấy first blood liên tục",
];
