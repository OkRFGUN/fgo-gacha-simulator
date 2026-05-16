/* eslint-disable no-use-before-define */

const STORAGE_KEY = "fgo_gacha_v2";
const ART_MANIFEST_URL = "./assets/servant-art.json";
const ATLAS_SERVANT_EXPORT_URL = "https://api.atlasacademy.io/export/JP/nice_servant.json";

const DEFAULT_SETTINGS = {
  bannerName: "剧情常驻",
  activeBannerId: "story",
  rates: { ssr: 1.0, sr: 3.0, r: 96.0 },
  tenGuarantee: true,
  pityEnabled: false,
  pityN: 330,
  sound: true,
  reduceMotion: false,
  spotlightSSR: true,
};

const BANNERS = [
  {
    id: "story",
    name: "剧情常驻",
    sub: "标准概率 · 全从者",
    rates: { ssr: 1.0, sr: 3.0, r: 96.0 },
    bg: "https://static.atlasacademy.io/JP/CharaGraph/100100/100100a@2.png",
    featured: "阿尔托莉雅",
  },
  {
    id: "gil",
    name: "英雄王召唤",
    sub: "吉尔伽美什概率提升",
    rates: { ssr: 1.2, sr: 4.0, r: 94.8 },
    bg: "https://static.atlasacademy.io/JP/CharaGraph/200200/200200a@2.png",
    featured: "吉尔伽美什",
    rateUp: ["吉尔伽美什"],
  },
  {
    id: "merlin",
    name: "花之魔术师",
    sub: "梅林概率提升",
    rates: { ssr: 1.2, sr: 4.0, r: 94.8 },
    bg: "https://static.atlasacademy.io/JP/CharaGraph/300600/300600a@2.png",
    featured: "梅林",
    rateUp: ["梅林"],
  },
  {
    id: "scathach",
    name: "影之国女王",
    sub: "斯卡哈概率提升",
    rates: { ssr: 1.2, sr: 4.0, r: 94.8 },
    bg: "https://static.atlasacademy.io/JP/CharaGraph/400900/400900a@2.png",
    featured: "斯卡哈",
    rateUp: ["斯卡哈"],
  },
  {
    id: "jeanne",
    name: "圣女贞德",
    sub: "贞德概率提升",
    rates: { ssr: 1.2, sr: 4.0, r: 94.8 },
    bg: "https://static.atlasacademy.io/JP/CharaGraph/101300/101300a@2.png",
    featured: "贞德",
    rateUp: ["贞德"],
  },
];

const POOLS = {
  ssr: [
    mk("阿尔托莉雅", "Saber"),
    mk("吉尔伽美什", "Archer"),
    mk("恩奇都", "Lancer"),
    mk("斯卡哈", "Lancer"),
    mk("伊斯坎达尔", "Rider"),
    mk("奥斯曼狄斯", "Rider"),
    mk("梅林", "Caster"),
    mk("玉藻前", "Caster"),
    mk("贞德", "Ruler"),
    mk("天草四郎", "Ruler"),
    mk("贞德〔Alter〕", "Avenger"),
    mk("埃德蒙·唐泰斯", "Avenger"),
    mk("戈尔贡", "Avenger"),
  ],
  sr: [
    mk("阿尔托莉雅〔Alter〕", "Saber"),
    mk("尼禄", "Saber"),
    mk("冲田总司", "Saber"),
    mk("莫德雷德", "Saber"),
    mk("阿蒂拉", "Saber"),
    mk("高文", "Saber"),
    mk("崔斯坦", "Archer"),
    mk("伊什塔尔", "Archer"),
    mk("织田信长", "Archer"),
    mk("阿塔兰忒", "Archer"),
    mk("安妮·伯尼&玛丽·里德", "Archer"),
    mk("卫宫", "Archer"),
    mk("玛丽·安托瓦内特", "Rider"),
    mk("玛尔达", "Rider"),
    mk("美杜莎(莉莉)", "Lancer"),
    mk("玉藻猫", "Berserker"),
    mk("弗兰肯斯坦", "Berserker"),
    mk("兰斯洛特", "Berserker"),
    mk("伊丽莎白·巴托里", "Lancer"),
    mk("卡米拉", "Assassin"),
    mk("斯忒诺", "Assassin"),
    mk("美狄亚〔莉莉〕", "Caster"),
    mk("诸葛孔明〔埃尔梅罗II世〕", "Caster"),
  ],
  r: [
    mk("贝德维尔", "Saber"),
    mk("库·丘林", "Lancer"),
    mk("赫克托耳", "Lancer"),
    mk("清姬", "Lancer"),
    mk("列奥尼达", "Lancer"),
    mk("库·丘林〔Alter〕", "Berserker"),
    mk("赫拉克勒斯", "Berserker"),
    mk("罗宾汉", "Archer"),
    mk("大卫", "Archer"),
    mk("乔尔乔斯", "Rider"),
    mk("牛若丸", "Rider"),
    mk("美狄亚", "Caster"),
    mk("荆轲", "Assassin"),
    mk("咒腕哈桑", "Assassin"),
    mk("佐佐木小次郎", "Assassin"),
    mk("吕布奉先", "Berserker"),
  ],
  n: [
    mk("阿拉什", "Archer"),
  ],
};

const ART_ALIASES = {
  "阿尔托莉雅": { names: ["Altria Pendragon", "Artoria Pendragon", "アルトリア・ペンドラゴン"], clazz: "saber" },
  "阿尔托莉雅〔Alter〕": { names: ["Altria Pendragon (Alter)", "アルトリア・ペンドラゴン〔オルタ〕"], clazz: "saber" },
  "尼禄": { names: ["Nero Claudius", "ネロ・クラウディウス"], clazz: "saber" },
  "阿蒂拉": { names: ["Altera", "アルテラ"], clazz: "saber" },
  "莫德雷德": { names: ["Mordred", "モードレッド"], clazz: "saber" },
  "冲田总司": { names: ["Okita Souji", "沖田総司"], clazz: "saber" },
  "吉尔伽美什": { names: ["Gilgamesh", "ギルガメッシュ"], clazz: "archer" },
  "伊什塔尔": { names: ["Ishtar", "イシュタル"], clazz: "archer" },
  "织田信长": { names: ["Oda Nobunaga", "織田信長"], clazz: "archer" },
  "恩奇都": { names: ["Enkidu", "エルキドゥ"], clazz: "lancer" },
  "斯卡哈": { names: ["Scathach", "Scáthach", "スカサハ"], clazz: "lancer" },
  "迦尔纳": { names: ["Karna", "カルナ"], clazz: "lancer" },
  "库·丘林〔Alter〕": { names: ["Cu Chulainn (Alter)", "クー・フーリン〔オルタ〕"], clazz: "berserker" },
  "伊斯坎达尔": { names: ["Iskandar", "イスカンダル"], clazz: "rider" },
  "魁札尔·科亚特尔": { names: ["Quetzalcoatl", "ケツァル・コアトル"], clazz: "rider" },
  "奥斯曼狄斯": { names: ["Ozymandias", "オジマンディアス"], clazz: "rider" },
  "梅林": { names: ["Merlin", "マーリン"], clazz: "caster" },
  "玉藻前": { names: ["Tamamo no Mae", "玉藻の前"], clazz: "caster" },
  "诸葛孔明〔埃尔梅罗II世〕": { names: ["Zhuge Liang", "諸葛孔明〔エルメロイⅡ世〕"], clazz: "caster" },
  "贞德": { names: ["Jeanne d'Arc", "ジャンヌ・ダルク"], clazz: "ruler" },
  "天草四郎": { names: ["Amakusa Shirou", "天草四郎"], clazz: "ruler" },
  "阿塔兰忒": { names: ["Atalanta", "アタランテ"], clazz: "archer" },
  "玛丽·安托瓦内特": { names: ["Marie Antoinette", "マリー・アントワネット"], clazz: "rider" },
  "美杜莎(莉莉)": { names: ["Medusa (Lancer)", "Medusa", "メドゥーサ"], clazz: "lancer" },
  "赫拉克勒斯": { names: ["Heracles", "ヘラクレス"], clazz: "berserker" },
  "伊丽莎白·巴托里": { names: ["Elizabeth Bathory", "エリザベート・バートリー"], clazz: "lancer" },
  "伊丽莎白": { names: ["Elizabeth Bathory", "エリザベート・バートリー"], clazz: "lancer" },
  "玉藻猫": { names: ["Tamamo Cat", "タマモキャット"], clazz: "berserker" },
  "弗兰肯斯坦": { names: ["Frankenstein", "フランケンシュタイン"], clazz: "berserker" },
  "源赖光": { names: ["Minamoto no Raikou", "源頼光"], clazz: "lancer" },
  "坂田金时": { names: ["Sakata Kintoki", "坂田金時"], clazz: "rider" },
  "斯忒诺": { names: ["Stheno", "ステンノ"], clazz: "assassin" },
  "库·丘林": { names: ["Cu Chulainn", "Cú Chulainn", "クー・フーリン"], clazz: "lancer" },
  "罗宾汉": { names: ["Robin Hood", "ロビンフッド"], clazz: "archer" },
  "美狄亚": { names: ["Medea", "メディア"], clazz: "caster" },
  "赫克托耳": { names: ["Hector", "ヘクトール"], clazz: "lancer" },
  "牛若丸": { names: ["Ushiwakamaru", "牛若丸"], clazz: "rider" },
  "荆轲": { names: ["Jing Ke", "荊軻"], clazz: "assassin" },
  "吕布奉先": { names: ["Lu Bu Fengxian", "Lu Bu", "呂布奉先"], clazz: "berserker" },
  "清姬": { names: ["Kiyohime", "清姫"], clazz: "lancer" },
  "咒腕哈桑": { names: ["Hassan of the Cursed Arm", "呪腕のハサン"], clazz: "assassin" },
  "乔尔乔斯": { names: ["Georgios", "ゲオルギウス"], clazz: "rider" },
  "列奥尼达": { names: ["Leonidas", "レオニダス"], clazz: "lancer" },
  "大卫": { names: ["David", "ダビデ"], clazz: "archer" },
  "玛尔达": { names: ["Martha", "マルタ"], clazz: "rider" },
  "卫宫": { names: ["Emiya", "エミヤ"], clazz: "archer" },
  "佐佐木小次郎": { names: ["Sasaki Kojirou", "佐々木小次郎"], clazz: "assassin" },
  "兰斯洛特": { names: ["Lancelot", "ランスロット"], clazz: "berserker" },
  "高文": { names: ["Gawain", "ガウェイン"], clazz: "saber" },
  "崔斯坦": { names: ["Tristan", "トリスタン"], clazz: "archer" },
  "贝德维尔": { names: ["Bedivere", "ベディヴィエール"], clazz: "saber" },
  "阿拉什": { names: ["Arash", "アーラシュ"], clazz: "archer" },
  "大英雄": { names: ["Arash", "アーラシュ"], clazz: "archer" },
  "卡米拉": { names: ["Carmilla", "カーミラ"], clazz: "assassin" },
  "安妮·伯尼&玛丽·里德": { names: ["Anne Bonny & Mary Read", "アン・ボニー＆メアリ・リード"], clazz: "archer" },
  "贞德〔Alter〕": { names: ["Jeanne d'Arc (Alter)", "ジャンヌ・ダルク〔オルタ〕"], clazz: "avenger" },
  "黑贞德": { names: ["Jeanne d'Arc (Alter)", "ジャンヌ・ダルク〔オルタ〕"], clazz: "avenger" },
  "埃德蒙·唐泰斯": { names: ["Edmond Dantès", "エドモン・ダンテス"], clazz: "avenger" },
  "岩窟王": { names: ["Edmond Dantès", "エドモン・ダンテス"], clazz: "avenger" },
  "戈尔贡": { names: ["Gorgon", "ゴルゴーン"], clazz: "avenger" },
  "金固": { names: ["Kingu", "キングゥ"], clazz: "lancer" },
};

function mk(name, clazz) {
  return { name, kind: "从者", clazz };
}

const $ = (sel) => document.querySelector(sel);

const els = {
  sqCount: $("#sqCount"),
  addSqBtn: $("#addSqBtn"),
  add100SqBtn: $("#add100SqBtn"),
  pityHUD: $("#pityHUD"),
  bannerBadge: $("#bannerBadge"),
  bannerList: $("#bannerList"),
  btnSingle: $("#btnSingle"),
  btnTen: $("#btnTen"),
  btnSkip: $("#btnSkip"),
  btnReset: $("#btnReset"),
  btnSettings: $("#btnSettings"),
  btnToggleDock: $("#btnToggleDock"),
  btnCopy: $("#btnCopy"),
  btnDownload: $("#btnDownload"),
  statTotal: $("#statTotal"),
  statSSR: $("#statSSR"),
  statSR: $("#statSR"),
  statR: $("#statR"),
  ruleSummary: $("#ruleSummary"),
  historyList: $("#historyList"),
  reveal: $("#reveal"),
  stageHint: $("#stageHint"),
  summon: $("#summon"),
  summonText: $("#summonText"),
  cinema: $("#cinema"),
  summonCinema: $("#summonCinema"),
  summonTextCinema: $("#summonTextCinema"),
  spotlight: $("#spotlight"),
  spotlightArt: $("#spotlightArt"),
  spotlightName: $("#spotlightName"),
  spotlightClass: $("#spotlightClass"),
  spotlightRarity: $("#spotlightRarity"),
  btnSpotlightClose: $("#btnSpotlightClose"),
  detailDialog: $("#detailDialog"),
  detailArt: $("#detailArt"),
  detailName: $("#detailName"),
  detailSub: $("#detailSub"),
  btnDetailClose: $("#btnDetailClose"),
  dialog: $("#settingsDialog"),
  form: $("#settingsForm"),
  btnCloseSettings: $("#btnCloseSettings"),
  btnCancelSettings: $("#btnCancelSettings"),
  inpBannerName: $("#inpBannerName"),
  inpRateSSR: $("#inpRateSSR"),
  inpRateSR: $("#inpRateSR"),
  inpRateR: $("#inpRateR"),
  rateHelp: $("#rateHelp"),
  chkTenGuarantee: $("#chkTenGuarantee"),
  chkPitySSR: $("#chkPitySSR"),
  pityWrap: $("#pityWrap"),
  inpPityN: $("#inpPityN"),
  chkSound: $("#chkSound"),
  chkReduceMotion: $("#chkReduceMotion"),
  chkSpotlightSSR: $("#chkSpotlightSSR"),
};

let state = loadState();
let isAnimating = false;
let skipRequested = false;
let artManifest = {};
let artManifestPromise = null;
const artUrlCache = new Map();
let servantExportPromise = null;
let spotlightResolver = null;

boot();

function boot() {
  hydrateUIFromState();
  renderAll();
  bindEvents();
  loadArtManifest().then(() => {
    preloadPoolArts();
    renderHistory();
  });
}

function bindEvents() {
  els.addSqBtn.addEventListener("click", () => {
    state.sq += 10;
    saveState();
    renderSQ();
    toastHint("+10 圣晶石已获得。");
  });
  els.add100SqBtn.addEventListener("click", () => {
    state.sq += 100;
    saveState();
    renderSQ();
    toastHint("+100 圣晶石已获得。");
  });
  
  els.btnSettings.addEventListener("click", () => {
    hydrateDialogFromState();
    els.dialog.showModal();
  });
  els.btnCloseSettings.addEventListener("click", () => els.dialog.close());
  els.btnCancelSettings.addEventListener("click", () => els.dialog.close());

  els.form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.settings = readSettingsFromDialog();
    saveState();
    hydrateUIFromState();
    renderAll();
    els.dialog.close();
  });

  els.chkPitySSR.addEventListener("change", () => {
    els.pityWrap.style.display = els.chkPitySSR.checked ? "flex" : "none";
  });

  ["input", "change"].forEach((evt) => {
    [els.inpRateSSR, els.inpRateSR, els.inpRateR].forEach((inp) => {
      inp.addEventListener(evt, updateRateHelp);
    });
  });

  els.btnSingle.addEventListener("click", () => doPull({ count: 1, fast: false }));
  els.btnTen.addEventListener("click", (ev) => doPull({ count: 10, fast: !!ev.shiftKey }));

  els.btnSkip.addEventListener("click", () => {
    skipRequested = true;
    closeSpotlight(true);
  });

  els.btnReset.addEventListener("click", () => {
    if (isAnimating) return;
    state.history = [];
    state.stats = { total: 0, ssr: 0, sr: 0, r: 0 };
    state.pity = { sinceLastSSR: 0 };
    state.sq = 30;
    saveState();
    renderAll();
    toastHint("记录与圣晶石已重置。");
  });

  els.btnCopy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(historyToText(state.history));
      toastHint("记录已复制。");
    } catch {
      toastHint("复制失败。");
    }
  });

  els.btnDownload.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fgo-gacha-${formatDateForFile(new Date())}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  els.btnToggleDock.addEventListener("click", () => {
    document.body.classList.toggle("dock-hidden");
  });

  els.btnSpotlightClose.addEventListener("click", () => closeSpotlight(false));
  els.btnDetailClose.addEventListener("click", () => els.detailDialog.close());

  els.spotlight.addEventListener("click", (e) => {
    if (e.target === els.spotlight) closeSpotlight(false);
  });
}

async function doPull({ count, fast }) {
  if (isAnimating) return;
  if (!Number.isFinite(count) || count <= 0) return;

  const settings = state.settings;
  if (!validateRates(settings.rates).ok) {
    toastHint("概率设置无效，请在设置中调整。");
    return;
  }

  if ((state.sq ?? 0) < count) {
    toastHint("圣晶石不足（娱乐数值）。");
    return;
  }

  isAnimating = true;
  skipRequested = false;
  setButtonsEnabled(false);
  state.sq -= count;
  renderSQ();
  saveState();

  els.reveal.className = count === 1 ? "reveal singlePull" : "reveal tenPull";
  els.stageHint.textContent = count === 1 ? "灵子转移中…" : "连续召唤中…";
  clearReveal();

  const pulls = makePulls(count, { settings });
  applyStatsAndHistory(pulls);
  saveState();
  renderStats();
  renderHistory();
  renderPityHUD();

  const reduceMotion = settings.reduceMotion || fast;
  if (reduceMotion) {
    revealImmediate(pulls, { reduceMotion: true });
    finishPull();
    return;
  }

  els.btnSkip.disabled = false;
  await playSummonOverlay(pulls);
  await revealSequential(pulls);
  finishPull();
}

function finishPull() {
  els.btnSkip.disabled = true;
  isAnimating = false;
  setButtonsEnabled(true);
  document.body.classList.remove("is-summoning");
  if (els.cinema) els.cinema.classList.remove("on");
  toastHint("召唤完成。点击卡牌可查看立绘。");
}

function makePulls(count, { settings }) {
  const pulls = [];
  const banner = getActiveBanner();
  for (let i = 0; i < count; i++) pulls.push(onePull({ settings, banner }));

  if (count === 10 && settings.tenGuarantee) {
    const hasSRPlus = pulls.some((p) => p.rarity !== "R");
    if (!hasSRPlus) pulls[pulls.length - 1] = oneForced({ rarity: "SR", settings, banner });
  }
  return pulls;
}

function onePull({ settings, banner }) {
  if (settings.pityEnabled) {
    const n = clampInt(settings.pityN, 1, 2000);
    if (state.pity.sinceLastSSR >= n) {
      return oneForced({ rarity: "SSR", settings, banner, byPity: true });
    }
  }

  const rarity = rollRarity(settings.rates);
  if (rarity === "SSR") state.pity.sinceLastSSR = 0;
  else state.pity.sinceLastSSR += 1;

  return oneFromPool(rarity, { banner, byPity: false });
}

function oneForced({ rarity, settings, banner, byPity = false }) {
  if (rarity === "SSR") state.pity.sinceLastSSR = 0;
  else state.pity.sinceLastSSR += 1;
  return oneFromPool(rarity, { banner, byPity });
}

function oneFromPool(rarity, { banner, byPity }) {
  // 兼容处理，将1星转换为3星
  let targetRarity = rarity;
  if (rarity === "N") {
    // 如果有1星池，直接使用
    if (POOLS.n && POOLS.n.length > 0) {
      targetRarity = "n";
    } else {
      targetRarity = "r";
    }
  } else {
    targetRarity = rarity.toLowerCase();
  }

  const pool = POOLS[targetRarity];
  const rateUp = banner?.rateUp || [];
  let pick;
  if (rateUp.length > 0 && Math.random() < 0.62) {
    const boosted = pool.filter((p) => rateUp.includes(p.name));
    pick = boosted.length > 0 ? boosted[Math.floor(Math.random() * boosted.length)] : pool[Math.floor(Math.random() * pool.length)];
  } else {
    pick = pool[Math.floor(Math.random() * pool.length)];
  }

  return {
    id: cryptoRandomId(),
    at: Date.now(),
    rarity: rarity,
    name: pick.name,
    kind: pick.kind,
    clazz: pick.clazz,
    byPity,
  };
}

function rollRarity(rates) {
  const roll = Math.random() * 100;
  if (roll < rates.ssr) return "SSR";
  if (roll < rates.ssr + rates.sr) return "SR";
  // 3星和1星的比例，默认3星多，1星少
  if (roll < rates.ssr + rates.sr + 40) return "R";
  return "N";
}

function applyStatsAndHistory(pulls) {
  state.history.unshift(...pulls.map((p) => ({ ...p, banner: state.settings.bannerName })));
  for (const p of pulls) {
    state.stats.total += 1;
    if (p.rarity === "SSR") state.stats.ssr += 1;
    else if (p.rarity === "SR") state.stats.sr += 1;
    else if (p.rarity === "R") state.stats.r += 1;
    else state.stats.r += 1; // 将1星统计到3星
  }
}

async function revealSequential(pulls) {
  for (let i = 0; i < pulls.length; i++) {
    if (skipRequested) break;
    const card = renderCard(pulls[i], { delayIndex: i, reduceMotion: false, faceDown: true });
    playSoundFor(pulls[i]);
    await sleep(180);
    flipCard(card, { immediate: false });
    const extra = pulls[i].rarity === "SSR" ? 520 : pulls[i].rarity === "SR" ? 260 : 120;
    await sleep(extra);

    if (!skipRequested && pulls[i].rarity === "SSR" && state.settings.spotlightSSR) {
      await showSpotlight(pulls[i]);
    }
  }

  if (skipRequested) {
    const already = els.reveal.children.length;
    for (let j = already; j < pulls.length; j++) {
      const card = renderCard(pulls[j], { delayIndex: j, reduceMotion: true, faceDown: false });
      flipCard(card, { immediate: true });
    }
  }
}

function revealImmediate(pulls, { reduceMotion }) {
  pulls.forEach((p, i) => {
    const card = renderCard(p, { delayIndex: i, reduceMotion, faceDown: false });
    flipCard(card, { immediate: true });
  });
  const best = pulls.find((p) => p.rarity === "SSR") || pulls.find((p) => p.rarity === "SR");
  if (best) playSoundFor(best);
}

function renderCard(pull, { delayIndex, reduceMotion, faceDown }) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = `card ${rarityClass(pull.rarity)}${reduceMotion ? " reduceMotion" : ""}`;
  card.style.animationDelay = reduceMotion ? "0ms" : `${delayIndex * 40}ms`;
  card.setAttribute("aria-label", `${pull.name} ${rarityLabel(pull.rarity)}`);

  const stars = pull.rarity === "SSR" ? 5 : pull.rarity === "SR" ? 4 : pull.rarity === "N" ? 1 : 3;
  const fallbackArt = getCardArtDataUri(pull);
  const artUrl = getArtUrlSync(pull.name) || fallbackArt;

  card.innerHTML = `
    <div class="cardFlip">
      <div class="face back"><div class="sigil" aria-hidden="true"></div></div>
      <div class="face front">
        <img class="art" alt="${escapeHtml(pull.name)}" src="${artUrl}" loading="lazy" />
        <div class="metaRow">
          <div class="stars">${"★".repeat(stars)}</div>
          <span class="tag">${escapeHtml(pull.clazz)}</span>
        </div>
        <div class="cardName">${escapeHtml(pull.name)}</div>
        <div class="cardType">
          <span class="tag">${pull.byPity ? "保底" : "召唤"}</span>
          <span class="tag">${rarityLabel(pull.rarity)}</span>
        </div>
      </div>
    </div>`;

  card.addEventListener("click", () => openDetail(pull));
  els.reveal.appendChild(card);
  if (!faceDown) card.classList.add("revealNow");

  const img = card.querySelector(".art");
  hydrateRealServantArt(img, pull.name, pull.clazz);
  return card;
}

async function hydrateRealServantArt(imgEl, name, clazz) {
  if (!imgEl) return;
  const real = await getRealArtUrl(name, clazz);
  if (real) imgEl.src = real;
}

function getArtUrlSync(name) {
  if (artUrlCache.has(name)) return artUrlCache.get(name);
  if (artManifest[name]) {
    artUrlCache.set(name, artManifest[name]);
    return artManifest[name];
  }
  return "";
}

async function getRealArtUrl(name, clazz) {
  const cacheKey = `${name}|${clazz || ""}`;
  if (artUrlCache.has(cacheKey)) return artUrlCache.get(cacheKey) || "";
  await loadArtManifest();
  if (artManifest[name]) {
    artUrlCache.set(cacheKey, artManifest[name]);
    return artManifest[name];
  }

  const aliasConfig = ART_ALIASES[name];
  if (!aliasConfig) {
    artUrlCache.set(cacheKey, "");
    return "";
  }

  const aliases = aliasConfig.names || aliasConfig;
  const targetClazz = (aliasConfig.clazz || clazz || "").toLowerCase();

  try {
    const all = await fetchServantExport();
    let match = all.find((s) => {
      const n = String(s?.name || "").toLowerCase();
      const sClazz = String(s?.className || "").toLowerCase();
      const nameMatch = aliases.some((a) => n.includes(a.toLowerCase()));
      const clazzMatch = !targetClazz || sClazz === targetClazz;
      return nameMatch && clazzMatch;
    });

    if (!match) {
      match = all.find((s) => {
        const n = String(s?.name || "").toLowerCase();
        return aliases.some((a) => n.includes(a.toLowerCase()));
      });
    }

    const cg = (((match?.extraAssets || {}).charaGraph || {}).ascension || {});
    const url = cg["4"] || cg["3"] || cg["2"] || cg["1"] || "";
    artUrlCache.set(cacheKey, url);
    return url;
  } catch {
    artUrlCache.set(cacheKey, "");
    return "";
  }
}

async function loadArtManifest() {
  if (artManifestPromise) return artManifestPromise;
  artManifestPromise = fetch(ART_MANIFEST_URL)
    .then((r) => (r.ok ? r.json() : {}))
    .then((data) => {
      artManifest = data || {};
      Object.entries(artManifest).forEach(([k, v]) => artUrlCache.set(k, v));
    })
    .catch(() => {
      artManifest = {};
    });
  return artManifestPromise;
}

function preloadPoolArts() {
  const names = [...POOLS.ssr, ...POOLS.sr, ...POOLS.r].map((p) => p.name);
  names.forEach((name) => {
    const url = getArtUrlSync(name);
    if (!url) return;
    const img = new Image();
    img.src = url;
  });
}

async function fetchServantExport() {
  if (!servantExportPromise) {
    servantExportPromise = fetch(ATLAS_SERVANT_EXPORT_URL)
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []);
  }
  return servantExportPromise;
}

function flipCard(card, { immediate }) {
  if (!card) return;
  if (immediate) card.classList.add("revealNow");
  else requestAnimationFrame(() => card.classList.add("revealNow"));
}

async function playSummonOverlay(pulls) {
  const top = bestRarity(pulls);
  const text = top === "SSR" ? "Grand Summon" : top === "SR" ? "Summon" : "Connecting";

  document.body.classList.add("is-summoning");
  toggleSummonFx(true, top, text);

  if (state.settings.sound) {
    let freq1 = 554, freq2 = 784, dur1 = 0.08, dur2 = 0.06;
    if (top === "SSR") { freq1 = 988; freq2 = 1318; dur1 = 0.11; dur2 = 0.09; }
    else if (top === "SR") { freq1 = 784; freq2 = 988; }
    beep(freq1, dur1);
    await sleep(50);
    beep(freq2, dur2);
  }

  let ms = 900;
  if (top === "SSR") ms = 1400;
  else if (top === "SR") ms = 1100;
  for (let t = 0; t < ms; t += 50) {
    if (skipRequested) break;
    await sleep(50);
  }

  toggleSummonFx(false);
}

function toggleSummonFx(on, rarityClassName, text) {
  const targets = [els.summon, els.summonCinema].filter(Boolean);
  if (on) {
    if (els.cinema) els.cinema.classList.add("on");
    targets.forEach((node) => {
      node.classList.remove("ssr", "sr", "r", "n");
      node.classList.add("on", rarityClassName);
      node.setAttribute("aria-hidden", "false");
    });
    if (els.summonText) els.summonText.textContent = text;
    if (els.summonTextCinema) els.summonTextCinema.textContent = text;
  } else {
    targets.forEach((node) => {
      node.classList.remove("on", "ssr", "sr", "r", "n");
      node.setAttribute("aria-hidden", "true");
    });
  }
}

async function showSpotlight(pull) {
  if (skipRequested) return Promise.resolve();
  return new Promise(async (resolve) => {
    spotlightResolver = resolve;
    const art = (await getRealArtUrl(pull.name, pull.clazz)) || getCardArtDataUri(pull);
    els.spotlightArt.src = art;
    els.spotlightArt.alt = pull.name;
    els.spotlightName.textContent = pull.name;
    els.spotlightClass.textContent = `${pull.clazz} · ${pull.kind}`;
    els.spotlightRarity.textContent = pull.rarity === "SSR" ? "★★★★★" : pull.rarity === "SR" ? "★★★★" : "★★★";
    els.spotlight.classList.add("on");
    els.spotlight.setAttribute("aria-hidden", "false");
    if (state.settings.sound) beep(1046, 0.14);
  });
}

function closeSpotlight(fromSkip) {
  els.spotlight.classList.remove("on");
  els.spotlight.setAttribute("aria-hidden", "true");
  if (spotlightResolver) {
    const r = spotlightResolver;
    spotlightResolver = null;
    r(fromSkip);
  }
}

async function openDetail(pull) {
  if (isAnimating) return;
  const art = (await getRealArtUrl(pull.name, pull.clazz)) || getCardArtDataUri(pull);
  els.detailArt.src = art;
  els.detailArt.alt = pull.name;
  els.detailName.textContent = pull.name;
  els.detailSub.textContent = `${rarityLabel(pull.rarity)} · ${pull.clazz} · ${pull.kind}${pull.byPity ? " · 保底" : ""}`;
  els.detailDialog.showModal();
}

function renderAll() {
  renderHeader();
  renderStats();
  renderRules();
  renderHistory();
  renderBannerList();
  renderSQ();
  renderPityHUD();
  applyBannerTheme();
}

function renderHeader() {
  els.bannerBadge.textContent = state.settings.bannerName || DEFAULT_SETTINGS.bannerName;
}

function renderSQ() {
  if (els.sqCount) els.sqCount.textContent = String(state.sq ?? 0);
}

function renderPityHUD() {
  if (!els.pityHUD) return;
  const s = state.settings;
  if (!s.pityEnabled) {
    els.pityHUD.textContent = `${state.pity.sinceLastSSR} / —`;
    return;
  }
  const n = clampInt(s.pityN, 1, 2000);
  els.pityHUD.textContent = `${state.pity.sinceLastSSR} / ${n}`;
}

function renderStats() {
  els.statTotal.textContent = String(state.stats.total);
  els.statSSR.textContent = String(state.stats.ssr);
  els.statSR.textContent = String(state.stats.sr);
  els.statR.textContent = String(state.stats.r);
}

function renderRules() {
  const s = state.settings;
  const rates = s.rates;
  const banner = getActiveBanner();
  els.ruleSummary.innerHTML = "";
  const items = [
    `概率：5★ ${rates.ssr.toFixed(1)}% / 4★ ${rates.sr.toFixed(1)}% / 3★ ${rates.r.toFixed(1)}%`,
    `十连保底：${s.tenGuarantee ? "开启" : "关闭"}`,
    `五星硬保底：${s.pityEnabled ? `开启（${clampInt(s.pityN, 1, 2000)} 抽）` : "关闭"}`,
    banner?.rateUp?.length ? `概率 UP：${banner.rateUp.join("、")}` : "概率 UP：无",
    `演出：${s.reduceMotion ? "精简" : "完整"}${s.spotlightSSR ? " · 五星特写" : ""}`,
  ];
  for (const t of items) {
    const li = document.createElement("li");
    li.textContent = t;
    els.ruleSummary.appendChild(li);
  }
}

function renderHistory() {
  const list = els.historyList;
  list.innerHTML = "";
  if (state.history.length === 0) {
    const empty = document.createElement("div");
    empty.style.cssText = "padding:8px;font-size:12px;color:rgba(255,255,255,0.55)";
    empty.textContent = "暂无记录";
    list.appendChild(empty);
    return;
  }

  for (const h of state.history.slice(0, 80)) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "hItem";
    row.style.cssText = "width:100%;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer";
    const thumb = getArtUrlSync(h.name) || getCardArtDataUri(h);
    row.innerHTML = `
      <img class="hThumb" alt="" src="${thumb}" loading="lazy" />
      <div>
        <div class="hName">${escapeHtml(h.name)} <span class="pill ${rarityClass(h.rarity)}">${rarityLabel(h.rarity)}</span></div>
        <div class="hMeta">${escapeHtml(h.clazz)} · ${escapeHtml(h.banner || "")}</div>
      </div>
      <div class="hMeta">${formatTime(h.at)}</div>`;
    row.addEventListener("click", () => openDetail(h));
    list.appendChild(row);
  }
}

function renderBannerList() {
  if (!els.bannerList) return;
  els.bannerList.innerHTML = "";
  for (const b of BANNERS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `bannerChip${state.settings.activeBannerId === b.id ? " active" : ""}`;
    btn.innerHTML = `<div class="bannerChipName">${escapeHtml(b.name)}</div><div class="bannerChipSub">${escapeHtml(b.sub)}</div>`;
    btn.addEventListener("click", () => applyBanner(b.id));
    els.bannerList.appendChild(btn);
  }
}

function applyBanner(bannerId) {
  const banner = BANNERS.find((b) => b.id === bannerId);
  if (!banner) return;
  state.settings.activeBannerId = banner.id;
  state.settings.bannerName = banner.name;
  state.settings.rates = { ...banner.rates };
  saveState();
  renderAll();
  toastHint(`已切换至：${banner.name}`);
}

function getActiveBanner() {
  return BANNERS.find((b) => b.id === state.settings.activeBannerId) || BANNERS[0];
}

function applyBannerTheme() {
  const banner = getActiveBanner();
  if (banner?.bg) {
    document.documentElement.style.setProperty("--stage-bg", `url("${banner.bg}")`);
  }
}

function clearReveal() {
  els.reveal.innerHTML = "";
}

function setButtonsEnabled(enabled) {
  els.btnSingle.disabled = !enabled;
  els.btnTen.disabled = !enabled;
  els.btnReset.disabled = !enabled;
  els.btnSettings.disabled = !enabled;
  els.btnCopy.disabled = !enabled;
  els.btnDownload.disabled = !enabled;
  els.btnSkip.disabled = enabled ? true : false;
}

function hydrateUIFromState() {
  renderHeader();
}

function hydrateDialogFromState() {
  const s = state.settings;
  els.inpBannerName.value = s.bannerName ?? DEFAULT_SETTINGS.bannerName;
  els.inpRateSSR.value = String(s.rates.ssr);
  els.inpRateSR.value = String(s.rates.sr);
  els.inpRateR.value = String(s.rates.r);
  els.chkTenGuarantee.checked = !!s.tenGuarantee;
  els.chkPitySSR.checked = !!s.pityEnabled;
  els.pityWrap.style.display = els.chkPitySSR.checked ? "flex" : "none";
  els.inpPityN.value = String(s.pityN);
  els.chkSound.checked = !!s.sound;
  els.chkReduceMotion.checked = !!s.reduceMotion;
  if (els.chkSpotlightSSR) els.chkSpotlightSSR.checked = s.spotlightSSR !== false;
  updateRateHelp();
}

function readSettingsFromDialog() {
  const bannerName = (els.inpBannerName.value || DEFAULT_SETTINGS.bannerName).trim().slice(0, 24);
  const rates = normalizeRates({
    ssr: toNum(els.inpRateSSR.value, DEFAULT_SETTINGS.rates.ssr),
    sr: toNum(els.inpRateSR.value, DEFAULT_SETTINGS.rates.sr),
    r: toNum(els.inpRateR.value, DEFAULT_SETTINGS.rates.r),
  });
  if (!validateRates(rates).ok) return { ...state.settings, bannerName };

  return {
    ...state.settings,
    bannerName,
    rates,
    tenGuarantee: !!els.chkTenGuarantee.checked,
    pityEnabled: !!els.chkPitySSR.checked,
    pityN: clampInt(toNum(els.inpPityN.value, DEFAULT_SETTINGS.pityN), 1, 2000),
    sound: !!els.chkSound.checked,
    reduceMotion: !!els.chkReduceMotion.checked,
    spotlightSSR: !!els.chkSpotlightSSR?.checked,
  };
}

function updateRateHelp() {
  const { ok, sum } = validateRateInputs();
  els.rateHelp.textContent = ok ? `当前总和：${sum.toFixed(1)}%` : `总和需为 100%，当前：${sum.toFixed(1)}%`;
  els.rateHelp.style.color = ok ? "rgba(255,255,255,0.62)" : "rgba(255, 214, 107, 0.9)";
}

function validateRateInputs() {
  const ssr = toNum(els.inpRateSSR.value, NaN);
  const sr = toNum(els.inpRateSR.value, NaN);
  const r = toNum(els.inpRateR.value, NaN);
  const sum = (isFinite(ssr) ? ssr : 0) + (isFinite(sr) ? sr : 0) + (isFinite(r) ? r : 0);
  return { ok: Math.abs(sum - 100) < 0.05, sum };
}

function validateRates(rates) {
  const sum = rates.ssr + rates.sr + rates.r;
  return {
    ok:
      [rates.ssr, rates.sr, rates.r].every((n) => isFinite(n) && n >= 0) &&
      Math.abs(sum - 100) < 0.05,
    sum,
  };
}

function normalizeRates(r) {
  const a = clampNum(r.ssr, 0, 100);
  const b = clampNum(r.sr, 0, 100);
  const c = clampNum(r.r, 0, 100);
  const sum = a + b + c;
  if (sum <= 0) return { ...DEFAULT_SETTINGS.rates };
  const k = 100 / sum;
  return {
    ssr: Math.round(a * k * 10) / 10,
    sr: Math.round(b * k * 10) / 10,
    r: Math.round(c * k * 10) / 10,
  };
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("fgo_gacha_v1");
  if (!raw) return freshState();
  try {
    const parsed = JSON.parse(raw);
    return {
      settings: mergeSettings(parsed.settings),
      history: Array.isArray(parsed.history) ? parsed.history : [],
      stats: mergeStats(parsed.stats),
      pity: mergePity(parsed.pity),
      sq: clampInt(parsed.sq, 0, 99999) || 30,
    };
  } catch {
    return freshState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function freshState() {
  return {
    settings: { ...DEFAULT_SETTINGS, rates: { ...DEFAULT_SETTINGS.rates } },
    history: [],
    stats: { total: 0, ssr: 0, sr: 0, r: 0 },
    pity: { sinceLastSSR: 0 },
    sq: 30,
  };
}

function mergeSettings(s) {
  const base = { ...DEFAULT_SETTINGS, rates: { ...DEFAULT_SETTINGS.rates } };
  if (!s || typeof s !== "object") return base;
  const out = { ...base, ...s, rates: normalizeRates(s.rates || base.rates) };
  out.bannerName = String(out.bannerName || base.bannerName).slice(0, 24);
  out.activeBannerId = BANNERS.some((b) => b.id === out.activeBannerId) ? out.activeBannerId : base.activeBannerId;
  out.pityN = clampInt(out.pityN, 1, 2000);
  out.tenGuarantee = !!out.tenGuarantee;
  out.pityEnabled = !!out.pityEnabled;
  out.sound = !!out.sound;
  out.reduceMotion = !!out.reduceMotion;
  out.spotlightSSR = s.spotlightSSR !== false;
  return out;
}

function mergeStats(s) {
  const base = { total: 0, ssr: 0, sr: 0, r: 0 };
  if (!s || typeof s !== "object") return base;
  return {
    total: clampInt(s.total, 0, 10_000_000),
    ssr: clampInt(s.ssr, 0, 10_000_000),
    sr: clampInt(s.sr, 0, 10_000_000),
    r: clampInt(s.r, 0, 10_000_000),
  };
}

function mergePity(p) {
  const base = { sinceLastSSR: 0 };
  if (!p || typeof p !== "object") return base;
  return { sinceLastSSR: clampInt(p.sinceLastSSR, 0, 2000) };
}

function bestRarity(pulls) {
  if (pulls.some((p) => p.rarity === "SSR")) return "ssr";
  if (pulls.some((p) => p.rarity === "SR")) return "sr";
  if (pulls.some((p) => p.rarity === "N")) return "n";
  return "r";
}

function rarityClass(r) {
  if (r === "SSR") return "ssr";
  if (r === "SR") return "sr";
  if (r === "N") return "n";
  return "r";
}

function rarityLabel(r) {
  if (r === "SSR") return "5★";
  if (r === "SR") return "4★";
  if (r === "N") return "1★";
  return "3★";
}

function formatTime(ms) {
  try {
    const d = new Date(ms);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  } catch {
    return "";
  }
}

function formatDateForFile(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

function historyToText(history) {
  const lines = [
    `卡池：${state.settings.bannerName}`,
    `时间：${new Date().toLocaleString()}`,
    `总抽：${state.stats.total}（5★${state.stats.ssr} / 4★${state.stats.sr} / 3★${state.stats.r}）`,
    "",
  ];
  for (const h of history.slice(0, 200)) {
    lines.push(`${rarityLabel(h.rarity)} ${h.name} [${h.clazz}] @ ${formatTime(h.at)}`);
  }
  return lines.join("\n");
}

function playSoundFor(pull) {
  if (!state.settings.sound) return;
  const freq = pull.rarity === "SSR" ? 880 : pull.rarity === "SR" ? 660 : 440;
  beep(freq, pull.rarity === "SSR" ? 0.12 : 0.07);
}

let audioCtx = null;
function beep(freq, seconds) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = 0.0001;
    o.connect(g);
    g.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    g.gain.exponentialRampToValueAtTime(0.12, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
    o.start(now);
    o.stop(now + seconds + 0.02);
  } catch {
    // ignore
  }
}

function toastHint(text) {
  if (els.stageHint) els.stageHint.textContent = text;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function toNum(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function clampNum(v, min, max) {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function clampInt(v, min, max) {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[ch] || ch;
  });
}

function cryptoRandomId() {
  return `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e9).toString(36)}`;
}

function getCardArtDataUri(pull) {
  const rarity = pull.rarity;
  const accent = rarity === "SSR" ? "#ffd66b" : rarity === "SR" ? "#b88cff" : rarity === "N" ? "#888888" : "#6bd6ff";
  const accent2 = rarity === "SSR" ? "#ffefb5" : rarity === "SR" ? "#e2c9ff" : rarity === "N" ? "#aaaaaa" : "#b8f0ff";
  const cls = String(pull.clazz || "Servant");
  const seed = hashStr(`${pull.name}|${cls}|${rarity}`);
  const glyph = classGlyph(cls);
  const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${accent2}" stop-opacity="0.22"/><stop offset="1" stop-color="#0b1023" stop-opacity="0"/></linearGradient></defs><rect width="640" height="420" fill="#0a0d1e"/><rect width="640" height="420" fill="url(#g)"/><text x="520" y="96" font-size="96" text-anchor="middle" fill="${accent}">${glyph}</text><text x="24" y="52" font-size="26" fill="rgba(255,255,255,0.78)">${escapeXml(cls)}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function escapeXml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
    return map[ch] || ch;
  });
}

function classGlyph(cls) {
  const c = cls.toLowerCase();
  if (c.includes("saber")) return "⚔";
  if (c.includes("archer")) return "🏹";
  if (c.includes("lancer")) return "⟡";
  if (c.includes("rider")) return "♞";
  if (c.includes("caster")) return "✦";
  if (c.includes("assassin")) return "✝";
  if (c.includes("berserker")) return "☠";
  if (c.includes("ruler")) return "✧";
  if (c.includes("avenger")) return "⚔";
  return "✦";
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
