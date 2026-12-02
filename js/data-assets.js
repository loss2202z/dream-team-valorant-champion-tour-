/* =========================================================
   data-assets.js – ẢNH: BẢN ĐỒ, TUYỂN THỦ, LOGO ĐỘI
   Chứa: danh sách map (MAPS, màu dự phòng), mã ảnh map (MAP_ID), mã ảnh tuyển thủ (PHOTO),
   logo đội (LOGO) và các hàm tạo thẻ <img>: mapImg, mapLocal, avatar, logo, imgError.
   Người mới muốn thêm ảnh cho tuyển thủ mới thì thêm 1 dòng vào PHOTO; thêm logo thì sửa LOGO.
   ========================================================= */

/* DANH SÁCH MAP: m1, m2 là 2 màu gradient hiện khi chưa tải được ảnh map */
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
/* Ảnh map đã tải sẵn trong thư mục img/ (ưu tiên dùng cái này).
   Đổi thành đường dẫn đầy đủ vì ảnh này được dùng qua biến CSS (--img) trong file css/screens.css:
   nếu để "img/..." thì trình duyệt sẽ tìm nhầm trong thư mục css/img/. */
function fullUrl(path) {
  const a = document.createElement("a");
  a.href = path;
  return a.href;
}
const mapLocal = (name) => fullUrl(`img/map_${name}.jpg`);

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
