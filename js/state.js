/* =========================================================
   state.js – TRẠNG THÁI GAME & HÀM TIỆN ÍCH
   Chứa: danh sách đội TEAMS (tạo từ TEAM_DATA), biến trạng thái S, hàm newGame(),
   các hàm nhỏ dùng khắp nơi ($, rand, pickOne, shuffle, label, avg, myPlayers...).
   Người mới muốn đổi số lượt quay lại lúc bắt đầu thì sửa "rerolls" trong newGame().
   ========================================================= */

/* Biến mỗi dòng dữ liệu thành object đội để game dùng */
const TEAMS = TEAM_DATA.map(([name, year, event, maps, players]) => {
  const t = { name, year, event, maps };
  t.players = players.map(([n, r, rating, stat]) => ({
    name: n, role: ROLE_CODE[r], rating, team: t,
    stat, R: stat[0] ?? null,
  }));
  // Xếp lại theo vai trò (Duelist → Initiator → Controller → Sentinel → Flex)
  // để thứ tự không để lộ ai mạnh ai yếu
  t.players.sort((a, b) => ROLES.indexOf(a.role) - ROLES.indexOf(b.role));
  // Đánh dấu IGL của đội-năm này và cộng thêm điểm
  t.players.forEach((p) => {
    if (IGL[`${name} ${year}`] === p.name) {
      p.igl = true;
      p.baseRating = p.rating;
      p.rating = Math.min(99, p.rating + IGL_BONUS);
    }
  });
  return t;
});

/* Tên tuyển thủ kèm huy hiệu IGL (dùng khi vẽ giao diện) */
const pn = (p) => p.name + (p.igl ? ' <span class="igl" title="IGL – đội trưởng chỉ huy">IGL</span>' : "");

/* Tên đội = chữ cái đầu của 5 tuyển thủ, xếp theo vai trò (D → I → C → S → F).
   Ví dụ aspas, Sacy, pANcada, Less, saadhak → "ASPLS" */
function teamInitials(players) {
  return players.slice()
    .sort((a, b) => ROLES.indexOf(a.role) - ROLES.indexOf(b.role))
    .map((p) => p.name[0].toUpperCase()).join("");
}
const myTeamName = () => (filledCount() ? teamInitials(myPlayers()) : "Đội của bạn");

/* =========================================================
   2. TRẠNG THÁI GAME
   ========================================================= */
let S;
function newGame() {
  S = {
    phase: "draft",        // draft | veto | series | result
    lineup: {},            // { Duelist: player, ... }
    rerolls: 2,
    toast: "",             // thông báo thưởng (ví dụ +1 lượt quay lại)
    offer: [],             // 3 đội vừa quay ra
    chosenTeam: null,
    stage: 0,
    opps: [],
    series: null,
    history: [],
    finalText: "",
  };
  render();
}

/* =========================================================
   3. HÀM TIỆN ÍCH
   ========================================================= */
const $ = (sel) => document.querySelector(sel);
const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const label = (t) => (t.year ? `${t.name} ${t.year}` : t.name);

const avg = (list) => list.reduce((s, p) => s + p.rating, 0) / list.length;
const myPlayers = () => ROLES.map((r) => S.lineup[r]).filter(Boolean);
const filledCount = () => myPlayers().length;
/* Tên những người đã có trong đội (để không chọn trùng 1 người 2 lần) */
const pickedNames = () => new Set(myPlayers().map((p) => p.name));

/* Máy không có chuột (điện thoại, máy tính bảng): chạm 1 lần để xem, bấm "Chọn" để chốt */
const TOUCH = window.matchMedia("(hover: none)").matches;
