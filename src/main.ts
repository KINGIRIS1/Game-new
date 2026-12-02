// Điểm khởi động: nạp game, nối luật chơi với cảnh 3D và giao diện, chạy vòng lặp.

import { initHuongDan, markHuongDan, nextHuongDan, type HuongDanId } from './game/huongDan';
import { ChiTay, huongDanBat, luuHuongDan } from './ui/huongDan';
import './style.css';
import { canDanhTang, capNhatTuan, chuongTang, doiLoi, laLoiTuong, loiDaiMo, loiNay, soNguoi, tuanCua, type LoiKind } from './game/loiDai';
import { KIEU_CHUONG, taoChau, taoNguoi } from './render/loiDai';
import { LoiDau } from './ui/loiDaiTran';
import { apKhung } from './ui/khungDong';
import { play, setMuted, stopRally, unlockAudio } from './audio/sfx';
import { skillReady, startFieldBattle, stepField, useSkill, yeuOf, type Battle, type HeroKind, type FighterKind } from './game/battle';
import { canLen, capNhatDa, chonMap, daMo, datDoi, doiNay, mapMo, moMap, quaCong, tichTreo, vaoDa, veKinhDo, type DaThuong } from './game/daNgoai';
import { khoaTen } from './ui/daNgoai';
import { choAn, chonThu, thuCo } from './game/thanThu';
import { capGop, chonChuc, chonTinh, luongGop, muaCua, theoMay, vietNamMo, type BangTinh, type TinhToi } from './game/vietNam';
import { NEN_GIAC, beginGiac, daoTuan, khoaThuong, phanHa, pushGiac, setupGiac, stepGiac, type GiacBang, type GiacRun, type NhomGiac } from './game/giacChung';
import { nhanGiac } from './game/mayChu';
import type { GiacKetQua, YeuKetQua } from './mang/mayChu';
import { laYeu, phanYeu, setupYeu, type YeuBang } from './game/truYeu';
import { giacChoHtml, giacKetQuaHtml, ketMuaHtml, quyVeHtml, vnLoi, yeuKetQuaHtml } from './ui/vietNam';
import { capNhatMua, nhanMua, nhanQuy, type MuaToi } from './game/muaTinh';
import { chamMap, datTuDanh, stepDa, tuongDau } from './game/daNgoaiTran';
import { boCuc } from './game/daNgoaiMap';
import { attackFrom, beginPvp, canPractice, decodeSnapshot, encodeSnapshot, lootPvp, makeSnapshot, pushInput, scorePvp, stepPvp, validateArmy, type PvpRun } from './game/dauThanh';
import { chayXemLai, newDauThanh, nhanKetQua, nhanTranCu, setHoSo, truBiDanh, type BiDanh, type DaNhan, type KetQuaMay, type MayTom, type TranTom } from './game/dauThat';
import { kiemTen } from './game/mayChu';
import { coMayChu, ghiMayBiet, mayBiet, nhanGoogle, taiKhoanMay, uidMay, type GoogleVe } from './mang/cauHinh';
import { leaveBattlefield, markBaiHinted, needsBaiHint, retreat, startStage, unitAllowed } from './game/campaign';
import { forgeArms } from './game/binhKhi';
import { chiSoTuong, cuongHoa, khoaDo, macDo, macManhNhat, monO, phanGiai, phanGiaiNhieu, roiDo, thaoDo } from './game/trangBi';
import { truQuanNga } from './game/nhaThuoc';
import { HinhTuong, veBanNguoi, type MacTuong } from './render/hinhTuong';
import { monTen, preloadMon } from './ui/trangBi';
import { armySpace, autoGuard, fieldCap, fitArmy, setGuard } from './game/doanhTrai';
import { markNuHinted, nextNuHint, nuTuongList } from './game/nuTuong';
import { coLienKet } from './game/lienKet';
import { forgeNoThan, inChapter3, wallRings } from './game/coLoa';
import { offer, tetOpen } from './game/tet';
import { ganhPreview, giapDuong, markGanhHinted, needsGanhHint, vungGanh } from './game/vanChuyen';
import { startMau } from './game/mau';
import { canDatLai, catCongTrinh, catOf, datLai } from './game/khoCat';
import { advanceXay, askQuiz, canStartBuild, cancelJob, conLai, startBuild, startDon, startThuyen, startUpgrade, startWallUpgrade, startWalls, thoRanh, thoRanhSau, traLoi, viecOf, xayMs, type CongViec } from './game/xay';
import { danhDao, markDaoHinted, nextDaoHint, setDaoLinh, setupDao, suaDon } from './game/dao';
import { CAU_DO, CAU_DO_IDS } from './text/cauDo';

/** Câu đố sử thời kỳ Biển đảo, hỏi trước khi thợ đóng thuyền chiến, xây đồn đảo. */
const CAU_BIEN_DAO = CAU_DO.filter((c) => c.ky === 'bienDao').map((c) => c.id);
import { jobDoneText } from './ui/xay';
import { inChapter4, mergeTowers } from './game/chuong4';
import { feedGiong, forgeGear } from './game/giong';
import { inChapter2, offerGift } from './game/son';
import { buyHuan } from './game/thuThach';
import { markStory, pendingStory } from './game/story';
import { footprintTop } from './game/terrain';
import { BUILDINGS, DA_MAP, DA_MAP_IDS, GIAC_CHUNG, O_DO, TRU_YEU, YEU_QUAI as YEU_DEF, type YeuId, QUIZ_TURNS, RESOURCE_IDS, STAGES, UNIT_TYPES, U_NO, isBridge, isDecor, isRoad, type BuildingType, type Cost, type DaMapId, type NuTuongId, type ResourceId, type Row, type SkillId, type UnitType, stageEnemies } from './game/defs';
import { CAMPS, benKiaOpen, bridgeSnap, campHero, campTier, canStartCamp, joinVillage, plotAt, poiAt, sendScout, setGarrison, startCamp } from './game/benKia';
import { baiOf, stageBai } from './game/baiChien';
import type { QuanDaoId } from './game/bien';
import type { Buoi } from './game/ngayDem';
import { fmt } from './ui/format';
import {
  BATTLE_STEP,
  canAfford,
  dienLevel,
  placeUNo,
  repairUNo,
  uNoCount,
  uNoLimit,
  applyOffline,
  markHinted,
  nextHint,
  buildingAt,
  canMove,
  occupant,
  pendingAt,
  canRotateType,
  placeLine,
  planLine,
  rotOf,
  satNha,
  rotateBuilding,
  clearDecorAt,
  findSpot,
  claimQuest,
  createInitialState,
  findBuilding,
  move,
  place,
  acceptOffer,
  autoAssign,
  findBuilding as getBuilding,
  freeDan,
  housing,
  callRaidNow,
  dismissRaidResult,
  nextFloodLevel,
  raiseBuilding,
  raiseTile,
  remove,
  repair,
  repairAll,
  setCong,
  setWorkers,
  train,
  tick,
  type FailReason,
  type GameState,
  type Result,
  type StageResult,
} from './game/game';
import { isOpen, khoanhOf, khoanhWood, openKhoanh, openable } from './game/khoanh';
import { cayDaAt, clearCayDa } from './game/cayDa';
import { GRID, RIVER_START, farBankOf, footOnLand, lineTiles, rectTiles } from './game/map';
import { fromCode, loadFromStorage, saveFileName, saveToStorage, toCode } from './game/save';
import { chapterOf, tomTat } from './game/manVao';
import { TitleDrift } from './render/camera';
import { HALF, RESOLUTIONS, World, type Resolution } from './render/world';
import { KHUNG_CHE, KHUNG_MAN_VAO, NhipKhung, docKhung, type KhungChon } from './render/nhipKhung';
import { formatClock, formatXay, vi } from './text/vi';
import { Hud, buildingName, type HudAction, type HudXemDao, type WallShape } from './ui/hud';
import { khoNanTk, luuSau, moKhoNan } from './render/nanKho';
import { DoLag, luatMoiGiay, tomLag, uoc60 } from './render/doLag';
import { KHO_PHIEN_BAN, moSanWorker, nanConLai, nanTruoc, prewarmJobs, fieldJobs } from './render/nanTruoc';
import { ManVao } from './ui/manVao';
import { dungXoayNgang } from './ui/xoayNgang';
import { preloadThumbs } from './ui/xayDung';
import {
  dauAttackedHtml,
  dauError,
  dauJoined,
  dauRealResultHtml,
  dauReplayResultHtml,
  dauResultHtml,
  dauTaiKhoan,
  foeName,
  googleError,
  foeOf,
  lichOf,
  lucText,
  replayNames,
  targetSnapshot,
  type DauView,
} from './ui/dauThanh';

/** Trận Đấu thật đang đánh: trận máy chủ mở, đối thủ là kinh đô máy không, kết quả máy chủ (khi đã gửi). */
/** Trận Đấu thành đang xem lại (PR 6): trận, vai của mình trong trận, tốc độ xem, có mở từ bảng Đấu thành không. */
interface DauXem {
  tran: TranTom;
  vai: 'danh' | 'giu';
  speed: number;
  panel: boolean;
}

interface DauReal {
  tran: string;
  bot: boolean;
  sending: boolean;
  ket?: KetQuaMay;
  nhan?: DaNhan | null;
  fail?: { ma: string; chiTiet?: string };
}

/**
 * Chạm từng ô để dựng lũy, gài bẫy, đắp đê, đắp thành Cổ Loa, trải đường, đặt đồ trang trí một ô, dựng ụ nỏ
 * trên thành (`uNo`); hay đắp đất (`raise`), dọn đường và đồ trang trí (`clear`).
 */
type PaintType = BuildingType | 'raise' | 'clear' | 'uNo';
const PAINTED: BuildingType[] = ['luy', 'bayChong', 'de', 'thanh'];
const isPainted = (type: BuildingType) => PAINTED.includes(type) || (isDecor(type) && BUILDINGS[type].w === 1);
/** Tường (lũy, bẫy, đê, thành Cổ Loa): kéo thả đắp cả dải hay cả khung. */
const isWall = (type: PaintType) => PAINTED.includes(type as BuildingType);
/** Kéo một ngón để trải, đắp cả dải: đường đi và tường. */
const isDragged = (type: PaintType) => isWall(type) || isRoad(type as BuildingType);

type Mode =
  | { kind: 'view'; selected: number | null }
  /**
   * Đặt mới, dời (`moving`) hay đặt lại công trình đang cất trong kho (`tuKho`): góc móng (x, z), hướng xoay `rot` (số
   * nấc 90°, chỉ loại xoay được).
   */
  | { kind: 'place'; type: BuildingType; x: number; z: number; rot: number; moving?: number; tuKho?: number }
  | { kind: 'paint'; type: PaintType }
  /** Đang chọn chòi canh thứ hai để ghép với chòi `from` thành lầu nỏ. */
  | { kind: 'merge'; from: number };

/** Vắng mặt lâu hơn mức này thì hiện bảng báo thu hoạch. */
const OFFLINE_NOTICE_MS = 60_000;
/** Khoảng trống giữa hai khung hình lớn hơn mức này (máy ngủ, chuyển app) được tính là vắng mặt. */
const GAP_AS_OFFLINE_MS = 5_000;
/** Khung không vẽ cảnh (giao diện che kín): đo lag ghi 0 lệnh vẽ. */
const KHONG_VE = { calls: 0, triangles: 0 } as const;
const AUTOSAVE_MS = 10_000;
/** Thu nhỏ dưới mức này thì dân quá nhỏ trên màn hình, thôi trò chuyện (mặc định 0,72, nhỏ nhất 0,28). */
const LOI_DAN_ZOOM = 0.4;
/** Độ nét lưu riêng trên từng máy, không đi theo mã lưu: máy mạnh máy yếu tự chọn. */
const RESOLUTION_KEY = 'thoi-dai-van-lang/resolution';
/** Ngày đêm bật hay tắt (luôn ban ngày), lưu riêng trên từng máy như độ nét. */
const NGAY_DEM_KEY = 'thoi-dai-van-lang/ngay-dem';
/** Bóng đổ bật hay tắt (máy yếu tắt cho nhẹ), lưu riêng trên từng máy như độ nét. */
const BONG_DO_KEY = 'thoi-dai-van-lang/bong-do';
/** Khung đồng thau quanh màn hình và các bảng bật hay tắt (`ui/khungDong.ts`), lưu riêng trên từng máy như độ nét. */
const KHUNG_DONG_KEY = 'thoi-dai-van-lang/khung-dong';
/** Khung hình mỗi giây (30, 60 hay theo màn hình: `KHUNG_CHON`), lưu riêng trên từng máy như độ nét. */
const KHUNG_KEY = 'thoi-dai-van-lang/khung';
/** Cách kéo đắp tường lần trước (dải thẳng hay khung chữ nhật), lưu riêng trên từng máy. */
const WALL_SHAPE_KEY = 'thoi-dai-van-lang/wall-shape';

function loadWallShape(): WallShape {
  try {
    return localStorage.getItem(WALL_SHAPE_KEY) === 'rect' ? 'rect' : 'line';
  } catch {
    return 'line';
  }
}

function saveWallShape(shape: WallShape): void {
  try {
    localStorage.setItem(WALL_SHAPE_KEY, shape);
  } catch {
    // Không lưu được thì lần sau kéo dải thẳng như mặc định.
  }
}

function loadResolution(): Resolution {
  try {
    const r = localStorage.getItem(RESOLUTION_KEY);
    return r && Object.keys(RESOLUTIONS).includes(r) ? (r as Resolution) : 'medium';
  } catch {
    return 'medium';
  }
}

function saveResolution(r: Resolution): void {
  try {
    localStorage.setItem(RESOLUTION_KEY, r);
  } catch {
    // Không lưu được thì lần sau dùng lại mức mặc định.
  }
}

function loadNgayDem(): boolean {
  try {
    return localStorage.getItem(NGAY_DEM_KEY) !== 'tat';
  } catch {
    return true;
  }
}

function loadBongDo(): boolean {
  try {
    return localStorage.getItem(BONG_DO_KEY) !== 'tat';
  } catch {
    return true;
  }
}

function saveBongDo(on: boolean): void {
  try {
    localStorage.setItem(BONG_DO_KEY, on ? 'bat' : 'tat');
  } catch {
    // Không lưu được thì lần sau bóng đổ bật như mặc định.
  }
}

function loadKhungDong(): boolean {
  try {
    return localStorage.getItem(KHUNG_DONG_KEY) !== 'tat';
  } catch {
    return true;
  }
}

function saveKhungDong(on: boolean): void {
  try {
    localStorage.setItem(KHUNG_DONG_KEY, on ? 'bat' : 'tat');
  } catch {
    // Không lưu được thì lần sau khung đồng bật như mặc định.
  }
}

function loadKhung(): KhungChon {
  try {
    return docKhung(localStorage.getItem(KHUNG_KEY));
  } catch {
    return docKhung(null);
  }
}

function saveKhung(k: KhungChon): void {
  try {
    localStorage.setItem(KHUNG_KEY, String(k));
  } catch {
    // Không lưu được thì lần sau dùng mức mặc định.
  }
}

function saveNgayDem(on: boolean): void {
  try {
    localStorage.setItem(NGAY_DEM_KEY, on ? 'bat' : 'tat');
  } catch {
    // Không lưu được thì lần sau ngày đêm bật như mặc định.
  }
}

/** Chờ trình duyệt vẽ xong một khung, để màn hình vào game kịp hiện trước khi dựng cảnh 3D (việc nặng, chạy liền một mạch). */
const nextPaint = () => new Promise<void>((done) => requestAnimationFrame(() => setTimeout(done, 0)));

/**
 * Hỏi máy chủ cho khối tài khoản: đã bật đăng nhập Google chưa, và bản lưu trên mây của người đang đăng nhập Google ở
 * máy này (không kèm mã lưu; chưa đăng nhập Google thì `undefined`). `hong`: chưa hỏi được bản lưu trên mây.
 */
async function hoiMay(): Promise<{ coGoogle: boolean; may: MayTom | null | undefined; hong: boolean }> {
  const m = await import('./mang/mayChu');
  const google = !!taiKhoanMay()?.google;
  const [coGoogle, may] = await Promise.all([
    m.coGoogle(),
    google
      ? m.taiMay(true).then(
          (r) => r.may,
          () => undefined,
        )
      : undefined,
  ]);
  return { coGoogle, may, hong: google && may === undefined };
}

async function start(): Promise<void> {
  // Vừa từ trang Google về (gắn Google hay đăng nhập): cất phiên trước khi game đọc phiên ở máy này.
  const googleVe = nhanGoogle();
  // Hỏi máy chủ về tài khoản ngay từ đầu, song song với lúc dựng cảnh, cho màn hình vào game có sẵn câu trả lời.
  const hoiSom = coMayChu() ? hoiMay() : null;
  hoiSom?.catch(() => undefined);
  const canvas = document.querySelector<HTMLCanvasElement>('#scene')!;
  const hudRoot = document.querySelector<HTMLElement>('#hud')!;
  // Chỉ chơi màn hình ngang: cầm dọc thì phủ kín màn, nhắc xoay.
  dungXoayNgang();

  moSanWorker();
  let state: GameState = loadFromStorage(localStorage) ?? createInitialState(Date.now());
  setMuted(state.settings.muted);
  // Worker nặn sẵn nhân vật của chương đang chơi, song song với việc dựng cảnh, để quân mới ra trận khỏi khựng hình.
  // Sang chương mới, rèn binh khí bậc mới, Điện ra tới biển thì nặn thêm (`prewarm` ở vòng lặp). Gọi sau khi mở kho
  // hình nặn, để bỏ qua việc kho đã có đủ dáng.
  let prewarmKey = '';
  const prewarm = () => {
    const sea = dienLevel(state) >= 8;
    const thu = thuCo(state);
    const key = `${chapterOf(state)}|${Object.values(state.arms).join()}|${sea}|${thu.join()}`;
    if (key === prewarmKey) return;
    prewarmKey = key;
    nanTruoc(prewarmJobs(chapterOf(state), state.arms, sea, thu));
  };

  // Màn hình vào game hiện ngay; nút Chơi tiếp chỉ bấm được khi cảnh đã dựng xong (`manVao.ready`).
  const manVao = new ManVao(document.body, state.settings.muted, {
    enter: () => enter(),
    google: (khac) => void googleTuManVao(khac),
    load: () => void taiTuManVao(),
    mute: () => {
      state.settings.muted = !state.settings.muted;
      setMuted(state.settings.muted);
      saveToStorage(localStorage, state);
      return state.settings.muted;
    },
  });
  await nextPaint();
  // Kho hình nặn của lần chơi trước (IndexedDB): dân, tướng đứng chầu lấy ra dùng ngay, khỏi nặn lại lúc dựng cảnh.
  await moKhoNan(KHO_PHIEN_BAN);
  prewarm();

  let world: World;
  try {
    world = new World(canvas);
  } catch {
    document.body.innerHTML = `<div class="fatal">${vi.ui.webglFailed}</div>`;
    return;
  }
  world.setResolution(loadResolution());
  world.setNgayDem(loadNgayDem(), true);
  world.setBongDo(loadBongDo());
  /** Giới hạn khung hình mỗi giây (cài đặt Khung hình); vòng lặp khung hỏi `nhipKhung` ở cuối tệp. */
  let khung = loadKhung();
  /** Khung đồng thau quanh màn hình và các bảng (cài đặt Khung đồng thau). */
  let khungDong = loadKhungDong();
  /** Mức cài đặt máy này đang dùng, cho bảng Cài đặt. */
  const caiDat = () => ({ resolution: world.resolution, ngayDem: world.ngayDemOn, bongDo: world.bongDoOn, khung, khungDong });

  let mode: Mode = { kind: 'view', selected: null };
  let saveWarned = false;

  const hud = new Hud(hudRoot, handle, () => state);
  apKhung(hudRoot, khungDong);
  const chiTay = new ChiTay(
    document.body,
    () => state,
    (type) => {
      const b = state.buildings.find((x) => x.type === type);
      if (!b) return false;
      if (mode.kind !== 'view') exitMode();
      select(b.id);
      return true;
    },
  );
  // Hình tướng mặc đồ, ảnh bán thân cho bảng tướng: vẽ lúc cần bằng renderer của cảnh, xong thì dựng lại bảng.
  const hinhTuong = new HinhTuong(world.renderer);
  hinhTuong.onReady = () => hud.refreshTuong(state);
  const macOf = (hero: HeroKind): MacTuong => {
    const mac: MacTuong = {};
    for (const o of O_DO) {
      const m = monO(state, hero, o);
      if (m) mac[o] = `${m.bo}-${m.o}`;
    }
    return mac;
  };
  hud.anhTuong = { hinh: (hero) => hinhTuong.get(hero, macOf(hero)), ban: (hero) => hinhTuong.ban(hero, macOf(hero)) };

  const save = () => {
    if (!saveToStorage(localStorage, state) && !saveWarned) {
      saveWarned = true;
      hud.toast(vi.ui.saveFailed, true);
    }
  };

  const refreshUi = () => {
    hud.updateTop(state);
    hud.updateBanners(state);
    hud.updateQuest(state);
    hud.refreshSheet(state);
    hud.refreshVong(state);
    hud.refreshCampaign(state);
    hud.updateField(state);
  };

  /** Công trình mới vừa mở (`NEW_HINTS`): Lạc hầu gợi ý một lần, để lâu cho kịp đọc. */
  const showHint = () => {
    const type = nextHint(state);
    if (!type) return;
    markHinted(state, type);
    const text = vi.ui.newHint[type];
    if (text) hud.toast(text, false, 8000);
  };

  /** Nữ tướng vừa theo về (chương 5): Lạc hầu báo một lần, để lâu cho kịp đọc. */
  const showNuHint = () => {
    const nu = nextNuHint(state);
    if (!nu) return;
    markNuHinted(state, nu);
    hud.toast(vi.nuTuong.hint[nu], false, 8000);
  };

  /** Đóng đảo: Lạc hầu gợi ý một lần khi có bến thuyền khơi cấp 3, một lần khi Mã Viện sang mà đã có đồn đảo. */
  const showDaoHint = () => {
    const k = nextDaoHint(state);
    if (!k) return;
    markDaoHinted(state, k);
    // Bật chỉ tay thì lời mở đảo đã có ở hướng dẫn Đóng đảo (`huongDan.ts`).
    if (k !== 'mo' || !huongDanBat()) hud.toast(vi.bien.hint[k], false, 8000);
  };

  /** Trận ngoài bãi đầu tiên có vật cản: thẻ màn, thẻ đồn thôi kèm lời Lạc hầu nhắc về vật cản. */
  const seenBai = () => {
    if (needsBaiHint(state)) markBaiHinted(state);
  };

  /** Cây dại, tảng đá đầu tiên mọc: Lạc hầu gợi ý một lần cách dọn. */
  const showCayDaHint = () => {
    if (!state.cayDa.list.length || state.hinted.includes('cayDa')) return;
    state.hinted = [...state.hinted, 'cayDa'];
    hud.toast(vi.ui.cayDaHint, false, 8000);
  };

  /** Liên kết tướng đầu tiên đủ người: Lạc hầu gợi ý một lần. */
  const showLkHint = () => {
    if (state.hinted.includes('lienKet') || !coLienKet(state)) return;
    state.hinted = [...state.hinted, 'lienKet'];
    hud.toast(vi.lienKet.hint, false, 8000);
  };

  /** Lần đầu có món đồ: Lạc hầu gợi ý một lần việc mặc đồ cho tướng. */
  const showDoHint = () => {
    if (!state.trangBi.kho.length || state.hinted.includes('trangBi')) return;
    state.hinted = [...state.hinted, 'trangBi'];
    hud.toast(vi.trangBi.hint, false, 8000);
  };

  /** Dã ngoại vừa mở (chương 2, `daMo`): Lạc hầu báo một lần chỗ vào (nút Dã ngoại ở cột bên phải). */
  const showDaHint = () => {
    if (!daMo(state)) return;
    if (!state.hinted.includes('daNgoai')) {
      state.hinted = [...state.hinted, 'daNgoai'];
      // Bật chỉ tay thì Lạc hầu chỉ từng bước (`huongDan.ts`), khỏi báo thêm dòng này.
      if (!huongDanBat()) hud.toast(vi.daNgoai.hint, false, 8000);
    } else {
      // Đủ cấp và truyện đã tới map mới (Núi Nưa, Đầm Dạ Trạch, Núi Vệ…): báo một lần map cao nhất vừa mở; các map
      // thấp hơn coi như đã báo (lên cấp nhanh thì khỏi báo map đã qua).
      const moi = DA_MAP_IDS.filter((id) => vi.daNgoai.hintMap[id] && state.daNgoai.cap >= DA_MAP[id].cong && mapMo(state, id));
      const cao = moi[moi.length - 1];
      if (cao && !state.hinted.includes(`daNgoai${cao}`)) {
        state.hinted = [...state.hinted, ...moi.map((id) => `daNgoai${id}`).filter((k) => !state.hinted.includes(k))];
        hud.toast(vi.daNgoai.hintMap[cao]!, false, 9000);
      }
    }
  };

  /**
   * Lôi đài vừa mở (đủ ba tướng về): Lạc hầu báo một lần. Bật chỉ tay thì đã có hướng dẫn Lôi đài (`huongDan.ts`);
   * bản lưu đã qua hướng dẫn ấy (`hd:loiDai`) thì đánh dấu lặng lẽ.
   */
  const showLoiHint = () => {
    if (state.hinted.includes('loiDai') || !loiDaiMo(state)) return;
    state.hinted = [...state.hinted, 'loiDai'];
    if (!huongDanBat() && !state.hinted.includes('hd:loiDai')) hud.toast(vi.loiDai.hint, false, 9000);
  };

  /** Thần thú vừa về (chim Lạc khi dã ngoại mở, các con sau khi hạ boss map 1–4): Lạc hầu báo một lần mỗi con. */
  const showThuHint = () => {
    const moi = thuCo(state).find((k) => !state.hinted.includes(`thanThu_${k}`));
    if (!moi) return;
    state.hinted = [...state.hinted, `thanThu_${moi}`];
    // Chim Lạc là thú đầu tiên: bật chỉ tay thì đã có hướng dẫn Thần thú (`huongDan.ts`).
    if (moi !== 'thuLac' || !huongDanBat()) hud.toast(moi === 'thuLac' ? vi.thanThu.hint : vi.thanThu.hintVe[moi], false, 9000);
  };

  /** Lần đầu có công trình làm ra chưa đủ vì xa kho: Lạc hầu gợi ý một lần việc gánh hàng, trải đường. */
  const showGanhHint = () => {
    if (!needsGanhHint(state)) return;
    markGanhHinted(state);
    hud.toast(vi.ui.ganhHint, false, 8000);
  };

  /** Chạm vào cây dại, tảng đá ở (x, z): dân dọn, được chút gạo hay đất đá. */
  const clearGrowth = (x: number, z: number) => {
    const r = clearCayDa(state, x, z);
    if (!r.ok) return fail(r.reason);
    play('claim');
    select(null);
    const got = rewardText(r.value.gained);
    hud.toast(`${vi.ui.cayDaCleared[r.value.kind]}: ${got || vi.ui.cayDaFull}`);
    commit();
  };

  /** Việc xây đang làm lần xét trước (theo id), để báo khi một việc xong hết. */
  let jobsSeen = new Map<number, CongViec>();
  let lastXaySeq = state.xay.seq;
  /**
   * Thợ xong phần việc nào (`xay.seq` đổi): vẽ lại cảnh, báo việc đã xong hết. `quiet`: sau lúc vắng thì không báo
   * từng việc (bảng báo lúc vắng đã ghi số việc xong).
   */
  const watchXay = (quiet = false) => {
    const now = new Map(viecOf(state).map((v) => [v.id, v]));
    if (state.xay.seq !== lastXaySeq) {
      lastXaySeq = state.xay.seq;
      const done = [...jobsSeen.values()].filter((v) => !now.has(v.id));
      if (!quiet && done.length) {
        play('upgrade');
        for (const v of done) hud.toast(jobDoneText(state, v));
      }
      commit();
      if (!quiet) for (const v of done) for (const p of v.o) world.pop(p.id);
    }
    jobsSeen = now;
  };

  /** Gọi sau mọi thao tác: lưu, vẽ lại cảnh và giao diện. */
  /** Bóng công trình đang ở chỗ đặt được: vùng gánh hàng tô cả phần nơi nhận mới phủ thêm. */
  let zoneAt = false;

  const commit = () => {
    showHint();
    showNuHint();
    showDaoHint();
    showCayDaHint();
    showDoHint();
    showLkHint();
    showDaHint();
    showLoiHint();
    showThuHint();
    showGanhHint();
    seenBai();
    save();
    world.sync(scene());
    refreshFloodPreview();
    refreshGanhZone();
    refreshUi();
  };

  const fail = (reason: FailReason) => {
    play('error');
    hud.toast(vi.reasons[reason], true);
  };

  const rewardText = (cost: Cost) =>
    RESOURCE_IDS.filter((r) => (cost[r] ?? 0) > 0)
      .map((r) => `${vi.resources[r].icon} +${cost[r]}`)
      .join('  ');

  const showOfflineIfLong = (ms: number, gained: ReturnType<typeof applyOffline>['gained'], built = 0, da?: DaThuong, chua?: Record<UnitType, number>) => {
    // Số thương binh lang y chữa khỏi lúc vắng.
    const khoi = chua ? UNIT_TYPES.reduce((n, k) => n + chua[k], 0) : 0;
    if (ms >= OFFLINE_NOTICE_MS && (built > 0 || khoi > 0 || !!da?.giet || RESOURCE_IDS.some((r) => gained[r] >= 1))) hud.showOffline(ms, gained, built, da, state.daNgoai.cap, khoi);
  };

  // ---------- Chế độ đặt công trình ----------

  /** Hướng xoay vừa chọn khi đặt mỗi loại: dựng tiếp cùng loại thì giữ hướng ấy. */
  const lastRot: Partial<Record<BuildingType, number>> = {};

  /** Đang dời mà vẫn ở chỗ cũ, chỉ đổi hướng: xoay tại chỗ, không tốn của. */
  const onlyTurning = () => {
    if (mode.kind !== 'place' || mode.moving === undefined) return false;
    const b = findBuilding(state, mode.moving);
    return !!b && b.x === mode.x && b.z === mode.z && rotOf(b) !== mode.rot;
  };

  const updateGhost = () => {
    if (mode.kind !== 'place') return;
    const check = onlyTurning()
      ? { ok: true as const }
      : mode.moving !== undefined
        ? canMove(state, mode.moving, mode.x, mode.z)
        : mode.tuKho !== undefined
          ? canDatLai(state, mode.tuKho, mode.x, mode.z)
          : canStartBuild(state, mode.type, mode.x, mode.z);
    // Sát cạnh nhà khác: vẫn đặt được, bóng móng tô vàng và nhắc chừa hẻm một ô cho kinh đô thoáng, dễ bấm.
    const sat = check.ok && satNha(state, mode.type, mode.x, mode.z, mode.moving);
    world.setGhost(mode.type, mode.x, mode.z, check.ok, footprintTop(state, mode.type, mode.x, mode.z), mode.rot, sat);
    const ganh = check.ok ? ganhPreview(state, mode.type, mode.x, mode.z, mode.moving) : null;
    // Nhắc khi đặt (không chặn): gánh về được bao nhiêu phần, công trình chưa giáp đường, sát nhà khác.
    const notes: string[] = [];
    if (ganh !== null) notes.push(vi.ui.ganhPlace(Math.round(ganh * 100)));
    if (check.ok && giapDuong(state, mode.type, mode.x, mode.z) === false) notes.push(vi.ui.noRoad);
    if (sat) notes.push(vi.ui.satNha);
    hud.setPlaceValid(check.ok, check.ok ? undefined : vi.reasons[check.reason], notes.length ? notes.join(' · ') : undefined);
    zoneAt = check.ok;
    refreshGanhZone();
  };

  /**
   * Tô vùng gánh hàng đủ 100% (`vungGanh`): khi đặt, dời công trình có người gánh hàng hay nơi nhận (kho, bếp, Điện),
   * và khi chọn kho, Điện, bếp.
   */
  function refreshGanhZone(): void {
    let vung: Uint8Array | null = null;
    if (mode.kind === 'place') vung = vungGanh(state, zoneAt ? { type: mode.type, x: mode.x, z: mode.z, skip: mode.moving } : { type: mode.type, skip: mode.moving });
    else if (mode.kind === 'view' && mode.selected !== null) vung = vungGanh(state, { id: mode.selected });
    world.setGanhZone(vung);
  }

  /**
   * Tô vùng sẽ ngập ở mùa lũ tới (xanh là nước tràn, vàng là nước vào qua cống mở): khi đắp đê, đắp đất, đặt cống,
   * xem bảng một cống, và lúc trinh sát báo lũ.
   */
  const refreshFloodPreview = () => {
    const painting = (mode.kind === 'paint' && (mode.type === 'de' || mode.type === 'raise')) || (mode.kind === 'place' && mode.type === 'congDe');
    const gate = mode.kind === 'view' && mode.selected !== null && findBuilding(state, mode.selected)?.type === 'congDe';
    const warning = state.raid.phase === 'warning' && state.raid.foe === 'thuy';
    world.setFloodPreview(painting || gate || warning ? state : null, nextFloodLevel(state));
  };

  /** Tìm chỗ đặt được gần tâm màn hình nhất, ưu tiên chỗ thoáng, để bóng công trình hiện ra ở chỗ hợp lý. */
  const nearestSpot = (type: BuildingType): { x: number; z: number } => {
    const def = BUILDINGS[type];
    const c = world.screenCenterTile();
    const guess = { x: c.x - Math.floor((def.w - 1) / 2), z: c.z - Math.floor((def.d - 1) / 2) };
    return findSpot(state, type, c) ?? (isBridge(type) ? bridgeSnap(type, guess.x, guess.z) : guess);
  };

  const exitMode = () => {
    world.view.drawMode = false;
    world.view.stopDrawing();
    world.setLinePreview(null);
    mode = { kind: 'view', selected: null };
    world.setGhost(null);
    world.setSelection(null);
    world.showGrid(false);
    hud.setMode('view');
    refreshFloodPreview();
    refreshGanhZone();
  };

  const select = (id: number | null) => {
    // Công trình đang dựng mới (chưa vào kinh đô) cũng chọn được: bảng của nó chỉ có việc xây.
    const b = id === null ? undefined : occupant(state, id);
    mode = { kind: 'view', selected: b ? b.id : null };
    world.setSelection(b ?? null);
    world.setChunkSelection(null);
    if (b) {
      // Vòng nút quanh công trình; bảng đầy đủ mở bằng nút ℹ️ (`openInfo`).
      hud.showVong(state, b.id);
      const c = hud.freeCenter();
      world.focusOn(b, c.x, c.y);
    } else {
      hud.closeSheet();
    }
    refreshFloodPreview();
    refreshGanhZone();
  };

  /**
   * Trận Đấu thành đang đánh thử (không nằm trong state, không lưu): trận, tên kinh đô bị đánh, camera trước trận để
   * về lại đúng chỗ, lúc trận xong (để bảng kết quả hiện trễ một chút cho kịp thấy đòn cuối).
   */
  let pvp: {
    run: PvpRun;
    name: string;
    cam: { x: number; z: number; zoom: number };
    doneAt: number;
    shown: boolean;
    real?: DauReal;
    /** Đang xem lại một trận đã xong (PR 6): trận, vai của mình, tốc độ xem, có mở từ bảng Đấu thành không. */
    xem?: DauXem;
  } | null = null;
  /**
   * Đang xem lại trận giặc đánh đảo (trận dựng lại từ trận đã ghi, không nằm trong state): chạy theo khung hình ở tốc độ
   * xem, trọn bước `BATTLE_STEP` (`du`: phần lẻ chưa đủ một bước).
   */
  let xemDao: (HudXemDao & { du: number }) | null = null;
  /**
   * Trận giặc chung đang đánh (bản đồ Việt Nam PR 3; không nằm trong state): trận chạy trọn bước, lần bấm ghi theo bước
   * để máy chủ đánh lại; trận ở tỉnh nào, hệ số chức, tỉnh của mình, lúc trận xong (bảng kết quả hiện trễ một chút).
   */
  let giac: { run: GiacRun; tran: string; tinh: string; he: number; ta: string; doneAt: number; shown: boolean; yeu?: YeuId } | null = null;
  /** Thôi xem lại trận đảo: về kinh đô. */
  const thoiXemDao = () => {
    if (!xemDao) return;
    xemDao = null;
    hud.setXemDao(null);
    world.showField(null);
    refreshUi();
  };
  /** Cảnh đang vẽ: kinh đô bị đánh khi đang Đấu thành, không thì kinh đô của mình. */
  function scene(): GameState {
    return pvp?.run.def ?? state;
  }

  // ---------- Đấu thật (máy chủ Đấu thành, PR 5) ----------
  // Lớp gọi mạng chỉ nạp khi cần: mở bảng Đấu thành, hay mở game khi đã tham gia. Mọi lỗi mạng chỉ báo một dòng.

  const mang = () => import('./mang/mayChu');

  /** Lỗi gọi máy chủ ra mã cho bảng (lỗi lạ trong máy khách cũng coi là lỗi máy chủ). */
  const loiOf = (e: unknown): { ma: string; chiTiet?: string } =>
    e && typeof e === 'object' && 'ma' in e && typeof (e as { ma: unknown }).ma === 'string'
      ? { ma: (e as { ma: string }).ma, chiTiet: (e as { chiTiet?: string }).chiTiet }
      : (console.error(e), { ma: 'mayChu' });

  /** Máy chủ không còn người chơi này (đã rời ở chỗ khác, phiên mất): bỏ phần Đấu thành, bảng hiện Tham gia. */
  const dropJoin = (ma: string) => {
    if (ma !== 'chuaThamGia' && ma !== 'chuaDangNhap') return false;
    delete state.dauThanh;
    commit();
    return true;
  };

  /** Bảng Đấu thành đang mở thì dựng lại (sau mỗi lần máy chủ trả lời). */
  const refreshDau = () => hud.dauView() && hud.refreshCampaign(state, true);

  /** Lỗi một việc gọi máy chủ từ bảng Cài đặt: báo một dòng. */
  const mayLoi = (e: unknown) => {
    play('error');
    hud.toast(dauError(loiOf(e)), true);
  };

  // ---------- Bản đồ Việt Nam: máy chủ điểm tỉnh (PR 2) ----------

  hud.vnMay.co = coMayChu();

  /**
   * Hỏi máy chủ bảng tỉnh mùa này. Máy chủ đã có tỉnh, chức của mình thì theo máy chủ; chưa có mà máy này đã chọn
   * (chọn lúc chưa có máy chủ tỉnh hay lúc mất mạng) thì gửi lên.
   */
  const taiTinh = async (): Promise<void> => {
    const may = hud.vnMay;
    if (!coMayChu() || may.dangTai) return;
    may.dangTai = true;
    try {
      const m = await mang();
      if (state.vietNam?.cho) await guiGiac().catch(() => undefined);
      if (state.vietNam?.choYeu) await guiYeu().catch(() => undefined);
      let bang = await m.bangTinh();
      const v = state.vietNam;
      if (!bang.toi && v?.tinh && vietNamMo(state)) {
        await m.chonTinh(v.tinh);
        if (v.chuc) await m.chonChuc(v.chuc).catch(() => undefined);
        bang = await m.bangTinh();
      }
      const coCu = state.vietNam?.danhHieu ? JSON.stringify(state.vietNam.danhHieu) : '';
      if (bang.toi) theoMay(state, bang.toi);
      may.bang = bang;
      may.loi = null;
      nhanThuongGiac(bang.giac);
      nhanThuongYeu(bang.yeu);
      nhanThuongMua(bang.toi?.truoc);
      const moi = bang.quy && vietNamMo(state) ? nhanQuy(state, bang.quy) : [];
      if (moi.length) {
        play('claim');
        hud.showVnThe(quyVeHtml(moi));
      }
      commit();
      // Cờ tỉnh trước Điện theo danh hiệu tuần này.
      if ((state.vietNam?.danhHieu ? JSON.stringify(state.vietNam.danhHieu) : '') !== coCu) world.sync(scene());
    } catch (e) {
      may.loi = loiOf(e);
    } finally {
      may.dangTai = false;
      if (hud.campStep() === 'vietNam') hud.refreshCampaign(state);
    }
  };

  /**
   * Gửi kết quả trận giặc chung còn chờ (`VietNamState.cho`): máy chủ đánh lại, trả sát thương, điểm. Mất mạng thì giữ
   * để gửi lại; máy chủ không nhận (trận không còn, quá giờ) thì bỏ.
   */
  const guiGiac = async (): Promise<GiacKetQua | null> => {
    const cho = state.vietNam?.cho;
    if (!cho) return null;
    try {
      const kq = await (await mang()).giacXong(cho.tran, cho.bam);
      if (state.vietNam?.cho?.tran === cho.tran) delete state.vietNam.cho;
      commit();
      return kq;
    } catch (e) {
      if (loiOf(e).ma !== 'mang' && state.vietNam?.cho?.tran === cho.tran) {
        delete state.vietNam.cho;
        commit();
      }
      throw e;
    }
  };

  /** Đạo giặc đã diệt mà mình có đánh: mỗi đạo nhận một lần huân công và một món đồ. */
  const nhanThuongGiac = (g: GiacBang | undefined) => {
    const v = state.vietNam;
    if (!g?.thuong.length || !v) return;
    const nhan = v.nhan ?? [];
    for (const t of g.thuong) {
      const k = khoaThuong(t);
      if (nhan.includes(k)) continue;
      nhan.push(k);
      state.thuThach.huan += GIAC_CHUNG.huan;
      const r = roiDo(state, 'don', chapterOf(state));
      play('claim');
      hud.toast(vi.vietNam.thuong(vi.vietNam.tinh[t.tinh] ?? t.tinh, GIAC_CHUNG.huan, !!r));
    }
    v.nhan = nhan.slice(-20);
  };

  /** Gửi kết quả trận Trừ yêu còn chờ (`VietNamState.choYeu`), như `guiGiac`. */
  const guiYeu = async (): Promise<YeuKetQua | null> => {
    const cho = state.vietNam?.choYeu;
    if (!cho) return null;
    try {
      const kq = await (await mang()).yeuXong(cho.tran, cho.bam);
      if (state.vietNam?.choYeu?.tran === cho.tran) delete state.vietNam.choYeu;
      commit();
      return kq;
    } catch (e) {
      if (loiOf(e).ma !== 'mang' && state.vietNam?.choYeu?.tran === cho.tran) {
        delete state.vietNam.choYeu;
        commit();
      }
      throw e;
    }
  };

  /** Yêu quái bị hạ mà mình có đánh: mỗi tuần nhận một lần huân công và một món đồ. */
  const nhanThuongYeu = (y: YeuBang | undefined) => {
    const v = state.vietNam;
    if (!y?.thuong.length || !v) return;
    const nhan = v.nhanYeu ?? [];
    for (const tuan of y.thuong) {
      if (nhan.includes(tuan)) continue;
      nhan.push(tuan);
      state.thuThach.huan += TRU_YEU.huan;
      const r = roiDo(state, 'don', chapterOf(state));
      play('claim');
      hud.toast(vi.vietNam.yeuThuong(vi.enemies[laYeu(y.loai) ? y.loai : 'chanTinh'], TRU_YEU.huan, !!r));
    }
    v.nhanYeu = nhan.slice(-10);
  };

  /** Hết mùa: mỗi mùa một lần ghi phúc lành tỉnh cả mùa này, trao thưởng (huân công, đồ), báo bảng hết mùa. */
  const nhanThuongMua = (t: MuaToi | null | undefined) => {
    const r = nhanMua(state, t, Date.now());
    if (!r) return;
    state.thuThach.huan += r.huan;
    for (let i = 0; i < r.mon; i++) roiDo(state, 'don', chapterOf(state));
    play('claim');
    hud.showVnThe(ketMuaHtml(r));
  };

  /** Hết mùa thì phúc lành tỉnh hết, hết tuần thì danh hiệu hết (cờ trước Điện cũng gỡ). */
  const watchVnMua = (now: number) => {
    if (!capNhatMua(state, now)) return;
    commit();
    world.sync(scene());
  };

  /** Thôi trận giặc chung: về kinh đô. */
  const thoiGiac = () => {
    giac = null;
    hud.setGiac(null);
    world.showField(null);
    refreshUi();
  };

  /**
   * Trận giặc chung xong: quân ngã mất thật như phó bản (nhà thuốc khiêng về một phần), ghi trận chờ gửi rồi gửi máy chủ
   * đánh lại; hiện bảng kết quả, hỏi lại bảng tỉnh.
   */
  const watchGiac = (now: number) => {
    if (!giac || !giac.run.done || giac.shown) return;
    const pha = (r: GiacRun) => (giac?.yeu ? phanYeu(r.battle) : phanHa(r.battle));
    if (!giac.doneAt) {
      giac.doneAt = now + 900;
      play(pha(giac.run) > 0 ? 'upgrade' : 'error');
      return;
    }
    if (now < giac.doneAt) return;
    giac.shown = true;
    const g = giac;
    const b = g.run.battle;
    const p = pha(g.run);
    truQuanNga(state, b.lost);
    const cho = { tran: g.tran, bam: g.run.inputs.map((i) => ({ ...i })) };
    if (state.vietNam) {
      if (g.yeu) state.vietNam.choYeu = cho;
      else state.vietNam.cho = cho;
    }
    commit();
    hud.showDauResult(giacChoHtml(g.tinh));
    void (async () => {
      if (g.yeu) {
        let kq: YeuKetQua | null = null;
        try {
          kq = await guiYeu();
        } catch {
          kq = null;
        }
        hud.closeDauResult();
        hud.showDauResult(yeuKetQuaHtml(g.yeu, p, b.lost, kq, g.he, b.outcome === 'win'));
      } else {
        let kq: GiacKetQua | null = null;
        try {
          kq = await guiGiac();
        } catch {
          kq = null;
        }
        hud.closeDauResult();
        hud.showDauResult(giacKetQuaHtml(g.tinh, p, b.lost, kq, g.he, g.ta));
      }
      thoiGiac();
      void taiTinh();
    })();
  };

  /** Chọn tỉnh, chức qua máy chủ: được thì theo máy chủ; mất mạng thì làm ở máy này (`diaPhuong`). */
  const vnGui = async (goi: () => Promise<{ toi: TinhToi }>, xong: () => void, diaPhuong: () => Result<void>) => {
    try {
      const r = await goi();
      theoMay(state, r.toi);
      if (hud.vnMay.bang) hud.vnMay.bang.toi = r.toi;
      xong();
      void taiTinh();
    } catch (e) {
      const loi = loiOf(e);
      if (loi.ma !== 'mang') {
        play('error');
        hud.toast(vnLoi(loi), true);
        return;
      }
      const r = diaPhuong();
      if (!r.ok) return fail(r.reason);
      xong();
      hud.toast(vi.vietNam.offline, true);
    }
  };

  /** Chạy một việc gọi máy chủ từ bảng Đấu thành: khóa nút, hiện chữ chờ, ghi lỗi vào bảng. */
  const dauBusy = async (view: DauView, busy: NonNullable<DauView['that']['busy']>, job: () => Promise<void>) => {
    if (view.that.busy) return;
    view.that.busy = busy;
    view.that.loi = null;
    refreshDau();
    try {
      await job();
    } catch (e) {
      const loi = loiOf(e);
      if (!dropJoin(loi.ma)) view.that.loi = loi;
      play('error');
    } finally {
      view.that.busy = null;
      refreshDau();
    }
  };

  /** Lần tải bản chụp gần nhất (giờ máy), để tải lại mười phút một lần. */
  let snapAt = 0;
  const SNAP_MS = 10 * 60_000;
  /** Bảng Bị đánh chờ hiện (đang đánh hay đang mở bảng khác). */
  let attackedQueue: { bi: BiDanh[]; cu: { tran: TranTom; nhan: DaNhan }[] } | null = null;
  let syncing: Promise<void> | null = null;
  let syncFailShown = false;

  const showAttacked = () => {
    if (!attackedQueue || pvp || hud.modalOpen || hud.storyOpen) return;
    hud.showDauAttacked(dauAttackedHtml(state, attackedQueue.bi, attackedQueue.cu));
    attackedQueue = null;
    play('error');
  };

  /**
   * Đồng bộ với máy chủ (mở game, mười phút một lần, mở bảng Đấu thật): gửi lại trận đánh dở, hỏi hồ sơ và các trận,
   * trừ của các trận bị đánh, nhận kết quả các trận đánh dở, rồi tải bản chụp kinh đô (mười phút một lần).
   */
  const dongBo = (opts: { snap?: boolean; quiet?: boolean } = {}): Promise<void> => {
    if (!coMayChu() || !dauJoined(state) || pvp) return Promise.resolve();
    syncing ??= (async () => {
      const m = await mang();
      const d = state.dauThanh!;
      if (d.dangDanh) {
        // Trận đánh dở (thoát giữa trận, mất mạng lúc gửi): gửi các lần bấm đã có; kết quả nhận ở dưới cùng các trận cũ.
        await m.xong(d.dangDanh.tran, d.dangDanh.bam).catch((e) => {
          if (loiOf(e).ma !== 'khongCoTran') throw e;
        });
        delete d.dangDanh;
      }
      const t = await m.toi();
      if (state.dauThanh !== d) return;
      setHoSo(d, t.toi);
      const bi = truBiDanh(state, t.biDanh);
      const cu = nhanTranCu(state, t.daDanh);
      const view = hud.dauView();
      if (view) view.that.lich = lichOf(t.biDanh, t.daDanh);
      commit();
      if (bi.length || cu.length) {
        attackedQueue = { bi: [...(attackedQueue?.bi ?? []), ...bi], cu: [...(attackedQueue?.cu ?? []), ...cu] };
        if (bi.length && !opts.quiet) hud.toast(vi.dauThanh.syncNew(bi.length), true);
        showAttacked();
      }
      if (opts.snap !== false && Date.now() - snapAt >= SNAP_MS) {
        snapAt = Date.now();
        await m.taiBanChup(encodeSnapshot(makeSnapshot(state)));
        // Đã gắn Google: cùng nhịp mười phút, lưu game lên mây.
        await luuLenMay({ quiet: true });
      }
    })()
      .catch((e) => {
        const loi = loiOf(e);
        if (dropJoin(loi.ma)) return;
        if (!syncFailShown && !opts.quiet) hud.toast(loi.ma === 'capNhat' ? vi.dauThanh.errors.capNhat : vi.dauThanh.syncFail, true);
        syncFailShown = true;
        const view = hud.dauView();
        if (view) view.that.loi = loi;
      })
      .finally(() => {
        syncing = null;
        refreshDau();
      });
    return syncing;
  };

  /** Gửi các lần bấm trận thật lên máy chủ, nhận kết quả (quân mất, của cướp), hiện bảng kết quả. */
  const sendReal = async () => {
    const real = pvp?.real;
    if (!real || real.sending) return;
    real.sending = true;
    real.fail = undefined;
    showReal();
    try {
      const m = await mang();
      const r = await m.xong(real.tran, pvp!.run.inputs);
      real.ket = r.ketQua;
      real.nhan = nhanKetQua(state, real.tran, r.ketQua);
      if (state.dauThanh && r.toi) setHoSo(state.dauThanh, r.toi);
      play(r.ketQua.sao ? 'upgrade' : 'error');
      commit();
    } catch (e) {
      real.fail = loiOf(e);
      play('error');
    } finally {
      real.sending = false;
      showReal();
    }
  };

  /** Bảng kết quả trận thật theo lúc này: chờ máy chủ, chưa gửi được, hay kết quả. */
  const showReal = () => {
    const real = pvp?.real;
    if (!real || !pvp!.shown) return;
    const base = { name: pvp!.name, bot: real.bot };
    if (real.ket) hud.showDauResult(dauRealResultHtml({ ...base, ket: real.ket, nhan: real.nhan ?? null }));
    else if (real.fail && !real.sending) hud.showDauResult(dauRealResultHtml({ ...base, fail: real.fail }));
    else hud.showDauResult(dauRealResultHtml({ ...base, wait: true }));
  };

  // ---------- PR 6: tài khoản Google, bản lưu trên mây ----------

  const tk = dauTaiKhoan;

  /** Bản lưu trên mây có khác bản máy này biết không: máy khác đã lưu sau, máy này vừa đăng nhập, hay vừa đổi bản lưu. */
  const xetLech = () => {
    const acc = taiKhoanMay();
    tk.lech = !!acc?.google && !!tk.may && mayBiet(acc.uid)?.ban !== tk.may.ban;
  };

  /** Màn hình vào game, khối tài khoản: việc đang làm, dòng báo, lỗi lần gọi máy chủ vừa rồi. */
  const mv: { ban: 'google' | 'tai' | null; bao: string | null; loi: string | null } = { ban: null, bao: null, loi: null };

  /** Khối tài khoản của màn hình vào game theo lúc này (máy chủ chưa bật Google và máy chưa đăng nhập thì không hiện). */
  const veManVao = () => {
    if (!manVao.open) return;
    const acc = taiKhoanMay();
    if (!acc?.google && !tk.coGoogle) return manVao.setTk(null);
    const lech = acc?.google && tk.lech && tk.may ? { dien: tk.may.dien, luc: lucText(tk.may.luc) } : null;
    const cloud = !acc?.google || lech ? null : tk.may ? vi.dauThanh.cloudAt(tk.may.dien, lucText(tk.may.luc)) : tk.may === null ? vi.manVao.cloudNone : null;
    manVao.setTk({
      google: acc?.google ? { email: acc.email } : null,
      lech,
      bao: mv.bao ?? cloud,
      loi: mv.loi ?? (tk.loiGoogle ? googleError(tk.loiGoogle) : null),
      khac: tk.loiGoogle === 'identity_already_exists',
      ban: mv.ban,
    });
  };

  /** Vẽ lại mọi chỗ hiện tài khoản: bảng Đấu thành, mục Tài khoản Google của Cài đặt, màn hình vào game. */
  const veTaiKhoan = () => {
    refreshDau();
    hud.refreshMaySettings(state);
    veManVao();
  };

  /**
   * Hỏi máy chủ có bật đăng nhập Google không và bản lưu trên mây của người đang đăng nhập Google (`hoiMay`), cho màn
   * hình vào game, mục Tài khoản Google của Cài đặt và khối Tài khoản của bảng Đấu thành. Không quá một lần mỗi phút,
   * trừ khi `force`. `som`: câu hỏi đã gửi từ lúc mở trang.
   */
  const hoiTaiKhoan = async (force = false, som?: ReturnType<typeof hoiMay>): Promise<void> => {
    if (!coMayChu() || (!force && Date.now() - tk.hoiLuc < 60_000)) return;
    tk.hoiLuc = Date.now();
    try {
      const r = await (som ?? hoiMay());
      tk.coGoogle = r.coGoogle;
      if (r.may !== undefined) tk.may = r.may;
      // Chưa hỏi được bản lưu trên mây: lần sau hỏi lại ngay.
      if (r.hong) tk.hoiLuc = 0;
      xetLech();
    } catch {
      // Chưa hỏi được: lần mở bảng sau hỏi lại.
      tk.hoiLuc = 0;
    }
    veTaiKhoan();
  };

  /**
   * Sang trang Google (màn hình vào game, Cài đặt, bảng Đấu thành). Đã tham gia Đấu thành ở máy này bằng người dùng ẩn
   * danh thì gắn Google vào chính người dùng ấy (giữ tên, chiến công). Còn lại (máy mới, chưa tham gia) thì đăng nhập:
   * tài khoản Google chưa có người dùng thì Supabase lập mới. `khac`: đăng nhập thẳng vào tài khoản Google đã có kinh
   * đô khác, bỏ người dùng ẩn danh ở máy này.
   */
  const diGoogle = async (khac = false): Promise<void> => {
    // Sắp rời trang: lưu game trước, về lại thì trang tải lại từ bản lưu.
    save();
    const m = await mang();
    if (!khac && dauJoined(state) && !taiKhoanMay()?.google) await m.ganGoogle();
    else m.vaoGoogle();
  };

  /** Màn hình vào game: bấm Đăng nhập Google. */
  const googleTuManVao = async (khac: boolean): Promise<void> => {
    if (mv.ban) return;
    mv.ban = 'google';
    mv.loi = null;
    veManVao();
    try {
      await diGoogle(khac);
      // Trang đang chuyển sang Google. Lỡ không chuyển (người chơi bấm quay lại) thì vài giây sau nút bấm lại được.
      setTimeout(() => {
        mv.ban = null;
        veManVao();
      }, 4000);
    } catch (e) {
      mv.ban = null;
      mv.loi = dauError(loiOf(e));
      veManVao();
    }
  };

  /** Màn hình vào game: tải bản lưu trên mây về máy này, thẻ tóm tắt và kinh đô phía sau đổi theo. */
  const taiTuManVao = async (): Promise<void> => {
    if (mv.ban) return;
    mv.ban = 'tai';
    mv.loi = null;
    mv.bao = null;
    veManVao();
    try {
      await taiTuMay();
      mv.bao = vi.manVao.cloudLoaded;
      manVao.update(tomTat(state, Date.now()));
    } catch (e) {
      mv.loi = dauError(loiOf(e));
    } finally {
      mv.ban = null;
      veManVao();
    }
  };

  /** Tải bản lưu trên mây của người đang đăng nhập Google về máy này, thay bản lưu đang có. */
  const taiTuMay = async (): Promise<void> => {
    const acc = taiKhoanMay();
    if (!acc) throw { ma: 'chuaDangNhap' };
    const m = await mang();
    const r = await m.taiMay();
    if (!r.may?.ma) throw { ma: 'khongCoBanLuu' };
    const loaded = fromCode(r.may.ma);
    if (!loaded) throw { ma: 'maLuuHong' };
    ghiMayBiet({ uid: acc.uid, ban: r.may.ban, luc: r.may.luc });
    tk.may = { ban: r.may.ban, dien: r.may.dien, luc: r.may.luc };
    tk.lech = false;
    applyLoaded(loaded, vi.dauThanh.cloudLoaded, true);
    veTaiKhoan();
    // Bản lưu vừa tải là của người đang đăng nhập: hỏi máy chủ các trận từ lúc lưu, tải bản chụp (còn ở màn hình vào
    // game thì để lúc vào game hỏi).
    if (!entered) return;
    snapAt = 0;
    void dongBo({ quiet: true });
  };

  /**
   * Lưu game lên mây: chỉ khi máy này đã đăng nhập Google. Bản trên mây khác bản máy này biết (máy khác đã lưu sau, máy
   * này vừa đăng nhập vào tài khoản đã có bản lưu, vừa chơi lại từ đầu hay nhập mã lưu) thì dừng, chờ người chơi chọn
   * tải về hay ghi đè (`de`); máy chủ cũng từ chối theo số bản. `quiet`: lần lưu tự động, lỗi không báo.
   */
  const luuLenMay = (opts: { de?: boolean; quiet?: boolean } = {}): Promise<void> => {
    // Lần lượt từng lần lưu: hai lần chạy chồng nhau (vừa gắn Google xong và lần đồng bộ lúc mở game) sẽ cùng gửi một
    // số bản, lần sau bị máy chủ báo lệch nhầm.
    const job = luuHang.then(() => luuMotLan(opts));
    luuHang = job.catch(() => undefined);
    return job;
  };
  let luuHang: Promise<void> = Promise.resolve();
  const luuMotLan = async (opts: { de?: boolean; quiet?: boolean }): Promise<void> => {
    const acc = taiKhoanMay();
    if (!coMayChu() || !acc?.google || (tk.lech && !opts.de)) return;
    const m = await mang();
    try {
      const dien = dienLevel(state);
      const r = await m.luuMay(toCode(state), dien, mayBiet(acc.uid)?.ban ?? 0, opts.de);
      ghiMayBiet({ uid: acc.uid, ban: r.ban, luc: r.luc });
      tk.may = { ban: r.ban, dien, luc: r.luc };
      tk.lech = false;
      if (!opts.quiet) hud.toast(vi.dauThanh.cloudSaved);
    } catch (e) {
      if (loiOf(e).ma !== 'lechMay') {
        if (opts.quiet) return;
        throw e;
      }
      tk.lech = true;
      tk.may = (await m.taiMay(true).catch(() => null))?.may ?? tk.may;
      if (opts.quiet && entered) hud.toast(vi.dauThanh.cloudDiffToast, true);
    } finally {
      veTaiKhoan();
    }
  };

  /**
   * Việc với máy chủ lúc vào game và mười phút một lần. Đã tham gia Đấu thành: đồng bộ (trận bị đánh, bản chụp, rồi lưu
   * lên mây nếu đã gắn Google). Chưa tham gia mà đã gắn Google: chỉ lưu lên mây.
   */
  const dinhKy = (): Promise<void> => (dauJoined(state) ? dongBo() : luuLenMay({ quiet: true }));

  /**
   * Google vừa trả người chơi về trang game (gọi khi màn hình vào game đã có câu trả lời của máy chủ): kết quả hiện ở
   * khối tài khoản của màn hình ấy, lỗi thì còn ghi ở Cài đặt và bảng Đấu thành. Tài khoản chưa có bản lưu trên mây thì
   * lưu ngay bản ở máy này lên; có bản khác thì người chơi chọn tải về (ngay ở màn hình vào game) hay ghi đè (Cài đặt).
   */
  const sauGoogle = async (ve: GoogleVe): Promise<void> => {
    if ('loi' in ve) tk.loiGoogle = ve.loi;
    else if (tk.may === null) {
      await luuLenMay({ quiet: true });
      if (!tk.lech && mayBiet(taiKhoanMay()?.uid ?? null)) mv.bao = vi.manVao.cloudSaved;
    }
    veTaiKhoan();
  };

  /** Quân đang hành quân qua cầu tới đồn giặc: chừng ba giây rồi mới sang bãi chiến. */
  let marching: { plot: number; army: Record<UnitType, number>; rows: Record<UnitType, Row>; nu: NuTuongId | null; at: number } | null = null;
  const MARCH_MS = 3200;

  // ---------- Dã ngoại ----------

  /** Trận trên map dã ngoại đang xem (không nằm trong state: mở map thì dựng lại); null là đang ở kinh đô. */
  let daB: Battle | null = null;
  /** Thời gian chưa chạy của trận dã ngoại: trận chạy từng bước cố định `DA_DT`. */
  let daAcc = 0;
  const DA_DT = 0.05;

  /** Ra map dã ngoại (hay xem lại đội đang treo máy): dựng trận ở chỗ đội đứng. */
  const moDa = () => {
    const r = vaoDa(state);
    if (!r.ok) return fail(r.reason);
    if (mode.kind !== 'view') exitMode();
    select(null);
    hud.closeCampaign();
    hud.closeSheet();
    hienDa();
    play('tap');
    save();
  };
  const hienDa = () => {
    // Camera còn đang lướt từ màn hình vào game về kinh đô thì thôi, để camera map đứng ngay chỗ đội.
    drift.done = true;
    daB = moMap(state);
    daAcc = 0;
    world.showDaNgoai(state.daNgoai.map, tuongDau(daB) ?? null);
    hud.setDa(daB);
  };
  /** Thôi xem map: về xem kinh đô (đội ở lại treo máy), hay gọi đội về luôn (`goiVe`). */
  const roiDa = (goiVe: boolean) => {
    if (daB) capNhatDa(state, daB);
    daB = null;
    world.showDaNgoai(null);
    hud.setDa(null);
    if (goiVe) veKinhDo(state);
    commit();
  };
  /** Chữ nổi ở điểm (x, z) trên map. */
  const daNoi = (text: string, x: number, z: number, tone: 'exp' | 'len' | 'mon', lift = 1.8) => {
    const p = world.daScreenAt(x, z, lift);
    if (p) hud.daFloat(text, p.x, p.y, tone);
  };
  /** Chạy trận dã ngoại theo khung hình: tính thưởng, chữ nổi, lên cấp, đồ rơi, cả đội ngã, qua cổng. */
  const stepDaNgoai = (dt: number) => {
    if (!daB) return;
    daAcc += dt;
    while (daB && daAcc >= DA_DT) {
      daAcc -= DA_DT;
      const da = daB.da!;
      const ngaTruoc = da.nga;
      stepDa(daB, DA_DT);
      const giet = da.giet.map((g) => ({ ...g }));
      const r = capNhatDa(state, daB);
      const th = r.thuong;
      if (th.giet) {
        const g = giet[giet.length - 1];
        daNoi(vi.daNgoai.expFloat(Math.round(th.exp)), g.x, g.z, 'exp');
        for (const b of giet) if (b.boss) {
          play('claim');
          hud.toast(vi.daNgoai.bossHa(vi.enemies[b.kind]));
        }
      }
      const lead = tuongDau(daB);
      if (th.len && lead) {
        play('upgrade');
        daNoi(vi.daNgoai.lenCap(state.daNgoai.cap), lead.x, lead.z, 'len', 2.6);
        hud.toast(vi.daNgoai.lenCap(state.daNgoai.cap));
      }
      for (const m of th.mon) {
        play('claim');
        const g = giet[giet.length - 1];
        daNoi(vi.daNgoai.monFloat(monTen(m)), g?.x ?? lead?.x ?? 0, g?.z ?? lead?.z ?? 0, 'mon', 2.4);
        hud.toast(`${vi.trangBi.roi}: ${monTen(m)}`);
      }
      if (th.satDo && lead) daNoi(vi.daNgoai.satFloat(th.satDo), lead.x, lead.z, 'mon', 2.4);
      // Liên kết tướng thêm thân: chữ nổi trên tướng đầu, lên cấp thì báo.
      for (const t of th.than ?? []) {
        if (lead) daNoi(`${vi.lienKet.icon} ${vi.lienKet.them(vi.lienKet.ten[t.id])}`, lead.x, lead.z, 'len', 3);
        if (t.len) {
          play('upgrade');
          hud.toast(vi.lienKet.lenCap(vi.lienKet.ten[t.id], t.cap));
        }
      }
      if (th.len || th.mon.length || th.boss || th.than?.length) save();
      if (ngaTruoc === null && da.nga !== null) hud.toast(vi.daNgoai.caDoiNga, true);
      if (r.chuaToi) {
        play('error');
        hud.toast(vi.daNgoai.chuaToi(khoaTen(r.chuaToi)), true);
      } else if (r.chuaDuCap) {
        play('error');
        hud.toast(vi.daNgoai.chuaDuCap(r.chuaDuCap), true);
      }
      if (r.sang !== null) {
        const q = quaCong(state, r.sang);
        if (!q.ok) fail(q.reason);
        else if (q.value === 'kinhDo') {
          hud.toast(vi.daNgoai.toKinhDo);
          roiDa(false);
        } else {
          hud.toast(vi.daNgoai.toCong(vi.daNgoai.maps[q.value]));
          hienDa();
          save();
        }
      }
    }
  };

  // ---------- Lôi đài ----------

  /** Trận lôi đài đang đánh (không nằm trong state); null là đang ở kinh đô. */
  let loi: LoiDau | null = null;
  let loiDau: LoiDau | null = null;
  // Ảnh đại diện trên dải lượt vẽ xong thì vẽ lại dải.
  hinhTuong.onReady = () => {
    hud.refreshTuong(state);
    loiDau?.lamMoi();
  };
  /** Kiểu cảnh quanh sân ép bằng `window.__debug.loiDai` (chụp thử); null thì theo chương của tầng (`KIEU_CHUONG`). */
  let loiKieu: 1 | 2 | 3 | null = null;
  const kieuTang = (tang: number) => loiKieu ?? KIEU_CHUONG[chuongTang(tang) - 1];
  const roiLoi = () => {
    if (!loi) return;
    loi.dong();
    loi = null;
    world.showLoiDai(false);
    hud.setLoi(false);
    commit();
  };
  /** Sang tuần mới (0 giờ thứ Hai) thì lôi đài làm mới: báo một dòng, lưu. Đang ở trên đài thì chờ rời đài. */
  const watchLoiTuan = () => {
    if (loi) return;
    const r = capNhatTuan(state, Date.now());
    if (!r) return;
    if (r.daQua > 0 || r.lenBac) hud.toast(r.lenBac ? vi.loiDai.tuanMoiBac(r.bac) : vi.loiDai.tuanMoi, false, 8000);
    commit();
  };
  /** Lên đài đánh tầng `tang`: sang sân chầu, dựng trận. */
  const moLoi = (tang: number, thang = false) => {
    const check = canDanhTang(state, tang);
    if (!check.ok) return fail(check.reason);
    // Lên đài thì xếp đội ngay trên sân; `thang` (chụp thử) vào trận luôn nên phải đủ ba tướng.
    if (thang && doiLoi(state, tang).length < soNguoi(tang)) return fail('loiDoiSai');
    if (mode.kind !== 'view') exitMode();
    select(null);
    hud.closeCampaign();
    hud.closeSheet();
    drift.done = true;
    loiDau ??= new LoiDau(hud.goc, {
      state: () => state,
      // Mỗi chương một kiểu sân: sang tầng của chương khác thì World dựng lại cảnh.
      canh: (t) => world.showLoiDai(true, kieuTang(t))!,
      // Mọi người một kiểu ảnh: vẽ từ mô hình (tướng xuống voi, xuống ngựa), cùng một khung quanh đầu.
      anh: (k) => hinhTuong.nguoi(k, () => (laLoiTuong(k) ? taoChau(k) : taoNguoi(k))),
      screenAt: (id, cao) => world.loiScreenAt(id, cao),
      play,
      commit: () => save(),
      roi: roiLoi,
    });
    if (!loiDau.vao(tang, thang)) {
      world.showLoiDai(false);
      return fail('loiTangKhoa');
    }
    loi = loiDau;
    hud.setLoi(true);
    play('tap');
    save();
  };

  /** Chỗ (trên mặt đất) lần chạm chọn công trình gần nhất, cho việc chạm lại để chọn công trình bị che phía sau. */
  let lastPick: { x: number; z: number } | null = null;
  /** Chạm lại cách chỗ cũ (trên mặt đất) không quá chừng này ô thì coi là chạm lại đúng chỗ. */
  const PICK_AGAIN_R = 0.6;
  world.view.onTap = (cx, cy) => {
    // Lôi đài: chạm người để ra chiêu vào người ấy.
    if (world.inLoi) {
      loi?.tap(cx, cy);
      return;
    }
    // Map dã ngoại: chạm đất để đi, chạm quái để đánh, chạm cổng để sang map kề.
    if (world.inDa) {
      const p = daB ? world.pickDa(cx, cy) : null;
      if (!daB || !p) return;
      if (chamMap(daB, p.x, p.z)) {
        play('tap');
        world.followDa();
      }
      return;
    }
    // Trên bãi chiến chỉ xem, không chọn gì; đang hành quân, đang Đấu thành cũng vậy.
    if (world.inField || marching || pvp) return;
    // Chạm vào người dân thì người ấy nói một câu (vẫn chọn công trình như thường).
    if (mode.kind === 'view') hud.loiDan.cham(cx, cy, state, world);
    // Chạm thần thú đang đi lại, bay trong kinh đô: bảng Thần thú.
    if (mode.kind === 'view' && world.pickThanThu(cx, cy)) {
      play('tap');
      select(null);
      hud.showThanThu(state);
      return;
    }
    const hero: string | null = mode.kind === 'view' ? world.pickHero(cx, cy) : null;
    if (hero) {
      play('tap');
      select(null);
      if (hero === 'giong') hud.showGiong(state);
      else if (hero === 'adv') hud.showAdv(state);
      else if (hero === 'caoLo') hud.showCaoLo(state);
      else hud.showSon(state);
      return;
    }
    // Chạm vào đảo ngoài biển Đông: bảng quần đảo.
    const dao = mode.kind === 'view' ? world.pickIsland(cx, cy) : null;
    if (dao) {
      play('tap');
      select(null);
      hud.showQuanDao(state, dao);
      return;
    }
    const tile = world.pickTile(cx, cy);
    // Chạm vào cây dại, tảng đá (trúng mô hình, hay trúng ô của nó mà không có công trình): dân dọn đi.
    if (mode.kind === 'view') {
      const growth = world.pickCayDa(cx, cy) ?? (tile && !buildingAt(state, tile.x, tile.z) && cayDaAt(state, tile.x, tile.z) ? tile : null);
      if (growth) return clearGrowth(growth.x, growth.z);
    }
    if (mode.kind === 'place') {
      if (!tile) return;
      const def = BUILDINGS[mode.type];
      // Cầu bám theo sông: chạm đâu thì cầu dịch dọc sông tới đó.
      if (isBridge(mode.type)) {
        const at = bridgeSnap(mode.type, tile.x - (def.w - 1) / 2, tile.z - (def.d - 1) / 2);
        mode.x = at.x;
        mode.z = at.z;
        play('tap');
        updateGhost();
        return;
      }
      // Chạm vào ô sát bờ thì đẩy công trình lùi vào đất liền thay vì chìa xuống sông; chạm bên kia sông thì đặt bên kia.
      const at = footOnLand(tile.x, tile.z, def.w, def.d);
      mode.x = at.x;
      mode.z = at.z;
      play('tap');
      updateGhost();
      return;
    }
    if (mode.kind === 'paint') {
      if (!tile) return;
      if (mode.type === 'clear') {
        const r = clearDecorAt(state, tile.x, tile.z);
        if (!r.ok) return fail(r.reason);
        play('tap');
        hud.setHint(vi.ui.cleared(buildingName(r.value)));
        commit();
        return;
      }
      if (mode.type === 'raise') {
        const r = raiseTile(state, tile.x, tile.z);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.setHint(vi.ui.raisedTile(r.value));
        commit();
        return;
      }
      if (mode.type === 'uNo') {
        const r = placeUNo(state, tile.x, tile.z);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.setHint(vi.ui.uNoHint(uNoCount(state), uNoLimit(state)));
        commit();
        return;
      }
      // Tường chạm từng ô: mỗi ô một việc cho một tốp thợ. Đường, đồ trang trí xong ngay.
      if (xayMs(mode.type as BuildingType, 1) > 0) {
        const w = startWalls(state, mode.type as BuildingType, [tile]);
        if (!w.job) return fail(w.reason ?? 'datBiChiem');
        play('place');
        hud.setHint(vi.ui.wallStarted(w.n, formatClock(conLai(state, w.job)), !!thoRanh(state)));
        commit();
        return;
      }
      const r = place(state, mode.type, tile.x, tile.z);
      if (!r.ok) return fail(r.reason);
      play('place');
      commit();
      return;
    }
    // Các công trình dưới chỗ chạm, cái nhìn thấy trước đứng đầu; công trình có móng ở ô đất chạm thêm vào cuối.
    const ids = world.pickBuildingIds(cx, cy);
    const ground = tile ? (buildingAt(state, tile.x, tile.z) ?? pendingAt(state, tile.x, tile.z))?.id : undefined;
    if (ground !== undefined && !ids.includes(ground)) ids.push(ground);
    let id: number | null = ids[0] ?? null;
    // Chạm lại đúng chỗ vào công trình đang chọn mà dưới tia còn công trình khác: chọn cái kế, để lấy được nhà
    // bị mái nhà trước che. Camera trực giao chỉ trượt khi chọn nên cùng chỗ trên công trình vẫn ra cùng danh sách.
    // So chỗ chạm trên mặt đất (không đổi khi camera trượt), không so chỗ trên màn hình.
    const at = world.view.groundPoint(cx, cy);
    const again = !!lastPick && !!at && Math.hypot(at.x - lastPick.x, at.z - lastPick.z) < PICK_AGAIN_R;
    if (again && mode.kind === 'view' && mode.selected !== null && ids.length > 1) {
      const i = ids.indexOf(mode.selected);
      if (i >= 0) id = ids[(i + 1) % ids.length];
    }
    lastPick = id !== null && at ? { x: at.x, z: at.z } : null;
    if (mode.kind === 'merge') {
      if (id === null) return;
      const r = mergeTowers(state, mode.from, id);
      if (!r.ok) return fail(r.reason);
      play('upgrade');
      hud.toast(vi.ui.merged);
      exitMode();
      commit();
      world.pop(r.value.id);
      select(r.value.id);
      return;
    }
    // Chạm vào đất bên kia sông (từ khi Điện đủ cấp mở chuyện bên kia): mở bảng Đất bên kia sông.
    const far = id === null && tile ? plotAt(tile.x, tile.z) : null;
    if (far !== null && benKiaOpen(state) && !isOpen(state, tile!.x, tile!.z)) {
      select(null);
      play('tap');
      world.setFarSelection(far);
      hud.showBenKia(state, far);
      return;
    }
    // Chạm vào rừng chưa phát: mở bảng Khoảnh rừng (dải rừng ngoài cùng thì không phát được).
    if (id === null && tile && !isOpen(state, tile.x, tile.z) && tile.x < RIVER_START && tile.z < RIVER_START) {
      const k = khoanhOf(tile.x, tile.z);
      select(null);
      play('tap');
      if (k < 0) {
        hud.toast(vi.ui.rungThieng);
        return;
      }
      world.setChunkSelection(k);
      hud.showKhoanh(state, k);
      return;
    }
    if (id !== null) play('tap');
    select(id);
  };

  // ---------- Kéo thả trải đường ----------

  /** Dải ô đang kéo (ô đầu, ô cuối), và chỗ ngón đang ở chờ xét ở khung hình sau (xét mỗi khung một lần cho nhẹ máy). */
  let drag: { from: { x: number; z: number }; tiles: { x: number; z: number }[] } | null = null;
  let dragAt: { fx: number; fy: number; tx: number; ty: number } | null = null;
  let dragFrame = 0;

  /** Giá cả dải, ghi chữ cho dòng gợi ý. */
  const costText = (cost: Cost) =>
    RESOURCE_IDS.filter((r) => (cost[r] ?? 0) > 0)
      .map((r) => `${vi.resources[r].icon} ${fmt(cost[r] ?? 0)}`)
      .join(' ');

  /** Đắp tường: kéo dải thẳng hay khung chữ nhật (nút đổi ở thanh dưới, nhớ lần trước). */
  let wallShape = loadWallShape();

  /** Ghi thêm theo loại tường: đê phải liền dải, thành ghi số vòng quanh Điện. */
  const wallExtra = (type: PaintType) =>
    type === 'de' ? vi.ui.dikeExtra : type === 'thanh' ? vi.ui.citadelExtra(wallRings(state)) : '';

  /** Dòng gợi ý khi đắp tường loại `type`. */
  const wallHint = (type: PaintType) => vi.ui.wallDragHint(vi.ui.wallVerb[type] ?? '', wallShape, wallExtra(type));

  /** Xét dải ô theo chỗ ngón vừa kéo tới: tô xanh đỏ, dòng gợi ý ghi số ô và giá. */
  const updateDrag = () => {
    dragFrame = 0;
    if (!dragAt || mode.kind !== 'paint' || !isDragged(mode.type)) return;
    const type = mode.type as BuildingType;
    const from = drag?.from ?? world.pickTile(dragAt.fx, dragAt.fy);
    const to = world.pickTile(dragAt.tx, dragAt.ty);
    if (!from) return;
    const shape = isWall(type) && wallShape === 'rect' ? rectTiles : lineTiles;
    const tiles = to ? shape(from, to) : (drag?.tiles ?? [from]);
    drag = { from, tiles };
    // Cộng dồn giá và số tối đa theo thứ tự: hết của hay đủ giới hạn giữa dải thì phần sau tô đỏ.
    const plan = planLine(state, type, tiles);
    const ms = xayMs(type, 1);
    // Tường phải có tốp thợ rảnh: hết tốp thì cả dải tô đỏ, dòng gợi ý báo lúc có tốp rảnh.
    const tho = ms > 0 ? thoRanh(state) : undefined;
    if (ms > 0 && !tho) {
      world.setLinePreview(plan.cells.map((c) => ({ ...c, ok: false })));
      hud.setHint(vi.ui.hetThoSau(formatClock(thoRanhSau(state))));
      return;
    }
    world.setLinePreview(plan.cells);
    const time = tho ? ` · ${vi.ui.xayTime(formatXay((plan.n * ms) / tho.toc))}` : '';
    hud.setHint(isWall(type) ? vi.ui.wallDrag(vi.ui.wallVerb[type] ?? '', plan.n, costText(plan.cost)) + (plan.n ? time : '') : vi.ui.roadDrag(plan.n, costText(plan.cost)));
  };

  world.view.onDraw = (phase, fx, fy, tx, ty) => {
    if (phase === 'move') {
      dragAt = { fx, fy, tx, ty };
      if (!dragFrame) dragFrame = requestAnimationFrame(updateDrag);
      return;
    }
    if (dragFrame) cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    if (phase === 'end') {
      dragAt = { fx, fy, tx, ty };
      updateDrag();
    }
    const done = drag;
    drag = null;
    dragAt = null;
    world.setLinePreview(null);
    if (mode.kind !== 'paint' || !isDragged(mode.type)) return;
    const type = mode.type as BuildingType;
    const idleHint = isWall(type) ? wallHint(type) : vi.ui.roadHint;
    if (phase === 'cancel' || !done) {
      hud.setHint(idleHint);
      return;
    }
    // Tường: cả dải thành một việc cho một tốp thợ, đắp lần lượt theo thứ tự kéo. Đường trải xong ngay.
    const timed = xayMs(type, 1) > 0;
    const w = timed ? startWalls(state, type, done.tiles) : null;
    const r = w ? { n: w.n, reason: w.reason } : (() => {
      const p = placeLine(state, type, done.tiles);
      return { n: p.placed.length, reason: p.reason };
    })();
    if (!r.n) {
      hud.setHint(idleHint);
      if (r.reason) fail(r.reason);
      return;
    }
    play('place');
    hud.setHint(
      w?.job ? vi.ui.wallStarted(r.n, formatClock(conLai(state, w.job)), !!thoRanh(state)) : isWall(type) ? vi.ui.wallBuilt(r.n, wallExtra(type)) : vi.ui.roadPaved(r.n),
    );
    // Có ô hỏng (hết của, đủ giới hạn, vướng công trình) thì báo lý do của ô hỏng đầu.
    if (r.reason) hud.toast(vi.reasons[r.reason], true);
    commit();
    if (type === 'de') refreshFloodPreview();
  };

  // ---------- Thao tác từ giao diện ----------

  /** Bản lưu ở máy này vừa đổi hẳn (chơi lại từ đầu, nhập mã lưu): quên số bản trên mây máy này biết. */
  function quenMay(): void {
    ghiMayBiet(null);
    xetLech();
    hud.refreshMaySettings(state);
  }

  /**
   * Thay bản lưu đang chơi bằng bản vừa đọc được (mã lưu, tệp lưu, bản lưu trên mây `tuMay`). Bản không phải từ mây thì
   * máy này coi như chưa biết bản trên mây: lần lưu lên mây sau phải hỏi người chơi, không lặng lẽ ghi đè.
   */
  function applyLoaded(loaded: GameState, toast: string, tuMay = false): void {
    state = loaded;
    state.lastSeen = Date.now();
    if (!tuMay) quenMay();
    showRelaid();
    setMuted(state.settings.muted);
    world.resetAll();
    hud.closeSheet();
    hud.toast(toast);
    commit();
  }

  function handle(a: HudAction): void {
    switch (a.kind) {
      case 'openBuild':
        if (mode.kind !== 'view') return;
        select(null);
        play('tap');
        hud.showBuildMenu(state);
        return;

      case 'chooseBuild': {
        const blocker = Hud.placeBlocker(state, a.type);
        if (blocker) {
          play('error');
          hud.toast(blocker, true);
          return;
        }
        hud.closeSheet();
        world.showGrid(true);
        play('tap');
        if (isPainted(a.type)) {
          mode = { kind: 'paint', type: a.type };
          // Trải đường, đắp tường: một ngón kéo để trải, đắp cả dải, hai ngón kéo cảnh.
          world.view.drawMode = isDragged(a.type);
          const hint = isRoad(a.type) ? vi.ui.roadHint : isDecor(a.type) ? vi.ui.decorHint : wallHint(a.type);
          hud.setMode('paint', true, hint, false, isWall(a.type) ? wallShape : undefined);
          refreshFloodPreview();
          if (a.type === 'de') hud.toast(vi.ui.floodPreview(nextFloodLevel(state)));
          return;
        }
        mode = { kind: 'place', type: a.type, rot: lastRot[a.type] ?? 0, ...nearestSpot(a.type) };
        hud.setMode('place', true, undefined, canRotateType(a.type));
        updateGhost();
        refreshFloodPreview();
        // Chỗ đặt ở bờ khác chỗ đang nhìn (đồn biên chỉ dựng bên kia sông): lướt camera tới đó.
        const seen = world.screenCenterTile();
        if (farBankOf(mode.x, mode.z) !== farBankOf(seen.x, seen.z)) {
          const c = hud.freeCenter();
          world.focusOn({ type: a.type, x: mode.x, z: mode.z }, c.x, c.y);
        }
        if (isBridge(a.type)) hud.toast(vi.ui.bridgeHint);
        return;
      }

      case 'confirmPlace': {
        if (mode.kind !== 'place') return;
        if (onlyTurning()) {
          const t = rotateBuilding(state, mode.moving!, mode.rot);
          if (!t.ok) return fail(t.reason);
          play('place');
          hud.toast(vi.ui.turned(buildingName(t.value)));
          exitMode();
          commit();
          world.pop(t.value.id);
          return;
        }
        if (mode.moving !== undefined) {
          const m = move(state, mode.moving, mode.x, mode.z, mode.rot);
          if (!m.ok) return fail(m.reason);
          play('place');
          hud.toast(vi.ui.moved(buildingName(m.value)));
          exitMode();
          commit();
          world.pop(m.value.id);
          return;
        }
        if (mode.tuKho !== undefined) {
          const m = datLai(state, mode.tuKho, mode.x, mode.z, mode.rot);
          if (!m.ok) return fail(m.reason);
          play('place');
          hud.toast(vi.ui.datLaiDone(buildingName(m.value)));
          exitMode();
          commit();
          world.pop(m.value.id);
          return;
        }
        if (xayMs(mode.type, 1) > 0) {
          // Giao một tốp thợ dựng: công trình vào kinh đô khi xong.
          const s = startBuild(state, mode.type, mode.x, mode.z, mode.rot);
          if (!s.ok) return fail(s.reason);
          lastRot[mode.type] = mode.rot;
          play('place');
          const name = buildingName({ type: mode.type, level: 1 });
          const left = formatClock(s.value ? conLai(state, s.value) : 0);
          hud.toast(s.value?.o[0].doi ? vi.ui.doiStarted(name, left) : vi.ui.xayStarted(name, left));
          exitMode();
          commit();
          return;
        }
        const r = place(state, mode.type, mode.x, mode.z, mode.rot);
        if (!r.ok) return fail(r.reason);
        lastRot[mode.type] = mode.rot;
        play('place');
        hud.toast(vi.ui.placed(buildingName(r.value)));
        exitMode();
        commit();
        world.pop(r.value.id);
        return;
      }

      case 'rotatePlace':
        // Xoay bóng công trình đang đặt, dời một nấc theo chiều kim đồng hồ trên màn hình.
        if (mode.kind !== 'place' || !canRotateType(mode.type)) return;
        play('tap');
        mode.rot = (mode.rot + 3) % 4;
        updateGhost();
        return;

      case 'rotateBuilding': {
        const b = findBuilding(state, a.id);
        if (!b) return fail('khongTimThay');
        const r = rotateBuilding(state, b.id, (rotOf(b) + 3) % 4);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'toggleWallShape':
        if (mode.kind !== 'paint' || !isWall(mode.type)) return;
        play('tap');
        wallShape = wallShape === 'line' ? 'rect' : 'line';
        saveWallShape(wallShape);
        hud.setMode('paint', true, wallHint(mode.type), false, wallShape);
        return;

      case 'rotateView':
        // Xoay góc nhìn kinh đô 90°; bãi chiến phó bản không xoay.
        if (world.inField) return;
        play('tap');
        world.rotateView(1);
        return;

      case 'prepareField': {
        // Nền, bố cục bãi và giặc như `startStage`, `startCamp` sẽ dựng.
        const tier = a.plot !== undefined ? campTier(a.plot) : null;
        const camp = tier ? CAMPS[tier] : null;
        const def = !camp && a.stage ? STAGES[a.stage - 1] : null;
        const f = camp ?? def;
        if (!f) return;
        const bai = camp ? baiOf(camp.terrain, camp.chapter) : stageBai(a.stage!);
        const enemies = Object.keys(camp ? camp.enemies : stageEnemies(def!)) as FighterKind[];
        world.prepareField(f.terrain, bai, fieldJobs(f.chapter, state.arms, enemies, nuTuongList(state)));
        return;
      }

      case 'marchCamp': {
        const check = canStartCamp(state, a.plot);
        if (!check.ok) return fail(check.reason);
        if (UNIT_TYPES.every((k) => !a.army[k]) && !campHero(state, a.plot)) return fail('chuaChonQuan');
        hud.closeSheet();
        select(null);
        play('claim');
        navigator.vibrate?.(40);
        hud.toast(vi.benKia.campMarching);
        world.startMarch(state, a.plot, a.army, MARCH_MS / 1000);
        marching = { plot: a.plot, army: a.army, rows: a.rows, nu: a.nu, at: performance.now() + MARCH_MS };
        return;
      }

      case 'ketThan': {
        const r = joinVillage(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        const poi = poiAt(a.id);
        if (poi?.kind === 'lang') hud.toast(vi.benKia.villageToast(vi.benKia.lang[poi.nghe].name));
        commit();
        hud.refreshSheet(state);
        return;
      }

      case 'trinhSat': {
        const r = sendScout(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.toast(vi.benKia.scoutSent);
        commit();
        hud.refreshSheet(state);
        return;
      }

      case 'phatRung': {
        const r = openKhoanh(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.toast(vi.ui.khoanhOpened(khoanhWood(r.value)));
        world.setChunkSelection(null);
        commit();
        return;
      }

      case 'applyMau': {
        // Áp mẫu đổi cả kinh đô: bấm lần đầu chỉ hỏi lại, bấm lần nữa mới áp.
        if (hud.mauArmed !== a.mau) {
          play('tap');
          hud.mauArmed = a.mau;
          hud.refreshSheet(state);
          return;
        }
        hud.mauArmed = null;
        // Dời ngay; phần dựng thêm giao cả cho một tốp thợ, làm lần lượt.
        const r = startMau(state, a.mau, hud.mauBac, hud.mauCat);
        if (!r.ok) {
          hud.refreshSheet(state);
          return fail(r.reason);
        }
        play('upgrade');
        const job = r.value.builds.length ? viecOf(state).at(-1) : undefined;
        hud.toast(job ? vi.ui.mauStarted(vi.ui.mau[a.mau].name, job.o.length, formatClock(conLai(state, job))) : vi.ui.mauDone(vi.ui.mau[a.mau].name));
        commit();
        return;
      }

      case 'startMove': {
        const b = findBuilding(state, a.id);
        if (!b) return fail('khongTimThay');
        if (state.raid.phase !== 'idle') return fail('dangCoGiac');
        hud.closeSheet();
        world.setSelection(null);
        world.showGrid(true);
        play('tap');
        mode = { kind: 'place', type: b.type, x: b.x, z: b.z, rot: rotOf(b), moving: b.id };
        hud.setMode('move', true, undefined, canRotateType(b.type));
        updateGhost();
        return;
      }

      case 'startMerge': {
        const b = findBuilding(state, a.id);
        if (!b) return fail('khongTimThay');
        if (state.raid.phase !== 'idle') return fail('dangCoGiac');
        hud.closeSheet();
        world.setSelection(b);
        play('tap');
        mode = { kind: 'merge', from: b.id };
        hud.setMode('merge');
        return;
      }

      case 'chooseClear':
        if (mode.kind !== 'view') exitMode();
        hud.closeSheet();
        world.showGrid(true);
        play('tap');
        mode = { kind: 'paint', type: 'clear' };
        hud.setMode('paint', true, vi.ui.clearHint);
        return;

      case 'chooseUNo': {
        if (!inChapter4(state)) return fail('canChuong4');
        if (uNoCount(state) >= uNoLimit(state)) return fail('datGioiHan');
        if (!canAfford(state, U_NO.cost)) return fail('thieuTaiNguyen');
        hud.closeSheet();
        world.showGrid(true);
        play('tap');
        mode = { kind: 'paint', type: 'uNo' };
        hud.setMode('paint', true, vi.ui.uNoHint(uNoCount(state), uNoLimit(state)));
        return;
      }

      case 'placeUNo': {
        const b = findBuilding(state, a.id);
        if (!b) return;
        const r = placeUNo(state, b.x, b.z);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.toast(vi.ui.uNoPlaced);
        commit();
        select(b.id);
        return;
      }

      case 'repairUNo': {
        const r = repairUNo(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        commit();
        world.pop(r.value.id);
        return;
      }

      case 'chooseRaise':
        if (!inChapter2(state)) return fail('canChuong2');
        hud.closeSheet();
        world.showGrid(true);
        play('tap');
        mode = { kind: 'paint', type: 'raise' };
        hud.setMode('paint', true, vi.ui.dapDatHint);
        refreshFloodPreview();
        hud.toast(vi.ui.floodPreview(nextFloodLevel(state)));
        return;

      case 'raiseBuilding': {
        const r = raiseBuilding(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.raisedBuilding(buildingName(r.value), state.heights[r.value.z * GRID + r.value.x]));
        commit();
        world.pop(r.value.id);
        world.setSelection(r.value);
        return;
      }

      case 'openSon':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showSon(state);
        return;

      case 'openAdv':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showAdv(state);
        return;

      case 'openCaoLo':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showCaoLo(state);
        return;

      case 'openTuong':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showTuong(state, a.hero);
        return;

      case 'macDo': {
        const m = state.trangBi.kho.find((x) => x.id === a.id);
        const r = macDo(state, a.id, a.hero);
        if (!r.ok || !m) return fail(r.ok ? 'khongCoDo' : r.reason);
        play('tap');
        hud.toast(vi.trangBi.macToast(monTen(m), vi.ui.heroNames[a.hero]));
        hud.tuongChanged(state);
        commit();
        return;
      }

      case 'thaoDo': {
        const m = state.trangBi.kho.find((x) => x.id === a.id);
        const r = thaoDo(state, a.id);
        if (!r.ok || !m) return fail(r.ok ? 'khongCoDo' : r.reason);
        play('tap');
        hud.toast(vi.trangBi.thaoToast(monTen(m)));
        hud.tuongChanged(state);
        commit();
        return;
      }

      case 'cuongHoa': {
        const m = state.trangBi.kho.find((x) => x.id === a.id);
        const r = cuongHoa(state, a.id);
        if (!r.ok || !m) return fail(r.ok ? 'khongCoDo' : r.reason);
        play('upgrade');
        hud.toast(vi.trangBi.cuongToast(monTen(m), r.value));
        commit();
        return;
      }

      case 'khoaDo': {
        const r = khoaDo(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'phanGiai': {
        const r = phanGiai(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.trangBi.phanGiaiToast(`${vi.resources.sat.icon} ${r.value}`));
        hud.tuongChanged(state);
        commit();
        return;
      }

      case 'macManhNhat': {
        const r = macManhNhat(state, a.hero);
        if (!r.ok) return fail(r.reason);
        play(r.value ? 'upgrade' : 'tap');
        hud.toast(vi.trangBi.manhToast(vi.ui.heroNames[a.hero], r.value, chiSoTuong(state, a.hero).lucChien));
        hud.tuongChanged(state);
        commit();
        return;
      }

      case 'phanGiaiNhieu': {
        const r = phanGiaiNhieu(state, a.ids);
        play('upgrade');
        hud.toast(vi.trangBi.loatToast(r.n, `${vi.resources.sat.icon} ${r.sat}`));
        hud.tuongChanged(state);
        commit();
        return;
      }

      case 'openEnding':
        if (hud.storyOpen || hud.modalOpen) return;
        play('tap');
        // Mở lại màn hình Hết truyện mới nhất đã xem.
        hud.showStory(state.story.seen.includes('hetTruyen5') ? 'hetTruyen5' : 'hetTruyen', true);
        return;

      case 'forgeNoThan': {
        if (!inChapter3(state)) return fail('canChuong3');
        const r = forgeNoThan(state);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.noThanToast);
        commit();
        return;
      }

      case 'openTet':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showTet(state);
        return;

      case 'offerBanh': {
        const r = offer(state, a.banh);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.offerToast(vi.ui.bless[a.banh].name));
        commit();
        return;
      }

      case 'forgeArms': {
        const r = forgeArms(state, a.unit);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.armsToast(vi.units[a.unit].name, r.value));
        commit();
        return;
      }

      case 'offerGift': {
        const r = offerGift(state, a.gift);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.giftToast(vi.gifts[a.gift].name));
        commit();
        return;
      }

      case 'cancelPlace':
        exitMode();
        return;

      case 'upgrade': {
        const s = startUpgrade(state, a.id);
        if (!s.ok) return fail(s.reason);
        if (s.value) {
          // Giao một tốp thợ nâng: công trình làm ở cấp cũ tới khi xong.
          const b = findBuilding(state, a.id)!;
          play('place');
          hud.toast(vi.ui.nangStarted(buildingName(b), b.level + 1, formatClock(conLai(state, s.value))));
          commit();
          return;
        }
        const r = { ok: true as const, value: findBuilding(state, a.id)! };
        play('upgrade');
        hud.toast(
          r.value.type === 'dien'
            ? vi.ui.dienUp(r.value.level)
            : r.value.type === 'luy'
              ? vi.ui.placed(buildingName(r.value))
              : vi.ui.upgraded(buildingName(r.value), r.value.level),
        );
        commit();
        world.pop(r.value.id);
        world.setSelection(r.value);
        return;
      }

      case 'wallUpgradeAll': {
        const s = startWallUpgrade(state, a.id);
        if (!s.ok) return fail(s.reason);
        play('place');
        hud.toast(vi.ui.wallUpStarted(s.value.o.length, formatClock(conLai(state, s.value))));
        commit();
        return;
      }

      case 'cancelJob': {
        const r = cancelJob(state, a.id);
        if (!r.ok) return fail(r.reason);
        jobsSeen.delete(a.id);
        play('tap');
        hud.toast(vi.ui.jobCancelled(costText(r.value)));
        commit();
        return;
      }

      case 'askQuiz': {
        // Lạc hầu đố sử: hỏi câu đang dở, hay bốc câu mới (ghi vào việc ngay để mở lại vẫn là câu ấy).
        // Đóng thuyền chiến, xây đồn đảo: bốc câu thời kỳ Biển đảo trước, hết câu mới bốc thời kỳ khác.
        const job = viecOf(state).find((j) => j.id === a.id);
        const bien = job?.o.some((p) => p.dao || p.thuyen) ? CAU_BIEN_DAO.filter((c) => !state.xay.daHoi.includes(c)) : [];
        const r = askQuiz(state, a.id, bien.length ? bien : CAU_DO_IDS);
        if (!r.ok) {
          hud.closeQuiz();
          return fail(r.reason);
        }
        play('tap');
        const v = viecOf(state).find((j) => j.id === a.id)!;
        commit();
        hud.showQuiz(a.id, r.value, v.hoi);
        return;
      }

      case 'answerQuiz': {
        const v = viecOf(state).find((j) => j.id === a.id);
        if (!v || v.cau === undefined) {
          hud.closeQuiz();
          hud.toast(vi.ui.quizGone, true);
          return;
        }
        const cau = v.cau;
        const hoi = v.hoi;
        const r = traLoi(state, a.id, a.dung);
        if (!r.ok) return fail(r.reason);
        play(a.dung ? 'claim' : 'error');
        // Đúng cả ba thì việc xong ngay, không còn trong danh sách.
        const still = viecOf(state).find((j) => j.id === a.id);
        const left = still ? conLai(state, still) : 0;
        commit();
        hud.showQuiz(a.id, cau, hoi, { pick: a.pick, dung: a.dung, left, turns: still ? QUIZ_TURNS - still.hoi : 0 });
        return;
      }

      case 'openTho':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showTho(state);
        return;

      case 'toggleCong': {
        const b = findBuilding(state, a.id);
        const r = setCong(state, a.id, !b?.mo);
        if (!r.ok) return fail(r.reason);
        play('tap');
        hud.toast(r.value.mo ? vi.ui.congIsOpen : vi.ui.congIsShut);
        commit();
        return;
      }

      case 'removeWall': {
        const r = remove(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('tap');
        select(null);
        commit();
        return;
      }

      case 'catCongTrinh': {
        const r = catCongTrinh(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('tap');
        hud.toast(vi.ui.catDone(buildingName(r.value)));
        hud.closeSheet();
        select(null);
        commit();
        return;
      }

      case 'chooseCat': {
        // Đặt lại công trình đang cất: như dời, bóng công trình hiện ở chỗ trống gần tâm màn hình.
        const b = catOf(state, a.id);
        if (!b) return fail('khongCoTrongKho');
        if (state.raid.phase !== 'idle') return fail('dangCoGiac');
        hud.closeSheet();
        world.showGrid(true);
        play('tap');
        mode = { kind: 'place', type: b.type, rot: rotOf(b), tuKho: b.id, ...nearestSpot(b.type) };
        hud.setMode('place', true, undefined, canRotateType(b.type), undefined, vi.ui.datLaiHere);
        updateGhost();
        return;
      }

      case 'claimQuest': {
        const r = claimQuest(state);
        if (!r.ok) return fail(r.reason);
        play('claim');
        hud.toast(`${vi.ui.reward}: ${rewardText(r.value)}`);
        commit();
        return;
      }

      case 'openSettings':
        if (mode.kind !== 'view') exitMode();
        select(null);
        hud.showSettings(state, caiDat());
        // Mục Tài khoản Google: hỏi máy chủ có bật Google không, bản lưu trên mây ra sao.
        void hoiTaiKhoan();
        return;

      case 'toggleMute':
        state.settings.muted = !state.settings.muted;
        setMuted(state.settings.muted);
        if (state.settings.muted) stopRally();
        save();
        hud.showSettings(state, caiDat());
        return;

      case 'setResolution':
        world.setResolution(a.resolution);
        saveResolution(a.resolution);
        hud.showSettings(state, caiDat());
        return;

      case 'setNgayDem':
        world.setNgayDem(a.on);
        saveNgayDem(a.on);
        hud.showSettings(state, caiDat());
        return;

      case 'setHuongDan':
        luuHuongDan(a.on);
        hud.showSettings(state, caiDat());
        return;

      case 'xemHuongDan':
        moHuongDan(a.id);
        return;

      case 'setBongDo':
        world.setBongDo(a.on);
        saveBongDo(a.on);
        hud.showSettings(state, caiDat());
        return;

      case 'setLoiDan':
        hud.loiDan.setBat(a.on);
        hud.showSettings(state, caiDat());
        return;

      case 'setKhungDong':
        khungDong = a.on;
        saveKhungDong(a.on);
        apKhung(hudRoot, a.on);
        hud.showSettings(state, caiDat());
        return;

      case 'setKhung':
        khung = a.khung;
        saveKhung(a.khung);
        hud.showSettings(state, caiDat());
        return;

      case 'copyCode': {
        const code = toCode(state);
        const fallback = () => {
          const box = document.querySelector<HTMLTextAreaElement>('#import-box');
          if (box) {
            box.value = code;
            box.select();
          }
        };
        if (navigator.clipboard) {
          navigator.clipboard.writeText(code).then(() => hud.toast(vi.ui.copied), fallback);
        } else {
          fallback();
        }
        return;
      }

      case 'saveFile': {
        // Tệp lưu chứa đúng mã lưu, nên mở tệp ra chép mã cũng được.
        const url = URL.createObjectURL(new Blob([toCode(state)], { type: 'text/plain' }));
        const link = document.createElement('a');
        link.href = url;
        link.download = saveFileName(new Date());
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60_000);
        hud.toast(vi.ui.downloaded);
        return;
      }

      case 'shareFile': {
        // Gọi ngay trong lúc bấm: Safari chỉ cho mở bảng chia sẻ khi người chơi vừa chạm.
        const file = new File([toCode(state)], saveFileName(new Date()), { type: 'text/plain' });
        navigator.share({ files: [file], title: vi.gameTitle }).catch((err: unknown) => {
          // Người chơi tự đóng bảng chia sẻ thì thôi.
          if (err instanceof DOMException && err.name === 'AbortError') return;
          play('error');
          hud.toast(vi.ui.shareFailed, true);
        });
        return;
      }

      case 'importCode': {
        const loaded = fromCode(a.code);
        if (!loaded) {
          play('error');
          hud.toast(a.file ? vi.ui.fileBad : vi.ui.importBad, true);
          return;
        }
        applyLoaded(loaded, a.file ? vi.ui.fileLoaded : vi.ui.imported);
        return;
      }

      case 'reset':
        if (!window.confirm(vi.ui.resetConfirm)) return;
        state = createInitialState(Date.now());
        quenMay();
        setMuted(false);
        world.resetAll();
        hud.closeSheet();
        commit();
        return;

      case 'workers': {
        const b = getBuilding(state, a.id);
        if (!b) return;
        const r = setWorkers(state, a.id, b.workers + a.delta);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'danInfo': {
        if (freeDan(state) > 0) {
          const n = autoAssign(state);
          play(n ? 'place' : 'error');
          hud.toast(vi.ui.assigned(n), !n);
          if (n) commit();
        } else {
          hud.toast(vi.ui.danTitle(state.dan, housing(state), freeDan(state)));
        }
        return;
      }

      case 'openMerchant':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showMerchant(state);
        return;

      case 'acceptOffer': {
        const r = acceptOffer(state, a.index);
        if (!r.ok) return fail(r.reason);
        play('claim');
        hud.toast(vi.ui.tradeDone);
        commit();
        return;
      }

      case 'train': {
        const r = train(state, a.unit);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.toast(vi.ui.trained(vi.units[a.unit].name));
        commit();
        return;
      }

      case 'garrisonDelta': {
        const b = findBuilding(state, a.id);
        const bank = b ? farBankOf(b.x, b.z) : null;
        if (!bank) return;
        const r = setGarrison(state, bank, a.unit, state.benKia.garrison[bank][a.unit] + a.delta);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'guardDelta': {
        const r = setGuard(state, a.unit, a.delta);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'guardAuto':
        autoGuard(state);
        play('tap');
        commit();
        return;

      case 'repair': {
        const r = repair(state, a.id);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        commit();
        world.pop(r.value.id);
        return;
      }

      case 'repairAll': {
        const n = repairAll(state);
        play(n ? 'upgrade' : 'error');
        hud.toast(vi.ui.repaired(n), !n);
        dismissRaidResult(state);
        hud.closeRaidResult();
        commit();
        return;
      }

      case 'dismissRaid':
        dismissRaidResult(state);
        hud.closeRaidResult();
        save();
        return;

      case 'callRaid': {
        const r = callRaidNow(state);
        if (!r.ok) return fail(r.reason);
        play('claim');
        select(null);
        commit();
        return;
      }

      case 'lookRaid':
        world.lookAtEdge(state.raid.side);
        return;

      case 'seeIsland':
        // Đóng bảng cho thấy trọn biển, lướt camera ra quần đảo thuyền bến này đánh cá.
        select(null);
        world.panToIsland(a.id);
        return;

      case 'buildThuyen': {
        const r = startThuyen(state, a.dao);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.toast(vi.bien.thuyenStarted(formatClock(conLai(state, r.value))));
        commit();
        return;
      }

      case 'buildDon': {
        const cap = state.dao[a.dao].cap;
        const r = startDon(state, a.dao);
        if (!r.ok) return fail(r.reason);
        play('place');
        const time = formatClock(conLai(state, r.value));
        hud.toast(cap ? vi.ui.nangStarted(vi.bien.donName(a.dao), cap + 1, time) : vi.ui.xayStarted(vi.bien.donName(a.dao), time));
        commit();
        return;
      }

      case 'daoLinh': {
        const r = setDaoLinh(state, a.dao, a.unit, state.dao[a.dao].muon[a.unit] + a.delta);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'openQuanDao':
        play('tap');
        select(null);
        hud.showQuanDao(state, a.dao);
        return;

      case 'suaDon': {
        const r = suaDon(state, a.dao);
        if (!r.ok) return fail(r.reason);
        play('place');
        hud.toast(vi.bien.suaDone(vi.bien.donName(a.dao)));
        commit();
        return;
      }

      case 'xemDao': {
        const t = state.dao[a.dao].tran;
        if (!t) return;
        if (pvp || xemDao || marching || world.inField || state.campaign.battle || state.raid.phase !== 'idle') {
          hud.toast(vi.bien.xemBusy, true);
          return;
        }
        play('tap');
        if (mode.kind !== 'view') exitMode();
        select(null);
        hud.closeSheet();
        hud.closeCampaign();
        const setup = setupDao(a.dao, t);
        xemDao = { battle: startFieldBattle(setup), dao: a.dao, dot: t.dot, speed: 1, du: 0 };
        world.showField('dao', setup.bai ?? null, t.cap);
        hud.setXemDao(xemDao);
        return;
      }

      case 'openBarracks': {
        const barracks = state.buildings.find((b) => b.type === 'doanhTrai');
        if (barracks) {
          if (mode.kind !== 'view') exitMode();
          play('tap');
          select(barracks.id);
        }
        return;
      }

      case 'selectBuilding':
        if (mode.kind !== 'view') exitMode();
        play('tap');
        select(a.id);
        return;

      case 'closeSheet':
        select(null);
        return;

      case 'openInfo': {
        // Nút ℹ️ của vòng nút: bảng công trình đầy đủ như trước, camera đưa công trình lên phần không bị bảng che.
        const b = occupant(state, a.id);
        if (!b) return select(null);
        play('tap');
        hud.showBuilding(state, b.id);
        const c = hud.freeCenter();
        world.focusOn(b, c.x, c.y);
        return;
      }

      case 'openCampaign':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showCampaign(state, a.step);
        if (a.step === 'vietNam') void taiTinh();
        // Vừa mở bảng Đấu thành ở thẻ Đấu thật: hỏi máy chủ hồ sơ, trận gần đây.
        if (hud.dauView()?.mode === 'that') handle({ kind: 'dauOpened' });
        return;

      case 'march': {
        const r = startStage(state, a.stage, a.army, a.rows, a.challenge, a.hero, a.nu);
        if (!r.ok) return fail(r.reason);
        play('claim');
        navigator.vibrate?.(40);
        commit();
        return;
      }

      case 'buyHuan': {
        const r = buyHuan(state, a.branch);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.huanToast(a.branch === 'tuong' ? vi.ui.huanTuong.name : vi.units[a.branch].name, r.value));
        commit();
        return;
      }

      case 'useSkill': {
        if (giac) {
          // Giặc chung: ghi lần bấm như Đấu thành, máy chủ đánh lại.
          if (!skillReady(giac.run.battle, a.skill)) return;
          pushGiac(giac.run, a.skill);
          play(a.skill === 'trongTran' ? 'trongTran' : 'claim');
          navigator.vibrate?.(a.skill === 'trongTran' ? 30 : 60);
          return;
        }
        if (pvp) {
          // Đấu thành: ghi lần bấm, áp ở đầu bước trận kế tiếp (đánh lại ra y hệt). Xem lại thì không bấm được.
          if (pvp.xem || !skillReady(pvp.run.battle, a.skill)) return;
          pushInput(pvp.run, a.skill);
          play(a.skill === 'trongTran' ? 'trongTran' : 'claim');
          navigator.vibrate?.(a.skill === 'trongTran' ? 30 : 60);
          return;
        }
        if (daB) {
          // Map dã ngoại: trận không nằm trong state, không phải vẽ lại kinh đô.
          if (!useSkill(daB, a.skill)) return;
          play('claim');
          navigator.vibrate?.(60);
          return;
        }
        const battle = state.campaign.battle ?? (state.raid.phase === 'battle' ? state.raid.battle : null);
        if (!battle || !useSkill(battle, a.skill)) return;
        play(a.skill === 'trongTran' ? 'trongTran' : 'claim');
        navigator.vibrate?.(a.skill === 'trongTran' ? 30 : 60);
        commit();
        return;
      }

      case 'daDoi': {
        // Chạm chip tướng: thêm vào đội hay bỏ ra (đội còn ít nhất một tướng).
        const doi = doiNay(state);
        const next = doi.includes(a.hero) ? doi.filter((k) => k !== a.hero) : [...doi, a.hero];
        if (!next.length) return;
        const r = datDoi(state, next);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'daMap': {
        const r = chonMap(state, a.map);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'daVao':
        moDa();
        return;

      case 'daVe':
        veKinhDo(state);
        play('tap');
        commit();
        return;

      case 'thuAn': {
        const r = choAn(state, a.thu);
        if (!r.ok) return fail(r.reason);
        play(r.value.len ? 'claim' : 'tap');
        hud.toast(r.value.len ? vi.thanThu.lenCap(vi.thanThu.ten[a.thu], r.value.cap) : vi.thanThu.an(vi.thanThu.ten[a.thu]));
        commit();
        return;
      }

      case 'thuChon': {
        const r = chonThu(state, a.thu);
        if (!r.ok) return fail(r.reason);
        play('tap');
        commit();
        return;
      }

      case 'vnChonTinh': {
        if (!vietNamMo(state)) return fail('vnChuaMo');
        const xong = () => {
          play('tap');
          hud.toast(vi.vietNam.daChonTinh(vi.vietNam.tinh[a.tinh] ?? a.tinh));
          commit();
        };
        // Có máy chủ: máy chủ quyết (luật mùa tính trên máy chủ); mất mạng thì ghi ở máy này như PR 1.
        if (coMayChu()) return void vnGui(() => mang().then((m) => m.chonTinh(a.tinh)), xong, () => chonTinh(state, a.tinh, Date.now()));
        const r = chonTinh(state, a.tinh, Date.now());
        if (!r.ok) return fail(r.reason);
        xong();
        return;
      }

      case 'vnChonChuc': {
        if (!vietNamMo(state)) return fail('vnChuaMo');
        const xong = () => {
          play('tap');
          hud.toast(vi.vietNam.daNhanChuc(vi.vietNam.chuc[a.chuc]?.ten ?? a.chuc));
          commit();
        };
        if (coMayChu()) return void vnGui(() => mang().then((m) => m.chonChuc(a.chuc)), xong, () => chonChuc(state, a.chuc, Date.now()));
        const r = chonChuc(state, a.chuc, Date.now());
        if (!r.ok) return fail(r.reason);
        xong();
        return;
      }

      case 'vnTai':
        void taiTinh();
        return;

      case 'vnGiac': {
        if (!coMayChu() || hud.vnMay.dangDanh) return;
        if (pvp || xemDao || giac || daB || loi || marching || world.inField || state.campaign.battle || state.raid.phase !== 'idle') {
          hud.toast(vi.vietNam.giacBusy, true);
          return;
        }
        const army = fitArmy(state.troops, fieldCap(state));
        if (armySpace(army) <= 0) {
          hud.toast(vi.vietNam.khongQuan, true);
          return;
        }
        const rows = { ...state.campaign.rows };
        const ma = encodeSnapshot(makeSnapshot(state));
        // Kiểm và chuẩn hóa bản chụp y như máy chủ, để trận dựng ở đây khớp trận máy chủ đánh lại.
        const chuan = nhanGiac(ma, army, rows);
        if ('loi' in chuan) {
          play('error');
          hud.toast(vnLoi({ ma: chuan.loi, chiTiet: chuan.chiTiet }), true);
          return;
        }
        hud.vnMay.dangDanh = true;
        hud.refreshCampaign(state);
        void (async () => {
          try {
            const m = await mang();
            const r = await m.giacDanh(a.tinh, army, rows, ma);
            if (hud.vnMay.bang?.giac) hud.vnMay.bang.giac.tranNay = r.tranNay;
            if (pvp || xemDao || giac || daB || loi || world.inField || state.campaign.battle || state.raid.phase !== 'idle') return;
            const setup = setupGiac(decodeSnapshot(chuan.ma)!, r.quan, r.nhom, r.seed);
            play('claim');
            if (mode.kind !== 'view') exitMode();
            select(null);
            hud.closeSheet();
            hud.closeCampaign();
            giac = { run: beginGiac(setup), tran: r.tran, tinh: r.tinh, he: r.he, ta: state.vietNam?.tinh ?? r.tinh, doneAt: 0, shown: false };
            world.showField(NEN_GIAC[r.nhom], setup.bai ?? null);
            hud.setGiac({ battle: giac.run.battle, tinh: r.tinh, he: r.he });
          } catch (e) {
            play('error');
            hud.toast(vnLoi(loiOf(e)), true);
          } finally {
            hud.vnMay.dangDanh = false;
            if (hud.campStep() === 'vietNam') hud.refreshCampaign(state);
          }
        })();
        return;
      }

      case 'vnYeu': {
        if (!coMayChu() || hud.vnMay.dangDanh) return;
        if (pvp || xemDao || giac || daB || loi || marching || world.inField || state.campaign.battle || state.raid.phase !== 'idle') {
          hud.toast(vi.vietNam.giacBusy, true);
          return;
        }
        const army = fitArmy(state.troops, fieldCap(state));
        if (armySpace(army) <= 0) {
          hud.toast(vi.vietNam.khongQuan, true);
          return;
        }
        const rows = { ...state.campaign.rows };
        const ma = encodeSnapshot(makeSnapshot(state));
        const chuan = nhanGiac(ma, army, rows);
        if ('loi' in chuan) {
          play('error');
          hud.toast(vnLoi({ ma: chuan.loi, chiTiet: chuan.chiTiet }), true);
          return;
        }
        hud.vnMay.dangDanh = true;
        hud.refreshCampaign(state);
        void (async () => {
          try {
            const m = await mang();
            const r = await m.yeuDanh(army, rows, ma);
            if (hud.vnMay.bang?.yeu) hud.vnMay.bang.yeu.tranNay = r.tranNay;
            if (!laYeu(r.loai)) throw { ma: 'capNhat' };
            if (pvp || xemDao || giac || daB || loi || world.inField || state.campaign.battle || state.raid.phase !== 'idle') return;
            const setup = setupYeu(decodeSnapshot(chuan.ma)!, r.quan, r.loai, r.seed);
            const ta = state.vietNam?.tinh ?? '';
            play('claim');
            if (mode.kind !== 'view') exitMode();
            select(null);
            hud.closeSheet();
            hud.closeCampaign();
            giac = { run: beginGiac(setup), tran: r.tran, tinh: ta, he: r.he, ta, doneAt: 0, shown: false, yeu: r.loai };
            world.showField(YEU_DEF[r.loai].nen, setup.bai ?? null);
            hud.setGiac({ battle: giac.run.battle, tinh: ta, he: r.he, yeu: r.loai });
          } catch (e) {
            play('error');
            hud.toast(vnLoi(loiOf(e)), true);
          } finally {
            hud.vnMay.dangDanh = false;
            if (hud.campStep() === 'vietNam') hud.refreshCampaign(state);
          }
        })();
        return;
      }

      case 'vnGop': {
        const may = hud.vnMay;
        if (!coMayChu() || may.dangGop || !(a.diem >= 1)) return;
        const luong = luongGop(a.diem, capGop(state));
        if (state.resources[a.res] < luong) return fail('thieuTaiNguyen');
        may.dangGop = true;
        hud.refreshCampaign(state);
        void (async () => {
          try {
            const m = await mang();
            const r = await m.gopTinh({ [a.res]: luong }, encodeSnapshot(makeSnapshot(state)));
            // Máy chủ đã nhận: trừ đúng của máy chủ ghi (không âm, kho có thể vừa tiêu bớt lúc chờ).
            const cua: string[] = [];
            for (const k of Object.keys(r.gop) as ResourceId[]) {
              const n = r.gop[k] ?? 0;
              state.resources[k] = Math.max(0, state.resources[k] - n);
              cua.push(`${vi.resources[k].icon} ${fmt(n)}`);
            }
            if (may.bang) may.bang.toi = r.toi;
            play('claim');
            hud.toast(vi.vietNam.daGop(r.diem, cua.join(', ')));
            commit();
            void taiTinh();
          } catch (e) {
            play('error');
            hud.toast(vnLoi(loiOf(e)), true);
          } finally {
            may.dangGop = false;
            hud.refreshCampaign(state);
          }
        })();
        return;
      }

      case 'loiVao':
        moLoi(a.tang);
        return;

      case 'daTuDanh': {
        const on = !(daB?.da?.tuDanh ?? state.daNgoai.tuDanh);
        state.daNgoai.tuDanh = on;
        play('tap');
        if (daB) {
          datTuDanh(daB, on);
          hud.updateField(state);
          if (on) world.followDa();
          return;
        }
        commit();
        return;
      }

      case 'openGiong':
        if (mode.kind !== 'view') exitMode();
        select(null);
        play('tap');
        hud.showGiong(state);
        return;

      case 'feedGiong': {
        const r = feedGiong(state);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.fedToast(r.value));
        commit();
        return;
      }

      case 'forgeGear': {
        const r = forgeGear(state, a.gear);
        if (!r.ok) return fail(r.reason);
        play('upgrade');
        hud.toast(vi.ui.forgedToast(vi.gear[a.gear].name));
        commit();
        return;
      }

      case 'storyDone':
        markStory(state, a.id);
        commit();
        return;

      case 'retreat':
        if (daB) {
          // Map dã ngoại: nút cờ là nút xem kinh đô, đội ở lại treo máy.
          play('tap');
          roiDa(false);
          return;
        }
        if (xemDao) {
          play('tap');
          thoiXemDao();
          return;
        }
        if (giac) {
          pushGiac(giac.run, 'rut');
          play('tap');
          return;
        }
        if (pvp?.xem) {
          // Đang xem lại: nút cờ là nút thoát.
          handle({ kind: 'dauHome' });
          return;
        }
        if (pvp) {
          pushInput(pvp.run, 'rut');
          play('tap');
          return;
        }
        if (!retreat(state).ok) return;
        play('tap');
        commit();
        return;

      case 'dauThanh': {
        const why = canPractice(state) ?? validateArmy(state, a.army);
        if (why) {
          play('error');
          hud.toast(vi.dauThanh.reasons[why], true);
          return;
        }
        const snap = targetSnapshot(state, a.target);
        // Đánh thử: hạt giống theo giờ, mỗi lần đánh lại mỗi khác (đánh thật thì máy chủ cấp hạt giống).
        const run = beginPvp(snap, attackFrom(state, a.army, a.side, Date.now() % 2_147_483_647));
        enterPvp(run, a.target ? vi.dauThanh.bot(a.target) : vi.dauThanh.own, a.side);
        return;
      }

      case 'dauHome':
      case 'dauAgain':
      case 'dauMore': {
        // Xem lại mở từ bảng Đấu thành thì về lại bảng ấy.
        const backToPanel = a.kind === 'dauMore' || (a.kind === 'dauHome' && !!pvp?.xem?.panel);
        leavePvp();
        play('tap');
        if (a.kind === 'dauAgain') hud.showDau(state, 'target', 'thu');
        if (backToPanel) {
          hud.showDau(state, 'target', 'that');
          void dongBo({ snap: false, quiet: true });
        }
        return;
      }

      case 'dauRank': {
        const view = hud.dauView();
        if (!view) return;
        play('tap');
        void dauBusy(view, 'rank', async () => {
          const m = await mang();
          view.that.hang = await m.xepHang();
        });
        return;
      }

      case 'dauReplay': {
        // Xem lại một trận đã xong: lấy bản chụp, quân, các lần bấm từ máy chủ rồi cho trận chạy lại ở đây.
        if (!a.tran || (pvp && !pvp.xem)) return;
        if (world.inField || marching || state.raid.phase === 'battle') {
          play('error');
          hud.toast(vi.dauThanh.reasons[state.raid.phase === 'battle' ? 'dangCoGiac' : 'dangDanhPhoBan'], true);
          return;
        }
        play('tap');
        const view = hud.dauView();
        const panel = pvp?.xem ? pvp.xem.panel : !!view;
        const job = async () => {
          const m = await mang();
          const d = await m.xemLai(a.tran);
          const run = chayXemLai(d);
          if (!run || (pvp && !pvp.xem)) throw { ma: 'mayChu' };
          if (pvp) leavePvp(true);
          hud.closeDauAttacked();
          enterPvp(run, replayNames(d.tran, d.vai).def, run.attack.side, undefined, { tran: d.tran, vai: d.vai, speed: 1, panel });
        };
        if (view) void dauBusy(view, 'replay', job);
        else
          void job().catch((e) => {
            play('error');
            hud.toast(vi.dauThanh.replayFail(dauError(loiOf(e))), true);
          });
        return;
      }

      case 'dauSpeed':
        if (xemDao) {
          xemDao.speed = xemDao.speed === 1 ? 2 : xemDao.speed === 2 ? 4 : 1;
          play('tap');
          hud.setXemDao(xemDao);
          return;
        }
        if (!pvp?.xem) return;
        pvp.xem.speed = pvp.xem.speed === 1 ? 2 : pvp.xem.speed === 2 ? 4 : 1;
        play('tap');
        showPvpBar();
        return;

      case 'dauGoogle':
      case 'dauGoogleIn': {
        const view = hud.dauView();
        if (!view) return;
        play('tap');
        void dauBusy(view, 'google', () => diGoogle(a.kind === 'dauGoogleIn'));
        return;
      }

      case 'dauSave': {
        const view = hud.dauView();
        if (!view) return;
        play('tap');
        void dauBusy(view, 'save', () => luuLenMay({ de: a.de }));
        return;
      }

      case 'dauLoad': {
        // Tải bản lưu trên mây về máy này (đã bấm hai lần ở bảng): thay bản lưu đang có.
        const view = hud.dauView();
        if (!view || pvp) return;
        play('tap');
        void dauBusy(view, 'load', async () => {
          await taiTuMay();
          view.that.ten = state.dauThanh?.ten ?? '';
        });
        return;
      }

      // Bảng Cài đặt, mục Tài khoản Google (người chơi ngay từ màn hình vào game gắn Google ở đây).
      case 'mayGoogle':
      case 'mayGoogleIn':
        play('tap');
        void diGoogle(a.kind === 'mayGoogleIn').catch(mayLoi);
        return;

      case 'maySave':
        play('tap');
        void luuLenMay({ de: a.de }).catch(mayLoi);
        return;

      case 'mayLoad':
        if (pvp) return;
        play('tap');
        void taiTuMay().catch(mayLoi);
        return;

      case 'mayOut':
        // Đăng xuất Google ở máy này: bản lưu ở máy và trên mây vẫn còn; Đấu thành ở máy này về lại lúc chưa tham gia.
        if (pvp) return;
        play('tap');
        void mang()
          .then(async (m) => {
            await m.dangXuat();
            tk.may = undefined;
            tk.lech = false;
            tk.loiGoogle = null;
            tk.hoiLuc = 0;
            hud.toast(vi.dauThanh.googleOutDone);
            refreshUi();
            veTaiKhoan();
          })
          .catch(mayLoi);
        return;

      case 'dauJoin': {
        const view = hud.dauView();
        if (!view) return;
        const ten = kiemTen(a.ten);
        if ('loi' in ten) {
          view.that.loi = { ma: 'ten', chiTiet: ten.loi };
          play('error');
          refreshDau();
          return;
        }
        play('tap');
        void dauBusy(view, 'join', async () => {
          const m = await mang();
          await m.thamGia(ten.ten, encodeSnapshot(makeSnapshot(state)));
          snapAt = Date.now();
          const t = await m.toi();
          const uid = uidMay();
          if (!uid) throw { ma: 'dangNhap' };
          state.dauThanh = newDauThanh(uid, t.toi, t.biDanh, t.daDanh);
          view.that.lich = lichOf(t.biDanh, t.daDanh);
          view.that.ten = t.toi.ten;
          play('claim');
          hud.toast(vi.dauThanh.joined(t.toi.ten));
          commit();
          // Vừa tham gia: hỏi luôn máy chủ có bật Google không, để khối Tài khoản hiện nút Gắn Google.
          void hoiTaiKhoan(true);
        });
        return;
      }

      case 'dauFind': {
        const view = hud.dauView();
        if (!view) return;
        play('tap');
        void dauBusy(view, 'find', async () => {
          const m = await mang();
          const r = await m.tim(view.that.bo);
          const foe = foeOf(r.doiThu);
          if (!foe) throw { ma: 'mayChu' };
          if (!foe.may && !view.that.bo.includes(foe.id)) view.that.bo.push(foe.id);
          view.that.foe = foe;
          view.step = 'target';
        });
        return;
      }

      case 'dauThat': {
        const view = hud.dauView();
        const foe = view?.that.foe;
        if (!view || !foe) return;
        const why = canPractice(state) ?? validateArmy(state, a.army);
        if (why) {
          play('error');
          hud.toast(vi.dauThanh.reasons[why], true);
          return;
        }
        void dauBusy(view, 'attack', async () => {
          const m = await mang();
          // Gửi kèm bản chụp mới: máy chủ dựng quân đánh theo quân đang có lúc này.
          const r = await m.danh(foe.id, a.army, a.side, encodeSnapshot(makeSnapshot(state)));
          snapAt = Date.now();
          const snap = decodeSnapshot(r.banChup);
          if (!snap || !state.dauThanh || pvp) throw { ma: 'mayChu' };
          state.dauThanh.dangDanh = { tran: r.tran, bam: [] };
          if (!foe.may) state.dauThanh.khienDen = null;
          commit();
          enterPvp(beginPvp(snap, r.quan), foeName(foe), a.side, { tran: r.tran, bot: foe.may, sending: false });
        });
        return;
      }

      case 'dauRetry':
        play('tap');
        void sendReal();
        return;

      case 'dauLeave': {
        const view = hud.dauView();
        if (!view) return;
        play('tap');
        void dauBusy(view, 'leave', async () => {
          const m = await mang();
          await m.roi();
          delete state.dauThanh;
          view.that.foe = null;
          view.that.lich = [];
          hud.toast(vi.dauThanh.left);
          commit();
        });
        return;
      }

      case 'dauReload':
        location.reload();
        return;

      case 'dauAttackedOk':
        hud.closeDauAttacked();
        play('tap');
        return;

      case 'dauOpened':
        void dongBo({ snap: false, quiet: true });
        void hoiTaiKhoan();
        return;

      case 'leaveField':
      case 'fieldToMap':
        leaveBattlefield(state);
        hud.closeStageResult();
        play('tap');
        commit();
        if (a.kind === 'fieldToMap') hud.showCampaign(state);
        return;
    }
  }

  // ---------- Khởi động và vòng lặp ----------

  /** Bản lưu vừa nâng từ kinh đô nhỏ: báo một lần kinh đô đã dựng lại và phần của được hoàn. */
  const showRelaid = () => {
    if (!state.relaid) return;
    const refund = (Object.entries(state.relaid.refund) as [ResourceId, number][])
      .filter(([, n]) => n > 0)
      .map(([r, n]) => `${fmt(n)} ${vi.resources[r].icon}`)
      .join(', ');
    const text = state.relaid.trai ? vi.ui.relaidTrai(refund) : state.relaid.dien ? vi.ui.relaidDien(refund) : vi.ui.relaid(refund);
    delete state.relaid;
    hud.toast(text);
  };

  // Dựng cảnh theo bản lưu cho kinh đô hiện sau màn hình vào game. Luật chơi chưa chạy cho tới lúc vào game.
  world.sync(state);
  refreshUi();
  const drift = new TitleDrift(world.view);
  drift.start();
  // Người chơi tự kéo camera lúc đang lướt về thì thôi lướt.
  const userMove = world.view.onUserMove;
  world.view.onUserMove = () => {
    userMove?.();
    drift.done = true;
  };

  let entered = false;
  /** Bấm Chơi tiếp (hay Bắt đầu): thời gian nằm ở màn hình vào game tính như lúc vắng mặt, rồi báo thu hoạch như cũ. */
  const enter = () => {
    if (entered) return;
    entered = true;
    unlockAudio();
    play('vaoGame');
    manVao.close();
    drift.release();
    // Phúc lành tỉnh đã hết mùa thì không tính cho lúc vắng.
    capNhatMua(state, Date.now());
    const offline = applyOffline(state, Date.now());
    showRelaid();
    showHint();
    commit();
    watchXay(true);
    showOfflineIfLong(offline.ms, offline.gained, offline.built, offline.da, offline.chua);
    if (state.raid.lastResult) hud.showRaidResult(state, state.raid.lastResult);
    preloadThumbs();
    preloadMon();
    // Đã tham gia Đấu thành: hỏi máy chủ các trận bị đánh lúc vắng, tải bản chụp; đã gắn Google: lưu game lên mây.
    // Rồi mười phút một lần.
    void dinhKy();
    setInterval(() => {
      if (document.visibilityState === 'visible') void dinhKy();
    }, SNAP_MS);
  };

  /** Vào trận Đấu thành (đánh thử hay đánh thật): cảnh đổi sang kinh đô bị đánh, camera lướt tới phía tràn vào. */
  const enterPvp = (run: PvpRun, name: string, side: 'bac' | 'tay', real?: DauReal, xem?: DauXem) => {
    const t = world.view.target;
    // Xem lại lần nữa (vừa rời trận xem lại trước): giữ chỗ camera của kinh đô, không lấy chỗ đang nhìn kinh đô kia.
    pvp = { run, name, cam: xemCam ?? { x: t.x, z: t.z, zoom: world.view.zoom }, doneAt: 0, shown: false, real, xem };
    xemCam = null;
    if (mode.kind !== 'view') exitMode();
    select(null);
    hud.closeCampaign();
    world.resetAll();
    world.sync(run.def);
    world.lookAtEdge(side);
    showPvpBar();
    play('claim');
    navigator.vibrate?.(40);
  };

  /** Thanh trận Đấu thành theo trận đang chạy (xem lại thì kèm tên hai bên và tốc độ xem). */
  const showPvpBar = () => {
    if (!pvp) return;
    const x = pvp.xem;
    hud.setPvp({ battle: pvp.run.battle, def: pvp.run.def, name: pvp.name, ...(x ? { xem: { ...replayNames(x.tran, x.vai), speed: x.speed } } : {}) });
  };
  /** Chỗ camera ở kinh đô của mình, giữ qua lúc đổi từ trận xem lại này sang lần xem lại kế. */
  let xemCam: { x: number; z: number; zoom: number } | null = null;

  /**
   * Về kinh đô sau trận Đấu thành: vẽ lại kinh đô của mình, camera về chỗ cũ. Đánh thử thì quân, của không đổi; đánh
   * thật thì kết quả máy chủ đã áp (chưa gửi được thì lần đồng bộ sau gửi lại).
   */
  const leavePvp = (again = false) => {
    if (!pvp) return;
    const cam = pvp.cam;
    pvp = null;
    if (again) {
      // Sắp vào ngay trận xem lại kế: chỉ dọn trận cũ, chưa vẽ lại kinh đô của mình.
      xemCam = cam;
      hud.setPvp(null);
      hud.closeDauResult();
      world.updateBattle(null, 0);
      return;
    }
    hud.setPvp(null);
    hud.closeDauResult();
    world.updateBattle(null, 0);
    world.resetAll();
    world.sync(state);
    world.view.target.set(cam.x, 0, cam.z);
    world.view.zoom = cam.zoom;
    world.view.apply();
    refreshUi();
    showAttacked();
  };

  /** Trận Đấu thành xong thì hiện bảng kết quả (sao, phần trăm phá, quân ngã, của cướp được nếu đánh thật). */
  const watchPvp = (now: number) => {
    if (!pvp || !pvp.run.done || pvp.shown) return;
    if (!pvp.doneAt) {
      pvp.doneAt = now + 900;
      stopRally();
      const real = pvp.real;
      if (real) {
        // Trận thật: ghi các lần bấm vào bản lưu (mất mạng thì lần sau gửi lại), gửi ngay cho máy chủ đánh lại.
        if (state.dauThanh?.dangDanh?.tran === real.tran) state.dauThanh.dangDanh.bam = pvp.run.inputs.map((i) => ({ ...i }));
        save();
        void sendReal();
      } else if (!pvp.xem) play(scorePvp(pvp.run.def).stars ? 'upgrade' : 'error');
    }
    if (now < pvp.doneAt) return;
    pvp.shown = true;
    if (pvp.xem) return hud.showDauResult(dauReplayResultHtml(pvp.xem.tran, pvp.xem.vai));
    if (pvp.real) return showReal();
    const score = scorePvp(pvp.run.def);
    hud.showDauResult(dauResultHtml(score, pvp.run.battle.lost, lootPvp(pvp.run.snap, score, dienLevel(state))));
  };

  /** Theo dõi giai đoạn giặc để phát âm thanh, hiện cảnh báo và bảng kết quả đúng lúc. */
  let shownPhase = state.raid.phase;
  const watchRaid = () => {
    const phase = state.raid.phase;
    world.setRaidWarning(phase === 'warning' ? state.raid.side : null);
    if (phase === shownPhase) return;
    refreshFloodPreview();
    if (phase === 'warning') {
      play('claim');
      navigator.vibrate?.([60, 80, 60]);
    }
    if (phase === 'battle') play('claim');
    if (phase === 'idle' && shownPhase === 'battle') stopRally();
    if (phase === 'idle' && shownPhase === 'battle' && state.raid.lastResult) {
      play(state.raid.lastResult.won ? 'upgrade' : 'error');
      commit();
      hud.showRaidResult(state, state.raid.lastResult);
    }
    shownPhase = phase;
  };

  /**
   * Sang bãi chiến khi xuất quân, về kinh đô khi xem xong kết quả, hiện bảng kết quả đúng một lần.
   * Bảng kết quả hiện trễ một chút để kịp thấy đòn cuối; trận cuối chương chờ lâu hơn để xem cảnh kết chương
   * (Gióng bay về trời, núi Tản Viên dâng cao, Rùa Vàng nổi lên dưới chân An Dương Vương hay ở biển Mộ Dạ).
   */
  let shownStage: StageResult | null = null;
  let resultAt = 0;
  const watchCampaign = () => {
    const battle = state.campaign.battle;
    if (battle && !world.inField) {
      if (mode.kind !== 'view') exitMode();
      select(null);
      hud.closeCampaign();
      const don = battle.camp !== undefined ? campTier(battle.camp) : null;
      world.showField(don ? CAMPS[don].terrain : STAGES[battle.wave - 1].terrain, battle.bai ?? null);
    } else if (!battle && world.inField && !world.inDa && !world.inLoi && !xemDao && !giac) {
      world.showField(null);
      hud.closeStageResult();
    }
    const r = state.campaign.lastResult;
    const now = performance.now();
    if (!r) {
      shownStage = null;
      resultAt = 0;
      return;
    }
    if (r === shownStage) return;
    if (!resultAt) {
      stopRally();
      resultAt = now + (battle?.ascend || battle?.sonWin || battle?.advWin || battle?.seaWin || battle?.hatWin ? 3500 : 700);
      play(r.outcome === 'win' ? 'upgrade' : 'error');
      commit();
    }
    if (now < resultAt) return;
    shownStage = r;
    resultAt = 0;
    hud.showStageResult(r);
  };

  /** Kể đoạn truyện đến lúc, khi không đang đánh và không có hộp thoại nào khác đang mở. */
  const watchStory = () => {
    if (hud.storyOpen || hud.modalOpen || state.campaign.battle || state.raid.phase === 'battle' || pvp) return;
    const id = pendingStory(state);
    if (!id) return;
    if (mode.kind !== 'view') exitMode();
    select(null);
    hud.closeCampaign();
    play('claim');
    hud.showStory(id);
  };

  /**
   * Tính năng lớn vừa mở: Lạc hầu chỉ tay từng bước (`huongDan.ts`). Truyện đi trước; không chỉ khi đang đánh, có
   * hộp thoại, đang đặt công trình hay đã tắt ở Cài đặt.
   */
  const watchHuongDan = () => {
    initHuongDan(state);
    if (!entered || chiTay.dangChi || !huongDanBat()) return;
    if (hud.storyOpen || hud.modalOpen || state.campaign.battle || state.raid.phase === 'battle' || pvp || mode.kind !== 'view') return;
    if (pendingStory(state)) return;
    const id = nextHuongDan(state);
    if (!id) return;
    // Đánh dấu ngay lúc bắt đầu: bỏ qua giữa chừng hay tải lại trang thì không chỉ lại (xem lại ở Sổ hướng dẫn).
    markHuongDan(state, id);
    save();
    moHuongDan(id);
  };

  /** Chỉ tay mục `id` từ bước đầu: đóng bảng, ô đang mở cho dock trống. */
  const moHuongDan = (id: HuongDanId) => {
    if (mode.kind !== 'view') exitMode();
    select(null);
    hud.closeCampaign();
    hud.closeSheet();
    chiTay.start(id);
  };

  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('resize', () => world.resize());
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (hud.campaignOpen) hud.closeCampaign();
    else if (mode.kind === 'view') select(null);
    else exitMode();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') save();
    // Quay lại sau lâu: hỏi máy chủ ngay (lần tải bản chụp vẫn mười phút một lần).
    else if (entered && Date.now() - snapAt >= SNAP_MS) void dongBo();
  });
  window.addEventListener('pagehide', save);

  let prev = performance.now();
  let lastUi = 0;
  let lastCayKey = '';
  /** Tết đang mở (lần xét trước): mở, đóng thì vẽ lại cảnh Tết và việc người bếp. */
  let lastTet = false;
  let lastKnown = state.benKia.known.length;
  let lastSave = prev;
  const lag = new DoLag();
  const nhipKhung = new NhipKhung();
  /** Cầm dọc: lớp nhắc xoay ngang (`xoayNgang.ts`) phủ kín màn hình. */
  const camDoc = matchMedia('(orientation: portrait)');
  /** Hệ số thời gian chơi (`window.__debug.tocDo`): đo lag ở máy vẽ chậm cho trận trôi chậm lại để kịp đo. */
  let tocDo = 1;
  const frame = (now: number) => {
    // Máy đỡ nóng: chạy theo cài đặt Khung hình, màn hình vào game 30 khung; giao diện che kín cảnh thì không vẽ cảnh,
    // vòng lặp chạy thưa (`nhipKhung.ts`). Khung bỏ qua không tính gì, `dt` khung sau gồm cả quãng ấy.
    const che = camDoc.matches || hud.cheKin;
    if (!nhipKhung.chay(now, che ? KHUNG_CHE : entered ? khung : KHUNG_MAN_VAO)) {
      requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min((now - prev) / 1000, 0.1);
    prev = now;
    drift.update(dt);
    if (!entered) {
      // Đang ở màn hình vào game: chỉ vẽ cảnh, không cho thời gian trôi trong game.
      world.update(dt, !che);
      requestAnimationFrame(frame);
      return;
    }
    lag.dau(now);

    const wall = Date.now();
    const gap = wall - state.lastSeen;
    if (gap > GAP_AS_OFFLINE_MS) {
      capNhatMua(state, wall);
      const off = applyOffline(state, wall);
      showOfflineIfLong(off.ms, off.gained, off.built, off.da, off.chua);
      commit();
      watchXay(true);
    } else {
      // Đang Đấu thành, xem lại trận đảo, xem map dã ngoại: kinh tế vẫn chạy, đồng hồ giặc đứng lại.
      tick(state, gap * tocDo, !!pvp || !!xemDao || !!giac || !!daB || !!loi);
      lag.troi(gap * tocDo);
      // Đội ở dã ngoại mà không xem map: treo máy (lúc tắt game thì `applyOffline` tính).
      if (!daB) tichTreo(state, gap * tocDo);
      state.lastSeen = wall;
    }
    // Xem lại trận đảo: chạy theo khung hình ở tốc độ xem, trọn bước như lúc trận tự đánh.
    if (xemDao && !xemDao.battle.outcome) {
      xemDao.du += dt * xemDao.speed;
      while (xemDao.du >= BATTLE_STEP && !stepField(xemDao.battle, BATTLE_STEP)) xemDao.du -= BATTLE_STEP;
    }
    // Trận Đấu thành chạy theo khung hình (đã chặn 0,1 giây), chỉ trọn bước; ẩn tab thì trận dừng.
    if (pvp) stepPvp(pvp.run, dt * 1000 * (pvp.xem?.speed ?? 1) * tocDo);
    // Trận giặc chung: cũng chỉ trọn bước, như Đấu thành.
    if (giac) stepGiac(giac.run, dt * 1000 * tocDo);

    if (marching && now >= marching.at) {
      // Hành quân xong: sang bãi chiến đánh đồn.
      const m = marching;
      marching = null;
      world.stopMarch();
      const r = startCamp(state, m.plot, m.army, m.rows, m.nu);
      if (!r.ok) fail(r.reason);
      commit();
    }
    lag.cat('luat');
    world.updateFlood(scene());
    world.updateBattle(pvp ? pvp.run.battle : state.raid.battle, dt);
    watchCampaign();
    world.updateField(xemDao?.battle ?? giac?.run.battle ?? state.campaign.battle, dt);
    stepDaNgoai(dt);
    world.updateDa(daB, dt);
    loi?.update(dt * tocDo);
    world.update(dt, !che);
    lag.cat('canh');
    hud.xayLabels.update(state, (x, z, lift) => (world.inField ? null : world.screenAt(x, z, lift)));
    hud.updateVong(state, (x, z, lift) => (world.inField || pvp ? null : world.screenAt(x, z, lift)));
    // Dân trò chuyện: im khi không xem kinh đô (bãi chiến, Đấu thành, đang đánh, thu nhỏ quá, giao diện che kín).
    hud.updateLoiDan(state, world, dt, che || world.inField || !!pvp || state.raid.phase === 'battle' || world.view.zoom < LOI_DAN_ZOOM);
    watchRaid();
    watchPvp(now);
    watchGiac(now);
    lag.cat('khac');
    if (now - lastUi > 250) {
      lastUi = now;
      // Trong trận, công trình có thể bị phá bất cứ lúc nào: vẽ lại cảnh theo state (Đấu thành: kinh đô bị đánh).
      if (state.raid.phase === 'battle' || pvp) world.sync(scene());
      // Cây dại, tảng đá mọc theo đồng hồ chơi: mọc thêm thì vẽ (trang trí ô trống né chỗ ấy) và gợi ý lần đầu.
      const cayKey = `${state.cayDa.seq}:${state.cayDa.list.length}`;
      if (cayKey !== lastCayKey) {
        lastCayKey = cayKey;
        world.sync(scene());
        showCayDaHint();
      }
      // Tết mở, đóng: cảnh Tết trước Điện và việc của người bếp (đội mâm bánh lên Điện) đổi ngay, không chờ thao tác sau.
      if (tetOpen(state) !== lastTet) {
        lastTet = !lastTet;
        world.sync(scene());
      }
      // Trinh sát về tới nơi: đất bên kia hiện ra thêm.
      if (state.benKia.known.length !== lastKnown) {
        if (state.benKia.known.length > lastKnown && !state.benKia.scouts.length) hud.toast(vi.benKia.scoutBack);
        lastKnown = state.benKia.known.length;
        world.sync(scene());
      }
      watchXay();
      if (entered) watchLoiTuan();
      if (entered) watchVnMua(wall);
      // Thuyền chiến đi chuyến mới, tới đảo, về bến ngay trong `tick`: vẽ theo.
      world.syncDao(state);
      refreshUi();
      watchStory();
      watchHuongDan();
      prewarm();
      luuSau();
      lag.cat('nhip');
    }
    if (now - lastSave > AUTOSAVE_MS) {
      lastSave = now;
      save();
    }
    lag.xong(che ? KHONG_VE : world.renderer.info.render);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  // Chờ máy chủ trả lời về tài khoản (hỏi từ lúc mở trang, song song với dựng cảnh) rồi mới mở màn hình vào game, để
  // khối tài khoản không hiện ra muộn làm xô nút dưới ngón tay. Quá 1,2 giây thì thôi chờ, khối ấy hiện ra sau.
  const hoiDau = hoiSom ? hoiTaiKhoan(true, hoiSom) : Promise.resolve();
  await Promise.race([hoiDau, new Promise((done) => setTimeout(done, 1200))]);
  manVao.ready(tomTat(state, Date.now()));
  veManVao();
  if (googleVe) void hoiDau.then(() => sauGoogle(googleVe));

  // Cho phép kiểm thử tự động đọc trạng thái và tìm vị trí ô trên màn hình.
  (window as unknown as { __debug?: object }).__debug = {
    state: () => state,
    /** Bật, tắt khung đồng thau ngay (không lưu; ui/khungDong.ts): để chụp so lúc không khung. */
    khung: (bat: boolean) => apKhung(hudRoot, bat),
    /** Chạy chỉ tay mục `id` ngay (để chụp thử). */
    huongDan: (id: HuongDanId) => moHuongDan(id),
    /** Bấm qua màn hình vào game, như người chơi bấm Chơi tiếp. */
    enter: () => enter(),
    /** Hiện bảng chào lúc vào lại game với phần thưởng dã ngoại `da` (để chụp thử). */
    offline: (ms: number, da?: DaThuong) => hud.showOffline(ms, { gao: 0, voOc: 0, datDa: 0, sat: 0, go: 0 }, 0, da, state.daNgoai.cap),
    tileToScreen: (x: number, z: number) => world.tileToScreen(x, z),
    /** Các công trình dưới chỗ chạm (cái nhìn thấy trước đứng đầu) và công trình đang chọn: thử chạm lại chọn nhà bị che. */
    pickIds: (x: number, y: number) => world.pickBuildingIds(x, y),
    /** Người ở công trình `bId` nói ngay câu `id` (`nong:1`, `dem:0`; không ghi thì chọn như thường), hai câu cùng hiện, đứng lâu: chụp thử lời dân. */
    loiDan: (bId?: number, id?: string) => hud.loiDan.ep(state, world, bId, id),
    /** Cuộc trò chuyện sau của dân bắt đầu ngay khung tới, theo đúng nhịp, cách chọn người như lúc chơi. */
    loiDanNgay: () => hud.loiDan.choNgay(),
    /** Dân đang thấy trong khung nhìn (lời dân), kèm điểm trên đầu và có bị công trình che không. */
    danThay: () => world.danThay().map((d) => ({ ...d, p: world.danDiem(d.ref), khuat: world.danKhuat(d.ref) })),
    selected: () => (mode.kind === 'view' ? mode.selected : null),
    renderInfo: () => ({ ...world.renderer.info.render }),
    /** Dân gánh hàng: công trình nào có tuyến, ai đang đi, ở ô nào (ganhHang.ts). */
    ganh: () => world.ganhInfo(),
    rotate: (dir: 1 | -1) => world.rotateView(dir),
    camera: (x: number, z: number, zoom: number) => {
      // Đặt camera tay thì thôi lướt về chỗ cũ (máy chụp chạy chậm, lướt chưa xong sẽ kéo camera đi mất).
      drift.done = true;
      // Thôi cả lướt tới công trình vừa chọn (`focusOn`), không thì camera trôi khỏi chỗ vừa đặt.
      world.view.onUserMove?.();
      world.view.target.set(x - HALF, 0, z - HALF);
      world.view.zoom = zoom;
      world.view.apply();
    },
    /** Như `camera` nhưng bỏ giới hạn tâm nhìn (chụp thử cảnh ngoài lưới: núi, thác); tải lại trang thì về như cũ. */
    nhinXa: (x: number, z: number, zoom: number) => {
      world.view.bounds = { min: -200, max: 200 };
      (window as unknown as { __debug: { camera: (x: number, z: number, zoom: number) => void } }).__debug.camera(x, z, zoom);
    },
    resync: () => {
      world.resetAll();
      world.sync(scene());
    },
    /**
     * Đấu thành: đánh thử kinh đô `target` (0 là kinh đô của mình, số khác là kinh đô máy Điện ấy) với quân đang có
     * (vừa số chỗ một trận), để chụp thử. `secs`: cho trận chạy trước chừng ấy giây.
     */
    dauThanh: (target = dienLevel(state), side: 'bac' | 'tay' = 'bac', secs = 0) => {
      handle({ kind: 'dauThanh', target, side, army: fitArmy({ ...state.troops }, fieldCap(state)) });
      if (pvp && secs > 0) stepPvp(pvp.run, secs * 1000);
      return !!pvp;
    },
    /** Mở bảng Đấu thành ở bước chọn kinh đô (`army`: bước chọn quân), để chụp thử. */
    dauPanel: (army = false) => {
      const view = hud.showDau(state, army ? 'army' : 'target');
      // Như bấm chip Đấu thành: hỏi máy chủ hồ sơ, trận gần đây, tài khoản.
      if (view.mode === 'that') handle({ kind: 'dauOpened' });
      return view;
    },
    /** Đấu thành: cho trận đang đánh chạy hết (bảng kết quả hiện ngay sau đó). */
    dauFinish: () => {
      if (pvp) stepPvp(pvp.run, 400_000);
    },
    /** Trận Đấu thành đang đánh (để chụp thử quay camera về quân). */
    dauBattle: () => pvp?.run.battle ?? null,
    /** Đấu thật: hỏi máy chủ ngay (trận bị đánh, trận đánh dở, tải bản chụp). */
    dauSync: () => {
      snapAt = 0;
      return dongBo();
    },
    advance: (ms: number) => {
      tick(state, ms);
      commit();
    },
    /** Cho mọi tốp thợ xong hết việc đang làm (chụp thử cảnh đã xây xong). */
    xongHet: () => {
      advanceXay(state, 1e13);
      commit();
    },
    place: (type: BuildingType, x: number, z: number, rot = 0) => {
      const r = place(state, type, x, z, rot);
      commit();
      return r;
    },
    /** Chỉ chạy cảnh quân hành quân qua cầu tới đồn ở khoảnh `plot` (không vào trận), để chụp thử. */
    marchPreview: (plot: number, army: Record<UnitType, number>, secs = 8) => world.startMarch(state, plot, army, secs),
    /** Điều quân đánh đồn ở khoảnh `plot` ngay (bỏ qua cảnh hành quân), để chụp thử bãi chiến bờ bên kia. */
    camp: (plot: number) => {
      const r = startCamp(state, plot, { ...state.troops }, state.campaign.rows);
      commit();
      return r;
    },
    /** Mở bảng công trình `id` như khi chạm vào nó (chụp thử bảng của công trình bị công trình khác che). */
    select: (id: number | null) => select(id),
    /** Mở bảng công trình đầy đủ (như bấm nút ℹ️ của vòng nút). */
    info: (id: number) => {
      select(id);
      handle({ kind: 'openInfo', id });
    },
    /** Chọn công trình trong bảng Xây dựng như bấm nút Xây (đặt, trải, đắp tường). */
    build: (type: BuildingType) => handle({ kind: 'chooseBuild', type }),
    /** Mở bảng tướng (trang bị, chỉ số, kho đồ) của tướng `hero`, như bấm nút Trang bị. */
    tuong: (hero?: HeroKind) => handle({ kind: 'openTuong', hero }),
    /** Mở bảng Bản đồ Việt Nam như bấm nút Việt Nam; có `tinh` thì xem tỉnh ấy, có `k` thì phóng tới tỉnh ấy. */
    vietNam: (tinh?: string, k?: number) => {
      hud.showCampaign(state, 'vietNam');
      if (tinh) hud.xemTinh(state, tinh);
      if (tinh && k) setTimeout(() => hud.banDoVN.phongToi(tinh, k), 300);
    },
    /** Giả máy chủ tỉnh trả bảng `bang` (chụp thử phần góp, bảng thi đua khi máy này không có máy chủ). */
    vnMay: (bang: BangTinh) => {
      Object.assign(hud.vnMay, { co: true, bang, loi: null, dangTai: false });
      if (bang.toi) theoMay(state, bang.toi);
      hud.refreshCampaign(state);
    },
    /** Bảng tỉnh quy về (`ids`) hay bảng hết mùa (`mua`: kết quả mẫu) như khi máy chủ báo, để chụp thử. */
    vnThe: (ids: string[] | null, mua?: { tinh: string; hang: number | null; pct: number; huan: number; mon: number }) => {
      if (ids) hud.showVnThe(quyVeHtml(ids));
      if (mua) hud.showVnThe(ketMuaHtml({ mua: muaCua(Date.now()), ...mua }));
    },
    /** Đạo giặc tuần này (để cảnh chụp giả bảng tỉnh có giặc). */
    giacNay: () => {
      const tuan = tuanCua(Date.now());
      return { tuan, ...daoTuan(tuan) };
    },
    /** Đánh thử giặc chung ở tỉnh `tinh` không qua máy chủ (chụp thử thanh trận; trận xong không gửi gì). */
    giacThu: (tinh = '12', nhom: NhomGiac = 'bac') => {
      const snap = decodeSnapshot(encodeSnapshot(makeSnapshot(state)))!;
      const setup = setupGiac(snap, { army: fitArmy(state.troops, fieldCap(state)), rows: { ...state.campaign.rows } }, nhom, 1);
      hud.closeCampaign();
      giac = { run: beginGiac(setup), tran: 'thu', tinh, he: 1.5, ta: tinh, doneAt: 0, shown: true };
      world.showField(NEN_GIAC[nhom], setup.bai ?? null);
      hud.setGiac({ battle: giac.run.battle, tinh, he: 1.5 });
    },
    /** Đánh thử Trừ yêu không qua máy chủ (chụp thử thanh trận; trận xong không gửi gì); `giay` giây đã đánh trước. */
    yeuThu: (loai: YeuId = 'chanTinh', giay = 0, mau = 0) => {
      const snap = decodeSnapshot(encodeSnapshot(makeSnapshot(state)))!;
      const setup = setupYeu(snap, { army: fitArmy(state.troops, fieldCap(state)), rows: { ...state.campaign.rows } }, loai, 1);
      hud.closeCampaign();
      const ta = state.vietNam?.tinh ?? '12';
      // `giay`: cho trận chạy trước chừng ấy giây (chụp thử giữa trận ở máy vẽ chậm).
      const run = beginGiac(setup);
      // `mau`: hạ máu yêu quái còn chừng ấy phần ngay đầu trận (chụp thử chiêu mở ở pha sau).
      if (mau) {
        stepGiac(run, 50);
        const y = yeuOf(run.battle);
        if (y) y.hp = y.maxHp * mau;
      }
      stepGiac(run, giay * 1000);
      giac = { run, tran: 'thu', tinh: ta, he: 1.5, ta, doneAt: 0, shown: true, yeu: loai };
      world.showField(YEU_DEF[loai].nen, setup.bai ?? null);
      hud.setGiac({ battle: giac.run.battle, tinh: ta, he: 1.5, yeu: loai });
    },
    /** Bảng kết quả trận Trừ yêu mẫu (chụp thử). */
    yeuKq: (diet = false) =>
      hud.showDauResult(yeuKetQuaHtml('chanTinh', 0.74, { giao: 2, voi: 1 }, { sat: 111, diem: 111, tinh: '12', con: diet ? 0 : 41_250, diet }, 1.5, false)),
    /** Bảng kết quả trận giặc chung mẫu (chụp thử). */
    giacKq: (giup = false) =>
      hud.showDauResult(
        giacKetQuaHtml(giup ? '08' : '12', 0.82, { giao: 3, cung: 1 }, { sat: 123, diemTa: giup ? 61 : 123, diemGiup: giup ? 62 : 0, con: 2877, diet: false }, 1.5, '12'),
      ),
    /** Mở bảng Đất bên kia sông của khoảnh bên kia `id`, như khi chạm vào đất ấy. */
    benKia: (id: number) => {
      select(null);
      world.setFarSelection(id);
      hud.showBenKia(state, id);
    },
    /** Các khoảnh rừng phát được; `khoanh(id)` mở bảng Khoảnh rừng như khi chạm vào khoảnh ấy. */
    openable: () => openable(state),
    khoanh: (id: number) => {
      select(null);
      world.setChunkSelection(id);
      hud.showKhoanh(state, id);
    },
    /**
     * Xuất toàn quân đánh màn `n` cùng tướng `hero` (phó bản chương 2; bỏ trống thì tướng chọn sẵn) và phó tướng `nu`
     * (chương 5), rồi `skill(k)` để bấm kỹ năng: chụp thử trận ngoài bãi.
     */
    march: (n: number, challenge = false, hero?: HeroKind, nu?: NuTuongId | null) => {
      // Thử thách Hai binh chủng: chỉ mang hai binh chủng được chỉ định.
      const army = { ...state.troops };
      for (const k of UNIT_TYPES) if (!unitAllowed(n, challenge, k)) army[k] = 0;
      const r = startStage(state, n, army, state.campaign.rows, challenge, hero, nu);
      commit();
      return r;
    },
    /** Mở bảng quần đảo `id` như khi chạm vào đảo. */
    quanDao: (id: QuanDaoId) => hud.showQuanDao(state, id),
    /**
     * Ra map dã ngoại `map`, đội đứng ở mép khu `khu` (−1 là trại), cấp chung `cap` (bỏ trống thì cấp đầu của khu):
     * chụp thử map. Trả trận để đọc.
     */
    daNgoai: (map: DaMapId = 1, khu = 0, cap?: number) => {
      const d = state.daNgoai;
      d.cap = cap ?? DA_MAP[map].cap[0] + Math.max(0, khu) * 2;
      d.exp = Math.round(canLen(d.cap) * 0.4);
      d.xa = Math.max(d.xa, map);
      d.map = map;
      const bc = boCuc(map);
      const k = khu >= 0 ? bc.khu[khu] : null;
      d.cho = k ? { x: k.x + (bc.trai.x - k.x) * (k.r * 0.5) / Math.hypot(bc.trai.x - k.x, bc.trai.z - k.z), z: k.z + (bc.trai.z - k.z) * (k.r * 0.5) / Math.hypot(bc.trai.x - k.x, bc.trai.z - k.z) } : null;
      moDa();
      return daB;
    },
    /**
     * Lên lôi đài đánh tầng `tang` (coi như đã qua các tầng trước), bật Tự đánh nếu `tuDanh`: chụp thử sân chầu. Trả
     * trận để đọc.
     */
    /** Ảnh đại diện lôi đài của một nhân vật (data URL), vẽ ngay: để chụp kiểm khung quanh đầu. */
    loiAnh: (kind: LoiKind) => veBanNguoi(world.renderer, laLoiTuong(kind) ? taoChau(kind) : taoNguoi(kind)),
    loiDai: (tang = 1, tuDanh = false, kieu?: 1 | 2 | 3) => {
      if (kieu) loiKieu = kieu;
      const l = loiNay(state);
      l.tang = Math.max(l.tang, tang - 1);
      l.tuDanh = tuDanh;
      moLoi(tang, true);
      return loi?.b ?? null;
    },
    /** Coi như đã sang tuần mới: lôi đài làm mới ngay (tầng về 0; tuần trước qua hết 50 tầng thì lên bậc khó). */
    loiTuan: () => {
      const l = loiNay(state);
      l.tuan = (l.tuan ?? 0) - 1;
      watchLoiTuan();
      return { tang: l.tang, bac: l.bac ?? 0 };
    },
    /** Lên đài tầng `tang` như bấm nút Lên đài: đứng ở bước xếp đội trên sân. */
    loiXep: (tang = 1, kieu?: 1 | 2 | 3) => {
      if (kieu) loiKieu = kieu;
      const l = loiNay(state);
      l.tang = Math.max(l.tang, tang - 1);
      moLoi(tang);
      return loi?.b ?? null;
    },
    /** Điểm màn hình của điểm (x, z) trên map dã ngoại đang xem (để kiểm hướng bản đồ nhỏ). */
    daManHinh: (x: number, z: number) => world.daScreenAt(x, z, 0),
    /** Rời map dã ngoại (về xem kinh đô, đội ở lại). */
    daRoi: () => roiDa(false),
    /** Giặc đánh đảo `id` ngay (đánh trọn trận như khi tới giờ), để chụp thử bảng, dòng tin, xem lại trận. */
    daoTran: (id: QuanDaoId) => {
      const t = danhDao(state, id);
      commit();
      return t;
    },
    /** Xem lại trận gần nhất của đảo `id` như bấm nút Xem lại trận. */
    xemDao: (id: QuanDaoId) => handle({ kind: 'xemDao', dao: id }),
    /** Đặt đồng hồ cảnh (giây): thuyền khơi, cá voi, cá heo theo đồng hồ này, để chụp thử thuyền đang ở biển. */
    seaTime: (t: number) => world.seekTime(t),
    /**
     * Ghim giờ trong ngày ở kinh đô để chụp thử: 'ngay', 'chieu', 'dem', 'rang', hay phần của ngày (0 tới 1); `null`
     * thì theo lại đồng hồ chơi.
     */
    gio: (g: Buoi | number | null) => world.setGio(g),
    /** Trời lúc này: trọng số bốn buổi, độ tối, giờ đang ghim, ngày đêm có bật không. */
    troi: () => world.troiInfo(),
    /** Cho cá voi (`whale`) hay đàn cá heo (`dolphins`) nổi lên ngay gần chỗ camera nhìn. */
    seaLife: (kind: 'whale' | 'dolphins') => world.showSeaLife(kind),
    khoNan: () => khoNanTk(),
    /** Số việc nặn sẵn đã giao worker mà chưa xong. */
    nanCon: () => nanConLai(),
    /**
     * Đo lag (`scripts/do-lag.mjs`): `lag(true)` bắt đầu ghi từng khung; `lag()` cho số khung đã ghi; `lag(false)` thôi
     * ghi, trả tóm tắt các khung đã ghi (`tomLag`), luật chơi mỗi giây chơi (`luatMoiGiay`), JS ước mỗi khung ở 60 khung
     * mỗi giây (`uoc60`) cùng số hình, ảnh, chương trình shader trên GPU.
     */
    lag: (bat?: boolean) => {
      if (bat === undefined) return lag.soKhung;
      if (bat) {
        lag.bat();
        return null;
      }
      const info = world.renderer.info;
      const tom = tomLag(lag.tat());
      return { ...tom, luatGiay: luatMoiGiay(tom), uoc60: uoc60(tom), hinh: info.memory.geometries, anh: info.memory.textures, shader: info.programs?.length ?? 0 };
    },
    /** Cho thời gian chơi trôi chậm (hay nhanh) `k` lần mỗi khung; 1 là như thường. */
    tocDo: (k: number) => {
      tocDo = k;
    },
    /** Chỗ camera đang nhìn (ô) và độ phóng. */
    view: () => ({ x: world.view.target.x + HALF, z: world.view.target.z + HALF, zoom: world.view.zoom }),
        skill: (k: SkillId) => {
      const battle = state.campaign.battle ?? state.raid.battle;
      return !!battle && useSkill(battle, k);
    },
  };
}

void start();
