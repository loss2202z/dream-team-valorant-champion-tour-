/* =========================================================
   ui.js – VẼ GIAO DIỆN
   Chứa: render() (vẽ lại toàn bộ), thanh tiến trình, khung "Đội của bạn", khung đối thủ,
   bảng thông số tuyển thủ, và màn hình từng giai đoạn: chọn đội, ban/pick, thi đấu, kết quả.
   Người mới muốn sửa CHỮ hiện trên màn hình (tiêu đề, nút bấm...) thì tìm trong các hàm render* ở đây.
   ========================================================= */
/* =========================================================
   4. VẼ GIAO DIỆN
   ========================================================= */
function render() {
  renderSteps();
  renderLineup();
  if (S.phase === "draft") renderDraft();
  if (S.phase === "veto") renderVeto();
  if (S.phase === "series") renderSeries();
  if (S.phase === "result") renderResult();
}

function renderSteps() {
  const names = ["Chọn đội hình", ...STAGES.map((s) => s.name)];
  let current = S.phase === "draft" ? 0 : S.stage + 1;
  $("#steps").innerHTML = names.map((n, i) => {
    let cls = i === current && S.phase !== "result" ? "on" : i < current ? "done" : "";
    return `<li class="${cls}">${n}</li>`;
  }).join("");
}

function renderLineup() {
  $("#slots").innerHTML = ROLES.map((role) => {
    const p = S.lineup[role];
    const face = p ? avatar(p) : `<span class="ava" data-role="${role}"><b>?</b></span>`;
    return `<div class="slot ${p ? "" : "empty"}" data-role="${role}">
      <span class="bar"></span>
      ${face}
      <div>
        <div class="role-label">${role}</div>
        <div class="pname">${p ? pn(p) : "Trống"}</div>
        <div class="pteam">${p ? logo(p.team) + `<span>${label(p.team)}</span>` : "<span>Chưa chọn</span>"}</div>
      </div>
      <span class="rating">${p ? p.rating : ""}</span>
    </div>`;
  }).join("");
  $("#filled").textContent = filledCount() ? `${myTeamName()} · ${filledCount()}/5` : "0/5";
  $("#power").textContent = filledCount() ? myPower().toFixed(1) : "–";
  const ms = synergy(myPlayers());
  $("#syn").innerHTML = `<span>Ăn ý <b>+${ms.total.toFixed(2)}</b></span><small>${synergyText(ms)}</small>`;

  // Ô easter egg: đủ 5 người cùng đội → thông báo thưởng; từ 2 người trở lên → hiện tiến độ
  const egg = $("#egg");
  const ft = fullTeam();
  const prog = teamProgress();
  if (ft) {
    egg.hidden = false;
    egg.className = "egg done";
    egg.innerHTML = `${logo(ft)}<div><b>Đội hình nguyên bản: ${label(ft)}</b><span>Sức mạnh trung bình +${FULL_TEAM_BONUS}</span></div>`;
  } else if (prog && prog.n >= 2 && S.phase === "draft") {
    egg.hidden = false;
    egg.className = "egg";
    egg.innerHTML = `${logo(prog.team)}<div><b>${prog.n}/5 người của ${label(prog.team)}</b><span>Gom đủ cả đội để mở khoá bí mật…</span></div>`;
  } else egg.hidden = true;

  // Thanh đội ở đáy màn hình (điện thoại)
  const mini = ROLES.map((role) => S.lineup[role]
    ? avatar(S.lineup[role], "sm")
    : `<span class="ava sm" data-role="${role}"><b>?</b></span>`).join("");
  $("#dock").innerHTML = `<div class="faces">${mini}</div>
    <div class="dock-power">Đội của bạn ${filledCount()}/5<b>${fullTeam() ? "★ " : ""}${filledCount() ? myPower().toFixed(1) : "–"}</b></div>
    <span class="chev">▲</span>`;
  renderOpponent();
}

/* Khung đội đối thủ (bên phải, dưới đội của bạn) */
function renderOpponent() {
  const box = $("#oppBox");
  const show = !!S.series && (S.phase === "veto" || S.phase === "series");
  box.hidden = !show;
  document.querySelector(".layout").classList.toggle("vs3", show);   // bật bố cục 3 cột
  document.body.classList.toggle("wide", show);
  if (!show) return;
  const opp = S.series.opp;
  $("#oppName").textContent = label(opp);
  $("#oppSlots").innerHTML = opp.players.map((p) => `<div class="slot" data-role="${p.role}">
      <span class="bar"></span>
      ${avatar(p)}
      <div>
        <div class="role-label">${p.role}</div>
        <div class="pname">${pn(p)}</div>
        <div class="pteam">${logo(p.team)}<span>${label(p.team)}</span></div>
      </div>
      <span class="rating">${p.rating}</span>
    </div>`).join("");
  $("#oppPower").textContent = oppPower(opp).toFixed(1);
  const os = synergy(opp.players);
  $("#oppSyn").innerHTML = `<span>Ăn ý <b>+${os.total.toFixed(2)}</b></span><small>${synergyText(os)}</small>`;
  $("#oppMaps").textContent = `Map tủ: ${opp.maps.join(", ")}. ${opp.event}.`;
}

function setPanel(html) {
  const panel = $("#panel");
  panel.innerHTML = html;
  panel.classList.remove("pop");
  void panel.offsetWidth;    // mẹo để chạy lại animation
  panel.classList.add("pop");
  // Nếu khung đã bị cuộn khuất phía trên (hay gặp trên điện thoại) thì cuộn lên lại
  if (panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ block: "start" });
}

/* Bảng thông số tuyển thủ (hiện khi rê chuột / chạm vào tuyển thủ) */
function showStats(p) {
  const box = $("#statBox");
  if (!box || !p) return;
  const s = stats(p);
  const why = blockReason(p);
  box.dataset.role = p.role;
  box.innerHTML = `
    <div class="sb-head">${avatar(p, "lg")}
      <div><div class="name">${pn(p)}</div>
      <div class="role-label team-name">${p.role} · ${logo(p.team)}${label(p.team)}</div>
      ${why ? `<div class="meta">Không chọn được: ${why}</div>` : ""}</div>
      <span class="rating big">${p.rating}</span></div>
    <div class="sb-grid">
      <div><span>Rating vlr</span><b>${s.r}</b></div>
      <div><span>ACS</span><b>${s.acs}</b></div>
      <div><span>K/D</span><b>${s.kd}</b></div>
      <div><span>KAST</span><b>${s.kast}</b></div>
      <div><span>ADR</span><b>${s.adr}</b></div>
      <div><span>FK:FD</span><b>${s.fkfd}</b></div>
      <div><span>HS%</span><b>${s.hs}</b></div>
      <div class="wide"><span>Map sở trường</span><b>${p.team.maps.join(", ")}</b></div>
    </div>
    <p class="note">Số liệu thật trên vlr.gg (${p.team.event}). Điểm ${p.igl ? p.baseRating : p.rating} được tính bằng cách so Rating với mặt bằng của chính giải đó, để các năm công bằng với nhau.${p.igl ? ` Là IGL nên được cộng thêm +${IGL_BONUS} → ${p.rating}.` : ""}</p>
    ${TOUCH && !why && S.chosenTeam ? `<button class="btn" data-act="confirm" data-i="${S.chosenTeam.players.indexOf(p)}">Chọn ${p.name}</button>` : ""}`;
  // Đánh dấu thẻ đang xem
  document.querySelectorAll(".card.player").forEach((c) =>
    c.classList.toggle("picked", S.chosenTeam && +c.dataset.i === S.chosenTeam.players.indexOf(p)));
}

/* ---------- Giai đoạn chọn đội hình ---------- */
function renderDraft() {
  const left = 5 - filledCount();

  if (left === 0) {
    const ft = fullTeam();
    setPanel(`<div class="box-title"><h2>Đội hình đã đủ</h2></div>
      ${ft ? `<div class="unlock"><b>🥚 Mở khoá: Đội hình nguyên bản ${label(ft)}!</b>
        Cả 5 người cùng đội, cùng năm, phối hợp ăn ý → sức mạnh trung bình +${FULL_TEAM_BONUS}.</div>` : ""}
      <div class="ready">
        <div class="faces">${myPlayers().map((p) => avatar(p, "lg")).join("")}</div>
        <p>5 người đã sẵn sàng. Đội của bạn sẽ đánh lần lượt Vòng bảng, Tứ kết, Bán kết (Bo3) và Chung kết (Bo5). Trước mỗi loạt trận sẽ có ban/pick map.</p>
      </div>
      <div class="row"><button class="btn" data-act="start">Vào giải đấu</button></div>`);
    return;
  }

  if (S.chosenTeam) {
    const t = S.chosenTeam;
    const rows = t.players.map((p, i) => {
      const why = blockReason(p);
      // Thẻ dọc kiểu "broadcast": chỉ số to ở góc, ảnh lớn ở giữa, tên ở dưới
      return `<button class="card player pcard" data-role="${p.role}" data-act="player" data-i="${i}" ${why ? "disabled" : ""}>
        <span class="pc-top"><span class="rating">${p.rating}</span><span class="pc-role">${p.role.slice(0, 3)}</span></span>
        ${avatar(p, "xl")}
        <span class="pc-foot"><span class="name">${pn(p)}</span><span class="role-label">${why || p.role}</span></span>
      </button>`;
    }).join("");
    const free = t.players.filter((p) => !blockReason(p));
    setPanel(`<div class="box-title"><h2 class="team-name">${logo(t, "lg")}Chọn tuyển thủ · ${label(t)}</h2><span class="tag">${t.event}</span></div>
      <div class="maps-chips"><span class="note">Map sở trường:</span>${t.maps.map((m) => `<span class="chip">${m}</span>`).join("")}</div>
      <p class="note" style="margin:0">${TOUCH ? "Chạm vào một tuyển thủ để xem thông số, rồi bấm nút Chọn." : "Rê chuột (hoặc nhấn Tab) vào một tuyển thủ để xem thông số. Bấm để chọn."}</p>
      <div class="players">${rows}</div>
      ${free.length ? "" : `<p>Đội này không còn ai chọn được. <button class="btn ghost" data-act="back">Chọn đội khác</button></p>`}
      <div class="statbox" id="statBox"></div>`);
    showStats(free[0] || t.players[0]);
    return;
  }

  if (S.offer.length) {
    const cards = S.offer.map((t, i) => {
      const roster = t.players.map((p) => `<div class="${blockReason(p) ? "full" : "open"}" data-role="${p.role}"><span>${pn(p)}</span><span>${p.role}</span></div>`).join("");
      // Thứ hạng quyết định màu viền thẻ: vô địch = vàng, á quân = bạc, còn lại = đỏ
      const place = t.event.startsWith("Vô địch") ? "champ" : t.event.startsWith("Á quân") ? "runner" : "entry";
      return `<button class="card tcard" data-place="${place}" data-act="team" data-i="${i}">
        <span class="tc-mark" aria-hidden="true">${logo(t, "xl")}</span>
        <span class="tc-place">${place === "champ" ? "🏆 Vô địch" : place === "runner" ? "Á quân" : "Dự giải"}</span>
        <span class="name team-name">${logo(t, "lg")}${label(t)}</span>
        <span class="meta">${t.event}</span>
        <div class="faces">${t.players.map((p) => avatar(p, "sm" + (blockReason(p) ? " off" : ""))).join("")}</div>
        <div class="mini-roster">${roster}</div>
      </button>`;
    }).join("");
    setPanel(`<div class="box-title"><h2>Chọn 1 đội</h2><span class="tag">Còn ${left} vị trí trống</span></div>
      <div class="grid3">${cards}</div>
      <div class="row"><button class="btn ghost" data-act="reroll" ${S.rerolls ? "" : "disabled"}>Quay lại (còn ${S.rerolls} lượt)</button></div>`);
    return;
  }

  const toast = S.toast;
  S.toast = "";                      // thông báo thưởng chỉ hiện 1 lần
  setPanel(`<div class="box-title"><h2>Quay đội</h2><span class="tag">Lượt ${6 - left}/5 · còn ${S.rerolls} lượt quay lại</span></div>
    ${toast ? `<div class="egg done">${toast}</div>` : ""}
    <div class="spin-stage">
      <span class="tag">3 đội huyền thoại ngẫu nhiên</span>
      <div class="spinner" id="spinner">? ? ?</div>
      <button class="btn" data-act="spin">Quay</button>
    </div>`);
}

/* ---------- Ban/pick map ---------- */
function renderVeto() {
  const sr = S.series;
  const stage = STAGES[S.stage];
  const done = sr.step >= sr.steps.length;
  const current = done ? null : sr.steps[sr.step];
  const myTurn = current && current[0] === "me";

  const seq = sr.steps.map(([who, type], i) => {
    const txt = type === "decider" ? "Map quyết định" : `${who === "me" ? "Bạn" : "Đối thủ"} ${type === "ban" ? "cấm" : "chọn"}`;
    const cls = (i < sr.step ? "past " : i === sr.step ? "now " : "") + (type === "decider" ? "dec" : who);
    return `<span class="${cls}">${txt}</span>`;
  }).join("");

  const maps = MAPS.map((m) => {
    const st = sr.status[m.name];
    let stamp = "";
    if (st) {
      if (st.type === "ban") stamp = `<span class="stamp ban">${st.by === "me" ? "BẠN CẤM" : "ĐT CẤM"}</span>`;
      else if (st.type === "pick") stamp = `<span class="stamp ${st.by === "me" ? "pick-me" : "pick-op"}">MAP ${sr.order.indexOf(m.name) + 1} · ${st.by === "me" ? "BẠN CHỌN" : "ĐT CHỌN"}</span>`;
      else stamp = `<span class="stamp dec">MAP ${sr.order.indexOf(m.name) + 1} · QUYẾT ĐỊNH</span>`;
    }
    const b = myBonus(m.name);
    const hint = `<span class="hint">Bạn: ${"★".repeat(b) || "–"}</span>${oppLikes(sr.opp, m.name) ? `<span class="hint op">ĐT mạnh</span>` : ""}`;
    const clickable = myTurn && !st;
    return `<button class="map ${st && st.type === "ban" ? "banned" : ""} ${st ? `is-${st.type} by-${st.by}` : ""}" style="--m1:${m.m1};--m2:${m.m2};--img:url('${mapLocal(m.name)}');--img2:url('${mapImg(m.name)}')"
      data-act="veto" data-map="${m.name}" ${clickable ? "" : "disabled"}>
      ${stamp}<span class="mname">${m.name}</span><span class="hints">${hint}</span>
    </button>`;
  }).join("");

  let turn;
  if (done) turn = `<div class="turn">Ban/pick xong: ${sr.order.join(" → ")}</div>`;
  else if (myTurn) turn = `<div class="turn me">Lượt của bạn: ${current[1] === "ban" ? "CẤM 1 map" : "CHỌN 1 map"}</div>`;
  else turn = `<div class="turn op">${label(sr.opp)} đang ${current[1] === "ban" ? "cấm" : "chọn"} map…</div>`;

  setPanel(`<div class="box-title"><h2>${stage.name} · Bo${sr.bo}</h2><span class="tag">Đối thủ: ${label(sr.opp)}</span></div>
    <div class="veto-seq">${seq}</div>
    ${turn}
    <div class="maps ${myTurn ? "turn-" + current[1] : ""}">${maps}</div>
    <p class="note">★ = số tuyển thủ của bạn có map này là sở trường. "ĐT mạnh" = map tủ của đối thủ.</p>
    ${done ? `<div class="row"><button class="btn" data-act="toSeries">Bắt đầu loạt đấu</button></div>` : ""}`);

  // Đối thủ tự động ban/pick sau một chút
  if (current && current[0] === "op" && !sr.aiBusy) {
    sr.aiBusy = true;
    setTimeout(() => { sr.aiBusy = false; aiVeto(); }, 850);
  }
}

/* ---------- Thi đấu ---------- */
function renderSeries() {
  const sr = S.series;
  const stage = STAGES[S.stage];
  const need = Math.ceil(sr.bo / 2);
  const over = sr.myW === need || sr.opW === need;

  const rows = sr.order.map((m, i) => {
    const g = sr.games[i];
    const cls = g ? (g.win ? "w" : "l") : over ? "skip" : i === sr.games.length ? "next" : "";
    const by = sr.status[m];
    const who = by.type === "decider" ? "Quyết định" : by.by === "me" ? "Bạn chọn" : "ĐT chọn";
    let right = `<span class="mscore">–</span><span class="res">${who}</span>`;
    if (g) right = `<span class="mscore">${g.my} : ${g.op}</span><span class="res ${cls}">${g.win ? "Thắng" : "Thua"}</span>`;
    else if (over) right = `<span class="mscore">–</span><span class="res">Không cần đánh</span>`;
    return `<div class="srow ${cls}"><span class="num">#${i + 1}</span><span class="mapn">${m}</span>${right}</div>`;
  }).join("");

  const log = sr.log.map((l) => `<p class="${l.good ? "good" : "bad"}">${l.text}</p>`).join("");

  let action = "";
  if (!over) {
    const next = sr.order[sr.games.length];
    action = `<button class="btn" data-act="play">Đánh map ${sr.games.length + 1}: ${next}</button>
              <span class="chance"><span class="note">Tỉ lệ thắng ước tính: ${Math.round(winChance(next) * 100)}%</span><span class="meter"><i style="width:${Math.round(winChance(next) * 100)}%"></i></span></span>`;
  } else if (sr.myW === need) {
    action = S.stage === STAGES.length - 1
      ? `<button class="btn" data-act="finish">Xem kết quả</button>`
      : `<button class="btn" data-act="next">Vào ${STAGES[S.stage + 1].name}</button>`;
  } else {
    action = `<button class="btn" data-act="finish">Xem kết quả</button>`;
  }

  setPanel(`<div class="box-title"><h2>${stage.name} · Bo${sr.bo}</h2><span class="tag">Thắng ${need} map để đi tiếp</span></div>
    <div class="versus">
      <div class="side"><h3>${myTeamName()}</h3>
        <div class="faces">${myPlayers().map((p) => avatar(p, "md")).join("")}</div>
        <div class="names">${myPlayers().map((p) => p.name).join(" · ")}</div></div>
      <div class="score" aria-label="Tỉ số ${sr.myW} - ${sr.opW}"><span class="me ${sr.myW > sr.opW ? "lead" : ""}">${sr.myW}</span><i>:</i><span class="op ${sr.opW > sr.myW ? "lead" : ""}">${sr.opW}</span></div>
      <div class="side right"><h3>${label(sr.opp)}</h3>
        <div class="faces">${sr.opp.players.map((p) => avatar(p, "md")).join("")}</div>
        <div class="names">${sr.opp.players.map((p) => p.name).join(" · ")}</div></div>
    </div>
    <div class="series">${rows}</div>
    ${log ? `<div class="log">${log}</div>` : ""}
    <div class="row">${action}</div>`);
}

/* ---------- Kết quả ---------- */
function renderResult() {
  const last = S.history[S.history.length - 1];
  const champ = last.win && S.history.length === STAGES.length;
  const title = champ ? "Vô địch!" : `Dừng bước ở ${last.stage}`;
  const hist = S.history.map((h) => `<div><span>${h.stage} · ${h.opp}</span><span class="res ${h.win ? "w" : "l"}">${h.score}</span></div>`).join("");
  const ft = fullTeam();
  S.finalText = `Valorant Champion Tour: ${title}\n` +
    (ft ? `★ Đội hình nguyên bản ${label(ft)} (+${FULL_TEAM_BONUS})\n` : "") +
    ROLES.map((r) => `${r}: ${S.lineup[r].name} (${label(S.lineup[r].team)})`).join("\n") + "\n" +
    S.history.map((h) => `${h.stage} vs ${h.opp}: ${h.score}`).join("\n");

  setPanel(`<div class="result-card ${champ ? "champ" : ""}">
      ${champ ? `<span class="trophy" aria-hidden="true">🏆</span>` : ""}
      <span class="tag">Đội của bạn đã đi tới</span>
      <h2 class="result-head ${champ ? "champ" : ""}">${title}</h2>
      ${ft ? `<div class="egg done">${logo(ft)}<div><b>Đội hình nguyên bản: ${label(ft)}</b><span>Sức mạnh trung bình +${FULL_TEAM_BONUS}</span></div></div>` : ""}
      <div class="faces">${myPlayers().map((p) => avatar(p)).join("")}</div>
      <div class="history">${hist}</div>
      <div class="row" style="justify-content:center">
        <button class="btn" data-act="again">Chơi lại</button>
        <button class="btn ghost" data-act="copy" id="copyBtn">Sao chép kết quả</button>
      </div>
      <textarea id="copyBox" class="copy-box" rows="8" hidden>${S.finalText}</textarea>
    </div>`);
}
