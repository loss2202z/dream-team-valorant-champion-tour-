/* LOGIC GAME: dữ liệu đội, quay đội, ban/pick, mô phỏng trận đấu */
/* =========================================================
   1. DỮ LIỆU
   Chủ nhân có thể tự thêm đội, sửa chỉ số ở đây.
   Vai trò: D = Duelist, I = Initiator, C = Controller, S = Sentinel, F = Flex
   ========================================================= */
const ROLES = ["Duelist", "Initiator", "Controller", "Sentinel", "Flex"];
const ROLE_CODE = { D: "Duelist", I: "Initiator", C: "Controller", S: "Sentinel", F: "Flex" };

const MAPS = [
  { name: "Ascent",  m1: "#3b6fb6", m2: "#c9a56b" },
  { name: "Bind",    m1: "#b5652c", m2: "#e0b45c" },
  { name: "Haven",   m1: "#5a7a3a", m2: "#c8a66a" },
  { name: "Icebox",  m1: "#2a8fbf", m2: "#cde8f5" },
  { name: "Lotus",   m1: "#6c3c8f", m2: "#e29ab5" },
  { name: "Split",   m1: "#8c2f3a", m2: "#4a7fa8" },
  { name: "Sunset",  m1: "#d9662b", m2: "#7a3b8f" },
];

/* ẢNH BẢN ĐỒ (nguồn: valorant-api.com). Chỉ cần mã id, đường dẫn đầy đủ được ghép ở hàm mapImg() */
const MAP_ID = {
  Ascent: "7eaecc1b-4337-bbf6-6ab9-04b8f06b3319",
  Bind:   "2c9d57ec-4431-9c5e-2939-8f9ef6dd5cba",
  Haven:  "2bee0dc9-4ffe-519b-1cbd-7fbe763a6047",
  Icebox: "e2ad5c54-4114-a870-9641-8ea21279579a",
  Lotus:  "2fe4ed3a-450a-948b-6d6b-e89a78e680a9",
  Split:  "d960549e-485c-e861-8d71-aa9d1aed12a2",
  Sunset: "92584fbe-486a-b1b2-9faa-39b0f486b498",
};
const mapImg = (name) => `https://media.valorant-api.com/maps/${MAP_ID[name]}/splash.png`;
/* Ảnh map đã tải sẵn trong thư mục img/ (ưu tiên dùng cái này) */
const mapLocal = (name) => `img/map_${name}.jpg`;

/* ẢNH TUYỂN THỦ (nguồn: vlr.gg). Ghép thành https://owcdn.net/img/<mã>.png
   Ai không có ở đây (hoặc ảnh lỗi) sẽ hiện chữ viết tắt thay thế. */
const PHOTO = {
  aspas: "6977f8cf0996f", TenZ: "6416950ce6638", SicK: "6399a54fc4472", zombs: "6399aa246e538",
  dapr: "65adacebec3e3", ShahZaM: "6409c86cb5488", sheydos: "65e74c694b17e", d3ffo: "60a0cf20e6b13",
  Redgar: "60a0cf0e69630", nAts: "69735612b9b30", Chronicle: "6ab5087447659", cNed: "696fd4808fcf3",
  BONECOLD: "65251867d8450", starxo: "697767895bac5", Kiles: "68644d88dad09", zeek: "68644db3bfd7d",
  Victor: "64169062bfcf2", crashies: "687e2c376a05d", Marved: "6207474eb81b1", yay: "67b5552720305",
  ardiis: "6416904081146", Shao: "6792501581f4f", ANGE1: "6792500c3f0df", SUYGETSU: "642eabfbd9478",
  Zyppan: "69a8bfacbffc8", Sacy: "6416954a0788d", pANcada: "6889ddd3735b1", Less: "69e64fe599b45",
  saadhak: "69e6509789324", BuZz: "696cbe96ec066", stax: "696cbe19de8ff", MaKo: "676b9d064081b",
  Zest: "63eba27ae8542", Rb: "69d5f87b7c32d", Derke: "6af3c12d9ec73", Leo: "65d5cb904fc7c",
  Boaster: "687e2c495dcc6", Alfajer: "687e2c40ac175", Ethan: "6974068bad561", C0M: "641693c3a0312",
  Boostio: "641693760f427", jawgemo: "64169400bfed7", something: "69735f396861f", Jinggg: "69735f0889a6b",
  mindfreak: "67c70182b6186", d4v41: "69735f207c9bf", f0rsakeN: "69735f135cf21", t3xture: "676ba04aee5f9",
  Munchkin: "696cbebe97d8d", Karon: "676ba061b7251", Meteor: "696cbecabc2af", Lakia: "65f66e9636e73",
  zekken: "69742b2cdd6c3", Zellsis: "671b20fca8019", johnqt: "69741441b9923", ZmjjKK: "677fe40edf9da",
  Smoggy: "677fe435edc57", CHICHOO: "677fe4289bb34", nobody: "677fe4210de6e", S1Mon: "677fe418eaaf8",
  MiniBoo: "697356d4e6f01", RieNs: "69778b71c9366", Boo: "6af3c176df49b", benjyfishy: "69778b2bf3e20",
  Wo0t: "69778b5885054", Sylvan: "6757d389c06f5", iZu: "696cbeb2ce31f", mada: "697406cf6b086",
  brawk: "697426e1f3308", s0m: "64169001cb7f4", skuba: "6974067806f34", kaajak: "687e2c5192fe5",
  cauanzin: "69e024587afee", tuyz: "66306e474531d", Benkai: "643f88553ede3", Foxy9: "676ba0170dbab",
  dephh: "641695371ca2b",
  // 2026
  tkzin: "69e655026b8a8", DaviH: "69a8be6cb643d", Darker: "69e02450abf75", lukxo: "69e023fe3a5b8",
  Jamppi: "6ab5089ee4194", Sayonara: "6ab508c3c22c0", PROFEK: "6ab508b34dc82", Dambi: "69d5f88fbaaa2",
  Xross: "69d5f8a5ee90d", Francis: "69d5f885417ec", Ivy: "69d5f899c514c", kiNgg: "69234b213a609",
  blowz: "69234aef86f4b", sato: "69234b72ce3db", Neon: "69234b3d0a58d", invy: "69735f4a21e3b",
  hiro: "67925026116a0",

  // Đội mới (top 4 các giải)
  leaf: "6613103dd51a4", xeta: "63d222a2ca44c", mitch: "696eb214bb188", Xeppaa: "679c223b5ed99", vanity: "66193fd86424a", Mistic: "6af4cb416cde1", MAGNUM: "6a350dd0914c4", doma: "68644d64be9a2", keloqz: "65a9a0aec06bc", nukkye: "646bd0481fdfd", koldamenta: "6422335a3470e", AvovA: "657859cf034d5", Mixwell: "637dfc753843c", keznit: "687bfb08ac062", Mazino: "69742ba0b7d17", NagZ: "69e654eb9c676", Klaus: "63828f6495831", delz1k: "60b6c9224021c", solo: "676ba06a8c461", FiNESSE: "64168fe1322dd", effys: "6224ab028a0a6", penny: "6409c8a23952d", SugarZ3ro: "6a3f3a7b079c3", Laz: "65dc4f086de87", TENNN: "67934b28300db", Dep: "678a91bae6ff9", crow: "65dc4f3024b19", Haodong: "678247ccb12a1", qRaxs: "65dbc2508d984", AtaKaptan: "65dbdd988fc0f", MrFaliN: "697aba35e69bd", yetujey: "697ab948ca75e", valyn: "65e4660ee20e5", JonahP: "65e4636c00e46", icy: "6877368f626ce", trent: "65e466071ca19", qck: "697a76ff5ff78", tex: "69742b4f94c53", Monyet: "6821f747b910a", Flashback: "676b9cfda9d77", HYUNMIN: "676b9d1f6a2cd", BeYN: "6360e2fa70458", free1ng: "676b9d177fab9", PatMen: "6a19607c9c6c7", trexx: "6af3c141c0fed", Kicks: "677d6506baa65", Sayf: "69753c0206718", Spring: "677d1dbded193", Juicy: "677d1e0000b8e", SiuFatBB: "677d1d70cab8d", Lysoar: "677d1df2d375a", Yuicaw: "677d1d79e76fc", Cryocells: "69704e38872a4", Timotino: "69704e811ce7c", Asuna: "69704e530cfac", bang: "69704e67e3e2b", vora: "69704e204d563", xeus: "697ab97a4855f", sociablEE: "680a926893d7b", KROSTALY: "697aba0af3cd9", BABYBAY: "6224a67aabf26", spike: "69234b7d30781", keiko: "697406c5ecbcd", happywei: "6782528e85d4c", Rarga: "6782528608fd1", WsLeo: "6585b7ad2cb28", Sato: "69234b72ce3db",
};

/* Tạo khung ảnh đại diện: chữ viết tắt nằm dưới, ảnh nằm đè lên.
   Thử ảnh trong thư mục img/ trước; lỗi thì thử ảnh trên web (data-alt);
   lỗi nữa thì xoá ảnh để chữ viết tắt lộ ra. */
function imgError(el) {
  if (el.dataset.alt) { el.src = el.dataset.alt; el.dataset.alt = ""; }
  else el.remove();
}
function avatar(p, size = "") {
  const id = PHOTO[p.name];
  const img = id
    ? `<img src="img/p_${id}.png" data-alt="https://owcdn.net/img/${id}.png" alt="" loading="lazy" referrerpolicy="no-referrer" onload="this.classList.add('ok')" onerror="imgError(this)">`
    : "";
  return `<span class="ava ${size}" data-role="${p.role}"><b>${p.name.slice(0, 2)}</b>${img}</span>`;
}

/* DỮ LIỆU ĐỘI: tự động tạo từ bảng thống kê vlr.gg của 18 giải Masters/Champions 2021–2026.
   Mỗi giải lấy: vô địch, á quân + 2 đội đánh nhiều round nhất.
   Điểm = Rating của người đó so với MẶT BẰNG GIẢI (1.00 = trung bình giải = 85 điểm, ±0.10 = ±4 điểm).
   [tên, vai trò, điểm, [Rating, ACS, K/D, KAST%, ADR, FK:FD, HS%]] */
const TEAM_DATA = [
  ["100 Thieves", 2026, "Dự Champions 2026", ["Icebox", "Lotus", "Bind"],
    [["Cryocells","S",92,[1.17, 221, 1.39, 73, 142.3, 1.28, 24]], ["Timotino","D",89,[1.09, 238, 1.17, 72, 153.5, 1.12, 25]], ["Asuna","F",88,[1.07, 203, 1.08, 71, 128.7, 1.64, 22]], ["bang","C",88,[1.07, 198, 1.09, 76, 129.4, 1.1, 34]], ["vora","I",85,[0.98, 175, 0.96, 75, 119.4, 1.2, 26]]]],
  ["FUT Esports", 2026, "Dự Masters London 2026", ["Split", "Bind", "Icebox"],
    [["xeus","D",87,[1.04, 223, 1.08, 68, 145.9, 1.16, 39]], ["s0pp","F",87,[1.04, 222, 1.03, 70, 142.5, 1.2, 26]], ["yetujey","S",85,[1.01, 194, 0.98, 72, 134.7, 1.21, 27]], ["sociablEE","C",85,[0.99, 184, 0.97, 73, 117.3, 0.75, 24]], ["KROSTALY","I",84,[0.97, 175, 0.92, 74, 119.1, 1.08, 29]]]],
  ["G2 Esports", 2026, "Dự Masters Santiago 2026", ["Ascent", "Sunset", "Haven"],
    [["trent","I",91,[1.12, 202, 1.18, 76, 131.6, 1.08, 33]], ["valyn","C",87,[1.04, 196, 1.02, 75, 125.1, 1.17, 29]], ["jawgemo","D",85,[0.94, 211, 0.94, 69, 139.5, 1.08, 24]], ["leaf","F",84,[0.94, 194, 0.93, 70, 126.5, 1.06, 22]], ["BABYBAY","S",84,[1.07, 207, 1.08, 71, 139.4, 0.98, 27]]]],
  ["LOUD", 2026, "Vô địch Champions 2026", ["Sunset", "Haven", "Split"],
    [["lukxo","S",94,[1.22, 244, 1.41, 72, 153.8, 1.38, 24]], ["erde","F",94,[1.21, 224, 1.28, 77, 149.7, 0.82, 32]], ["tkzin","D",86,[1.02, 229, 1.09, 68, 152.9, 1, 36]], ["DaviH","I",85,[0.98, 161, 0.94, 73, 109.5, 1.36, 23]], ["Darker","C",82,[0.92, 175, 0.88, 74, 115.9, 0.96, 28]]]],
  ["Leviatán", 2026, "Vô địch Masters London 2026", ["Bind", "Haven", "Lotus"],
    [["Neon","S",93,[1.21, 226, 1.37, 75, 147.5, 1.57, 29]], ["spike","F",91,[1.15, 238, 1.21, 75, 151.8, 1.37, 25]], ["blowz","I",89,[1.1, 182, 1.09, 77, 123.3, 1.3, 33]], ["Sato","D",89,[1.1, 229, 1.16, 75, 151, 1.02, 30]], ["kiNgg","C",85,[1, 168, 1.04, 75, 110.5, 0.96, 27]]]],
  ["NRG", 2026, "Dự Masters Santiago 2026", ["Haven", "Ascent", "Bind"],
    [["keiko","S",90,[1.11, 216, 1.16, 74, 139.6, 1.42, 33]], ["skuba","C",89,[1.1, 208, 1.14, 74, 134.9, 1.23, 25]], ["mada","D",85,[1, 213, 1.01, 70, 134.3, 1.31, 27]], ["brawk","F",83,[0.95, 177, 0.86, 70, 126.1, 0.73, 23]], ["Ethan","I",81,[0.88, 164, 0.86, 71, 109.5, 0.66, 23]]]],
  ["Nongshim RedForce", 2026, "Vô địch Masters Santiago 2026", ["Split", "Lotus", "Haven"],
    [["Xross","I",91,[1.14, 206, 1.19, 78, 139.9, 4, 29]], ["Dambi","D",90,[1.11, 238, 1.19, 73, 142.4, 1.34, 18]], ["Ivy","S",89,[1.1, 207, 1.26, 73, 137, 1.58, 39]], ["Francis","F",89,[1.08, 223, 1.09, 77, 146.9, 1.27, 25]], ["Rb","C",83,[0.95, 165, 0.95, 74, 105.6, 1.14, 22]]]],
  ["Paper Rex", 2026, "Á quân Masters Santiago 2026", ["Lotus", "Split", "Haven"],
    [["d4v41","S",88,[1.08, 204, 1.2, 70, 138.3, 1.19, 31]], ["invy","I",91,[1.07, 199, 1.11, 74, 136.2, 0.79, 30]], ["something","D",88,[1.03, 195, 1.09, 71, 127.1, 1.02, 26]], ["Jinggg","F",88,[1.02, 213, 1.08, 74, 140.4, 0.95, 25]], ["f0rsakeN","C",83,[0.96, 205, 0.99, 72, 135.5, 0.86, 28]]]],
  ["Vitality", 2026, "Á quân Champions 2026", ["Lotus", "Haven", "Sunset"],
    [["Sayonara","I",89,[1.1, 203, 1.15, 71, 133.8, 1.17, 33]], ["Jamppi","D",85,[0.99, 205, 1.05, 70, 130.8, 0.69, 29]], ["PROFEK","C",84,[0.97, 175, 0.97, 74, 116.9, 0.88, 35]], ["Derke","S",84,[0.96, 214, 1.03, 67, 139.6, 1.1, 24]], ["Chronicle","F",83,[0.94, 204, 0.92, 68, 134.1, 1.08, 23]]]],
  ["Xi Lai Gaming", 2026, "Dự Masters London 2026", ["Icebox", "Ascent", "Split"],
    [["happywei","S",89,[1.09, 218, 1.07, 70, 146.8, 1.7, 34]], ["Rarga","D",82,[0.93, 192, 0.94, 69, 125.3, 0.87, 32]], ["Lysoar","C",82,[0.93, 184, 0.9, 73, 118.8, 0.76, 26]], ["NoMan","F",79,[0.86, 174, 0.84, 66, 114.7, 0.8, 29]], ["WsLeo","I",79,[0.84, 169, 0.77, 69, 112.5, 0.6, 25]]]],
  ["DRX", 2025, "Dự Champions 2025", ["Icebox", "Lotus", "Split"],
    [["Flashback","D",87,[1.04, 224, 1.12, 66, 144.3, 1.03, 24]], ["HYUNMIN","F",86,[1.02, 214, 1.11, 68, 141.3, 1.2, 40]], ["MaKo","C",86,[1.01, 172, 1.02, 72, 108.9, 0.86, 25]], ["BeYN","I",84,[0.97, 174, 0.98, 71, 114.5, 1.11, 28]], ["free1ng","S",80,[0.86, 161, 0.88, 68, 107.1, 1, 35]]]],
  ["EDG", 2025, "Dự Masters Bangkok 2025", ["Ascent", "Split", "Lotus"],
    [["CHICHOO","S",94,[1.23, 241, 1.27, 71, 158.1, 1.09, 28]], ["ZmjjKK","D",85,[1.01, 238, 1.04, 70, 151, 0.94, 23]], ["Smoggy","C",85,[1.01, 189, 0.93, 74, 124.6, 1.5, 30]], ["nobody","I",82,[0.94, 181, 0.9, 71, 123.9, 1, 30]], ["S1Mon","F",78,[0.83, 152, 0.75, 71, 100.7, 0.5, 30]]]],
  ["Fnatic", 2025, "Á quân Masters Toronto 2025", ["Lotus", "Split", "Haven"],
    [["Chronicle","F",89,[1.07, 203, 1.07, 70, 138.7, 1.2, 29]], ["kaajak","D",90,[1.15, 230, 1.2, 71, 148.2, 1.61, 32]], ["crashies","I",86,[1, 179, 0.97, 71, 120.3, 0.8, 31]], ["Boaster","C",80,[0.89, 146, 0.77, 70, 94, 0.5, 22]], ["Alfajer","S",90,[1.17, 257, 1.3, 73, 167.6, 1.62, 32]]]],
  ["G2 Esports", 2025, "Á quân Masters Bangkok 2025", ["Ascent", "Icebox", "Lotus"],
    [["trent","I",93,[1.21, 219, 1.21, 75, 146.9, 1, 25]], ["valyn","C",88,[1.08, 190, 1.06, 76, 122.1, 1.07, 23]], ["leaf","S",87,[1.06, 206, 1.09, 74, 137.5, 1.06, 24]], ["jawgemo","D",86,[1.03, 220, 1.06, 71, 142.9, 0.73, 23]], ["JonahP","F",84,[0.98, 185, 0.93, 78, 119.3, 1.15, 24]]]],
  ["Gen.G", 2025, "Dự Masters Toronto 2025", ["Lotus", "Haven", "Split"],
    [["t3xture","D",95,[1.23, 254, 1.44, 74, 159.5, 1.26, 28]], ["Karon","C",87,[1.03, 190, 1.09, 76, 125.6, 0.96, 31]], ["Ash","I",86,[1.02, 172, 1.05, 74, 118.3, 2, 31]], ["Munchkin","F",85,[0.99, 206, 1.02, 72, 134.1, 0.96, 22]], ["Foxy9","S",81,[0.88, 174, 0.98, 71, 111.6, 0.95, 32]]]],
  ["NRG", 2025, "Vô địch Champions 2025", ["Ascent", "Lotus", "Haven"],
    [["brawk","I",92,[1.16, 220, 1.17, 76, 144.7, 1.13, 17]], ["skuba","S",89,[1.09, 193, 1.17, 76, 124.9, 0.88, 30]], ["mada","D",85,[1, 211, 1.06, 66, 137.2, 0.84, 26]], ["s0m","C",85,[0.99, 194, 0.97, 75, 124.2, 0.77, 24]], ["Ethan","F",85,[0.98, 178, 0.93, 72, 115.1, 0.65, 24]]]],
  ["Paper Rex", 2025, "Vô địch Masters Toronto 2025", ["Haven", "Icebox", "Lotus"],
    [["f0rsakeN","C",88,[1.12, 209, 1.06, 74, 137.5, 1.19, 26]], ["Jinggg","F",88,[1.1, 229, 1.15, 73, 151.9, 1.08, 23]], ["d4v41","S",87,[1.07, 192, 1.12, 73, 131.7, 0.81, 26]], ["PatMen","I",82,[1.01, 191, 1.02, 73, 124.2, 0.75, 31]], ["something","D",86,[0.96, 189, 1, 73, 123.9, 0.93, 25]]]],
  ["T1", 2025, "Vô địch Masters Bangkok 2025", ["Split", "Haven", "Icebox"],
    [["iZu","S",90,[1.13, 202, 1.24, 75, 130.6, 1.2, 30]], ["BuZz","D",88,[1.08, 237, 1.12, 72, 150.4, 1.26, 17]], ["Meteor","F",86,[1.04, 230, 1.09, 71, 152.8, 1.5, 33]], ["stax","I",85,[1.01, 173, 1.01, 74, 120.3, 1, 31]], ["Sylvan","C",85,[1.02, 187, 0.97, 77, 114.6, 1.72, 27]]]],
  ["Vitality", 2025, "Dự Masters Bangkok 2025", ["Ascent", "Icebox", "Haven"],
    [["Derke","D",92,[1.18, 261, 1.2, 70, 166.8, 1.02, 22]], ["trexx","F",88,[1.09, 206, 1.02, 72, 134.3, 1.09, 19]], ["Less","C",86,[1.03, 202, 1.03, 68, 128.8, 0.54, 29]], ["Kicks","I",82,[0.94, 178, 0.93, 73, 115, 0.44, 27]], ["Sayf","S",75,[0.75, 155, 0.74, 69, 100.1, 0.75, 22]]]],
  ["Wolves Esports", 2025, "Dự Masters Toronto 2025", ["Sunset", "Haven", "Bind"],
    [["Spring","C",94,[1.21, 244, 1.23, 74, 160.1, 1.52, 29]], ["Juicy","D",83,[0.95, 215, 1, 67, 139.5, 1.07, 25]], ["SiuFatBB","I",82,[0.91, 151, 0.88, 70, 99.9, 0.75, 28]], ["Lysoar","F",82,[0.91, 174, 0.88, 72, 112.1, 1.27, 25]], ["Yuicaw","S",81,[0.89, 176, 0.89, 63, 117.3, 0.97, 27]]]],
  ["EDG", 2024, "Vô địch Champions 2024", ["Ascent", "Haven", "Sunset"],
    [["CHICHOO","S",92,[1.18, 221, 1.24, 76, 144.5, 1.92, 29]], ["Smoggy","C",91,[1.14, 211, 1.21, 76, 133.8, 1.04, 28]], ["ZmjjKK","D",89,[1.1, 251, 1.2, 69, 160.6, 1.24, 24]], ["S1Mon","I",85,[0.99, 164, 0.89, 76, 109.1, 1.81, 29]], ["nobody","F",82,[0.93, 179, 0.95, 72, 118.2, 0.8, 33]]]],
  ["FUT Esports", 2024, "Dự Masters Shanghai 2024", ["Bind", "Ascent", "Sunset"],
    [["cNed","D",87,[null, 221, 1.01, null, 148.4, 0.9, null]], ["qRaxs","I",81,[null, 181, 0.89, null, 118.4, 1.06, null]], ["AtaKaptan","C",82,[null, 191, 0.91, null, 120.8, 0.52, null]], ["MrFaliN","F",79,[null, 176, 0.84, null, 116.5, 0.63, null]], ["yetujey","S",84,[null, 188, 1, null, 127.2, 0.85, null]]]],
  ["Fnatic", 2024, "Dự Champions 2024", ["Lotus", "Sunset", "Split"],
    [["Derke","D",94,[1.22, 255, 1.33, 72, 167, 1.21, 24]], ["Chronicle","F",94,[1.21, 228, 1.23, 73, 153.8, 1.86, 26]], ["Alfajer","S",89,[1.09, 210, 1.11, 73, 145.3, 1.35, 32]], ["hiro","I",84,[0.98, 183, 1.02, 73, 118.8, 0.78, 28]], ["Boaster","C",73,[0.71, 123, 0.68, 70, 76.9, 0.53, 25]]]],
  ["G2 Esports", 2024, "Dự Masters Shanghai 2024", ["Haven", "Sunset", "Ascent"],
    [["valyn","C",82,[null, 182, 0.92, null, 117.1, 0.61, null]], ["JonahP","F",85,[null, 202, 1, null, 128.9, 0.61, null]], ["leaf","S",85,[null, 209, 0.98, null, 140.3, 0.82, null]], ["icy","D",83,[null, 198, 0.9, null, 131.5, 1.41, null]], ["trent","I",80,[null, 185, 0.85, null, 120, 1.72, null]]]],
  ["Gen.G", 2024, "Vô địch Masters Shanghai 2024", ["Sunset", "Lotus", "Bind"],
    [["Munchkin","F",85,[null, 178, 0.98, null, 119.5, 0.66, null]], ["Meteor","S",90,[null, 229, 1.22, null, 150.8, 1.19, null]], ["Karon","C",87,[null, 194, 1.13, null, 125.9, 0.79, null]], ["t3xture","D",90,[null, 238, 1.21, null, 148.2, 1.25, null]], ["Lakia","I",81,[null, 188, 1.05, null, 126.3, 1.63, null]]]],
  ["LOUD", 2024, "Dự Masters Madrid 2024", ["Lotus", "Sunset", "Haven"],
    [["Less","S",94,[1.22, 218, 1.32, 80, 155.1, 1.21, 30]], ["tuyz","C",93,[1.21, 192, 1.29, 74, 128, 1.08, 30]], ["cauanzin","I",87,[1.05, 218, 1.1, 74, 143.1, 0.96, 25]], ["saadhak","F",85,[1.01, 194, 0.99, 73, 128.1, 0.67, 17]], ["qck","D",82,[0.94, 215, 1.03, 67, 140.6, 1.08, 31]]]],
  ["Leviatán", 2024, "Dự Champions 2024", ["Sunset", "Ascent", "Haven"],
    [["aspas","D",91,[1.14, 222, 1.19, 74, 146.9, 1.45, 28]], ["kiNgg","C",87,[1.04, 185, 1.04, 75, 120.2, 1.07, 32]], ["C0M","I",84,[0.98, 194, 0.95, 70, 136.3, 1, 25]], ["Mazino","F",83,[0.95, 195, 0.94, 70, 125.6, 0.95, 27]], ["tex","S",80,[0.88, 196, 0.91, 67, 130, 0.88, 33]]]],
  ["Paper Rex", 2024, "Dự Masters Madrid 2024", ["Lotus", "Sunset", "Icebox"],
    [["something","D",87,[1.06, 214, 1.08, 70, 136.6, 1.29, 25]], ["f0rsakeN","I",86,[1.04, 218, 1.02, 69, 140.4, 1.16, 30]], ["d4v41","S",84,[0.98, 181, 0.9, 70, 121.5, 0.94, 28]], ["Monyet","F",80,[0.87, 198, 0.87, 66, 129.9, 0.71, 24]], ["mindfreak","C",78,[0.84, 164, 0.84, 66, 108.4, 0.34, 37]]]],
  ["Sentinels", 2024, "Vô địch Masters Madrid 2024", ["Icebox", "Lotus", "Split"],
    [["zekken","D",90,[1.15, 260, 1.21, 74, 167.1, 1.19, 22]], ["johnqt","S",88,[1.12, 198, 1.17, 79, 130.9, 2, 24]], ["TenZ","C",88,[1.07, 209, 1.05, 77, 131.2, 1.09, 29]], ["Zellsis","F",84,[0.98, 188, 0.93, 72, 121.9, 0.76, 19]], ["Sacy","I",84,[0.93, 172, 0.86, 73, 113.6, 0.66, 24]]]],
  ["Team Heretics", 2024, "Á quân Masters Shanghai 2024", ["Icebox", "Sunset", "Lotus"],
    [["Boo","C",84,[0.98, 180, 0.95, 74, 113.8, 1.39, 31]], ["RieNs","I",90,[1.15, 215, 1.17, 75, 145, 0.96, 38]], ["Wo0t","F",89,[0.99, 189, 0.97, 75, 124.2, 0.8, 36]], ["benjyfishy","S",85,[0.96, 192, 1.02, 69, 127.9, 0.71, 36]], ["MiniBoo","D",84,[0.97, 204, 0.99, 69, 134.5, 0.98, 30]]]],
  ["DRX", 2023, "Dự LOCK//IN São Paulo 2023", ["Haven", "Ascent", "Lotus"],
    [["MaKo","C",92,[1.28, 240, 1.25, 79, 154.7, 1.6, 26]], ["BuZz","D",83,[1.04, 237, 1.13, 73, 147.9, 1.17, 20]], ["Rb","S",82,[1.02, 191, 1.06, 73, 126.6, 1.04, 23]], ["stax","F",81,[0.97, 194, 0.97, 72, 127.8, 0.71, 26]], ["Zest","I",79,[0.93, 173, 0.95, 72, 113.9, 0.42, 28]]]],
  ["EDG", 2023, "Dự Masters Tokyo 2023", ["Lotus", "Ascent", "Split"],
    [["ZmjjKK","D",88,[1.01, 227, 1.05, 65, 145.1, 0.81, 18]], ["Smoggy","F",86,[0.96, 202, 0.98, 69, 134.8, 1, 30]], ["CHICHOO","S",87,[1.07, 195, 1.04, 72, 132.5, 0.46, 22]], ["Haodong","C",82,[0.89, 170, 0.83, 74, 107.1, 0.58, 30]], ["nobody","I",84,[0.98, 200, 0.93, 72, 137.2, 0.73, 30]]]],
  ["Evil Geniuses", 2023, "Vô địch Champions 2023", ["Lotus", "Bind", "Sunset"],
    [["Demon1","D",92,[1.26, 243, 1.39, 73, 166.4, 1.68, 40]], ["Ethan","I",88,[1.06, 194, 1, 78, 125.4, 0.94, 21]], ["C0M","F",86,[1.06, 196, 1.12, 74, 126.5, 1.07, 21]], ["jawgemo","C",87,[1.08, 226, 1.11, 74, 146.7, 1, 19]], ["Boostio","S",82,[0.88, 187, 0.87, 70, 128.7, 0.98, 23]]]],
  ["Fnatic", 2023, "Vô địch LOCK//IN São Paulo 2023", ["Lotus", "Split", "Ascent"],
    [["Leo","I",94,[1.3, 222, 1.41, 81, 143.2, 2.14, 19]], ["Derke","D",87,[1.13, 256, 1.25, 72, 168.9, 1.13, 25]], ["Chronicle","F",88,[1.1, 202, 1.1, 76, 131.1, 1.04, 24]], ["Alfajer","S",90,[1.09, 199, 1.18, 77, 138.2, 1.17, 27]], ["Boaster","C",83,[1, 184, 0.96, 78, 111.8, 0.82, 19]]]],
  ["LOUD", 2023, "Á quân LOCK//IN São Paulo 2023", ["Ascent", "Lotus", "Split"],
    [["Less","S",90,[1.14, 223, 1.21, 73, 149.5, 1.46, 24]], ["aspas","D",89,[1.15, 237, 1.26, 76, 153.8, 1.71, 25]], ["cauanzin","I",87,[1.12, 217, 1.12, 76, 137, 1.46, 25]], ["tuyz","C",83,[0.98, 163, 0.96, 75, 107.4, 0.79, 29]], ["saadhak","F",82,[0.94, 185, 0.87, 73, 120.1, 0.83, 19]]]],
  ["NRG", 2023, "Dự LOCK//IN São Paulo 2023", ["Icebox", "Ascent", "Haven"],
    [["crashies","I",85,[0.96, 168, 0.93, 75, 110.7, 0.56, 30]], ["s0m","C",88,[1.13, 209, 1.16, 74, 135.8, 1.03, 23]], ["ardiis","S",86,[1.03, 211, 1.07, 70, 142.1, 1, 19]], ["Victor","D",87,[1.06, 214, 1.1, 74, 144.4, 0.73, 23]], ["FiNESSE","F",81,[0.92, 176, 0.89, 70, 120.6, 1.04, 20]]]],
  ["Paper Rex", 2023, "Á quân Champions 2023", ["Lotus", "Bind", "Split"],
    [["d4v41","I",88,[1.08, 192, 1.07, 77, 127.9, 1.44, 30]], ["something","F",88,[1.07, 212, 1.1, 72, 134.2, 1.28, 22]], ["f0rsakeN","S",85,[1.01, 210, 1, 71, 139.5, 0.88, 26]], ["Jinggg","D",85,[1, 238, 1.02, 72, 157, 1.02, 22]], ["mindfreak","C",85,[1, 165, 0.97, 72, 110.4, 0.68, 30]]]],
  ["Sentinels", 2023, "VCT Americas 2023", ["Lotus", "Split", "Ascent"],
    [["zekken","D",90,[1.13, 246, 1.12, 74, 161.9, 1.03, 23]], ["Sacy","I",85,[1, 198, 0.95, 71, 129.6, 1.06, 31]], ["TenZ","C",83,[0.94, 204, 0.97, 67, 135.4, 0.76, 19]], ["dephh","S",75,[0.75, 153, 0.69, 67, 101.4, 0.63, 23]], ["Zellsis","F",87,[1.04, 188, 1.06, 73, 126.8, 0.91, 19]]]],
  ["DRX", 2022, "Dự Masters Reykjavík 2022", ["Haven", "Ascent", "Split"],
    [["MaKo","C",92,[1.14, 209, 1.14, 78, 135.9, 1.04, 29]], ["stax","I",87,[0.98, 175, 0.99, 71, 116.8, 0.83, 37]], ["Zest","F",84,[0.94, 178, 0.92, 70, 118, 1, 32]], ["BuZz","S",86,[1.04, 234, 1.04, 68, 152.3, 1.25, 26]], ["Rb","D",81,[0.93, 196, 0.94, 70, 126.1, 1, 27]]]],
  ["FPX", 2022, "Vô địch Masters Copenhagen 2022", ["Ascent", "Haven", "Icebox"],
    [["Shao","I",92,[1.19, 217, 1.18, 77, 147.2, 1.45, 35]], ["ardiis","S",89,[1.15, 231, 1.22, 73, 147.6, 1.52, 22]], ["Zyppan","D",87,[1, 214, 1.01, 69, 145.1, 0.88, 28]], ["ANGE1","C",75,[0.81, 173, 0.79, 65, 116.1, 0.66, 30]], ["SUYGETSU","F",90,[1.13, 208, 1.15, 74, 139.4, 1.27, 36]]]],
  ["LOUD", 2022, "Vô địch Champions 2022", ["Ascent", "Haven", "Bind"],
    [["aspas","D",88,[0.99, 214, 1.05, 70, 138.3, 1, 24]], ["Sacy","I",90,[1.13, 195, 1.14, 77, 127.5, 1.59, 25]], ["Less","S",89,[1.16, 221, 1.31, 71, 142.6, 1.03, 25]], ["pANcada","C",89,[1.21, 210, 1.25, 78, 137.5, 1.81, 34]], ["saadhak","F",83,[1.05, 200, 1.01, 72, 128.5, 0.49, 21]]]],
  ["OpTic", 2022, "Vô địch Masters Reykjavík 2022", ["Bind", "Ascent", "Icebox"],
    [["yay","S",94,[1.3, 254, 1.5, 73, 159.8, 2.34, 26]], ["Marved","C",87,[0.95, 186, 0.94, 72, 123.2, 1.02, 29]], ["crashies","I",86,[1.03, 195, 1.04, 72, 128.4, 0.8, 26]], ["Victor","D",84,[0.96, 203, 0.99, 72, 131.3, 1.04, 25]], ["FiNESSE","F",78,[0.85, 162, 0.79, 70, 110.8, 0.5, 21]]]],
  ["Paper Rex", 2022, "Á quân Masters Copenhagen 2022", ["Haven", "Icebox", "Bind"],
    [["mindfreak","C",90,[1.12, 198, 1.18, 75, 127.2, 0.73, 35]], ["d4v41","F",88,[1.08, 193, 1.08, 74, 121.9, 1.5, 21]], ["Jinggg","D",87,[1.04, 257, 1.08, 72, 162.1, 1.41, 21]], ["f0rsakeN","S",84,[0.98, 234, 1.06, 68, 150.5, 0.98, 29]], ["Benkai","I",83,[0.95, 166, 0.93, 73, 103, 0.64, 24]]]],
  ["ZETA DIVISION", 2022, "Dự Masters Reykjavík 2022", ["Lotus", "Icebox", "Bind"],
    [["SugarZ3ro","C",91,[1.15, 224, 1.16, 75, 146.6, 0.93, 29]], ["Laz","S",86,[1.02, 215, 1.05, 71, 139.9, 1.35, 26]], ["TENNN","D",84,[0.98, 223, 0.99, 68, 146, 1.06, 27]], ["Dep","F",82,[0.93, 197, 0.96, 67, 126.1, 1.09, 28]], ["crow","I",80,[0.87, 164, 0.82, 71, 110.7, 0.94, 27]]]],
  ["Acend", 2021, "Vô địch Champions 2021", ["Bind", "Haven", "Split"],
    [["cNed","F",91,[1.15, 226, 1.19, 74, 148.5, 1.4, 28]], ["zeek","D",91,[1.14, 224, 1.2, 73, 142.8, 1.42, 23]], ["starxo","S",87,[1.04, 195, 1.06, 72, 124.4, 1.47, 25]], ["BONECOLD","I",84,[0.98, 176, 0.99, 77, 119.3, 0.68, 31]], ["Kiles","C",79,[0.85, 155, 0.85, 69, 101.9, 0.94, 27]]]],
  ["Cloud9", 2021, "Dự Champions 2021", ["Bind", "Haven", "Ascent"],
    [["leaf","D",93,[1.19, 262, 1.19, 69, 168.7, 1.28, 22]], ["xeta","I",88,[1.07, 181, 1.01, 77, 124.8, 1.33, 24]], ["mitch","S",83,[0.96, 183, 0.97, 71, 122.9, 1.33, 17]], ["Xeppaa","F",81,[0.91, 195, 0.89, 68, 129.8, 0.8, 17]], ["vanity","C",81,[0.89, 161, 0.78, 70, 111.4, 0.76, 19]]]],
  ["Fnatic", 2021, "Á quân Masters Reykjavík 2021", ["Haven", "Split", "Bind"],
    [["Mistic","C",90,[1.11, 189, 1.17, 74, 119, 1, 28]], ["Derke","D",88,[1.06, 254, 1.1, 74, 158.1, 1.2, 27]], ["MAGNUM","S",87,[1.04, 217, 1.1, 74, 135.7, 1.32, 28]], ["doma","F",86,[1.01, 203, 1.02, 77, 129.4, 0.85, 28]], ["Boaster","I",83,[0.93, 191, 1, 71, 118.4, 0.69, 24]]]],
  ["G2 Esports", 2021, "Dự Masters Berlin 2021", ["Split", "Bind", "Sunset"],
    [["keloqz","S",92,[1.18, 258, 1.32, 70, 163.1, 1.59, 30]], ["nukkye","D",91,[1.15, 235, 1.23, 73, 154, 0.91, 19]], ["koldamenta","I",86,[1.02, 179, 0.95, 74, 125.5, 0.58, 23]], ["AvovA","C",86,[1.01, 180, 1.02, 72, 118.2, 0.61, 25]], ["Mixwell","F",83,[0.95, 181, 0.91, 72, 123.1, 0.76, 20]]]],
  ["Gambit", 2021, "Vô địch Masters Berlin 2021", ["Icebox", "Bind", "Haven"],
    [["nAts","S",92,[1.11, 210, 1.17, 71, 139.9, 0.84, 29]], ["Chronicle","F",94,[1.19, 238, 1.29, 74, 160.8, 1.16, 29]], ["sheydos","I",87,[0.96, 189, 0.96, 72, 128.3, 0.97, 26]], ["d3ffo","D",88,[1.06, 226, 1.08, 71, 145.8, 1.36, 25]], ["Redgar","C",84,[0.96, 162, 0.91, 72, 109.9, 1, 28]]]],
  ["KRÜ Esports", 2021, "Dự Champions 2021", ["Split", "Haven", "Sunset"],
    [["keznit","D",89,[1.09, 246, 1.15, 70, 155.6, 0.98, 24]], ["Mazino","I",85,[1.01, 210, 1, 70, 143.7, 0.88, 26]], ["NagZ","F",83,[0.96, 189, 0.99, 69, 120.9, 1.02, 18]], ["Klaus","S",81,[0.9, 177, 0.87, 69, 115.7, 0.67, 22]], ["delz1k","C",78,[0.83, 166, 0.8, 68, 112.4, 0.68, 28]]]],
  ["NUTURN", 2021, "Dự Masters Reykjavík 2021", ["Ascent", "Haven", "Split"],
    [["Lakia","I",92,[1.15, 232, 1.19, 73, 148, 1.47, 30]], ["peri","C",86,[1, 190, 1.06, 70, 117, 1.21, 25]], ["allow","D",80,[0.87, 199, 0.92, 64, 125.4, 0.88, 25]], ["Suggest","F",80,[0.85, 183, 0.92, 69, 107.6, 0.95, 30]], ["solo","S",78,[0.8, 190, 0.82, 67, 117.5, 0.92, 20]]]],
  ["Sentinels", 2021, "Vô địch Masters Reykjavík 2021", ["Ascent", "Haven", "Split"],
    [["TenZ","D",97,[1.25, 265, 1.38, 74, 166.7, 1.09, 21]], ["ShahZaM","I",91,[1.08, 211, 1.11, 67, 138.6, 1.15, 21]], ["SicK","F",89,[1.05, 221, 1.06, 72, 149.2, 1.19, 22]], ["dapr","S",82,[0.84, 166, 0.81, 70, 111.7, 0.95, 18]], ["zombs","C",82,[0.94, 159, 0.87, 70, 108, 0.71, 17]]]],
  ["Team Envy", 2021, "Á quân Masters Berlin 2021", ["Ascent", "Sunset", "Bind"],
    [["yay","D",98,[1.33, 274, 1.44, 74, 176.8, 1.9, 26]], ["crashies","I",89,[1.09, 218, 1.11, 72, 147.1, 0.87, 25]], ["Victor","F",87,[1.04, 201, 1.05, 70, 133.2, 0.81, 25]], ["Marved","C",87,[1.04, 195, 1.05, 68, 133.8, 0.77, 27]], ["FiNESSE","S",73,[0.7, 150, 0.7, 56, 106.7, 0.32, 19]]]],
  ["Version1", 2021, "Dự Masters Reykjavík 2021", ["Sunset", "Split", "Lotus"],
    [["Zellsis","S",89,[1.09, 224, 1.1, 73, 149.4, 0.91, 16]], ["effys","I",88,[1.06, 190, 1.1, 73, 117.7, 0.85, 23]], ["penny","D",87,[1.03, 225, 1.07, 69, 144, 1.09, 19]], ["vanity","C",81,[0.88, 200, 0.91, 71, 120.5, 1.09, 19]], ["jammyz","F",80,[0.86, 177, 0.8, 67, 120.9, 0.83, 16]]]],
];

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
  return t;
});

const STAGES = [
  { name: "Vòng bảng", bo: 3, boost: 0 },
  { name: "Tứ kết",    bo: 3, boost: 1 },
  { name: "Bán kết",   bo: 3, boost: 2 },
  { name: "Chung kết", bo: 5, boost: 3 },
];

/* Thứ tự ban/pick. "me" = bạn, "op" = đối thủ */
const VETO_BO3 = [["me","ban"],["op","ban"],["me","pick"],["op","pick"],["me","ban"],["op","ban"],["-","decider"]];
const VETO_BO5 = [["me","ban"],["op","ban"],["me","pick"],["op","pick"],["me","pick"],["op","pick"],["-","decider"]];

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

/* LOGO ĐỘI: [tên file trong img/, mã ảnh trên vlr.gg (dự phòng)] */
const LOGO = {
  "Sentinels": ["sentinels", "62875027c8e06"], "Gambit": ["gambit", "5f5e971577783"],
  "Acend": ["acend", "62a4157412b4f"], "OpTic": ["optic", "62058299eef09"],
  "FPX": ["fpx", "5feab33100c1d"], "LOUD": ["loud", "62bbec8dc1b9f"],
  "DRX": ["drx", "6a353ee73ab25"], "Fnatic": ["fnatic", "62a40cc2b5e29"],
  "Evil Geniuses": ["eg", "667462f046618"], "Paper Rex": ["prx", "62bbeba74d5cb"],
  "Gen.G": ["geng", "6970c986eddc6"], "EDG": ["edg", "62c82049253b2"],
  "Team Heretics": ["th", "637b755224c12"], "T1": ["t1", "62fe0b8f6b084"],
  "NRG": ["nrg", "6610f026c1a9e"],
  "Vitality": ["vit", "6466d79e1ed40"], "Nongshim RedForce": ["ns", "6399bb707aacb"],
  "Leviatán": ["lev", "61b8888cc3860"],
  "Cloud9": ["c9", "628addcbd509e"], "G2 Esports": ["g2", "633822848a741"], "KRÜ Esports": ["kru", "63976677069e1"], "NUTURN": ["nu", "615425fac2c84"], "Team Envy": ["envy", "5f3ca822464a3"], "Version1": ["v1", "62bc0b2763a8a"], "Wolves Esports": ["wol", "651d33f8e6a1f"], "Xi Lai Gaming": ["xlg", "671742f863b9b"], "ZETA DIVISION": ["zeta", "62a411783d94d"], "FUT Esports": ["fut", "632be9976b8fe"], "100 Thieves": ["100t", "603c00d5c5a08"],
};
function logo(t, size = "") {
  const l = LOGO[t.name];
  if (!l) return "";
  return `<img class="logo ${size}" src="img/l_${l[0]}.png" data-alt="https://owcdn.net/img/${l[1]}.png" alt="${t.name}" onerror="imgError(this)">`;
}
const avg = (list) => list.reduce((s, p) => s + p.rating, 0) / list.length;
const myPlayers = () => ROLES.map((r) => S.lineup[r]).filter(Boolean);
const filledCount = () => myPlayers().length;
/* Tên những người đã có trong đội (để không chọn trùng 1 người 2 lần) */
const pickedNames = () => new Set(myPlayers().map((p) => p.name));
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
function showStats(p) {
  const box = $("#statBox");
  if (!box || !p) return;
  const s = stats(p);
  const why = blockReason(p);
  box.dataset.role = p.role;
  box.innerHTML = `
    <div class="sb-head">${avatar(p, "lg")}
      <div><div class="name">${p.name}</div>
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
    <p class="note">Số liệu thật trên vlr.gg (${p.team.event}). Điểm ${p.rating} được tính bằng cách so Rating với mặt bằng của chính giải đó, để các năm công bằng với nhau.</p>
    ${TOUCH && !why && S.chosenTeam ? `<button class="btn" data-act="confirm" data-i="${S.chosenTeam.players.indexOf(p)}">Chọn ${p.name}</button>` : ""}`;
  // Đánh dấu thẻ đang xem
  document.querySelectorAll(".card.player").forEach((c) =>
    c.classList.toggle("picked", S.chosenTeam && +c.dataset.i === S.chosenTeam.players.indexOf(p)));
}

/* Máy không có chuột (điện thoại, máy tính bảng): chạm 1 lần để xem, bấm "Chọn" để chốt */
const TOUCH = window.matchMedia("(hover: none)").matches;

function pickPlayer(i) {
  const p = S.chosenTeam.players[i];
  if (!p || blockReason(p)) return;
  S.lineup[p.role] = p;
  S.chosenTeam = null; S.offer = [];
  // THƯỞNG lượt quay lại khi gom người cùng đội, cùng năm:
  //   đủ 2 người → +1,  đủ 3 người → +2,  đủ 4 người → +3   (đủ 5 → easter egg +1.5 sức mạnh)
  const same = myPlayers().filter((x) => x.team === p.team).length;
  const ROLL_BONUS = { 2: 1, 3: 2, 4: 3 };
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

/* EASTER EGG: gom đủ 5 người của CÙNG một đội, CÙNG một năm → +1.5 sức mạnh */
const FULL_TEAM_BONUS = 1.5;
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
/* ĂN Ý (áp dụng cho CẢ đội bạn và đối thủ):
   mỗi người có đồng đội cùng tổ chức → thưởng 0.5 × hệ số
     - cùng tổ chức, khác năm (vd Sentinels 2021 + Sentinels 2024) → × 1.5 = +0.75
     - cùng tổ chức, cùng năm  (vd 2 người LOUD 2022)              → × 2   = +1.0 */
const SYNERGY_BASE = 0.5, SAME_ORG = 1.5, SAME_TEAM_YEAR = 2;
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
        <div class="pname">${p ? p.name : "Trống"}</div>
        <div class="pteam">${p ? logo(p.team) + `<span>${label(p.team)}</span>` : "<span>Chưa chọn</span>"}</div>
      </div>
      <span class="rating">${p ? p.rating : ""}</span>
    </div>`;
  }).join("");
  $("#filled").textContent = `${filledCount()}/5`;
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
        <div class="pname">${p.name}</div>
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
      return `<button class="card player" data-role="${p.role}" data-act="player" data-i="${i}" ${why ? "disabled" : ""}>
        ${avatar(p, "lg")}
        <div><div class="name">${p.name}</div><div class="role-label">${p.role}${why ? " · " + why : ""}</div></div>
        <span class="meta">${t.maps.join(" · ")}</span>
        <span class="rating">${p.rating}</span>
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
      const roster = t.players.map((p) => `<div class="${blockReason(p) ? "full" : "open"}" data-role="${p.role}"><span>${p.name}</span><span>${p.role}</span></div>`).join("");
      return `<button class="card" data-act="team" data-i="${i}">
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
const OPP_NAMES = ["Team Phantom", "Team Vandal", "Team Operator", "Team Spectre", "Team Odin", "Team Sheriff", "Team Outlaw"];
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
  return { name, maps, players, event: "Đội hình trộn ngẫu nhiên" };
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
      <div class="side"><h3>Đội của bạn</h3>
        <div class="faces">${myPlayers().map((p) => avatar(p, "sm")).join("")}</div>
        <div class="names">${myPlayers().map((p) => p.name).join(" · ")}</div></div>
      <div class="score" aria-label="Tỉ số ${sr.myW} - ${sr.opW}"><span class="me ${sr.myW > sr.opW ? "lead" : ""}">${sr.myW}</span><i>:</i><span class="op ${sr.opW > sr.myW ? "lead" : ""}">${sr.opW}</span></div>
      <div class="side right"><h3>${label(sr.opp)}</h3>
        <div class="faces">${sr.opp.players.map((p) => avatar(p, "sm")).join("")}</div>
        <div class="names">${sr.opp.players.map((p) => p.name).join(" · ")}</div></div>
    </div>
    <div class="series">${rows}</div>
    ${log ? `<div class="log">${log}</div>` : ""}
    <div class="row">${action}</div>`);
}

function endSeries() {
  const sr = S.series;
  S.history.push({ stage: STAGES[S.stage].name, opp: label(sr.opp), score: `${sr.myW}-${sr.opW}`, win: sr.myW > sr.opW });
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
