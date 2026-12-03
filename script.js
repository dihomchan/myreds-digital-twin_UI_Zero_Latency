/* ==========================================================================
   MyREDS Digital Twin — Full i18n (EN/BM/ZH), Auto-Close Alert, 3 Categories
   ========================================================================== */

// ================= TRANSLATIONS (EN DEFAULT, BM, ZH) =================
const i18n = {
  en: {
    nav_home: "HOME",
    nav_history: "HISTORY",
    nav_alerts: "ALERTS",
    nav_kiosk: "KIOSK UI",
    notif_title: "NOTIFICATIONS & MESSAGES",
    overstay_title: "⚠ NON-RESIDENT OVERSTAY (>30 MINS)",
    res_msg_title: "✉ RESIDENT MESSAGES TO GUARD PC",
    btn_test: "+ TEST",
    btn_sim: "+ SIM",
    brand_sub: "TAMAN MUZAFFAR HEIGHTS — GATEHOUSE TERMINAL",
    theme_day: "DAY",
    theme_night: "NIGHT",
    home_title: "GUARDHOUSE CONTROL PANEL",
    home_sub: "LIVE MULTI-GATE CCTV SURVEILLANCE & VEHICLE VERIFICATION QUEUE",
    barrier_a_open: "CLOSE BARRIER A (OPENED)",
    barrier_a_closed: "OPEN BARRIER A (CLOSED)",
    barrier_b_open: "CLOSE BARRIER B (OPENED)",
    barrier_b_closed: "OPEN BARRIER B (CLOSED)",
    overstay_pill_prefix: "OVERSTAY",
    cctv_heading: "4. LIVE MULTI-GATE CCTV MONITOR",
    cctv_hint: "CLICK FEED TO ENLARGE & ZOOM PLATE",
    video_slot_1: "[ CCTV SLOT 1: PASTE ONLINE .MP4 URL ]",
    video_slot_2: "[ CCTV SLOT 2: PASTE ONLINE .MP4 URL ]",
    video_slot_3: "[ CCTV SLOT 3: PASTE ONLINE .MP4 URL ]",
    video_slot_4: "[ CCTV SLOT 4: PASTE ONLINE .MP4 URL ]",
    video_click_zoom: "Click to Enlarge & Plate Zoom",
    queue_heading: "1. VEHICLE VERIFICATION QUEUE",
    editable_badge: "EDITABLE BEFORE APPROVE",
    manual_heading: "+ MANUAL GUARD PC RECORD (VISITOR / RIDER)",
    btn_record_verify: "RECORD & VERIFY ENTRY",
    btn_reject: "REJECT",
    btn_verify_gate: "✓ VERIFY & OPEN GATE",
    btn_exit: "EXIT",
    btn_record_exit: "RECORD EXIT",
    empty_queue: "Queue is empty. Waiting for incoming vehicles...",
    empty_overstay: "No overstay vehicles (>30 mins).",
    mins_unit: "mins",
    hist_title: "VEHICLE ENTRY & EXIT HISTORY",
    hist_sub: "RESIDENT & NON-RESIDENT MOVEMENT LOGS WITH SEARCH & FILTER",
    btn_back_home: "← BACK TO HOME",
    ph_search_plate: "Search Plate No. or Unit...",
    ph_pc_plate: "Plate No. (e.g. JUV 8821)",
    ph_pc_unit: "Destination Unit (e.g. No. 18, MH3)",
    ph_pc_visitor: "Visitor Name / IC Last 4",
    ph_kiosk_plate: "e.g. JUV 8821",
    ph_kiosk_unit: "e.g. No. 18, Jalan MH 3",
    opt_all_cat: "All Categories",
    opt_all_stat: "All Status",
    stat_inside: "INSIDE",
    stat_overstay: "OVERSTAY",
    stat_exited: "EXITED",
    th_plate: "PLATE NO.",
    th_cat: "CATEGORY",
    th_unit: "UNIT / INFO",
    th_in: "ENTRY TIME",
    th_out: "EXIT TIME",
    th_dur: "DURATION",
    th_stat: "STATUS",
    th_act: "ACTION",
    btn_to_pc: "⇄ GUARD PC",
    kiosk_welcome: "WELCOME TO TAMAN MUZAFFAR HEIGHTS",
    kiosk_instr: "Self-Service Registration for Riders, E-Hailing & Visitors",
    kiosk_step1: "1. SELECT RIDER / VISITOR CATEGORY",
    kiosk_step2: "2. ENTER VEHICLE PLATE NUMBER",
    kiosk_step3: "3. ENTER DESTINATION HOUSE / UNIT NO.",
    kiosk_submit: "VERIFY & REQUEST ENTRY",
    kiosk_choose_lang: "SELECT LANGUAGE:",
    kiosk_rule: "⚠ Maximum non-resident stay is 30 minutes. Overstay triggers guardhouse alert.",
    cat_resident: "RESIDENT",
    cat_rider: "DELIVERY RIDER",
    cat_ehail: "E-HAILING",
    cat_visitor: "VISITOR"
  },
  bm: {
    nav_home: "UTAMA",
    nav_history: "REKOD",
    nav_alerts: "NOTIFIKASI",
    nav_kiosk: "PAPARAN KIOSK",
    notif_title: "NOTIFIKASI & MESEJ PENDUDUK",
    overstay_title: "⚠ PELAWAT LEBIH MASA (>30 MINIT)",
    res_msg_title: "✉ MESEJ PENDUDUK KE PC PENGAWAL",
    btn_test: "+ UJI",
    btn_sim: "+ SIMULASI",
    brand_sub: "TAMAN MUZAFFAR HEIGHTS — TERMINAL PONDOK PENGAWAL",
    theme_day: "SIANG",
    theme_night: "MALAM",
    home_title: "PANEL KAWALAN PONDOK PENGAWAL",
    home_sub: "PANTAUAN CCTV LANGSUNG & GILIRAN PENGESAHAN KENDERAAN",
    barrier_a_open: "TUTUP PALANG A (DIBUKA)",
    barrier_a_closed: "BUKA PALANG A (DITUTUP)",
    barrier_b_open: "TUTUP PALANG B (DIBUKA)",
    barrier_b_closed: "BUKA PALANG B (DITUTUP)",
    overstay_pill_prefix: "LEBIH MASA",
    cctv_heading: "4. MONITOR CCTV PELBAGAI PINTU",
    cctv_hint: "KLIK PAPARAN UNTUK BESARKAN & ZUM PLAT",
    video_slot_1: "[ SLOT CCTV 1: TAMPAL PAUTAN VIDEO .MP4 ]",
    video_slot_2: "[ SLOT CCTV 2: TAMPAL PAUTAN VIDEO .MP4 ]",
    video_slot_3: "[ SLOT CCTV 3: TAMPAL PAUTAN VIDEO .MP4 ]",
    video_slot_4: "[ SLOT CCTV 4: TAMPAL PAUTAN VIDEO .MP4 ]",
    video_click_zoom: "Klik untuk Besarkan & Zum Nombor Plat",
    queue_heading: "1. GILIRAN PENGESAHAN KENDERAAN",
    editable_badge: "BOLEH SUNDA SEBELUM SAH",
    manual_heading: "+ REKOD MANUAL PC PENGAWAL (PELAWAT / PENGHANTAR)",
    btn_record_verify: "REKOD & SAHKAN MASUK",
    btn_reject: "TOLAK",
    btn_verify_gate: "✓ SAHKAN & BUKA PALANG",
    btn_exit: "KELUAR",
    btn_record_exit: "REKOD KELUAR",
    empty_queue: "Giliran kosong. Menunggu kenderaan masuk...",
    empty_overstay: "Tiada kenderaan lebih masa (>30 minit).",
    mins_unit: "minit",
    hist_title: "SEJARAH KELUAR & MASUK KENDERAAN",
    hist_sub: "REKOD PERGERAKAN PENDUDUK & BUKAN PENDUDUK",
    btn_back_home: "← KEMBALI KE UTAMA",
    ph_search_plate: "Cari No. Plat atau Unit...",
    ph_pc_plate: "No. Plat (cth. JUV 8821)",
    ph_pc_unit: "Unit Dituju (cth. No. 18, MH3)",
    ph_pc_visitor: "Nama Pelawat / 4 Digit IC",
    ph_kiosk_plate: "cth. JUV 8821",
    ph_kiosk_unit: "cth. No. 18, Jalan MH 3",
    opt_all_cat: "Semua Kategori",
    opt_all_stat: "Semua Status",
    stat_inside: "DI DALAM",
    stat_overstay: "LEBIH MASA",
    stat_exited: "KELUAR",
    th_plate: "NO. PLAT",
    th_cat: "KATEGORI",
    th_unit: "UNIT / MAKLUMAT",
    th_in: "MASA MASUK",
    th_out: "MASA KELUAR",
    th_dur: "TEMPOH",
    th_stat: "STATUS",
    th_act: "TINDAKAN",
    btn_to_pc: "⇄ PC PENGAWAL",
    kiosk_welcome: "SELAMAT DATANG KE TAMAN MUZAFFAR HEIGHTS",
    kiosk_instr: "Pendaftaran Layan Diri untuk Penghantar, E-Hailing & Pelawat",
    kiosk_step1: "1. PILIH KATEGORI PENGHANTAR / PELAWAT",
    kiosk_step2: "2. MASUKKAN NOMBOR PLAT KENDERAAN",
    kiosk_step3: "3. MASUKKAN NOMBOR RUMAH / UNIT DITUJU",
    kiosk_submit: "SAHKAN & MOHON MASUK",
    kiosk_choose_lang: "PILIH BAHASA:",
    kiosk_rule: "⚠ Had masa bukan penduduk ialah 30 minit. Lebih masa akan memberi amaran kepada pengawal.",
    cat_resident: "PENDUDUK",
    cat_rider: "PENGHANTAR",
    cat_ehail: "E-HAILING",
    cat_visitor: "PELAWAT"
  },
  zh: {
    nav_home: "首页",
    nav_history: "进出记录",
    nav_alerts: "警报与消息",
    nav_kiosk: "自助终端",
    notif_title: "超时警报与居民留言",
    overstay_title: "⚠ 非居民停留超时 (>30 分钟)",
    res_msg_title: "✉ 居民发送给保安的消息",
    btn_test: "+ 测试警报",
    btn_sim: "+ 模拟消息",
    brand_sub: "TAMAN MUZAFFAR HEIGHTS — 保安亭数字孪生终端",
    theme_day: "白天",
    theme_night: "夜间",
    home_title: "保安亭主控制台",
    home_sub: "多路口实时监控与车辆核验队列",
    barrier_a_open: "关闭道闸 A (已开启)",
    barrier_a_closed: "开启道闸 A (已关闭)",
    barrier_b_open: "关闭道闸 B (已开启)",
    barrier_b_closed: "开启道闸 B (已关闭)",
    overstay_pill_prefix: "超时车辆",
    cctv_heading: "4. 多路口实时监控画面",
    cctv_hint: "点击画面可放大并局部缩放查看车牌",
    video_slot_1: "[ 监控位 1: 在 HTML 中粘贴在线 .MP4 视频链接 ]",
    video_slot_2: "[ 监控位 2: 在 HTML 中粘贴在线 .MP4 视频链接 ]",
    video_slot_3: "[ 监控位 3: 在 HTML 中粘贴在线 .MP4 视频链接 ]",
    video_slot_4: "[ 监控位 4: 在 HTML 中粘贴在线 .MP4 视频链接 ]",
    video_click_zoom: "点击放大并查看车牌细节",
    queue_heading: "1. 车辆核验队列 (可修改信息)",
    editable_badge: "放行前可直接编辑",
    manual_heading: "+ 保安电脑手动登记 (访客 / 骑手)",
    btn_record_verify: "记录并核验放行",
    btn_reject: "拒绝",
    btn_verify_gate: "✓ 核验并开启道闸",
    btn_exit: "标记离开",
    btn_record_exit: "记录离开",
    empty_queue: "当前无待核验车辆，等待车辆到达...",
    empty_overstay: "暂无超时停留车辆 (>30 分钟)。",
    mins_unit: "分钟",
    hist_title: "车辆进出历史记录",
    hist_sub: "居民与非居民车辆进出记录查询与筛选",
    btn_back_home: "← 返回首页",
    ph_search_plate: "搜索车牌号码或门牌号...",
    ph_pc_plate: "车牌号码 (例: JUV 8821)",
    ph_pc_unit: "目的门牌 (例: No. 18, MH3)",
    ph_pc_visitor: "访客姓名 / 身份证后4位",
    ph_kiosk_plate: "例如: JUV 8821",
    ph_kiosk_unit: "例如: No. 18, Jalan MH 3",
    opt_all_cat: "所有类别",
    opt_all_stat: "所有状态",
    stat_inside: "场内停留",
    stat_overstay: "超时停留",
    stat_exited: "已离开",
    th_plate: "车牌号码",
    th_cat: "车辆类别",
    th_unit: "目的门牌 / 备注",
    th_in: "进入时间",
    th_out: "离开时间",
    th_dur: "停留时长",
    th_stat: "状态",
    th_act: "操作",
    btn_to_pc: "⇄ 返回保安电脑",
    kiosk_welcome: "欢迎光临 TAMAN MUZAFFAR HEIGHTS",
    kiosk_instr: "外卖骑手、网约车与访客自助登记终端",
    kiosk_step1: "1. 选择身份类别",
    kiosk_step2: "2. 输入车牌号码",
    kiosk_step3: "3. 输入目的门牌号",
    kiosk_submit: "提交核验并申请进入",
    kiosk_choose_lang: "选择语言:",
    kiosk_rule: "⚠ 非居民最长停留时间为 30 分钟，超时将自动向保安亭发出警报。",
    cat_resident: "居民",
    cat_rider: "外卖骑手",
    cat_ehail: "网约车",
    cat_visitor: "普通访客"
  }
};

let currentLang = "en";
let barrierAOpen = false;
let barrierBOpen = false;

// Helper to translate category internal values into current language display text
function translateCategory(catVal) {
  const dict = i18n[currentLang];
  if (catVal === "Resident") return dict.cat_resident;
  if (catVal === "Delivery Rider") return dict.cat_rider;
  if (catVal === "E-Hailing") return dict.cat_ehail;
  if (catVal === "Visitor") return dict.cat_visitor;
  return catVal;
}

// Helper to translate status internal values into current language display text
function translateStatus(statVal) {
  const dict = i18n[currentLang];
  if (statVal === "INSIDE") return dict.stat_inside;
  if (statVal === "OVERSTAY") return dict.stat_overstay;
  if (statVal === "EXITED") return dict.stat_exited;
  return statVal;
}

function changeLanguage(lang) {
  currentLang = lang;
  document.getElementById("lang-select").value = lang;

  // Sync Kiosk bottom language buttons active state
  document.querySelectorAll(".kiosk-lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  // Translate all static text elements
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  // Translate all input placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18n[lang] && i18n[lang][key]) {
      el.placeholder = i18n[lang][key];
    }
  });

  updateThemeButtonText();
  updateBarrierButtonsText();
  renderVerificationQueue();
  renderVehicleMap();
  renderNotifications();
  renderHistoryTable();
}

// ================= BARRIER A & B CONTROLS (GUARD PC) =================
function toggleBarrier(gate) {
  if (gate === "A") {
    barrierAOpen = !barrierAOpen;
  } else if (gate === "B") {
    barrierBOpen = !barrierBOpen;
  }
  updateBarrierButtonsText();
}

function updateBarrierButtonsText() {
  const btnA = document.getElementById("btn-barrier-a");
  const txtA = document.getElementById("barrier-a-text");
  btnA.classList.toggle("is-open", barrierAOpen);
  txtA.textContent = barrierAOpen
    ? i18n[currentLang].barrier_a_open
    : i18n[currentLang].barrier_a_closed;

  const btnB = document.getElementById("btn-barrier-b");
  const txtB = document.getElementById("barrier-b-text");
  btnB.classList.toggle("is-open", barrierBOpen);
  txtB.textContent = barrierBOpen
    ? i18n[currentLang].barrier_b_open
    : i18n[currentLang].barrier_b_closed;
}

// ================= DAY (LIGHT) / NIGHT (DARK) THEME TOGGLE =================
function toggleTheme() {
  const body = document.body;
  const isDark = body.getAttribute("data-theme") === "dark";
  body.setAttribute("data-theme", isDark ? "light" : "dark");
  updateThemeButtonText();
}

function updateThemeButtonText() {
  const isDark = document.body.getAttribute("data-theme") === "dark";
  document.getElementById("theme-icon").textContent = isDark ? "☾" : "☀";
  const labelKey = isDark ? "theme_night" : "theme_day";
  document.getElementById("theme-label").textContent = i18n[currentLang][labelKey];
}

// ================= DATA STATE (CONTRACTOR REMOVED) =================
let verificationQueue = [
  {
    id: "Q-01",
    source: "KIOSK",
    plate: "JUV 8821",
    category: "Delivery Rider",
    unit: "No. 18, Jalan MH 3",
    time: "11:48 AM"
  },
  {
    id: "Q-02",
    source: "CAM 01 ANPR",
    plate: "JMD 4410",
    category: "E-Hailing",
    unit: "No. 07, Jalan MH 1",
    time: "11:49 AM"
  }
];

let vehicleLogs = [
  {
    id: "LOG-1001",
    plate: "VBN 4012",
    category: "Resident",
    unit: "No. 04, Jalan MH 1",
    entryTime: "08:15 AM",
    exitTime: "-",
    durationMins: 145,
    status: "INSIDE"
  },
  {
    id: "LOG-1002",
    plate: "JKA 7734",
    category: "Delivery Rider",
    unit: "No. 22, Jalan MH 4",
    entryTime: "11:10 AM",
    exitTime: "-",
    durationMins: 38,
    status: "OVERSTAY"
  },
  {
    id: "LOG-1003",
    plate: "WXY 3190",
    category: "Visitor",
    unit: "No. 15, Jalan MH 2",
    entryTime: "10:05 AM",
    exitTime: "10:28 AM",
    durationMins: 23,
    status: "EXITED"
  }
];

let residentMessages = [
  {
    unit: "No. 18, Jalan MH 3",
    text: "Expecting Foodpanda rider (JUV 8821). Please allow entry.",
    time: "11:46 AM"
  },
  {
    unit: "No. 09, Jalan MH 1",
    text: "Visitor car arriving at 12:30 PM.",
    time: "11:30 AM"
  }
];

// ================= CLOCK & NAVIGATION =================
function updateClock() {
  const now = new Date();
  document.getElementById("live-clock").textContent = now.toTimeString().split(" ")[0];
}
setInterval(updateClock, 1000);
updateClock();

function switchView(viewId) {
  closeNotificationDrawer();

  document.querySelectorAll(".view-container").forEach((el) => el.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
  if (viewId === "guard-home") document.getElementById("btn-home").classList.add("active");
  if (viewId === "guard-history") {
    document.getElementById("btn-history").classList.add("active");
    renderHistoryTable();
  }
  if (viewId === "kiosk-view") document.getElementById("btn-to-kiosk").classList.add("active");
}

// ================= NOTIFICATION DRAWER & CLICK-OUTSIDE AUTO-CLOSE =================
function toggleNotificationDrawer(event) {
  if (event) event.stopPropagation();
  document.getElementById("notif-drawer").classList.toggle("hidden");
}

function closeNotificationDrawer() {
  const drawer = document.getElementById("notif-drawer");
  if (drawer) drawer.classList.add("hidden");
}

// Automatically close notification drawer when clicking anywhere outside
document.addEventListener("click", (event) => {
  const drawer = document.getElementById("notif-drawer");
  const bellWrapper = document.getElementById("bell-wrapper");
  if (drawer && !drawer.classList.contains("hidden")) {
    if (bellWrapper && !bellWrapper.contains(event.target)) {
      drawer.classList.add("hidden");
    }
  }
});

// ================= MAP-BASED VEHICLE MONITORING =================
let selectedMapVehicleId = null;
function getMapVehicles() {
  const pending = verificationQueue.map((item) => ({
    id: item.id, plate: item.plate, category: item.category, unit: item.unit,
    status: "PENDING", source: item.source, time: item.time
  }));
  const logged = vehicleLogs.map((item) => ({
    id: item.id, plate: item.plate, category: item.category, unit: item.unit,
    status: item.status, entryTime: item.entryTime, exitTime: item.exitTime
  }));
  return [...pending, ...logged];
}

function renderVehicleMap() {
  const markerLayer = document.getElementById("map-vehicle-markers");
  if (!markerLayer) return;
  const vehicles = getMapVehicles();
  markerLayer.innerHTML = "";
  if (!vehicles.some((v) => v.id === selectedMapVehicleId)) selectedMapVehicleId = vehicles[0]?.id || null;
  vehicles.forEach((vehicle, index) => {
    const marker = document.createElement("button");
    const statusClass = vehicle.status.toLowerCase();
    marker.type = "button";
    marker.className = `map-marker ${statusClass} ${vehicle.id === selectedMapVehicleId ? "selected" : ""}`;
    marker.style.left = `${22 + (index % 4) * 18}%`;
    marker.style.top = `${36 + (Math.floor(index / 4) % 3) * 24}%`;
    marker.textContent = vehicle.plate;
    marker.title = `${vehicle.plate} — ${vehicle.status}`;
    marker.setAttribute("aria-label", `${vehicle.plate}, ${vehicle.status}. Select for details`);
    marker.addEventListener("click", () => {
      selectedMapVehicleId = vehicle.id;
      renderVehicleMap();
    });
    markerLayer.appendChild(marker);
  });
  renderMapVehicleDetails(vehicles.find((v) => v.id === selectedMapVehicleId));
}

function renderMapVehicleDetails(vehicle) {
  const panel = document.getElementById("map-vehicle-details");
  if (!panel) return;
  if (!vehicle) {
    panel.innerHTML = '<h3>VEHICLE DETAILS</h3><p class="map-empty">No vehicles to display. New pending entries will appear here.</p>';
    return;
  }
  panel.innerHTML = `<h3>VEHICLE DETAILS</h3>
    <div class="map-detail-row"><span>Plate number</span><strong>${vehicle.plate}</strong></div>
    <div class="map-detail-row"><span>Category</span><strong>${translateCategory(vehicle.category)}</strong></div>
    <div class="map-detail-row"><span>Destination</span><strong>${vehicle.unit}</strong></div>
    <div class="map-detail-row"><span>Status</span><strong>${translateStatus(vehicle.status) === vehicle.status ? vehicle.status : translateStatus(vehicle.status)}</strong></div>
    <div class="map-detail-row"><span>Record ID</span><strong>${vehicle.id}</strong></div>
    <p class="map-empty">Select another marker to view a different vehicle.</p>`;
}

// ================= EDITABLE VEHICLE VERIFICATION QUEUE =================
function renderVerificationQueue() {
  const container = document.getElementById("verification-queue-list");
  if (!container) return;
  container.innerHTML = "";

  const dict = i18n[currentLang];

  if (verificationQueue.length === 0) {
    container.innerHTML = `<div class="item-card"><span>${dict.empty_queue}</span></div>`;
    return;
  }

  verificationQueue.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "queue-edit-card";
    card.innerHTML = `
      <div class="queue-card-top">
        <span>[${item.source}] • ${item.time}</span>
        <span>ID: ${item.id}</span>
      </div>
      <div class="queue-edit-fields">
        <input type="text" value="${item.plate}" aria-label="Edit Plate"
               onchange="updateQueueField(${index}, 'plate', this.value.toUpperCase())" />
        <select aria-label="Edit Category" onchange="updateQueueField(${index}, 'category', this.value)">
          <option value="Delivery Rider" ${item.category === "Delivery Rider" ? "selected" : ""}>${dict.cat_rider}</option>
          <option value="E-Hailing" ${item.category === "E-Hailing" ? "selected" : ""}>${dict.cat_ehail}</option>
          <option value="Visitor" ${item.category === "Visitor" ? "selected" : ""}>${dict.cat_visitor}</option>
          <option value="Resident" ${item.category === "Resident" ? "selected" : ""}>${dict.cat_resident}</option>
        </select>
        <input type="text" value="${item.unit}" aria-label="Edit Unit"
               onchange="updateQueueField(${index}, 'unit', this.value)" />
      </div>
      <div class="queue-card-actions">
        <button class="btn-mini" onclick="rejectQueueItem(${index})">${dict.btn_reject}</button>
        <button class="btn-approve" onclick="approveQueueItem(${index})">${dict.btn_verify_gate}</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function updateQueueField(index, field, value) {
  verificationQueue[index][field] = value;
}

function approveQueueItem(index) {
  const item = verificationQueue.splice(index, 1)[0];
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  vehicleLogs.unshift({
    id: "LOG-" + (1000 + vehicleLogs.length + 1),
    plate: item.plate,
    category: item.category,
    unit: item.unit,
    entryTime: nowStr,
    exitTime: "-",
    durationMins: 1,
    status: "INSIDE"
  });

  // Automatically open Barrier A when verified
  barrierAOpen = true;
  updateBarrierButtonsText();

  renderVerificationQueue();
  renderVehicleMap();
  renderHistoryTable();
}

function rejectQueueItem(index) {
  verificationQueue.splice(index, 1);
  renderVerificationQueue();
  renderVehicleMap();
}

// Manual Guard PC Form
function handleManualVerify(event) {
  event.preventDefault();
  const plate = document.getElementById("pc-plate").value.trim().toUpperCase();
  const category = document.getElementById("pc-category").value;
  const unit = document.getElementById("pc-unit").value.trim();
  const info = document.getElementById("pc-visitor-info").value.trim();

  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  vehicleLogs.unshift({
    id: "LOG-" + (1000 + vehicleLogs.length + 1),
    plate: plate,
    category: category,
    unit: info ? `${unit} (${info})` : unit,
    entryTime: nowStr,
    exitTime: "-",
    durationMins: 1,
    status: "INSIDE"
  });

  barrierAOpen = true;
  updateBarrierButtonsText();

  document.getElementById("manual-verify-form").reset();
  renderHistoryTable();
  renderVehicleMap();
}

// ================= KIOSK SUBMISSION =================
function selectKioskCategory(btn) {
  document.querySelectorAll(".kiosk-cat-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("kiosk-category").value = btn.getAttribute("data-val");
}

function handleKioskSubmit(event) {
  event.preventDefault();
  const plate = document.getElementById("kiosk-plate").value.trim().toUpperCase();
  const category = document.getElementById("kiosk-category").value;
  const unit = document.getElementById("kiosk-unit").value.trim();
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  verificationQueue.unshift({
    id: "Q-0" + (verificationQueue.length + 1),
    source: "KIOSK",
    plate: plate,
    category: category,
    unit: unit,
    time: nowStr
  });

  renderVerificationQueue();
  renderVehicleMap();

  const feedback = document.getElementById("kiosk-feedback");
  feedback.classList.remove("hidden");
  feedback.innerHTML = `✓ <strong>${plate}</strong> (${translateCategory(category)}) → ${unit}`;
  document.getElementById("kiosk-form").reset();
}

// ================= BELL NOTIFICATIONS (OVERSTAY & RESIDENT MESSAGES) =================
function renderNotifications() {
  const overstayContainer = document.getElementById("overstay-list");
  const msgContainer = document.getElementById("resident-msg-list");
  if (!overstayContainer || !msgContainer) return;

  overstayContainer.innerHTML = "";
  msgContainer.innerHTML = "";

  const dict = i18n[currentLang];

  const overstays = vehicleLogs.filter(
    (log) => log.category !== "Resident" && log.status !== "EXITED" && log.durationMins > 30
  );

  document.getElementById("top-overstay-pill").textContent = `${dict.overstay_pill_prefix}: ${overstays.length}`;
  document.getElementById("bell-badge").textContent = overstays.length + residentMessages.length;

  if (overstays.length === 0) {
    overstayContainer.innerHTML = `<div class="item-card"><span>${dict.empty_overstay}</span></div>`;
  } else {
    overstays.forEach((log) => {
      const card = document.createElement("div");
      card.className = "item-card overstay";
      card.innerHTML = `
        <div>
          <strong>⚠ ${log.plate}</strong> (${log.durationMins} ${dict.mins_unit})<br>
          <small>${translateCategory(log.category)} • ${log.unit}</small>
        </div>
        <button class="btn-mini" onclick="markVehicleExited('${log.id}')">${dict.btn_exit}</button>
      `;
      overstayContainer.appendChild(card);
    });
  }

  residentMessages.forEach((msg) => {
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
      <div>
        <strong>${msg.unit}</strong> <small>(${msg.time})</small><br>
        <span>${msg.text}</span>
      </div>
    `;
    msgContainer.appendChild(card);
  });
}

function simulateOverstayAlert() {
  vehicleLogs.unshift({
    id: "LOG-" + (1000 + vehicleLogs.length + 1),
    plate: "JRT " + Math.floor(1000 + Math.random() * 9000),
    category: "Visitor",
    unit: "No. 31, Jalan MH 5",
    entryTime: "10:45 AM",
    exitTime: "-",
    durationMins: 36,
    status: "OVERSTAY"
  });
  renderNotifications();
  renderHistoryTable();
}

function simulateResidentMessage() {
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  residentMessages.unshift({
    unit: "No. 27, Jalan MH 2",
    text: "GrabCar (JPP 5510) arriving to pick up resident.",
    time: nowStr
  });
  renderNotifications();
}

// ================= VEHICLE HISTORY TABLE =================
function renderHistoryTable() {
  const tbody = document.getElementById("history-table-body");
  if (!tbody) return;

  const dict = i18n[currentLang];
  const searchQuery = document.getElementById("search-plate").value.trim().toUpperCase();
  const catFilter = document.getElementById("filter-category").value;
  const statusFilter = document.getElementById("filter-status").value;

  tbody.innerHTML = "";

  const filtered = vehicleLogs.filter((log) => {
    const matchesSearch =
      log.plate.includes(searchQuery) || log.unit.toUpperCase().includes(searchQuery);
    const matchesCat = catFilter === "ALL" || log.category === catFilter;
    const matchesStatus = statusFilter === "ALL" || log.status === statusFilter;
    return matchesSearch && matchesCat && matchesStatus;
  });

  filtered.forEach((log) => {
    const tr = document.createElement("tr");
    const isOverstay = log.status === "OVERSTAY";
    tr.innerHTML = `
      <td>${log.id}</td>
      <td><strong>${log.plate}</strong></td>
      <td>${translateCategory(log.category)}</td>
      <td>${log.unit}</td>
      <td>${log.entryTime}</td>
      <td>${log.exitTime}</td>
      <td>${log.durationMins} ${dict.mins_unit}</td>
      <td><span class="status-tag ${isOverstay ? "overstay" : ""}">${translateStatus(log.status)}</span></td>
      <td>
        ${
          log.status !== "EXITED"
            ? `<button class="btn-mini" onclick="markVehicleExited('${log.id}')">${dict.btn_record_exit}</button>`
            : "-"
        }
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function markVehicleExited(logId) {
  const log = vehicleLogs.find((item) => item.id === logId);
  if (log) {
    log.status = "EXITED";
    log.exitTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    renderNotifications();
    renderHistoryTable();
  }
}

// ================= CCTV ENLARGE & PLATE ZOOM MODAL =================
let currentZoom = 1;

function openCctvModal(title, videoSrc) {
  const modal = document.getElementById("cctv-modal");
  document.getElementById("modal-cam-title").textContent = title;

  const modalVideo = document.getElementById("modal-video");
  const placeholder = document.getElementById("modal-placeholder-box");

  if (videoSrc && videoSrc.startsWith("http")) {
    modalVideo.src = videoSrc;
    modalVideo.classList.remove("hidden");
    placeholder.classList.add("hidden");
  } else {
    modalVideo.classList.add("hidden");
    placeholder.classList.remove("hidden");
  }

  resetZoom();
  modal.classList.remove("hidden");
}

function closeCctvModal(event) {
  if (!event || event.target.id === "cctv-modal") {
    document.getElementById("cctv-modal").classList.add("hidden");
  }
}

function updateZoom(val) {
  currentZoom = parseFloat(val);
  document.getElementById("zoom-val").textContent = currentZoom.toFixed(1) + "x";
  document.getElementById("zoom-target").style.transform = `scale(${currentZoom})`;
}

function resetZoom() {
  document.getElementById("zoom-range").value = 1;
  updateZoom(1);
  document.getElementById("zoom-target").style.transformOrigin = "center center";
}

function panZoom(event) {
  if (currentZoom <= 1) return;
  const stage = document.getElementById("modal-video-stage");
  const rect = stage.getBoundingClientRect();
  const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
  const yPercent = ((event.clientY - rect.top) / rect.height) * 100;
  document.getElementById("zoom-target").style.transformOrigin = `${xPercent}% ${yPercent}%`;
}

// Initial Render
document.addEventListener("DOMContentLoaded", () => {
  changeLanguage("en");
  renderVehicleMap();
});
