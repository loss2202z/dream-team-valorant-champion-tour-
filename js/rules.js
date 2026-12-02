/* =========================================================
   rules.js – LUẬT CHƠI (phần tính toán)
   Chứa: kiểm tra chọn tuyển thủ, chỉ số, ăn ý (synergy), easter egg, sức mạnh đội,
   xác suất thắng, quay đội, tạo đối thủ, ban/pick map, mô phỏng từng map.
   Người mới muốn đổi công thức tính tỉ lệ thắng thì xem hàm winChance().
   ========================================================= */

/* Một tuyển thủ có chọn được không? Trả về lý do nếu không */
function blockReason(p) {
  if (pickedNames().has(p.name)) return "đã có trong đội";
  if (S.lineup[p.role]) return "đã đủ vị trí này";
  return "";
}

/* Thông số hiển thị: lấy SỐ LIỆU THẬT trong STATS (null → hiện "–") */
function stats(p) {
  const s = p.stat || [];
  const f = (x, d = 0, suf = "") => (x == null ? "–" : Number(x).toFixed(d) + suf);
  return {
    r: f(p.R, 2),
    acs: f(s[1]), kd: f(s[2], 2), kast: f(s[3], 0, "%"),
    adr: f(s[4], 1), fkfd: f(s[5], 2), hs: f(s[6], 0, "%"),
  };
}

function pickPlayer(i) {
  const p = S.chosenTeam.players[i];
  if (!p || blockReason(p)) return;
  S.lineup[p.role] = p;
  S.chosenTeam = null; S.offer = [];
  // THƯỞNG lượt quay lại khi gom người cùng đội, cùng năm:
  //   đủ 2 người → +1,  đủ 3 người → +2,  đủ 4 người → +3   (đủ 5 → easter egg +1.5 sức mạnh)
  const same = myPlayers().filter((x) => x.team === p.team).length;
  const gain = ROLL_BONUS[same] || 0;
  if (gain) {
    S.rerolls += gain;
    S.toast = `${logo(p.team)}<div><b>+${gain} lượt quay lại!</b><span>Có ${same} người của ${label(p.team)} trong đội.${same < 4 ? ` Thêm 1 người nữa để được +${gain + 1}.` : " Thêm 1 người nữa để mở khoá bí mật…"}</span></div>`;
  }
  render();
}

/* Số tuyển thủ của bạn có map này là sở trường */
const myBonus = (map) => myPlayers().filter((p) => p.team.maps.includes(map)).length;
const oppLikes = (opp, map) => opp.maps.includes(map);

function fullTeam() {
  const ps = myPlayers();
  if (ps.length < 5) return null;
  return ps.every((p) => p.team === ps[0].team) ? ps[0].team : null;
}
/* Đội nào đang có nhiều người nhất trong đội hình (để gợi ý tiến độ) */
function teamProgress() {
  const count = new Map();
  myPlayers().forEach((p) => count.set(p.team, (count.get(p.team) || 0) + 1));
  let best = null;
  count.forEach((n, t) => { if (!best || n > best.n) best = { team: t, n }; });
  return best;
}
/* Sức mạnh trung bình của đội bạn (đã cộng thưởng nếu có) */
/* ĂN Ý: các hệ số SYNERGY_BASE, SAME_ORG, SAME_TEAM_YEAR nằm trong config.js */
function synergy(players) {
  let total = 0, sameYear = 0, sameOrg = 0;
  players.forEach((p) => {
    const others = players.filter((q) => q !== p);
    if (others.some((q) => q.team === p.team)) { total += SYNERGY_BASE * SAME_TEAM_YEAR; sameYear++; }
    else if (others.some((q) => q.team.name === p.team.name)) { total += SYNERGY_BASE * SAME_ORG; sameOrg++; }
  });
  return { total, sameYear, sameOrg };
}
const synergyText = (s) => !s.total ? "Chưa có ai cùng tổ chức"
  : [s.sameYear && `${s.sameYear} người cùng đội-năm ×${SAME_TEAM_YEAR}`, s.sameOrg && `${s.sameOrg} người cùng tổ chức ×${SAME_ORG}`].filter(Boolean).join(" · ");

/* Sức mạnh = trung bình điểm + ăn ý + easter egg (đủ 5 người cùng đội-năm) */
const myPower = () => avg(myPlayers()) + synergy(myPlayers()).total + (fullTeam() ? FULL_TEAM_BONUS : 0);
const oppPower = (opp) => avg(opp.players) + synergy(opp.players).total;

/* Tính xác suất thắng 1 map */
function winChance(map) {
  const stage = STAGES[S.stage];
  const opp = S.series.opp;
  const me = myPower() + myBonus(map) * 0.9;
  const op = oppPower(opp) + (oppLikes(opp, map) ? 4 : 0) + stage.boost;
  return 1 / (1 + Math.exp(-(me - op) / 3.5));
}

/* ---------- Quay đội ---------- */
function spin() {
  const btn = document.querySelector('[data-act="spin"]');
  if (btn) btn.disabled = true;
  const el = $("#spinner");
  let ticks = 0;
  const timer = setInterval(() => {
    if (el) el.textContent = label(pickOne(TEAMS));
    if (++ticks > 9) {
      clearInterval(timer);
      S.offer = shuffle(TEAMS).slice(0, 3);
      render();
    }
  }, 70);
}

/* ---------- Bắt đầu giải ---------- */
/* Tạo đội đối thủ TRỘN NGẪU NHIÊN: mỗi vai trò lấy 1 người từ bất kỳ đội/năm nào.
   Vòng càng sâu, đối thủ càng mạnh (target = chỉ số mong muốn). */
function makeOpp(stageIdx, name, banned) {
  const target = [84, 86, 88, 91][stageIdx];
  const all = TEAMS.flatMap((t) => t.players);
  const used = new Set(banned);                       // không lấy người đã có trong đội bạn
  const players = ROLES.map((role) => {
    const pool = all.filter((p) => p.role === role && !used.has(p.name))
                    .sort((a, b) => Math.abs(a.rating - target) - Math.abs(b.rating - target))
                    .slice(0, 6);                     // 6 người gần chỉ số mục tiêu nhất
    const p = pickOne(pool);
    used.add(p.name);
    return p;
  });
  // Map tủ của đội trộn = 3 map xuất hiện nhiều nhất trong đội gốc của các thành viên
  const count = {};
  players.forEach((p) => p.team.maps.forEach((m) => (count[m] = (count[m] || 0) + 1)));
  const maps = Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 3);
  return { name: teamInitials(players), maps, players, event: "Đội hình trộn ngẫu nhiên" };
}

function startTournament() {
  const names = shuffle(OPP_NAMES);
  const mine = myPlayers().map((p) => p.name);
  S.opps = STAGES.map((_, i) => makeOpp(i, names[i], mine));
  S.stage = 0;
  startVeto();
}

/* ---------- Ban/pick map ---------- */
function startVeto() {
  const stage = STAGES[S.stage];
  S.series = {
    opp: S.opps[S.stage],
    bo: stage.bo,
    steps: stage.bo === 5 ? VETO_BO5 : VETO_BO3,
    step: 0,
    status: {},     // { Ascent: {type:"ban", by:"me"} }
    order: [],      // các map sẽ đánh, theo thứ tự
    games: [],      // kết quả từng map
    myW: 0, opW: 0,
    log: [],
    aiBusy: false,
  };
  S.phase = "veto";
  render();
}

function applyVeto(mapName) {
  const sr = S.series;
  const [who, type] = sr.steps[sr.step];
  sr.status[mapName] = { type, by: who };
  if (type === "pick" || type === "decider") sr.order.push(mapName);
  sr.step++;
  // Bước cuối (decider) tự động lấy map còn lại
  if (sr.step < sr.steps.length && sr.steps[sr.step][1] === "decider") {
    const left = MAPS.find((m) => !sr.status[m.name]);
    sr.status[left.name] = { type: "decider", by: "-" };
    sr.order.push(left.name);
    sr.step++;
  }
  render();
}

function aiVeto() {
  const sr = S.series;
  const type = sr.steps[sr.step][1];
  const free = MAPS.filter((m) => !sr.status[m.name]).map((m) => m.name);
  // Đối thủ đánh giá: map có lợi cho họ = họ thích + bạn yếu
  const value = (m) => (oppLikes(sr.opp, m) ? 3 : 0) - myBonus(m) + Math.random();
  free.sort((a, b) => value(b) - value(a));
  // Cấm map tệ nhất với họ, chọn map tốt nhất với họ
  applyVeto(type === "ban" ? free[free.length - 1] : free[0]);
}

/* ---------- Thi đấu ---------- */
function line(tpl, players) {
  return tpl.replace("{p}", pickOne(players).name).replace("{s}", pickOne(["A", "B", "C"]))
            .replace("{r}", rand(3, 24)).replace("{n}", rand(2, 4));
}

function playMap() {
  const sr = S.series;
  const map = sr.order[sr.games.length];
  const win = Math.random() < winChance(map);
  let hi = 13, lo;
  if (Math.random() < 0.15) { hi = pickOne([14, 15]); lo = hi - 2; }   // hiệp phụ
  else lo = rand(3, 11);
  const game = { map, win, my: win ? hi : lo, op: win ? lo : hi };
  sr.games.push(game);
  win ? sr.myW++ : sr.opW++;

  const mine = myPlayers(), theirs = sr.opp.players;
  sr.log = [];
  const n = 3;
  for (let i = 0; i < n; i++) {
    const good = win ? i < 2 : i === 0;
    sr.log.push(good ? { good: true, text: line(pickOne(GOOD), mine) } : { good: false, text: line(pickOne(BAD), theirs) });
  }
  render();
}

function endSeries() {
  const sr = S.series;
  S.history.push({ stage: STAGES[S.stage].name, opp: label(sr.opp), score: `${sr.myW}-${sr.opW}`, win: sr.myW > sr.opW });
}
