/* =========================================================
   main.js – KHỞI ĐỘNG GAME (file nạp cuối cùng)
   Chứa: xử lý bấm nút trong khung giữa (theo thuộc tính data-act), thanh đội ở đáy (điện thoại),
   rê chuột để xem thông số, và lệnh newGame() để bắt đầu.
   Người mới muốn thêm một nút mới thì đặt data-act="ten-nut" trong HTML (ui.js) rồi thêm 1 dòng if ở đây.
   ========================================================= */
/* =========================================================
   5. XỬ LÝ CLICK (dùng 1 listener cho cả khung)
   ========================================================= */
$("#panel").addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled) return;
  const act = el.dataset.act;

  if (act === "spin") spin();
  if (act === "reroll") { S.rerolls--; S.offer = []; render(); spin(); }
  if (act === "team") { S.chosenTeam = S.offer[+el.dataset.i]; render(); }
  if (act === "back") { S.chosenTeam = null; render(); }
  if (act === "player") {
    if (TOUCH) {                       // điện thoại: chạm = xem thông số, cuộn tới bảng thông số
      showStats(S.chosenTeam.players[+el.dataset.i]);
      $("#statBox").scrollIntoView({ behavior: "smooth", block: "end" });
    } else pickPlayer(+el.dataset.i);  // máy tính: bấm = chọn luôn
  }
  if (act === "confirm") pickPlayer(+el.dataset.i);
  if (act === "start") startTournament();
  if (act === "veto") applyVeto(el.dataset.map);
  if (act === "toSeries") { S.phase = "series"; render(); }
  if (act === "play") playMap();
  if (act === "next") { endSeries(); S.stage++; startVeto(); }
  if (act === "finish") { endSeries(); S.phase = "result"; render(); }
  if (act === "again") newGame();
  if (act === "copy") {
    const box = $("#copyBox");
    navigator.clipboard.writeText(S.finalText)
      .then(() => { el.textContent = "Đã sao chép"; })
      .catch(() => { box.hidden = false; box.select(); el.textContent = "Bôi đen để copy"; });
  }
});

/* Thanh đội ở đáy (điện thoại): chạm để mở / đóng "Đội của bạn" */
$("#dock").addEventListener("click", () => {
  const open = $("#myBox").classList.toggle("open");
  $("#dock").setAttribute("aria-expanded", open);
});

/* Rê chuột / Tab vào tuyển thủ → hiện thông số */
function hoverPlayer(e) {
  const el = e.target.closest('[data-act="player"]');
  if (el && S.chosenTeam) showStats(S.chosenTeam.players[+el.dataset.i]);
}
$("#panel").addEventListener("mouseover", hoverPlayer);
$("#panel").addEventListener("focusin", hoverPlayer);

newGame();
