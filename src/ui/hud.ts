// Giao diện HTML đặt đè lên cảnh 3D: thanh tài nguyên, nhiệm vụ, bảng xây dựng, bảng công trình, cài đặt,
// bản đồ phó bản và các nút trong trận.

import { enemiesLeft, alliesLeft, heroSetups, heroSkills, holdProgress, skillReady, wavesArrived, type Battle, type HeroKind } from '../game/battle';
import { advJoined, advLook, inChapter3, ruaVangCame, wallRings } from '../game/coLoa';
import {
  BUILDINGS,
  CA_BIEN_PER_MIN,
  CA_PER_MIN,
  DA_MAP,
  DA_MAP_CUOI,
  DON_DAO,
  THUYEN_CHIEN,
  BUILD_MENU,
  CONG_THANH,
  LAU_NO,
  LAU_NO_FROM_LEVEL,
  PHU_SA_BONUS,
  PHU_SA_TYPES,
  DECOR_TYPES,
  DAU_THANH,
  FIELD,
  RESOURCE_IDS,
  ROAD_TYPES,
  BRIDGE_FLOOD,
  DAC_SAN_BONUS,
  isBridge,
  isDecor,
  isRoad,
  STAGES,
  UNITS,
  UNIT_TYPES,
  U_NO,
  type BuildingType,
  type Chapter,
  type Cost,
  type DaMapId,
  type ResourceId,
  type Resources,
  type GearId,
  type HuanBranch,
  type GiftId,
  type Row,
  type SkillId,
  type NuTuongId,
  type UnitType,
} from '../game/defs';
import { armySpace, canGuard, capOf, doanhCount, guardCap, guardManual, guardPlan, guardTargets, reserve } from '../game/doanhTrai';
import { nuForUnit } from '../game/nuTuong';
import { dauThanhMo, scorePvp } from '../game/dauThanh';
import { nhanTuoiHtml, quyenRiengTuHtml, TRANG_QRT } from './quyenRiengTu';
import { cloudSettingsHtml, dauHtml, dauMapHtml, newDauView, pickTarget, stepDauArmy, type DauTarget, type DauView, type TkHoi } from './dauThanh';
import {
  barracksLevel,
  canAfford,
  canPlaceUNo,
  canTrain,
  homeOf,
  uNoCount,
  uNoLimit,
  uNoRepairCost,
  canUpgrade,
  canRotateType,
  moveCost,
  countOf,
  currentQuest,
  canRaiseBuilding,
  dienLevel,
  findBuilding,
  fishIn,
  fishPerMinute,
  floodSeason,
  foodPerMinute,
  freeDan,
  housing,
  isStarving,
  limitOf,
  usedOf,
  nextFloodLevel,
  raiseCostOf,
  netPerMinute,
  nextFoe,
  outputIn,
  phuSaPreview,
  questDone,
  questProgress,
  repairAllCost,
  repairCost,
  slotsOf,
  storageCap,
  troopCap,
  troopSpace,
  UNLOCK_REASON,
  unlocked,
  upgradeCostOf,
  type Building,
  type GameState,
  type RaidResult,
  type StageResult,
  type StoryId,
} from '../game/game';
import { chapterStages, stageHeroCheck } from '../game/campaign';
import { inChapter4, mergeCost, mergeable, mergedLevel } from '../game/chuong4';
import { CH5_LAST, inChapter5 } from '../game/chuong5';
import { giongAppeared } from '../game/giong';
import { KHOANH_N } from '../game/khoanh';
import { inChapter2 } from '../game/son';
import { floodToleranceOf, groundOf, hasOpenCong } from '../game/terrain';
import { tetOpen, tetStarted, type Banh } from '../game/tet';
import { dichOf, duongGanh } from '../game/vanChuyen';
import type { Resolution } from '../render/world';
import { KHUNG_CHON, type KhungChon } from '../render/nhipKhung';
import { formatClock, formatDuration, formatXay, vi } from '../text/vi';
import { conLai, pendingBuilding, soTho, thoRanh, thoRanhSau, viecOf, xayMs } from '../game/xay';
import { fillThuoc, khiengHtml, linhHtml, nhaThuocHtml } from './nhaThuoc';
import { soThuong } from '../game/nhaThuoc';
import { XayLabels, fillXay, hetThoHtml, jobHtml, jobName, pendingHtml, quizHtml, realMs, thoHtml, type QuizResult } from './xay';
import { armyHtml, defaultPick, huanHtml, mapHtml, nextRow, pickNu, stageHtml, stageResultHtml, stepPick, type ArmyPick, type MapChapter } from './campaign';
import { armsHtml } from './binhKhi';
import { buildingDesc, buildingName, costHtml, esc, fmt, fmtShort, skillIconImg } from './format';
import { endingHtml, isEnding, storyHtml } from './giong';
import { gomRoiHtml, newTuongUi, roiHtml, tuongMo, type AnhTuong, type TuiChe, type TuongTab, type TuongUi } from './trangBi';
import { bangTuongHtml } from './bangTuong';
import { theMacDinh, tuongSan, tuongTheCo, type TruyenId, type TuongThe } from './tuongThe';
import { thanHtml } from './lienKet';
import { monO } from '../game/trangBi';
import { bossCho, canLen, daMo, mapKhoa, type DaThuong } from '../game/daNgoai';
import { tuongDau } from '../game/daNgoaiTran';
import { choTen, daMapHtml, daNgoaiHtml, expPct, khoaTen, miniSvg } from './daNgoai';
import { thuAnh } from './thanThu';
import { loiDaiHtml, loiDaiMapHtml } from './loiDai';
import { loiDaiMo } from '../game/loiDai';
import { BanDoVN, quyVeHtml, tinhCoGiac, vietNamHtml, type VnMay, type VnTab } from './vietNam';
import { phanHa } from '../game/giacChung';
import { phanYeu } from '../game/truYeu';
import type { YeuId } from '../game/defs';
import { vietNamMo } from '../game/vietNam';
import type { ThanThuId } from '../game/defs';
import type { ODo } from '../game/defs';
import { blessingHtml, tetHtml } from './tet';
import { khoanhHtml } from './khoanh';
import { benKiaHtml } from './benKia';
import { battleBac, campHeroCheck, cutOff, dacSanOf, plotAt, villageOutput } from '../game/benKia';
import { seaIndex, seaRoute, type QuanDaoId } from '../game/bien';
import { baoDao, buildingThuyen, canThuyen, daoGiuBien, chanThuyen } from '../game/dao';
import { fillDao, quanDaoHtml } from './bien';
import { farBankOf } from '../game/map';
import { mauItems } from './mau';
import { bacThangMo } from '../game/mau';
import { canCat, catDuocLoai, nhomCat } from '../game/khoCat';
import { icDong, nutNoi } from './nutNoi';
import { TET_TYPES, VongNut, doLabel, nangInfo, type Project, type TheVong } from './vongNut';
import { goLabel, pageCount, pageOf, pickOf, thumbUrl, xayDungHtml, type BuildItem } from './xayDung';
import type { MauId } from '../game/mau';
import type { HuongDanId } from '../game/huongDan';
import { huongDanBat } from './huongDan';
import { LoiDan, loiDanBat, type DanNguon } from './loiDan';
import { HangLoi, fillLich, loiTheHtml, soLacHauHtml, soNutHtml, type SoThe } from './lacHau';
import { khungDo, xetRongDau } from './khungDong';

/** Dòng báo thường hiện chừng này mili giây. */
const TOAST_MS = 2600;
/** Tin trận đảo vừa đánh hiện trên dòng tin chừng này (ms chơi) sau trận. */
const DAO_TIN_MS = 90_000;
const SHOWN_RESOURCES: ResourceId[] = ['gao', 'voOc', 'datDa', 'sat'];
/** Tài nguyên hiện trên thanh trên: gỗ chỉ hiện từ khi mở xưởng mộc (Điện 2), hay khi đã có gỗ. */
function shownResources(state: GameState): ResourceId[] {
  return dienLevel(state) >= BUILDINGS.xuongMoc.minDien || state.resources.go > 0 ? [...SHOWN_RESOURCES, 'go'] : SHOWN_RESOURCES;
}
/** Nhóm thẻ trong bảng Xây dựng: công trình, đường đi, đồ trang trí, mẫu kinh đô. */
const BUILD_GROUPS: { key: keyof typeof vi.ui.buildGroups; types: BuildingType[] }[] = [
  { key: 'congTrinh', types: BUILD_MENU },
  { key: 'duong', types: ROAD_TYPES },
  { key: 'trangTri', types: DECOR_TYPES },
  { key: 'mau', types: [] },
  { key: 'cat', types: [] },
];
/** Bốn công trình làm bánh của Hội Tết: chỉ hiện trong bảng Xây dựng khi đã mở (sau kết chương 1). */
/** Công trình chỉ hiện trong bảng Xây dựng khi đã sang chương có nó. */
const CHAPTER_OF: Partial<Record<string, number>> = { chuong2: 2, ketChuong2: 2, chuong3: 3, ruaVang: 3, ketChuong3: 3, chuong4: 4, ketChuong4: 4, chuong5: 5, ketChuong5: 5 };

export { buildingName } from './format';

/** Hết tốp thợ rảnh: báo bận, kèm lúc sớm nhất có tốp rảnh (chữ thường, cho dòng báo). */
function hetThoText(state: GameState): string {
  const ms = thoRanhSau(state);
  return Number.isFinite(ms) ? vi.ui.hetThoSau(formatClock(ms)) : vi.reasons.hetTho;
}


/** Lý do chưa tới mốc truyện mở công trình này, rỗng khi đã mở. */
function unlockWhy(state: GameState, type: BuildingType): string {
  const u = BUILDINGS[type].unlock;
  if (!u || unlocked(state, u)) return '';
  return vi.reasons[UNLOCK_REASON[u]];
}

/** Chương đang chơi: 1 tới 5. */
function chapterNow(state: GameState): Chapter {
  return inChapter5(state) ? 5 : inChapter4(state) ? 4 : inChapter3(state) ? 3 : inChapter2(state) ? 2 : 1;
}

/** Chương mới nhất có bản đồ phó bản: chương 5 chưa có màn nên vẫn mở bản đồ chương 4. */
function mapChapterNow(state: GameState): MapChapter {
  return chapterNow(state);
}

export type HudAction =
  | { kind: 'openBuild' }
  /** Dã ngoại (`ui/daNgoai.ts`): chọn đội, chọn map ra, ra map hay xem đội, gọi đội về, bật tắt Tự đánh. */
  | { kind: 'daDoi'; hero: HeroKind }
  | { kind: 'daMap'; map: number }
  | { kind: 'daVao' }
  | { kind: 'daVe' }
  | { kind: 'daTuDanh' }
  /** Thần thú (`ui/thanThu.ts`): cho ăn một bữa, chọn thú đi theo đội. */
  | { kind: 'thuAn'; thu: ThanThuId }
  | { kind: 'thuChon'; thu: ThanThuId }
  /** Bản đồ Việt Nam (`ui/vietNam.ts`): chọn tỉnh, nhận chức Bồ chính. */
  | { kind: 'vnChonTinh'; tinh: string }
  | { kind: 'vnChonChuc'; chuc: string }
  /** PR 2: góp `diem` điểm bằng của `res` cho tỉnh; hỏi lại máy chủ bảng tỉnh. */
  | { kind: 'vnGop'; res: ResourceId; diem: number }
  | { kind: 'vnTai' }
  /** PR 3: xuất quân đánh giặc chung ở tỉnh `tinh`. */
  | { kind: 'vnGiac'; tinh: string }
  /** Trừ yêu: xuất quân đánh yêu quái tuần này. */
  | { kind: 'vnYeu' }
  /** Lôi đài (`ui/loiDai.ts`): lên đài đánh tầng (đội và thần thú chọn trên sân, `ui/loiDaiTran.ts`). */
  | { kind: 'loiVao'; tang: number }
  | { kind: 'chooseBuild'; type: BuildingType }
  | { kind: 'chooseRaise' }
  /** Công cụ dọn: chạm ô đường hay món trang trí để dọn đi. */
  | { kind: 'chooseClear' }
  | { kind: 'raiseBuilding'; id: number }
  | { kind: 'offerGift'; gift: GiftId }
  /** Bảng tướng: trang bị, chỉ số, kho đồ (`ui/trangBi.ts`). */
  | { kind: 'openTuong'; hero?: HeroKind }
  | { kind: 'macDo'; id: number; hero: HeroKind }
  | { kind: 'thaoDo'; id: number }
  | { kind: 'cuongHoa'; id: number }
  | { kind: 'khoaDo'; id: number }
  | { kind: 'phanGiai'; id: number }
  | { kind: 'phanGiaiNhieu'; ids: number[] }
  | { kind: 'macManhNhat'; hero: HeroKind }
  /** Mở lại màn hình Hết truyện từ bảng Lạc hầu. */
  | { kind: 'openEnding' }
  | { kind: 'forgeNoThan' }
  | { kind: 'forgeArms'; unit: UnitType }
  | { kind: 'openTet' }
  | { kind: 'startMove'; id: number }
  /** Cất công trình vào kho cất công trình (`khoCat.ts`). */
  | { kind: 'catCongTrinh'; id: number }
  /** Chọn công trình đang cất trong kho để đặt lại (vào chế độ đặt). */
  | { kind: 'chooseCat'; id: number }
  /** Xoay bóng công trình đang đặt, dời một nấc 90°. */
  | { kind: 'rotatePlace' }
  /** Xoay công trình đã dựng tại chỗ một nấc 90° (nút trong bảng công trình). */
  | { kind: 'rotateBuilding'; id: number }
  | { kind: 'startMerge'; id: number }
  | { kind: 'rotateView' }
  /** Đổi cách kéo thả đắp tường: dải thẳng hay khung chữ nhật. */
  | { kind: 'toggleWallShape' }
  | { kind: 'applyMau'; mau: MauId }
  | { kind: 'phatRung'; id: number }
  | { kind: 'trinhSat'; id: number }
  | { kind: 'ketThan'; id: number }
  | { kind: 'marchCamp'; plot: number; army: Record<UnitType, number>; rows: Record<UnitType, Row>; nu: NuTuongId | null; hero: HeroKind | null }
  /** Đang xếp quân đánh màn `stage` hay đồn ở khoảnh `plot`: dựng sẵn bãi chiến lúc rảnh cho lúc xuất quân khỏi giật. */
  | { kind: 'prepareField'; stage: number; plot?: undefined }
  | { kind: 'prepareField'; plot: number; stage?: undefined }
  | { kind: 'offerBanh'; banh: Banh }
  | { kind: 'confirmPlace' }
  | { kind: 'cancelPlace' }
  | { kind: 'upgrade'; id: number }
  | { kind: 'removeWall'; id: number }
  | { kind: 'toggleCong'; id: number }
  | { kind: 'claimQuest' }
  | { kind: 'openSettings' }
  | { kind: 'toggleMute' }
  | { kind: 'setResolution'; resolution: Resolution }
  | { kind: 'setNgayDem'; on: boolean }
  | { kind: 'setHuongDan'; on: boolean }
  | { kind: 'xemHuongDan'; id: HuongDanId }
  | { kind: 'setBongDo'; on: boolean }
  | { kind: 'setLoiDan'; on: boolean }
  | { kind: 'setKhungDong'; on: boolean }
  | { kind: 'setKhung'; khung: KhungChon }
  | { kind: 'copyCode' }
  | { kind: 'saveFile' }
  | { kind: 'shareFile' }
  /** Mã lưu dán vào ô, hay đọc từ tệp lưu (`file`). */
  | { kind: 'importCode'; code: string; file?: boolean }
  | { kind: 'reset' }
  | { kind: 'closeSheet' }
  | { kind: 'workers'; id: number; delta: number }
  | { kind: 'danInfo' }
  | { kind: 'openMerchant' }
  | { kind: 'acceptOffer'; index: number }
  | { kind: 'train'; unit: UnitType }
  | { kind: 'guardDelta'; unit: UnitType; delta: 1 | -1 }
  | { kind: 'garrisonDelta'; id: number; unit: UnitType; delta: 1 | -1 }
  /** Đóng đảo: đóng thuyền chiến ở bến thuyền khơi, dựng hay nâng đồn đảo, thêm bớt lính đóng, mở bảng quần đảo. */
  | { kind: 'buildThuyen'; dao: QuanDaoId }
  | { kind: 'buildDon'; dao: QuanDaoId }
  | { kind: 'daoLinh'; dao: QuanDaoId; unit: UnitType; delta: 1 | -1 }
  | { kind: 'openQuanDao'; dao: QuanDaoId }
  /** Giặc đánh đảo: sửa đồn hư, xem lại trận gần nhất của đảo. */
  | { kind: 'suaDon'; dao: QuanDaoId }
  | { kind: 'xemDao'; dao: QuanDaoId }
  | { kind: 'guardAuto' }
  | { kind: 'repair'; id: number }
  | { kind: 'repairAll' }
  | { kind: 'callRaid' }
  | { kind: 'lookRaid' }
  /** Lướt camera ra quần đảo ngoài biển Đông (bảng bến thuyền khơi). */
  | { kind: 'seeIsland'; id: QuanDaoId }
  | { kind: 'openBarracks' }
  | { kind: 'selectBuilding'; id: number }
  | { kind: 'chooseUNo' }
  | { kind: 'placeUNo'; id: number }
  | { kind: 'repairUNo'; id: number }
  | { kind: 'dismissRaid' }
  | { kind: 'openCampaign'; step?: CampStepRieng }
  | { kind: 'march'; stage: number; army: Record<UnitType, number>; rows: Record<UnitType, Row>; challenge: boolean; hero: HeroKind | null; nu: NuTuongId | null }
  | { kind: 'buyHuan'; branch: HuanBranch }
  | { kind: 'useSkill'; skill: SkillId }
  | { kind: 'openGiong' }
  | { kind: 'feedGiong' }
  | { kind: 'forgeGear'; gear: GearId }
  | { kind: 'storyDone'; id: StoryId }
  | { kind: 'retreat' }
  | { kind: 'leaveField' }
  | { kind: 'fieldToMap' }
  | { kind: 'cancelJob'; id: number }
  | { kind: 'wallUpgradeAll'; id: number }
  | { kind: 'openTho' }
  | { kind: 'openSoLacHau' }
  | { kind: 'askQuiz'; id: number }
  | { kind: 'openInfo'; id: number }
  | { kind: 'answerQuiz'; id: number; dung: boolean; pick: number }
  /** Đấu thành: đánh thử kinh đô `target` (0 là kinh đô của mình, số khác là kinh đô máy Điện ấy). */
  | { kind: 'dauThanh'; target: DauTarget; side: 'bac' | 'tay'; army: Record<UnitType, number> }
  | { kind: 'dauHome' }
  | { kind: 'dauAgain' }
  // Đấu thật (gọi máy chủ ở main.ts): tham gia, tìm đối thủ, đánh, gửi lại kết quả, đánh tiếp, rời, tải lại trang.
  | { kind: 'dauJoin'; ten: string }
  | { kind: 'dauFind' }
  | { kind: 'dauThat'; side: 'bac' | 'tay'; army: Record<UnitType, number> }
  | { kind: 'dauRetry' }
  | { kind: 'dauMore' }
  | { kind: 'dauLeave' }
  | { kind: 'dauReload' }
  | { kind: 'dauAttackedOk' }
  | { kind: 'dauOpened' }
  | { kind: 'dauRank' }
  | { kind: 'dauReplay'; tran: string }
  | { kind: 'dauSpeed' }
  | { kind: 'dauGoogle' }
  | { kind: 'dauGoogleIn' }
  | { kind: 'dauSave'; de: boolean }
  | { kind: 'dauLoad' }
  // Bảng Cài đặt, mục Tài khoản Google: gắn, đăng nhập tài khoản đã có kinh đô khác, lưu lên mây, tải về, đăng xuất.
  | { kind: 'mayGoogle' }
  | { kind: 'mayGoogleIn' }
  | { kind: 'maySave'; de: boolean }
  | { kind: 'mayLoad' }
  | { kind: 'mayOut' };

export type HudMode = 'view' | 'place' | 'move' | 'paint' | 'merge';
/** Kéo thả đắp tường: dải thẳng hay viền chữ nhật. */
export type WallShape = 'line' | 'rect';

/** Thẻ của bảng doanh trại: quân và nơi ở, bố trí giữ kinh đô, tướng chỉ huy, thông tin và nâng cấp trại. */
type BarracksTab = 'quan' | 'giu' | 'trai';

/** Cài đặt lưu riêng từng máy (main.ts), bảng Cài đặt hiện mức đang dùng. */
export interface CaiDatMay {
  resolution: Resolution;
  ngayDem: boolean;
  bongDo: boolean;
  /** Khung hình mỗi giây (`KHUNG_CHON` ở render/nhipKhung.ts), 0 là theo màn hình. */
  khung: KhungChon;
  /** Khung đồng thau quanh màn hình và các bảng (ui/khungDong.ts). */
  khungDong: boolean;
}

type Sheet =
  | { kind: 'build' }
  | { kind: 'building'; id: number }
  | ({ kind: 'settings' } & CaiDatMay)
  | { kind: 'merchant' }
  | { kind: 'tuong' }
  | { kind: 'tet' }
  | { kind: 'khoanh'; id: number }
  | { kind: 'benKia'; id: number }
  | { kind: 'quanDao'; id: QuanDaoId }
  | { kind: 'tho' }
  | { kind: 'soLacHau' }
  | { kind: 'quyenRiengTu' }
  | null;

/** Máy có gửi được tệp qua bảng chia sẻ của hệ điều hành (Zalo, Messenger, Drive...) không. Hỏi một lần. */
let shareFileOk: boolean | undefined;
function canShareFile(): boolean {
  if (shareFileOk === undefined) {
    try {
      shareFileOk = !!navigator.canShare?.({ files: [new File([''], 'thu.txt', { type: 'text/plain' })] });
    } catch {
      shareFileOk = false;
    }
  }
  return shareFileOk;
}

/**
 * Nút kỹ năng: tên khi sẵn sàng; đang hồi thì biểu tượng và số giây đè lên chỗ tên (tên ẩn đi mà vẫn giữ chỗ), để nút
 * không hẹp lại rồi rộng ra làm cả hàng nút nhảy dòng.
 */
function skillButton(b: Battle, k: SkillId, small = false): string {
  return `<button class="btn bronze skill ${small ? 'small' : ''}" data-act="useSkill" data-skill="${k}" title="${vi.skills[k].desc}" ${skillReady(b, k) ? '' : 'disabled'}><span class="sk-name">${skillIconImg(k)} ${vi.skills[k].name}</span><span class="sk-cd">${skillIconImg(k)} <i class="sk-sec"></i></span></button>`;
}

/** Nút kỹ năng gọn dưới thẻ tướng dã ngoại: chỉ ảnh kỹ năng, đang hồi thì số giây đè lên ảnh. */
function daSkillButton(b: Battle, k: SkillId): string {
  const t = vi.skills[k];
  return `<button class="btn bronze skill da-sk" data-act="useSkill" data-skill="${k}" title="${t.name}: ${t.desc}" aria-label="${t.name}" ${skillReady(b, k) ? '' : 'disabled'}><span class="sk-name">${skillIconImg(k)}</span><span class="sk-cd"><i class="sk-sec"></i></span></button>`;
}

/** Đổi trạng thái và số giây hồi trên nút kỹ năng đã dựng. */
function syncSkill(btn: HTMLButtonElement, b: Battle, k: SkillId): void {
  const cd = b.outcome ? 0 : Math.ceil(b.skillCd[k] ?? 0);
  btn.disabled = !skillReady(b, k);
  btn.classList.toggle('cooling', cd > 0);
  const tail = btn.querySelector('.sk-sec');
  if (tail) tail.textContent = cd > 0 ? `${cd}s` : '';
}

/** Bảng mở thẳng từ cột nút bên phải màn hình chính (thay chỗ bản đồ phó bản). */
export type CampStepRieng = 'daNgoai' | 'loiDai' | 'dau' | 'vietNam';

/** Các bước của bảng Phó bản (nút Phó bản ở cột phải sáng khi bảng ở một trong các bước này). */
const PHO_BAN_STEPS: readonly CampaignView['step'][] = ['stage', 'army', 'huan'];

/** Bản đồ phó bản đang mở: chương nào, màn đang xem, đang xem thẻ màn hay đang xếp quân. */
interface CampaignView {
  chapter: MapChapter;
  stage: number | null;
  /** Thẻ màn, bảng xếp quân (màn thường hay thử thách, theo `pick.challenge`), bảng Huân công, bảng Đấu thành. */
  step: 'stage' | 'army' | 'huan' | 'dau' | 'daNgoai' | 'loiDai' | 'vietNam';
  /** Bảng Bản đồ Việt Nam: tỉnh đang xem (thẻ tỉnh ở bảng bên). */
  vnChon?: string | null;
  /** Thẻ đang mở của bảng bản đồ Việt Nam, và có hiện lời giải thích luật không. */
  vnTab?: VnTab;
  vnLuat?: boolean;
  pick: ArmyPick;
  /** Bảng Lôi đài: tầng đang xem (null là tầng kế phải đánh). */
  loiTang?: number | null;
  /** Bảng Đấu thành (giữ lại lựa chọn khi chuyển qua lại các bảng). */
  dau?: DauView;
}

/** Trận Đấu thành đang đánh (trận không nằm trong state): kinh đô bị đánh, tên để ghi trên thanh trận. */
export interface HudPvp {
  battle: Battle;
  def: GameState;
  name: string;
  /** Đang xem lại một trận (PR 6): tên hai bên, tốc độ xem. Không bấm được kỹ năng, nút rút quân thành nút thoát. */
  xem?: { atk: string; def: string; speed: number };
}

/** Đang đánh giặc chung của tỉnh (bản đồ Việt Nam PR 3): trận, tỉnh, hệ số chức. Trận không nằm trong state. */
export interface HudGiac {
  battle: Battle;
  tinh: string;
  he: number;
  /** Trận Trừ yêu: yêu quái của trận (thanh trận ghi phần trăm máu yêu đã hạ). */
  yeu?: YeuId;
}

/** Đang xem lại trận giặc đánh đảo (trận dựng lại từ trận đã ghi, không nằm trong state): quần đảo, đợt, tốc độ xem. */
export interface HudXemDao {
  battle: Battle;
  dao: QuanDaoId;
  dot: number;
  speed: number;
}

function prodHtml(prod: Cost): string {
  const parts = RESOURCE_IDS.filter((r) => (prod[r] ?? 0) > 0).map((r) => `${vi.resources[r].icon} ${fmt(prod[r]!)}${vi.ui.perMinute}`);
  return parts.join(' · ') || '—';
}

/** Đầu bảng công trình: ảnh công trình vẽ sẵn (vật thì dùng ảnh, việc thì dùng biểu tượng đồng); chưa có ảnh thì emoji. */
function anhDau(type: BuildingType): string {
  const u = thumbUrl(type);
  return u ? `<img class="anh-dau" src="${u}" alt="" draggable="false">` : `${vi.buildings[type].icon} `;
}

export class Hud {
  private readonly root: HTMLElement;
  /** Dải tài nguyên sát mép trên. */
  private readonly topbar: HTMLElement;
  /** Ô tốp thợ dưới dải tài nguyên: số tốp rảnh trên tổng, chạm mở bảng Thợ hồ. */
  private readonly thoChip: HTMLElement;
  /** Nhãn đếm giờ nổi trên chỗ đang xây (`main.ts` gọi mỗi khung). */
  readonly xayLabels: XayLabels;
  /** Bong bóng lời dân trò chuyện trên đầu người dân (`ui/loiDan.ts`). */
  readonly loiDan: LoiDan;
  private readonly vong: VongNut;
  /** Bảng kho và thu chi mỗi phút, thả xuống dưới dải tài nguyên. */
  private readonly resDrop: HTMLElement;
  /** Nút kỹ năng khi giặc đánh kinh đô, ngay trên dòng tin. */
  private readonly raidSkills: HTMLElement;
  /** Dòng tin ngay trên dock: giặc, đói, Tết, thuyền buôn, trinh sát; nhiều tin thì lật từng tin. */
  private readonly ticker: HTMLElement;
  /** Ô bật lên trên dock: thẻ Lạc hầu hay danh sách tướng. */
  private readonly dockPop: HTMLElement;
  /** Khung lời Lạc hầu (cạnh cột Dock, trên dòng tin) và hàng đợi hiện từng lời (`ui/lacHau.ts`). */
  private readonly lhEl: HTMLElement;
  private lhHtml = '';
  readonly hangLoi = new HangLoi();
  /** Dock bốn thẻ dựng cột bên trái: Quân, Xây dựng, Tướng, Lạc hầu (Phó bản ở cột nút bên phải). */
  private readonly dock: HTMLElement;
  /** Cột nút bên phải (cột ra trận): Phó bản, Dã ngoại, Lôi đài, Việt Nam, Đấu thành (mở thẳng bảng của mỗi việc). */
  private readonly rail: HTMLElement;
  /** Bản đồ Việt Nam: dựng một lần, gắn lại mỗi khi bảng vẽ lại (giữ chỗ kéo, phóng). */
  readonly banDoVN = new BanDoVN();
  /** Máy chủ điểm tỉnh (PR 2): `main.ts` ghi vào rồi gọi `refreshCampaign`. */
  readonly vnMay: VnMay = { co: false, bang: null, dangTai: false, loi: null, dangGop: false };
  private railHtml = '';
  /** Thanh Hủy, Đặt thay chỗ dock khi đang đặt, dời, trải, ghép. */
  private readonly bottombar: HTMLElement;
  private readonly hint: HTMLElement;
  private readonly sheetEl: HTMLElement;
  private readonly toasts: HTMLElement;
  private sheet: Sheet = null;
  private sheetHtml = '';
  /** Ô bật lên đang mở: bảng kho (trên), thẻ Lạc hầu hay danh sách tướng (trên dock). */
  private pop: 'res' | 'quest' | null = null;
  /** Tin đang xem trên dòng tin, và bộ tin lúc ấy (đổi bộ tin thì về tin đầu, tin gấp nhất). */
  private alertIndex = 0;
  private alertIds = '';
  private tickerKey = '';
  private raidSkillKey = '';
  private bandKey = '';
  private dockHtml = '';
  private popHtml = '';
  private resHtml = '';
  private mode: HudMode = 'view';
  private readonly campaignEl: HTMLElement;
  private readonly fieldTop: HTMLElement;
  private readonly fieldBar: HTMLElement;
  private camp: CampaignView | null = null;
  /** Đang chọn quân đánh đồn bên kia sông (trong bảng Đất bên kia sông). */
  private donPick: ArmyPick | null = null;
  private campHtml = '';
  /** Đoạn truyện đang kể và thẻ đang xem. */
  private story: { id: StoryId; step: number; replay?: boolean } | null = null;
  private skillKey = '';
  /** Trận Đấu thành đang đánh, để thanh trận và nút kỹ năng dùng thay cho trận phó bản. */
  private pvp: HudPvp | null = null;
  private xemDao: HudXemDao | null = null;
  private giac: HudGiac | null = null;
  /** Trận trên map dã ngoại đang xem (`setDa`). */
  private daB: Battle | null = null;
  /** Bản đồ nhỏ góc màn hình và chữ nổi khi đang trên map dã ngoại. */
  private readonly daMini: HTMLElement;
  private readonly daFloats: HTMLElement;

  constructor(
    root: HTMLElement,
    private readonly onAction: (a: HudAction) => void,
    private readonly getState: () => GameState,
  ) {
    this.root = root;
    root.innerHTML = `
      <header class="topbar"></header>
      <button class="tho-chip" data-act="openTho" title="${vi.ui.thoChipTitle}" hidden></button>
      <div class="top-area">
        <div class="res-drop" hidden></div>
        <div class="field-top"><b></b><span></span><div class="hold-bar" hidden><i></i><em>🐎</em></div><div class="hero-hp" hidden></div></div>
        <div class="da-mini" hidden></div>
      </div>
      <div class="hint" hidden></div>
      <div class="dock-pop"></div>
      <div class="lac-hau-loi"></div>
      <div class="raid-skills"></div>
      <div class="ticker"></div>
      <nav class="dock" aria-label="${vi.ui.dockLabel}"></nav>
      <nav class="dock dock-phai" aria-label="${vi.ui.railLabel}"></nav>
      <footer class="bottombar"></footer>
      <footer class="fieldbar">
        <button class="btn ghost small" data-act="retreat" title="${vi.ui.retreat}">🏳️</button>
        <span class="skills"></span>
        <button class="btn small" data-act="daTuDanh" title="${vi.daNgoai.tuDanhTitle}" hidden>${vi.daNgoai.tuDanh}</button>
        <button class="btn small bronze" data-act="dauSpeed" title="${vi.dauThanh.replaySpeedTitle}" hidden></button>
      </footer>
      <div class="xay-labels"></div>
      <div class="loi-dan"></div>
      <div class="vong-nut"></div>
      <div class="da-floats"></div>
      <aside class="sheet" aria-live="polite"></aside>
      <section class="campaign" hidden></section>
      <div class="toasts"></div>`;
    this.campaignEl = root.querySelector('.campaign')!;
    this.fieldTop = root.querySelector('.field-top')!;
    this.fieldBar = root.querySelector('.fieldbar')!;
    this.daMini = root.querySelector('.da-mini')!;
    this.daFloats = root.querySelector('.da-floats')!;
    this.topbar = root.querySelector('.topbar')!;
    this.thoChip = root.querySelector('.tho-chip')!;
    this.xayLabels = new XayLabels(root.querySelector('.xay-labels')!);
    this.loiDan = new LoiDan(root.querySelector('.loi-dan')!);
    this.vong = new VongNut(root.querySelector('.vong-nut')!);
    this.resDrop = root.querySelector('.res-drop')!;
    this.raidSkills = root.querySelector('.raid-skills')!;
    this.ticker = root.querySelector('.ticker')!;
    this.dockPop = root.querySelector('.dock-pop')!;
    this.lhEl = root.querySelector('.lac-hau-loi')!;
    this.dock = root.querySelector('.dock')!;
    this.rail = root.querySelector('.dock-phai')!;
    this.banDoVN.onChon = (id) => {
      if (this.camp?.step !== 'vietNam') return;
      this.camp.vnChon = id;
      this.camp.vnTab = 'tinh';
      this.banDoVN.phongVua(id);
      this.refreshCampaign(this.getState());
    };
    this.bottombar = root.querySelector('.bottombar')!;
    this.hint = root.querySelector('.hint')!;
    this.sheetEl = root.querySelector('.sheet')!;
    this.toasts = root.querySelector('.toasts')!;
    root.addEventListener('click', this.onClick);
    root.addEventListener('change', this.onChange);
    // Tên gõ ở bảng Đấu thật: nhớ lại để bảng dựng lại không mất chữ; Enter thì tham gia.
    this.campaignEl.addEventListener('input', (e) => {
      const el = e.target as HTMLElement;
      if (el instanceof HTMLInputElement && el.classList.contains('dau-ten') && this.camp?.dau) this.camp.dau.that.ten = el.value;
    });
    this.campaignEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.target as HTMLElement).classList.contains('dau-ten')) this.campaignEl.querySelector<HTMLElement>('[data-act=dauJoin]')?.click();
    });
    // Chạm ra ngoài ô bật lên (kể cả xuống cảnh 3D) thì đóng ô ấy.
    document.addEventListener('pointerdown', (e) => {
      if (!this.pop) return;
      const t = e.target as HTMLElement;
      if (t.closest('[data-pop], .res-drop, .dock-pop')) return;
      this.setPop(null);
    });
    this.setMode('view');
  }

  /** Mở hay đóng ô bật lên. Thẻ Lạc hầu, danh sách tướng nằm chỗ bảng trượt nên đóng bảng đang mở. */
  private setPop(pop: typeof this.pop): void {
    if (pop && pop !== 'res' && this.sheet) this.onAction({ kind: 'closeSheet' });
    this.pop = pop;
    const state = this.getState();
    this.updateTop(state);
    this.updateQuest(state);
  }

  /** Đọc tệp lưu vừa chọn ở bảng Cài đặt. */
  private onChange = (e: Event): void => {
    const input = e.target as HTMLInputElement;
    const file = input.id === 'save-file' ? input.files?.[0] : undefined;
    if (!file) return;
    const load = (code: string) => this.onAction({ kind: 'importCode', code, file: true });
    // Tệp lưu chỉ vài chục KB; tệp quá lớn chắc chắn không phải.
    if (file.size > 1_000_000) return load('');
    file.text().then(load, () => load(''));
  };

  private onClick = (e: Event): void => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-act]');
    if (!el || (el as HTMLButtonElement).disabled) return;
    const act = el.dataset.act!;
    const id = Number(el.dataset.id);
    // Bấm một nút làm việc trên vòng thì thẻ xác nhận đóng lại.
    if (act !== 'vongThe' && el.closest('.vong-nut')) this.vong.the = null;
    switch (act) {
      case 'vongThe':
        return this.vong.toggle(this.getState(), (el.dataset.the as TheVong | undefined) ?? null);
      case 'openInfo':
        // Nút riêng của vòng mở bảng đúng thẻ doanh trại, hay cuộn tới đúng mục (rèn binh khí, luyện quân).
        if (el.dataset.tab) this.barracksTab = el.dataset.tab as BarracksTab;
        this.cuonToi = el.dataset.cuon ?? null;
        return this.onAction({ kind: 'openInfo', id });
      case 'pickBuild':
        this.buildPick = el.dataset.key ?? null;
        this.mauArmed = null;
        return this.refreshSheet(this.getState());
      case 'buildPage':
        this.buildPage = Number(el.dataset.page);
        return this.refreshSheet(this.getState());
      case 'barracksTab':
        this.barracksTab = el.dataset.tab as BarracksTab;
        this.refreshSheet(this.getState());
        this.sheetEl.querySelector('.sheet-body')?.scrollTo(0, 0);
        return;
      case 'tuongHero':
        this.tuongUi = { ...newTuongUi(el.dataset.hero as HeroKind), the: this.tuongUi.the, truyen: this.tuongUi.truyen, tab: this.tuongUi.tab, che: this.tuongUi.che };
        return this.refreshSheet(this.getState());
      case 'tuongThe':
        // Cột thẻ của bảng Tướng: Trang bị, Sức mạnh, Truyện, Thần thú.
        this.datThe(this.getState(), el.dataset.the as TuongThe);
        return this.refreshSheet(this.getState());
      case 'tuongTruyen':
        this.tuongUi = { ...this.tuongUi, truyen: el.dataset.truyen as TruyenId };
        this.refreshSheet(this.getState());
        this.sheetEl.querySelector('.tg-cuon')?.scrollTo(0, 0);
        return;
      case 'tuongTab':
        this.tuongUi = { ...this.tuongUi, tab: el.dataset.tab as TuongTab, mon: null, page: 0, armed: null };
        this.refreshSheet(this.getState());
        this.sheetEl.querySelector('.sheet-body')?.scrollTo(0, 0);
        return;
      case 'tuongO': {
        // Chạm ô trên khung hình nhân: túi lọc theo ô ấy, chọn sẵn món đang mặc (chạm lần nữa thì bỏ lọc).
        const o = el.dataset.o as ODo;
        const off = this.tuongUi.o === o;
        const worn = off ? null : (monO(this.getState(), this.tuongUi.hero, o)?.id ?? null);
        this.tuongUi = { ...this.tuongUi, o: off ? null : o, mon: worn, page: 0, armed: null };
        return this.refreshSheet(this.getState());
      }
      case 'khoLoc': {
        const o = el.dataset.o === 'all' ? null : (el.dataset.o as ODo);
        this.tuongUi = { ...this.tuongUi, o, mon: null, page: 0, armed: null };
        return this.refreshSheet(this.getState());
      }
      case 'pickMon':
        this.tuongUi = { ...this.tuongUi, mon: id, armed: null };
        this.refreshSheet(this.getState());
        // Thẻ món nằm dưới lưới: cuộn cho thấy thẻ vừa chọn.
        this.sheetEl.querySelector('.do-detail')?.scrollIntoView({ block: 'nearest' });
        return;
      case 'doPage':
        this.tuongUi = { ...this.tuongUi, page: Number(el.dataset.page) };
        return this.refreshSheet(this.getState());
      case 'openTuong':
        return this.onAction({ kind: 'openTuong', hero: (el.dataset.hero as HeroKind | undefined) || undefined });
      case 'macDo':
        return this.onAction({ kind: 'macDo', id, hero: el.dataset.hero as HeroKind });
      case 'thaoDo':
      case 'cuongHoa':
      case 'khoaDo':
        return this.onAction({ kind: act, id });
      case 'phanGiai':
        // Phân giải: bấm lần đầu chỉ hỏi lại, bấm lần nữa mới phân giải.
        if (this.tuongUi.armed !== 'mon') {
          this.tuongUi = { ...this.tuongUi, mon: id, armed: 'mon' };
          return this.refreshSheet(this.getState());
        }
        return this.onAction({ kind: 'phanGiai', id });
      case 'tuongChe':
        this.tuongUi = { ...this.tuongUi, tab: 'do', che: el.dataset.che as TuiChe, mon: null, chon: [], armed: null };
        return this.refreshSheet(this.getState());
      case 'chonMon': {
        // Chế độ phân giải: chạm món để đánh dấu hay bỏ dấu.
        const chon = this.tuongUi.chon.includes(id) ? this.tuongUi.chon.filter((x) => x !== id) : [...this.tuongUi.chon, id];
        this.tuongUi = { ...this.tuongUi, chon, armed: null };
        return this.refreshSheet(this.getState());
      }
      case 'chonPham': {
        // Đánh dấu mọi món phẩm ấy phân giải được trong ô đang lọc; đã đánh dấu hết thì bỏ dấu cả nhóm.
        const p = Number(el.dataset.pham);
        const ids = this.getState()
          .trangBi.kho.filter((m) => m.pham === p && !m.khoa && !m.tuong && (!this.tuongUi.o || m.o === this.tuongUi.o))
          .map((m) => m.id);
        const het = ids.every((x) => this.tuongUi.chon.includes(x));
        const chon = het ? this.tuongUi.chon.filter((x) => !ids.includes(x)) : [...new Set([...this.tuongUi.chon, ...ids])];
        this.tuongUi = { ...this.tuongUi, chon, armed: null };
        return this.refreshSheet(this.getState());
      }
      case 'boChon':
        this.tuongUi = { ...this.tuongUi, chon: [], armed: null };
        return this.refreshSheet(this.getState());
      case 'phanGiaiChon':
        if (this.tuongUi.armed !== 'chon') {
          this.tuongUi = { ...this.tuongUi, armed: 'chon' };
          return this.refreshSheet(this.getState());
        }
        return this.onAction({ kind: 'phanGiaiNhieu', ids: this.tuongUi.chon });
      case 'macManhNhat':
        return this.onAction({ kind: 'macManhNhat', hero: this.tuongUi.hero });
      case 'togglePop': {
        const p = el.dataset.pop as NonNullable<typeof this.pop>;
        return this.setPop(this.pop === p ? null : p);
      }
      case 'nextAlert':
        this.alertIndex++;
        return this.updateBanners(this.getState());
      case 'openTho':
        if (this.sheet?.kind === 'tho') return this.onAction({ kind: 'closeSheet' });
        return this.onAction({ kind: 'openTho' });
      case 'lacHauXong':
        return this.hangLoi.xong();
      case 'soThe':
        this.soThe = el.dataset.the === 'lich' ? 'lich' : 'loi';
        this.refreshSheet(this.getState());
        this.sheetEl.querySelector('.sheet-body')?.scrollTo(0, 0);
        return;
      case 'openSoLacHau':
        // Mở sổ từ khung lời thì lời đang hiện coi như đã đọc.
        if (el.closest('.lac-hau-loi')) this.hangLoi.xong();
        return this.onAction({ kind: 'openSoLacHau' });
      case 'openBuild':
        // Chạm lại thẻ đang sáng thì đóng bảng.
        if (this.sheet?.kind === 'build') return this.onAction({ kind: 'closeSheet' });
        return this.onAction({ kind: 'openBuild' });
      case 'tabTuong':
        // Thẻ Tướng ở dock mở bảng Tướng ở thẻ xem lần trước; chạm lại thì đóng.
        if (this.sheet?.kind === 'tuong') return this.onAction({ kind: 'closeSheet' });
        return this.onAction({ kind: 'openTuong' });
      case 'openCampaign':
        // Chạm lại nút Phó bản đang sáng thì đóng bản đồ phó bản.
        if (this.camp && PHO_BAN_STEPS.includes(this.camp.step)) return this.closeCampaign();
        return this.onAction({ kind: 'openCampaign' });
      case 'goDaNgoai':
      case 'goLoiDai':
      case 'goVietNam':
      case 'goDau': {
        // Cột nút bên phải: mở thẳng bảng của việc ấy; chạm lại nút đang sáng thì đóng.
        const step: CampStepRieng =
          act === 'goDaNgoai' ? 'daNgoai' : act === 'goLoiDai' ? 'loiDai' : act === 'goVietNam' ? 'vietNam' : 'dau';
        if (this.camp?.step === step) return this.closeCampaign();
        return this.onAction({ kind: 'openCampaign', step });
      }
      case 'openBarracks':
        if (this.barracksOpen(this.getState())) return this.onAction({ kind: 'closeSheet' });
        return this.onAction({ kind: 'openBarracks' });
      case 'chooseBuild':
        return this.onAction({ kind: 'chooseBuild', type: el.dataset.type as BuildingType });
      case 'mauBac':
        this.mauBac = !this.mauBac;
        this.mauArmed = null;
        this.refreshSheet(this.getState());
        return;
      case 'mauCat':
        this.mauCat = !this.mauCat;
        this.mauArmed = null;
        this.refreshSheet(this.getState());
        return;
      case 'buildTab':
        this.buildTab = el.dataset.tab as typeof this.buildTab;
        this.buildPick = null;
        this.buildPage = null;
        this.mauArmed = null;
        this.refreshSheet(this.getState());
        this.sheetEl.querySelector('.sheet-body')?.scrollTo(0, 0);
        return;
      case 'selectBuilding':
      case 'placeUNo':
      case 'repairUNo':
      case 'upgrade':
      case 'removeWall':
      case 'toggleCong':
      case 'raiseBuilding':
      case 'startMove':
      case 'startMerge':
      case 'rotateBuilding':
      case 'wallUpgradeAll':
      case 'catCongTrinh':
      case 'chooseCat':
        return this.onAction({ kind: act, id });
      case 'askQuiz':
        return this.onAction({ kind: 'askQuiz', id });
      case 'answerQuiz':
        return this.onAction({ kind: 'answerQuiz', id, dung: el.dataset.dung === '1', pick: Number(el.dataset.i) });
      case 'closeQuiz':
        return this.closeQuiz();
      case 'cancelJob':
        // Hủy việc xây: bấm lần đầu chỉ hỏi lại, bấm lần nữa mới hủy.
        if (this.cancelArmed !== id) {
          this.cancelArmed = id;
          return this.refreshSheet(this.getState());
        }
        this.cancelArmed = null;
        return this.onAction({ kind: 'cancelJob', id });
      case 'offerGift':
        return this.onAction({ kind: 'offerGift', gift: el.dataset.gift as GiftId });
      case 'workers':
        return this.onAction({ kind: 'workers', id, delta: Number(el.dataset.delta) });
      case 'acceptOffer':
        return this.onAction({ kind: 'acceptOffer', index: id });
      case 'repair':
        return this.onAction({ kind: 'repair', id });
      case 'train':
        return this.onAction({ kind: 'train', unit: el.dataset.unit as UnitType });
      case 'guardDelta':
        return this.onAction({ kind: 'guardDelta', unit: el.dataset.unit as UnitType, delta: Number(el.dataset.delta) < 0 ? -1 : 1 });
      case 'garrisonDelta':
        return this.onAction({ kind: 'garrisonDelta', id, unit: el.dataset.unit as UnitType, delta: Number(el.dataset.delta) < 0 ? -1 : 1 });
      case 'forgeArms':
        return this.onAction({ kind: 'forgeArms', unit: el.dataset.unit as UnitType });
      case 'applyMau':
        return this.onAction({ kind: 'applyMau', mau: el.dataset.mau as MauId });
      case 'phatRung':
        return this.onAction({ kind: 'phatRung', id });
      case 'seeIsland':
        return this.onAction({ kind: 'seeIsland', id: el.dataset.dao as QuanDaoId });
      case 'buildThuyen':
        return this.onAction({ kind: 'buildThuyen', dao: el.dataset.dao as QuanDaoId });
      case 'buildDon':
        return this.onAction({ kind: 'buildDon', dao: el.dataset.dao as QuanDaoId });
      case 'daoLinh':
        return this.onAction({ kind: 'daoLinh', dao: el.dataset.dao as QuanDaoId, unit: el.dataset.unit as UnitType, delta: Number(el.dataset.delta) < 0 ? -1 : 1 });
      case 'openQuanDao':
        return this.onAction({ kind: 'openQuanDao', dao: el.dataset.dao as QuanDaoId });
      case 'suaDon':
        return this.onAction({ kind: 'suaDon', dao: el.dataset.dao as QuanDaoId });
      case 'xemDao':
        return this.onAction({ kind: 'xemDao', dao: el.dataset.dao as QuanDaoId });
      case 'trinhSat':
        return this.onAction({ kind: 'trinhSat', id });
      case 'ketThan':
        return this.onAction({ kind: 'ketThan', id });
      case 'donPrepare':
        this.donPick = { ...defaultPick(this.getState()), don: id };
        this.refreshSheet(this.getState());
        return this.onAction({ kind: 'prepareField', plot: id });
      case 'donBack':
        this.donPick = null;
        return this.refreshSheet(this.getState());
      case 'donMarch': {
        if (!this.donPick) return;
        const { don, army, rows, nu, hero } = this.donPick;
        return this.onAction({ kind: 'marchCamp', plot: don!, army: { ...army }, rows: { ...rows }, nu: nu ?? null, hero: hero ?? null });
      }
      case 'offerBanh':
        return this.onAction({ kind: 'offerBanh', banh: el.dataset.banh as Banh });
      case 'closeCampaign':
        return this.closeCampaign();
      case 'useSkill':
        return this.onAction({ kind: 'useSkill', skill: el.dataset.skill as SkillId });
      case 'daDoi':
        return this.onAction({ kind: 'daDoi', hero: el.dataset.hero as HeroKind });
      case 'daMap':
        return this.onAction({ kind: 'daMap', map: id });
      case 'daVao':
      case 'daVe':
      case 'daTuDanh':
        return this.onAction({ kind: act });
      case 'thuAn':
      case 'thuChon':
        return this.onAction({ kind: act, thu: el.dataset.thu as ThanThuId });
      case 'vnXem':
        if (this.camp) {
          this.camp.vnChon = el.dataset.tinh ?? null;
          this.camp.vnTab = 'tinh';
          if (this.camp.vnChon) this.banDoVN.phongVua(this.camp.vnChon);
        }
        return this.refreshCampaign(this.getState());
      case 'vnTab':
        if (this.camp) this.camp.vnTab = (el.dataset.tab as VnTab | undefined) ?? 'tinh';
        return this.refreshCampaign(this.getState());
      case 'vnLuat':
        if (this.camp) this.camp.vnLuat = !this.camp.vnLuat;
        return this.refreshCampaign(this.getState());
      case 'vnChonTinh':
        // Chọn xong thì sang thẻ Bệ hạ để nhận chức Bồ chính.
        if (this.camp) this.camp.vnTab = 'ta';
        return this.onAction({ kind: 'vnChonTinh', tinh: el.dataset.tinh ?? '' });
      case 'vnChonChuc':
        return this.onAction({ kind: 'vnChonChuc', chuc: el.dataset.chuc ?? '' });
      case 'vnGop':
        return this.onAction({ kind: 'vnGop', res: el.dataset.res as ResourceId, diem: Number(el.dataset.diem) || 0 });
      case 'vnTai':
        return this.onAction({ kind: 'vnTai' });
      case 'vnGiac':
        return this.onAction({ kind: 'vnGiac', tinh: el.dataset.tinh ?? '' });
      case 'vnYeu':
        return this.onAction({ kind: 'vnYeu' });
      case 'vnGiacDong':
        this.closeDauResult();
        return;
      case 'vnTheDong':
        this.closeVnThe();
        return;
      case 'vnQuyKe':
        this.showVnThe(quyVeHtml([el.dataset.tinh ?? '']));
        return;
      case 'loiTang':
        if (this.camp) this.camp.loiTang = id;
        return this.refreshCampaign(this.getState());
      case 'loiVao':
        return this.onAction({ kind: 'loiVao', tang: id });
      case 'forgeGear':
        return this.onAction({ kind: 'forgeGear', gear: el.dataset.gear as GearId });
      case 'setResolution':
        return this.onAction({ kind: 'setResolution', resolution: el.dataset.resolution as Resolution });
      case 'setNgayDem':
        return this.onAction({ kind: 'setNgayDem', on: el.dataset.on === '1' });
      case 'setHuongDan':
        return this.onAction({ kind: 'setHuongDan', on: el.dataset.on === '1' });
      case 'xemHuongDan':
        this.setPop(null);
        return this.onAction({ kind: 'xemHuongDan', id: el.dataset.id as HuongDanId });
      case 'setBongDo':
        return this.onAction({ kind: 'setBongDo', on: el.dataset.on === '1' });
      case 'setLoiDan':
        return this.onAction({ kind: 'setLoiDan', on: el.dataset.on === '1' });
      case 'setKhungDong':
        return this.onAction({ kind: 'setKhungDong', on: el.dataset.on === '1' });
      case 'setKhung':
        return this.onAction({ kind: 'setKhung', khung: Number(el.dataset.khung) as KhungChon });
      case 'storyNext':
        return this.storyNext();
      case 'campChapter':
      case 'pickStage':
      case 'prepareStage':
      case 'prepareChallenge':
      case 'openHuan':
      case 'backToStage':
      case 'armyDelta':
      case 'armyRow':
      case 'armyHero':
      case 'armyNu':
      case 'dauMode':
      case 'dauTarget':
      case 'dauSide':
      case 'dauNext':
      case 'dauBack':
      case 'dauDelta':
        // Đang chọn quân đánh đồn trong bảng Đất bên kia sông.
        if (this.donPick && this.sheet?.kind === 'benKia' && act !== 'backToStage') return this.donPickStep(act, el);
        return this.campaignStep(act, id, el);
      case 'march': {
        if (!this.camp?.stage) return;
        const { army, rows, challenge, hero, nu } = this.camp.pick;
        return this.onAction({ kind: 'march', stage: this.camp.stage, army: { ...army }, rows: { ...rows }, challenge, hero: hero ?? null, nu: nu ?? null });
      }
      case 'buyHuan':
        return this.onAction({ kind: 'buyHuan', branch: el.dataset.branch as HuanBranch });
      case 'dauAttack': {
        const dau = this.camp?.dau;
        if (!dau) return;
        if (dau.mode === 'that') return this.onAction({ kind: 'dauThat', side: dau.side, army: { ...dau.army } });
        return this.onAction({ kind: 'dauThanh', target: dau.target, side: dau.side, army: { ...dau.army } });
      }
      case 'dauJoin': {
        const dau = this.camp?.dau;
        if (!dau) return;
        dau.that.ten = this.campaignEl.querySelector<HTMLInputElement>('.dau-ten')?.value ?? dau.that.ten;
        return this.onAction({ kind: 'dauJoin', ten: dau.that.ten });
      }
      case 'dauRank': {
        const dau = this.camp?.dau;
        if (!dau) return;
        dau.step = 'rank';
        dau.that.loi = null;
        this.refreshCampaign(this.getState(), true);
        return this.onAction({ kind: 'dauRank' });
      }
      case 'dauReplay':
        return this.onAction({ kind: 'dauReplay', tran: el.dataset.tran ?? '' });
      case 'dauSave':
      case 'dauLoad': {
        // Tải bản trên mây về (bản lưu ở máy này bị thay) và ghi đè bản trên mây: bấm hai lần. Lưu thường thì một lần.
        const dau = this.camp?.dau;
        if (!dau) return;
        const de = act === 'dauSave' && el.dataset.de === '1';
        const can: TkHoi = act === 'dauLoad' ? 'tai' : de ? 'de' : null;
        if (can && dau.that.hoi !== can) {
          dau.that.hoi = can;
          return this.refreshCampaign(this.getState(), true);
        }
        dau.that.hoi = null;
        return this.onAction(act === 'dauLoad' ? { kind: 'dauLoad' } : { kind: 'dauSave', de });
      }
      case 'maySave':
      case 'mayLoad': {
        // Bảng Cài đặt: như trên.
        const de = act === 'maySave' && el.dataset.de === '1';
        const can: TkHoi = act === 'mayLoad' ? 'tai' : de ? 'de' : null;
        if (can && this.mayHoi !== can) {
          this.mayHoi = can;
          return this.refreshMaySettings(this.getState());
        }
        this.mayHoi = null;
        return this.onAction(act === 'mayLoad' ? { kind: 'mayLoad' } : { kind: 'maySave', de });
      }
      case 'dauLeave': {
        // Bấm hai lần mới rời (xóa tên, chiến công, bản chụp khỏi máy chủ).
        const dau = this.camp?.dau;
        if (!dau) return;
        if (!dau.that.roiHoi) {
          dau.that.roiHoi = true;
          return this.refreshCampaign(this.getState(), true);
        }
        dau.that.roiHoi = false;
        return this.onAction({ kind: 'dauLeave' });
      }
      case 'openFile': {
        const input = this.sheetEl.querySelector<HTMLInputElement>('#save-file');
        if (!input) return;
        // Xóa lựa chọn cũ để chọn lại đúng tệp đó vẫn nạp được.
        input.value = '';
        return input.click();
      }
      case 'openPrivacy':
        this.sheet = { kind: 'quyenRiengTu' };
        this.refreshSheet(this.getState(), true);
        this.sheetEl.querySelector('.sheet-body')?.scrollTo(0, 0);
        return;
      case 'importCode': {
        const box = this.sheetEl.querySelector<HTMLTextAreaElement>('#import-box');
        return this.onAction({ kind: 'importCode', code: box?.value ?? '' });
      }
      default:
        return this.onAction({ kind: act } as HudAction);
    }
  };

  // ---------- Dải tài nguyên (mép trên) ----------

  /** Dải tài nguyên: cấp Điện, các tài nguyên số gọn, dân, nút cài đặt. Chạm dải thì thả bảng kho và thu chi.
   *  Khung dựng lại chỉ khi đổi bộ tài nguyên; số thì thay tại chỗ để không thay nút giữa lúc người chơi chạm. */
  updateTop(state: GameState): void {
    const ids = shownResources(state);
    const key = ids.join();
    if (key !== this.bandKey) {
      this.bandKey = key;
      const dienIc = `<svg class="dien-ic" viewBox="0 0 24 20" aria-hidden="true"><path d="M1 3 Q12 10 23 3 L19.5 11.5 H4.5 Z" fill="currentColor"/><rect x="5" y="11.5" width="14" height="2.4" rx="1" fill="currentColor"/><path d="M6.5 14 v4.5 M10.2 14 v4.5 M13.8 14 v4.5 M17.5 14 v4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
      this.topbar.innerHTML = `<div class="dien-level">${dienIc}<b></b></div>
        <button class="res-strip" data-act="togglePop" data-pop="res" aria-label="${vi.ui.resDetail}">
          ${ids.map((r) => `<span class="res" data-res="${r}" title="${vi.resources[r].name}">${vi.resources[r].icon}<b></b></span>`).join('')}
          <span class="more"></span>
        </button>
        <button class="dan-btn" data-act="danInfo">👥<b></b><i></i></button>
        <button class="icon-btn" data-act="openSettings" aria-label="${vi.ui.settings}">${nutNoi('caiDat')}</button>`;
    }
    const store = storageCap(state);
    const dienEl = this.topbar.querySelector<HTMLElement>('.dien-level')!;
    dienEl.title = buildingName({ type: 'dien', level: 1 }, state);
    dienEl.querySelector('b')!.textContent = String(dienLevel(state));
    // Tốp thợ: hết tốp rảnh thì ô đổi màu, ghi lúc sớm nhất có tốp rảnh.
    const tho = soTho(state);
    const allBusy = tho.ranh === 0 && viecOf(state).length > 0;
    this.thoChip.hidden = tho.tong === 0;
    this.thoChip.classList.toggle('busy', allBusy);
    this.thoChip.classList.toggle('on', this.sheet?.kind === 'tho');
    // Chip thợ là nút mở bảng Thợ hồ: biểu tượng đồng `tho` dựng một lần, số tốp rảnh và đếm ngược chỉ thay chữ.
    if (!this.thoChip.firstElementChild) this.thoChip.innerHTML = `${icDong('tho')}<span></span>`;
    const chip = `${tho.ranh}/${tho.tong}${allBusy ? ` · ${formatClock(thoRanhSau(state))}` : ''}`;
    const chu = this.thoChip.querySelector('span')!;
    if (chu.textContent !== chip) chu.textContent = chip;
    for (const el of this.topbar.querySelectorAll<HTMLElement>('[data-res]')) {
      const v = state.resources[el.dataset.res as ResourceId];
      el.querySelector('b')!.textContent = fmtShort(v);
      el.classList.toggle('full', v >= store);
    }
    const open = this.pop === 'res';
    const strip = this.topbar.querySelector<HTMLElement>('.res-strip')!;
    strip.classList.toggle('on', open);
    strip.setAttribute('aria-expanded', String(open));
    strip.querySelector('.more')!.textContent = open ? '▴' : '▾';
    const free = freeDan(state);
    const room = housing(state);
    const dan = this.topbar.querySelector<HTMLElement>('.dan-btn')!;
    dan.classList.toggle('idle', free > 0);
    dan.title = vi.ui.danTitle(state.dan, room, free);
    dan.querySelector('b')!.textContent = String(state.dan);
    dan.querySelector('i')!.textContent = free > 0 ? `+${free}` : '';

    // Bảng kho: số đúng, sức chứa, thu chi mỗi phút; dân và quân.
    let html = '';
    if (open) {
      const rate = netPerMinute(state);
      const rows = ids.map((r) => {
        const v = state.resources[r];
        const n = Math.round(rate[r]);
        return `<tr><td>${vi.resources[r].icon} ${vi.resources[r].name}</td><td class="${v >= store ? 'full' : ''}"><b>${fmt(v)}</b><small>/${fmt(store)}</small></td>
          <td class="${n < 0 ? 'neg' : 'pos'}">${n < 0 ? '−' + fmt(-n) : '+' + fmt(n)}${vi.ui.perMinute}</td></tr>`;
      });
      rows.push(`<tr><td>👥 ${vi.ui.dan}</td><td><b>${state.dan}</b><small>/${room}</small></td><td class="pos">${vi.ui.freeShort(free)}</td></tr>`);
      const cap = troopCap(state);
      if (cap) rows.push(`<tr><td>⚔️ ${vi.ui.tabArmy}</td><td><b>${troopSpace(state)}</b><small>/${cap}</small></td><td></td></tr>`);
      html = `<table class="res-table">${rows.join('')}</table>`;
    }
    if (html !== this.resHtml) {
      this.resHtml = html;
      this.resDrop.innerHTML = html;
    }
    this.resDrop.hidden = !open;
  }

  // ---------- Dòng tin trên dock: giặc, đói, Tết, thuyền buôn, trinh sát ----------

  /** Các tin đang có, tin gấp (giặc, đói) trước. */
  private alerts(state: GameState): { id: string; text: string; tone: 'bad' | 'tet' | 'info'; act?: string; label?: string; dao?: QuanDaoId }[] {
    const list: ReturnType<Hud['alerts']> = [];
    const raid = state.raid;
    const sideName = { bac: vi.ui.sideBac, tay: vi.ui.sideTay, nam: vi.ui.sideNam, dong: vi.ui.sideDong, namXa: vi.ui.sideNamXa, dongXa: vi.ui.sideDongXa }[raid.side];
    if (raid.phase === 'warning') {
      const secs = Math.max(0, Math.ceil((raid.startsAt - state.clock) / 1000));
      if (raid.foe === 'thuy') {
        list.push({ id: 'giac', text: `🌧️ ${vi.ui.floodWarning(sideName, secs, nextFloodLevel(state))}`, tone: 'bad', act: 'lookRaid', label: vi.ui.floodLook });
        // Cống đang mở: nhắc ruộng nào được bồi, công trình nào sẽ ngập, còn kịp đóng.
        if (hasOpenCong(state)) {
          const p = phuSaPreview(state);
          list.push({ id: 'phuSa', text: vi.ui.phuSaWarning(p.boi.length, p.drown.length), tone: 'info' });
        }
      } else {
        const text =
          raid.foe === 'yeu'
            ? `🌙 ${vi.ui.yeuWarning(sideName, secs)}`
            : raid.foe === 'trieu'
              ? `⚠️ ${vi.ui.trieuWarning(sideName, secs)}`
              : raid.foe === 'han'
                ? `⚠️ ${vi.ui.hanWarning(sideName, secs)}`
                : raid.foe === 'thuyBinh'
                  ? `⛵ ${vi.ui.thuyBinhWarning(sideName, secs)}`
                  : raid.foe === 'thuyHan'
                    ? `⛵ ${vi.ui.thuyHanWarning(sideName, secs)}`
                    : `⚠️ ${vi.ui.raidWarning(sideName, secs)}`;
        list.push({ id: 'giac', text, tone: 'bad', act: 'lookRaid', label: vi.ui.raidLook });
        // Đồn đảo giữ biển đã đốt lửa hiệu, chặn đánh lâu thuyền ngoài khơi.
        const giu = raid.foe === 'thuyHan' ? daoGiuBien(state) : [];
        if (giu.length) list.push({ id: 'luaHieu', text: vi.bien.luaHieuNote(giu.map((d) => vi.bien.donName(d)).join(', '), Math.round(chanThuyen(state) * 100)), tone: 'info' });
      }
    }
    if (raid.phase === 'battle' && raid.battle) {
      const b = raid.battle;
      const left = enemiesLeft(b);
      const ours = alliesLeft(b);
      const text =
        b.floodTo > 0
          ? `🌊 ${vi.ui.floodBattle(Math.floor(b.water * 10) / 10, b.floodTo, left, ours)}`
          : b.foe === 'yeu'
            ? `🌙 ${vi.ui.yeuBattle(left, ours)}`
            : b.foe === 'trieu'
              ? `⚔️ ${vi.ui.trieuBattle(left, ours)}`
              : b.foe === 'han'
                ? `⚔️ ${vi.ui.hanBattle(left, ours)}`
                : b.foe === 'thuyBinh'
                  ? `⛵ ${vi.ui.thuyBinhBattle(left, ours)}`
                  : b.foe === 'thuyHan'
                    ? `⛵ ${vi.ui.thuyHanBattle(left, ours)}`
                    : `⚔️ ${vi.ui.raidBattle(left, ours)}`;
      list.push({ id: 'tran', text, tone: 'bad' });
    }
    if (isStarving(state)) list.push({ id: 'doi', text: `🍚 ${vi.ui.starving}`, tone: 'bad' });
    if (tetOpen(state)) {
      const secs = Math.max(0, Math.ceil((state.tet.openUntil - state.clock) / 1000));
      if (!(state.tet.offered.chung && state.tet.offered.giay)) list.push({ id: 'tet', text: vi.ui.tetBanner(secs), tone: 'tet', act: 'openTet', label: vi.ui.tetOfferBtn });
      else list.push({ id: 'tet', text: vi.ui.tetLeft(secs), tone: 'info', act: 'openTet', label: vi.ui.tet });
    }
    const visit = state.merchant.visit;
    if (visit) {
      const secs = Math.max(0, Math.ceil((visit.leavesAt - state.clock) / 1000));
      list.push({ id: 'thuyen', text: `⛵ ${vi.ui.merchantHere(secs)}`, tone: 'info', act: 'openMerchant', label: vi.ui.merchantOpen });
    }
    // Thuyền chiến đang chở quân ra đảo hay về bến.
    for (const id of ['hoangSa', 'truongSa'] as const) {
      const c = state.dao[id].chuyen;
      if (!c) continue;
      const n = UNIT_TYPES.reduce((sum, k) => sum + c.cho[k], 0);
      const secs = Math.max(0, Math.ceil(c.con / 1000));
      const name = vi.bien.quanDao[id].name;
      list.push({ id: `thuyenChien:${id}`, text: c.ve ? vi.bien.thuyenTickerBack(name, n, secs) : vi.bien.thuyenTicker(name, n, secs), tone: 'info' });
    }
    // Giặc áp sát đảo; trận đảo vừa đánh (hiện một lúc sau trận).
    for (const id of ['hoangSa', 'truongSa'] as const) {
      const con = baoDao(state, id);
      const name = vi.bien.quanDao[id].name;
      if (con !== null) list.push({ id: `giacDao:${id}`, text: vi.bien.tickerApSat(name, Math.ceil(con / 1000)), tone: 'bad', act: 'openQuanDao', label: vi.bien.tickerXem, dao: id });
      const t = state.dao[id].tran;
      if (t && state.clock - t.at < DAO_TIN_MS) {
        const mat = UNIT_TYPES.reduce((n, k) => n + t.mat[k], 0);
        const text = t.thang ? vi.bien.tickerThang(vi.bien.donName(id), mat) : vi.bien.tickerThua(vi.bien.donName(id));
        list.push({ id: `tranDao:${id}:${t.dot}`, text, tone: t.thang ? 'info' : 'bad', act: 'xemDao', label: vi.bien.xemLai, dao: id });
      }
    }
    if (state.benKia.scouts.length) {
      const secs = Math.max(0, Math.ceil((Math.min(...state.benKia.scouts.map((sc) => sc.at)) - state.clock) / 1000));
      list.push({ id: 'trinhSat', text: vi.ui.scoutAway(secs), tone: 'info' });
    }
    // Việc xây sắp xong nhất.
    const jobs = viecOf(state);
    if (jobs.length) {
      const v = jobs.reduce((a, j) => (conLai(state, j) < conLai(state, a) ? j : a));
      list.push({ id: 'xay', text: vi.ui.tickerXay(jobName(state, v), formatClock(conLai(state, v))), tone: 'info', act: 'openTho', label: vi.ui.thoTitle });
    }
    return list;
  }

  /** Dòng tin và nút kỹ năng khi giặc đánh kinh đô. Chữ đếm ngược thay tại chỗ để nút trong tin không bị thay giữa lúc chạm. */
  updateBanners(state: GameState): void {
    const list = this.alerts(state);
    const ids = list.map((a) => a.id).join();
    // Có tin mới (hay tin cũ hết) thì về tin đầu: tin gấp nhất luôn hiện trước.
    if (ids !== this.alertIds) {
      this.alertIds = ids;
      this.alertIndex = 0;
    }
    const i = list.length ? this.alertIndex % list.length : 0;
    const a = list[i];
    const key = a ? `${a.id}|${a.act ?? ''}|${a.label ?? ''}|${a.tone}|${a.dao ?? ''}|${i}/${list.length}` : '';
    if (key !== this.tickerKey) {
      this.tickerKey = key;
      this.ticker.innerHTML = a
        ? `<div class="ticker-item ${a.tone}"><span class="tx"></span>
          ${a.act ? `<button class="btn small ${a.tone === 'bad' ? 'light' : 'bronze'}" data-act="${a.act}"${a.dao ? ` data-dao="${a.dao}"` : ''}>${a.label}</button>` : ''}
          ${list.length > 1 ? `<button class="next" data-act="nextAlert" aria-label="${vi.ui.nextAlert}">${i + 1}/${list.length} ›</button>` : ''}</div>`
        : '';
    }
    if (a) this.ticker.querySelector('.tx')!.textContent = a.text;

    // Nút kỹ năng khi giặc đánh kinh đô: dựng lại khi đổi bộ kỹ năng, còn lại chỉ đổi chữ và trạng thái.
    const b = state.raid.phase === 'battle' ? state.raid.battle : null;
    const skillKey = b ? `${b.id}:${b.skills.join(',')}:${b.hero?.layTrao ? 1 : 0}` : '';
    if (skillKey !== this.raidSkillKey) {
      this.raidSkillKey = skillKey;
      const stolen = b?.hero?.layTrao ? `<button class="btn bronze skill small" disabled>${skillIconImg('noThan')} ${vi.ui.layTrao}</button>` : '';
      this.raidSkills.innerHTML = b ? stolen + b.skills.map((k) => skillButton(b, k, true)).join('') : '';
    }
    if (b) {
      for (const btn of this.raidSkills.querySelectorAll<HTMLButtonElement>('[data-skill]')) {
        syncSkill(btn, b, btn.dataset.skill as SkillId);
      }
    }
  }

  // ---------- Dock: Quân, Phó bản, Xây dựng, Tướng, Lạc hầu ----------

  /** Bảng đang mở là bảng doanh trại (thẻ Quân sáng). */
  private barracksOpen(state: GameState): boolean {
    return this.sheet?.kind === 'building' && findBuilding(state, this.sheet.id)?.type === 'doanhTrai';
  }

  /** Dock bốn thẻ, cột nút bên phải (cột ra trận) và thẻ Lạc hầu bật lên trên dock. */
  updateQuest(state: GameState): void {
    const quest = currentQuest(state);
    const progress = questProgress(state);
    const done = questDone(state);
    const cap = troopCap(state);
    const tab = (o: { act: string; pop?: string; icon: string; label: string; on: boolean; off?: boolean; badge?: string; hot?: boolean; main?: boolean; title?: string }) =>
      `<button class="tab ${o.on ? 'on' : ''} ${o.main ? 'main' : ''}" data-act="${o.act}" ${o.pop ? `data-pop="${o.pop}"` : ''} ${o.title ? `title="${o.title}"` : ''} ${o.off ? 'disabled' : ''}>
        <span class="ic">${o.icon}${o.badge ? `<i class="badge ${o.hot ? 'hot' : ''}">${o.badge}</i>` : ''}</span><span class="lb">${o.label}</span></button>`;
    // Xây dựng nổi tròn ở giữa: việc làm nhiều nhất, ngón cái với tới dễ nhất.
    const dock =
      tab({ act: 'openBarracks', icon: nutNoi('quan'), label: vi.ui.tabArmy, on: this.barracksOpen(state), off: !cap, badge: cap ? `${troopSpace(state)}/${cap}` : '', title: cap ? vi.ui.troopSpace(troopSpace(state), cap) : '' }) +
      tab({ act: 'openBuild', icon: nutNoi('xayDung'), label: vi.ui.build, on: this.sheet?.kind === 'build', main: true }) +
      // Thẻ Tướng mở bảng Tướng (Trang bị, Sức mạnh, Truyện, Thần thú); dấu ⚔️ khi có tướng sẵn sàng ra trận.
      tab({ act: 'tabTuong', icon: nutNoi('tuong'), label: vi.ui.tabHeroes, on: this.sheet?.kind === 'tuong', off: !tuongTheCo(state).length, badge: tuongSan(state) ? '⚔️' : '', hot: true }) +
      tab({ act: 'togglePop', pop: 'quest', icon: nutNoi('lacHau'), label: vi.ui.lacHau, on: this.pop === 'quest', badge: done ? '!' : progress ? `${progress.have}/${progress.need}` : '', hot: done }) +
      `<button class="icon-btn rotate" data-act="rotateView" aria-label="${vi.ui.rotate}" title="${vi.ui.rotate}">${nutNoi('xoay')}</button>`;
    if (dock !== this.dockHtml) {
      this.dockHtml = dock;
      this.dock.innerHTML = dock;
    }
    this.dock.classList.toggle('quest-ready', done);
    // Cột bên phải là cột ra trận (đợt 6 của bản rà soát): Phó bản (có doanh trại mới đánh được), Dã ngoại từ chương 2
    // (`daMo`), Lôi đài, Việt Nam, Đấu thành khi có doanh trại. Thần thú ở thẻ Thần thú của bảng Tướng.
    const step = this.camp?.step;
    const rail =
      tab({ act: 'openCampaign', icon: nutNoi('phoBan'), label: vi.ui.campaign, on: !!step && PHO_BAN_STEPS.includes(step), off: countOf(state, 'doanhTrai') === 0 }) +
      (daMo(state) ? tab({ act: 'goDaNgoai', icon: nutNoi('daNgoai'), label: vi.daNgoai.title, on: step === 'daNgoai' }) : '') +
      (loiDaiMo(state) ? tab({ act: 'goLoiDai', icon: nutNoi('loiDai'), label: vi.loiDai.title, on: step === 'loiDai' }) : '') +
      (vietNamMo(state) ? tab({ act: 'goVietNam', icon: nutNoi('vietNam'), label: vi.vietNam.nut, on: step === 'vietNam', title: vi.vietNam.title }) : '') +
      (dauThanhMo(state) ? tab({ act: 'goDau', icon: nutNoi('dauThanh'), label: vi.dauThanh.title, on: step === 'dau' }) : '');
    if (rail !== this.railHtml) {
      this.railHtml = rail;
      this.rail.innerHTML = rail;
      this.rail.hidden = !rail;
    }

    let pop = '';
    const closePop = (p: 'quest') =>
      `<button class="pop-close" data-act="togglePop" data-pop="${p}" aria-label="${vi.ui.close}">✕</button>`;
    if (this.pop === 'quest') {
      if (!quest || !progress) {
        // Hết truyện rồi thì mở lại được màn hình Hết truyện.
        const ending = state.story.seen.includes('hetTruyen') ? `<div class="quest-foot"><button class="btn small ghost" data-act="openEnding">${icDong('truyen')}${vi.ui.endingOpen}</button></div>` : '';
        pop = `<div class="pop-card quest-card"><h4><span>${icDong('lacHau')}${vi.ui.lacHau}</span>${closePop('quest')}</h4><p>${esc(vi.quests.allDone)}</p>${ending}${soNutHtml(state)}</div>`;
      } else {
        pop = `<div class="pop-card quest-card ${done ? 'ready' : ''}"><h4><span>${icDong('lacHau')}${vi.ui.lacHau}</span>${closePop('quest')}</h4><p>${esc(vi.quests[quest.id])}</p>
          <div class="quest-foot">
            <span class="progress">${progress.have}/${progress.need}</span>
            <span class="reward">${vi.ui.reward}: ${costHtml(null, quest.reward)}</span>
            ${done ? `<button class="btn small bronze" data-act="claimQuest">${vi.ui.claim}</button>` : ''}
          </div>${soNutHtml(state)}</div>`;
      }
    }
    if (pop !== this.popHtml) {
      this.popHtml = pop;
      this.dockPop.innerHTML = pop;
    }
  }

  // ---------- Thanh Hủy, Đặt (thay chỗ dock khi đặt, dời, trải, ghép) ----------

  /**
   * Đổi chế độ thanh dưới. `turnable`: công trình đang đặt, dời xoay được, hiện nút ↻ Xoay. `shape`: đang đắp tường,
   * hiện nút đổi kéo dải thẳng hay khung chữ nhật.
   */
  setMode(mode: HudMode, placeValid = true, hint?: string, turnable = false, shape?: WallShape, placeLabel?: string): void {
    this.mode = mode;
    this.turnable = turnable;
    this.root.classList.toggle('placing', mode !== 'view');
    if (mode !== 'view' && this.pop) {
      this.pop = null;
      const state = this.getState();
      this.updateTop(state);
      this.updateQuest(state);
    }
    // Nút xoay cảnh ở mọi chế độ: lúc đặt, dời, dựng lũy là lúc cần xoay nhất.
    const rotate = `<button class="icon-btn rotate" data-act="rotateView" aria-label="${vi.ui.rotate}" title="${vi.ui.rotate}">${nutNoi('xoay')}</button>`;
    this.bottombar.classList.remove('crowded');
    if (mode === 'view') {
      this.bottombar.innerHTML = '';
      this.hint.hidden = true;
    } else if (mode === 'place' || mode === 'move') {
      const label = placeLabel ?? (mode === 'move' ? vi.ui.moveHere : vi.ui.place);
      // Nút xoay công trình chữ rõ "Xoay", khác nút tròn ⟳ xoay cảnh.
      const turn = turnable
        ? `<button class="btn bronze turn" data-act="rotatePlace" aria-label="${vi.ui.turnTitle}" title="${vi.ui.turnTitle}">${icDong('xoayNha')}${vi.ui.turn}</button>`
        : '';
      this.bottombar.innerHTML = `
        <button class="btn ghost" data-act="cancelPlace">✕ ${vi.ui.cancel}</button>${turn}
        <button class="btn" data-act="confirmPlace" ${placeValid ? '' : 'disabled'}>✓ ${label}</button>${rotate}`;
      this.bottombar.classList.toggle('crowded', turnable);
      this.hint.hidden = false;
      this.hint.textContent = this.placeHint();
    } else if (mode === 'merge') {
      this.bottombar.innerHTML = `<button class="btn ghost" data-act="cancelPlace">✕ ${vi.ui.cancel}</button>${rotate}`;
      this.hint.hidden = false;
      this.hint.textContent = vi.ui.mergeHint;
    } else {
      const toggle = shape
        ? `<button class="btn bronze turn" data-act="toggleWallShape" aria-label="${vi.ui.wallShapeTitle}" title="${vi.ui.wallShapeTitle}">${vi.ui.wallShape[shape]}</button>`
        : '';
      this.bottombar.innerHTML = `<button class="btn" data-act="cancelPlace">✓ ${vi.ui.done}</button>${toggle}${rotate}`;
      this.bottombar.classList.toggle('crowded', !!shape);
      this.hint.hidden = false;
      this.hint.textContent = hint ?? vi.ui.wallHint;
    }
  }

  /** Bật/tắt nút Đặt và đổi dòng gợi ý thành lý do khi chỗ này không đặt được. */
  /** `extra`: thêm vào sau dòng gợi ý khi đặt được (phần gánh về kho của chỗ này). */
  setPlaceValid(valid: boolean, reason?: string, extra?: string): void {
    const btn = this.bottombar.querySelector<HTMLButtonElement>('[data-act="confirmPlace"]');
    if (btn) btn.disabled = !valid;
    if (btn) this.hint.textContent = valid || !reason ? (extra ? `${extra} · ${this.placeHint()}` : this.placeHint()) : reason;
  }

  /** Công trình đang đặt, dời có xoay được không (thanh dưới có nút ↻ Xoay). */
  private turnable = false;

  /** Dòng gợi ý khi đặt, dời công trình. */
  private placeHint(): string {
    if (this.mode === 'move') return vi.ui.moveHint;
    return this.turnable ? vi.ui.placeTurnHint : vi.ui.placeHint;
  }

  /** Đổi tạm dòng gợi ý (chế độ dựng lũy). */
  setHint(text: string): void {
    this.hint.textContent = text;
  }

  // ---------- Bảng trượt ----------

  get openSheet(): Sheet {
    return this.sheet;
  }

  showBuildMenu(state: GameState): void {
    this.sheet = { kind: 'build' };
    this.buildPage = null;
    this.refreshSheet(state);
  }

  showBuilding(state: GameState, id: number): void {
    this.vong.hide();
    this.sheet = { kind: 'building', id };
    this.refreshSheet(state);
  }

  showMerchant(state: GameState): void {
    this.sheet = { kind: 'merchant' };
    this.refreshSheet(state);
  }

  showGiong(state: GameState): void {
    this.showTruyen(state, 'giong');
  }

  showSon(state: GameState): void {
    this.showTruyen(state, 'son');
  }

  showAdv(state: GameState): void {
    this.showTruyen(state, 'adv');
  }

  /** Bảng Tướng ở thẻ Truyện, bảng truyện `id` (chạm tướng ở kinh đô, nút Gióng ở lò rèn). */
  private showTruyen(state: GameState, id: TruyenId): void {
    this.datThe(state, 'truyen');
    this.tuongUi.truyen = id;
    this.sheet = { kind: 'tuong' };
    this.refreshSheet(state);
  }

  /**
   * Đổi thẻ bảng Tướng. Mọi lối đổi thẻ đi qua đây: sang Trang bị thì tướng đang xem phải là tướng đã về (`tuongMo`),
   * không thì về tướng đầu tiên đã về, như mở bảng từ dock.
   */
  private datThe(state: GameState, the: TuongThe): void {
    let ui: TuongUi = { ...this.tuongUi, the, armed: null };
    if (the === 'trang') {
      const kind = tuongMo(state, ui.hero);
      if (kind !== ui.hero) ui = { ...newTuongUi(kind), the, truyen: ui.truyen, tab: ui.tab, che: ui.che };
    }
    this.tuongUi = ui;
  }

  /** Hộp thoại đố sử của việc `viec`, câu `cau` ở lượt `hoi`; có `result` thì hiện kết quả vừa trả lời. */
  showQuiz(viec: number, cau: number, hoi: number, result?: QuizResult): void {
    this.closeQuiz();
    const back = document.createElement('div');
    back.className = 'modal-back quiz-back';
    back.innerHTML = quizHtml(viec, cau, hoi, result);
    this.root.appendChild(back);
  }

  closeQuiz(): void {
    this.root.querySelector('.modal-back.quiz-back')?.remove();
  }

  /** Sổ Lạc hầu: xem lại hướng dẫn chỉ tay và các lời Lạc hầu đã tâu. */
  showSoLacHau(state: GameState, the?: SoThe): void {
    if (the) this.soThe = the;
    this.setPop(null);
    this.sheet = { kind: 'soLacHau' };
    this.refreshSheet(state);
  }

  /** Lời Lạc hầu vừa tới lúc (`lacHau.ts`): vào hàng đợi, hiện từng lời. */
  nhacLacHau(khoa: string): void {
    this.hangLoi.them(khoa);
  }

  /**
   * Khung lời Lạc hầu mỗi khung: rảnh mới nói (không bảng, ô bật lên, vòng nút, đang đặt công trình, truyện, hộp thoại); `ban`
   * là lúc cảnh kinh đô không để xem (bãi chiến, có trận, đang chỉ tay, giao diện che kín). `dt` tính bằng giây.
   */
  updateLacHau(dt: number, ban: boolean): void {
    // Hàng trống và khung đã tắt: khỏi xét lúc rảnh (`modalOpen` dò DOM) mỗi khung.
    if (!this.hangLoi.conLai && !this.lhHtml) return;
    const ranh =
      !ban && !this.sheet && this.camp === null && this.mode === 'view' && (this.pop === null || this.pop === 'res') && this.vong.id === null && !this.storyOpen && !this.modalOpen;
    const l = this.hangLoi.buoc(dt * 1000, ranh);
    const html = l ? loiTheHtml(l) : '';
    if (html !== this.lhHtml) {
      this.lhHtml = html;
      this.lhEl.innerHTML = html;
    }
  }

  /** Bảng Thợ hồ: các tốp thợ và việc đang làm. */
  showTho(state: GameState): void {
    this.sheet = { kind: 'tho' };
    this.refreshSheet(state);
  }

  showCaoLo(state: GameState): void {
    this.showTruyen(state, 'caoLo');
  }

  /**
   * Bảng Tướng. Có `hero` (nút Trang bị, chạm Hai Bà) thì mở thẻ Trang bị của tướng ấy; không ghi (thẻ Tướng ở dock)
   * thì mở thẻ xem lần trước, thẻ ấy chưa có thì thẻ mặc định.
   */
  showTuong(state: GameState, hero?: HeroKind): void {
    const kind = tuongMo(state, hero ?? this.tuongUi.hero);
    if (this.sheet?.kind !== 'tuong' || kind !== this.tuongUi.hero)
      this.tuongUi = { ...newTuongUi(kind), the: this.tuongUi.the, truyen: this.tuongUi.truyen, tab: this.tuongUi.tab, che: this.tuongUi.che };
    const co = tuongTheCo(state);
    const the: TuongThe = hero && co.includes('trang') ? 'trang' : co.includes(this.tuongUi.the) ? this.tuongUi.the : theMacDinh(state);
    this.datThe(state, the);
    this.sheet = { kind: 'tuong' };
    this.refreshSheet(state);
  }

  /** Bảng Tướng ở thẻ Thần thú (chạm thú đi lại trong kinh đô). */
  showThanThu(state: GameState): void {
    this.datThe(state, 'thanThu');
    this.sheet = { kind: 'tuong' };
    this.refreshSheet(state);
  }

  /** Bảng tướng vừa đổi món (mặc, tháo, phân giải): bỏ dấu chờ phân giải; món vừa mất thì bỏ chọn. */
  tuongChanged(state: GameState): void {
    this.tuongUi.armed = null;
    this.tuongUi.chon = this.tuongUi.chon.filter((id) => state.trangBi.kho.some((m) => m.id === id));
    if (this.tuongUi.mon !== null && !state.trangBi.kho.some((m) => m.id === this.tuongUi.mon)) this.tuongUi.mon = null;
  }

  /** Mẫu vừa bấm Áp lần đầu (chờ bấm lần nữa cho chắc). */
  mauArmed: MauId | null = null;
  /** Áp mẫu có đắp bậc thang không (thẻ Mẫu kinh đô, từ chương 2; mặc định bật). */
  mauBac = true;
  /**
   * Áp mẫu cất công trình không có chỗ trong mẫu mà vướng mẫu vào kho cất không (thẻ Mẫu kinh đô; mặc định bật, tắt thì
   * dời tới chỗ trống gần nhất).
   */
  mauCat = true;
  /** Việc xây vừa bấm Hủy lần đầu (chờ bấm lần nữa cho chắc). */
  private cancelArmed: number | null = null;
  /** Đã bấm Tải bản trên mây về một lần ở bảng Cài đặt (bấm lần nữa mới thay bản lưu ở máy này). */
  /** Bảng Cài đặt, mục Tài khoản Google: việc đang chờ bấm lần hai. */
  private mayHoi: TkHoi = null;
  /** Loại bảng đang vẽ trên màn hình, để giữ chỗ cuộn khi vẽ lại cùng bảng. */
  private sheetKindShown = '';
  /** Nhóm đang xem trong bảng Xây dựng; nhớ cho lần mở sau. */
  private buildTab: (typeof BUILD_GROUPS)[number]['key'] = 'congTrinh';
  /** Mục đang chọn trong bảng Xây dựng (`BuildItem.key`); nhớ cho lần mở sau để xây tiếp cùng loại. */
  private buildPick: string | null = null;
  /** Trang đang xem của lưới ảnh nhỏ; null là trang có mục đang chọn (mở bảng, đổi thẻ). */
  private buildPage: number | null = null;
  /** Thẻ đang xem trong bảng doanh trại; nhớ cho lần mở sau. */
  private barracksTab: BarracksTab = 'quan';
  /** Mở bảng công trình từ nút riêng của vòng nút: chỗ cần cuộn tới (bộ chọn CSS), cuộn một lần rồi bỏ. */
  private cuonToi: string | null = null;
  /** Chỗ đang xem trong bảng tướng. */
  private tuongUi: TuongUi = newTuongUi('giong');
  /** Thẻ đang xem của Sổ Lạc hầu (Lời tâu, Lịch). */
  private soThe: SoThe = 'loi';
  /** Ảnh tướng vẽ lúc chơi cho bảng tướng (main.ts gắn vào khi đã có cảnh 3D). */
  anhTuong: AnhTuong | null = null;

  /** Bảng tướng đang mở thì dựng lại (ảnh tướng vừa vẽ xong). */
  refreshTuong(state: GameState): void {
    if (this.sheet?.kind === 'tuong') this.refreshSheet(state);
    if (this.camp?.step === 'daNgoai') this.anhDaNgoai();
  }

  /**
   * Ảnh bán thân tướng vừa vẽ xong: thay emoji ở chip đội Dã ngoại tại chỗ. Không dựng lại bảng, vì ảnh xong từng cái
   * một (chừng 30 ms một ảnh): dựng lại mỗi lần thì bảng nhảy về đầu, nuốt mất lần chạm.
   */
  private anhDaNgoai(): void {
    for (const nut of this.campaignEl.querySelectorAll<HTMLElement>('.da-hero[data-hero]')) {
      const em = nut.querySelector(':scope > em');
      const src = em ? this.anhTuong?.ban(nut.dataset.hero as HeroKind) : null;
      if (!em || !src) continue;
      const img = document.createElement('img');
      img.className = 'da-ban';
      img.src = src;
      img.alt = '';
      img.draggable = false;
      em.replaceWith(img);
    }
  }

  /**
   * Mục thuyền chiến trong bảng bến thuyền khơi (Điện 10): đã có thì chở quân ra quần đảo nào (nút mở bảng quần đảo),
   * chưa có thì nút đóng (bến cấp 3), đang đóng thì khối việc ở đầu bảng.
   */
  private thuyenHtml(state: GameState, b: Building, dao: QuanDaoId): string {
    if (dienLevel(state) < DON_DAO.minDien) return '';
    const head = `<h3>⛵ ${vi.bien.thuyen}</h3>`;
    const open = `<button class="btn ghost" data-act="openQuanDao" data-dao="${dao}">${icDong('donDao')}${vi.bien.donName(dao)}</button>`;
    if (state.dao[dao].thuyen) return `${head}<p class="muted">${vi.bien.thuyenFor(vi.bien.quanDao[dao].name)}</p><div class="actions">${open}</div>`;
    if (buildingThuyen(state, dao)) return '';
    if (b.level < DON_DAO.benCap) return `${head}<p class="muted">${vi.bien.thuyenNeed}</p>`;
    const check = canThuyen(state, dao);
    const free = !!thoRanh(state);
    const time = ` · ${vi.ui.xayTime(formatXay(realMs(state, THUYEN_CHIEN.xayMs)))}`;
    const why = !check.ok ? vi.reasons[check.reason] : !free ? hetThoHtml(state) : '';
    return `${head}<p class="muted">${vi.bien.thuyenFor(vi.bien.quanDao[dao].name)}</p>
      <div class="actions"><button class="btn" data-act="buildThuyen" data-dao="${dao}" ${check.ok && free ? '' : 'disabled'}>⛵ ${vi.bien.thuyenBtn} · ${costHtml(state, THUYEN_CHIEN.cost)}${time}</button></div>
      ${why ? `<div class="why">${why}</div>` : ''}`;
  }

  /** Mục lính đóng ở đồn biên: mỗi binh chủng một hàng, bớt, thêm (không quá quân đang có, trừ phần đóng ở bờ kia). */
  private garrisonHtml(state: GameState, b: Building): string {
    const bank = farBankOf(b.x, b.z);
    if (!bank) return '';
    const here = state.benKia.garrison[bank];
    const other = bank === 'nam' ? state.benKia.garrison.dong : state.benKia.garrison.nam;
    const owned = UNIT_TYPES.filter((k) => state.troops[k] > 0 || here[k] > 0);
    const rows = owned.map((k) => {
      const max = Math.max(0, state.troops[k] - other[k]);
      return `<div class="unit-row army">
        <span class="unit-icon">${vi.units[k].icon}</span>
        <span class="unit-info"><b>${vi.units[k].name}</b><small>${vi.ui.haveTroops(state.troops[k])}</small></span>
        <button class="step" data-act="garrisonDelta" data-id="${b.id}" data-unit="${k}" data-delta="-1" ${here[k] > 0 ? '' : 'disabled'} aria-label="Bớt một lính đóng ở tiền đồn">−</button>
        <b class="count">${here[k]}</b>
        <button class="step" data-act="garrisonDelta" data-id="${b.id}" data-unit="${k}" data-delta="1" ${here[k] < max ? '' : 'disabled'} aria-label="Thêm một lính đóng ở tiền đồn">+</button>
      </div>`;
    });
    return `<h3>🛡️ ${vi.benKia.garrisonTitle}</h3><p class="muted">${vi.benKia.garrisonHint}</p>${owned.length ? `<div class="units">${rows.join('')}</div>` : `<p class="why">${vi.ui.noTroops}</p>`}`;
  }

  /** Bảng Đất bên kia sông của khoảnh bên kia `id`. */
  showBenKia(state: GameState, id: number): void {
    this.sheet = { kind: 'benKia', id };
    this.donPick = null;
    this.refreshSheet(state);
  }

  /** Chọn số lính, hàng đứng khi điều quân đánh đồn. */
  private donPickStep(act: string, el: HTMLElement): void {
    const pick = this.donPick!;
    const state = this.getState();
    const unit = el.dataset.unit as UnitType;
    if (act === 'armyDelta') stepPick(state, pick, unit, Number(el.dataset.delta));
    else if (act === 'armyNu') pickNu(state, pick, el.dataset.nu);
    else if (act === 'armyHero') {
      // Chọn tướng truyện đời tới chương của bậc đồn; tướng kiệt sức thì không chọn được.
      const hero = el.dataset.hero as HeroKind;
      if (campHeroCheck(state, pick.don!, hero).ok) pick.hero = hero;
    } else pick.rows[unit] = nextRow(pick.rows[unit]);
    this.refreshSheet(state);
  }

  /** Bảng quần đảo `id` ngoài biển Đông (vừa chạm vào đảo). */
  showQuanDao(state: GameState, id: QuanDaoId): void {
    this.sheet = { kind: 'quanDao', id };
    this.refreshSheet(state);
  }

  /** Bảng Khoảnh rừng của khoảnh `id` (vừa chạm vào rừng). */
  showKhoanh(state: GameState, id: number): void {
    this.sheet = { kind: 'khoanh', id };
    this.refreshSheet(state);
  }

  showTet(state: GameState): void {
    this.sheet = { kind: 'tet' };
    this.refreshSheet(state);
  }

  showSettings(state: GameState, cai: CaiDatMay): void {
    this.sheet = { kind: 'settings', ...cai };
    this.mayHoi = null;
    this.refreshSheet(state, true);
  }

  /** Chạm công trình: vòng nút quanh công trình thay cho bảng (bảng mở bằng nút ℹ️). */
  showVong(state: GameState, id: number): void {
    this.closeSheet();
    this.vong.show(state, id);
  }

  /** Dựng lại nút của vòng theo state (đủ của, đang có việc xây...). */
  refreshVong(state: GameState): void {
    this.vong.refresh(state);
  }

  /** Đặt vòng nút theo chỗ công trình trên màn hình, mỗi khung. */
  updateVong(state: GameState, project: Project): void {
    const an = !!this.sheet || this.mode !== 'view' || (this.pop !== null && this.pop !== 'res');
    this.vong.update(state, project, an ? null : this.vungTrong());
  }

  /**
   * Bong bóng lời dân mỗi khung: như vòng nút, mở bảng, ô bật lên hay đang đặt công trình thì dân im; `im` là lúc cảnh
   * kinh đô không phải để xem (bãi chiến, Đấu thành, có trận, giao diện che kín).
   */
  updateLoiDan(state: GameState, nguon: DanNguon, dt: number, im: boolean): void {
    const an = !!this.sheet || this.mode !== 'view' || (this.pop !== null && this.pop !== 'res') || this.vong.id !== null;
    this.loiDan.update(state, nguon, an ? null : this.vungTrong(), dt, im);
  }

  /** Phần màn hình không bị dải tài nguyên, cột Dock bên trái, dòng tin che (chưa tính bảng trượt). */
  private vungTrong(): { left: number; top: number; right: number; bottom: number } {
    const h = window.innerHeight;
    const top = this.topbar.getBoundingClientRect().bottom;
    const left = this.dock.getBoundingClientRect().right;
    let bottom = h;
    const t = this.ticker.getBoundingClientRect();
    if (t.height > 0 && t.top > h / 2) bottom = Math.min(bottom, t.top);
    return { left, top, right: window.innerWidth, bottom };
  }

  closeSheet(): void {
    this.vong.hide();
    const was = this.sheet !== null;
    this.sheet = null;
    this.donPick = null;
    this.cancelArmed = null;
    this.sheetKindShown = '';
    this.sheetEl.classList.remove('open');
    this.root.classList.remove('sheet-open');
    // Tắt thẻ đang sáng trên dock ngay, không chờ lần vẽ sau.
    if (was) this.updateQuest(this.getState());
  }

  /** Tâm của phần màn hình không bị dải tài nguyên, dock và bảng trượt che, để camera đưa công trình đang chọn vào đó. */
  freeCenter(): { x: number; y: number } {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const top = this.topbar.offsetTop + this.topbar.offsetHeight;
    // Cột Dock bên trái chiếm bề ngang; đo bằng offset* (không tính phần đang trượt).
    const left = this.dock.offsetLeft + this.dock.offsetWidth;
    if (!this.sheet) return { x: (left + w) / 2, y: (top + h) / 2 };
    // Bảng là ngăn kéo dưới đáy: lấy mép trên bảng lúc đã trượt lên hẳn (offsetTop không tính phần đang trượt).
    return { x: (left + w) / 2, y: (top + Math.min(h, this.sheetEl.offsetTop)) / 2 };
  }

  /** Vẽ lại bảng đang mở. Bỏ qua nếu nội dung không đổi để không làm mất lần chạm của người chơi. */
  /**
   * Dựng lại riêng mục Tài khoản Google của bảng Cài đặt (máy chủ vừa trả lời, hay vừa bấm lần đầu một nút phải bấm
   * hai lần); phần còn lại của bảng giữ nguyên, kể cả mã lưu đang dán dở.
   */
  refreshMaySettings(state: GameState): void {
    if (this.sheet?.kind !== 'settings') return;
    const el = this.sheetEl.querySelector<HTMLElement>('.may-settings');
    if (el) el.innerHTML = cloudSettingsHtml(state, this.mayHoi);
  }

  refreshSheet(state: GameState, force = false): void {
    if (!this.sheet) return;
    if (this.sheet.kind === 'settings' && !force) return;
    let title = '';
    let body = '';
    if (this.sheet.kind === 'build') {
      title = `${icDong('xayDung')}${vi.ui.buildTitle}`;
      body = this.buildMenuHtml(state);
    } else if (this.sheet.kind === 'building') {
      const b = findBuilding(state, this.sheet.id);
      const dung = b ? undefined : pendingBuilding(state, this.sheet.id);
      if (dung) {
        // Công trình đang dựng mới: chưa vào kinh đô, bảng chỉ có việc xây; xong thì thành bảng công trình như thường.
        title = `${anhDau(dung.type)}${buildingName(dung, state)}`;
        body = pendingHtml(state, dung, this.cancelArmed);
      } else {
        if (!b) return this.closeSheet();
        title = `${anhDau(b.type)}${buildingName(b, state)}`;
        // Doanh trại: số chỗ quân nằm trên đầu bảng, nhường chỗ cho các thẻ.
        if (b.type === 'doanhTrai') title += ` <small class="head-chip">${vi.ui.troopChip(troopSpace(state), troopCap(state), doanhCount(state))}</small>`;
        body = this.buildingHtml(state, b.id);
      }
    } else if (this.sheet.kind === 'tho') {
      title = `${icDong('tho')}${vi.ui.thoTitle}`;
      body = thoHtml(state, this.cancelArmed);
    } else if (this.sheet.kind === 'soLacHau') {
      title = `${icDong('lacHau')}${vi.lacHau.title}`;
      body = soLacHauHtml(state, this.soThe);
    } else if (this.sheet.kind === 'merchant') {
      if (!state.merchant.visit) return this.closeSheet();
      title = `${icDong('thuyen')}${vi.ui.merchantTitle}`;
      body = this.merchantHtml(state);
    } else if (this.sheet.kind === 'tuong') {
      title = `${icDong('tuong')}${vi.trangBi.title}`;
      body = bangTuongHtml(state, this.tuongUi, this.anhTuong);
    } else if (this.sheet.kind === 'khoanh') {
      // Đã phát xong thì đóng bảng.
      if (state.khoanh.includes(this.sheet.id)) return this.closeSheet();
      title = `${icDong('rung')}${vi.ui.khoanhTitle}`;
      body = khoanhHtml(state, this.sheet.id);
    } else if (this.sheet.kind === 'quanDao') {
      title = `${icDong('dao')}${vi.bien.quanDao[this.sheet.id].name}`;
      body = quanDaoHtml(state, this.sheet.id, this.cancelArmed, thoRanh(state) ? '' : hetThoHtml(state));
    } else if (this.sheet.kind === 'benKia') {
      title = `${icDong('benKia')}${vi.benKia.title}`;
      if (this.donPick) for (const k of UNIT_TYPES) this.donPick.army[k] = Math.min(this.donPick.army[k], state.troops[k]);
      body = benKiaHtml(state, this.sheet.id, this.donPick);
    } else if (this.sheet.kind === 'tet') {
      title = `${icDong('tet')}${vi.ui.tet}`;
      body = tetHtml(state);
    } else if (this.sheet.kind === 'quyenRiengTu') {
      const q = vi.quyenRiengTu;
      title = `${icDong('caiDat')}${q.title}`;
      body = `${quyenRiengTuHtml()}
        <div class="actions"><button class="btn small ghost" data-act="openSettings">${q.back}</button>
        <a class="btn small ghost" href="${TRANG_QRT}" target="_blank" rel="noopener">${q.trangRieng}</a></div>`;
    } else {
      title = `${icDong('caiDat')}${vi.ui.settings}`;
      body = this.settingsHtml(state, this.sheet);
    }
    const html = `<div class="sheet-head"><h2>${title}</h2><button class="close" data-act="closeSheet" aria-label="${vi.ui.close}">✕</button></div>
      <div class="sheet-body">${body}</div>`;
    const veLai = html !== this.sheetHtml || force;
    if (veLai) {
      // Bảng Xây dựng vẽ lại (đổi mục chọn, đủ tiền...), bảng tướng vẽ lại (chọn món, mặc đồ, hình tướng vừa vẽ xong)
      // thì giữ chỗ đã cuộn.
      const body = this.sheetEl.querySelector('.sheet-body');
      const top = body?.scrollTop ?? 0;
      const same = (this.sheet.kind === 'build' || this.sheet.kind === 'tuong') && this.sheetKindShown === this.sheet.kind;
      this.sheetHtml = html;
      this.sheetEl.innerHTML = html;
      if (same) {
        this.sheetEl.querySelector('.sheet-body')?.scrollTo(0, top);
      }
      this.sheetKindShown = this.sheet.kind;
    }
    fillXay(this.sheetEl, state);
    fillDao(this.sheetEl, state);
    fillThuoc(this.sheetEl, state);
    fillLich(this.sheetEl, state);
    if (this.cuonToi && this.sheet.kind === 'building') {
      const el = this.sheetEl.querySelector(this.cuonToi)?.closest('.unit-row');
      el?.scrollIntoView({ block: 'center' });
      this.cuonToi = null;
    }
    const opening = !this.sheetEl.classList.contains('open');
    this.sheetEl.classList.toggle('build', this.sheet.kind === 'build');
    this.sheetEl.classList.toggle('tall', this.sheet.kind === 'build' || this.sheet.kind === 'tuong' || this.barracksOpen(state));
    // Bảng doanh trại: thẻ cột trái, nội dung cuộn riêng; màn thấp thì cao như bảng Xây dựng.
    this.sheetEl.classList.toggle('trai', this.barracksOpen(state));
    // Thẻ Trang bị của bảng Tướng phủ cả màn hình (ba cột: tướng, thẻ tướng và ô đồ, túi đồ với thanh nút). Thẻ Sức
    // mạnh, Truyện, Thần thú có tiêu của (rèn, huân công, cho ăn, lễ vật) nên là bảng cao, còn thấy dải tài nguyên.
    this.sheetEl.classList.toggle('tg-full', this.sheet.kind === 'tuong' && this.tuongUi.the === 'trang');
    this.sheetEl.classList.toggle('tg-the', this.sheet.kind === 'tuong' && this.tuongUi.the !== 'trang');
    this.sheetEl.classList.add('open');
    this.root.classList.add('sheet-open');
    // Bảng vừa vẽ lại hay vừa đổi cỡ (thẻ lớp ở trên): tiêu đề dài lấn chỗ rồng đầu bảng thì ẩn rồng.
    if (veLai || opening) xetRongDau(this.sheetEl.querySelector('.sheet-head'));
    // Thẻ Lạc hầu nằm đúng chỗ bảng: mở bảng thì đóng thẻ.
    if (this.pop === 'quest') this.pop = null;
    if (opening) this.updateQuest(state);
  }

  private buildMenuHtml(state: GameState): string {
    const { tabs, note, items, prefer, foot } = this.buildMenuData(state);
    this.buildPick = pickOf(items, this.buildPick, prefer);
    // Dòng ghi chú đầu bảng (lời nhắc một dòng, hay hàng nút của thẻ Mẫu kinh đô) ăn bớt chiều cao của lưới.
    const { cols, rows } = Hud.buildGrid(!note ? 0 : note.includes('mau-bac') ? 44 : 26);
    const per = cols * rows;
    const page = Math.min(this.buildPage ?? pageOf(items, this.buildPick, per), pageCount(items.length, per) - 1);
    this.buildPage = page;
    return `${tabs}${note}${xayDungHtml(items, this.buildPick, foot, { page, cols, rows })}`;
  }

  /**
   * Cỡ một trang lưới ảnh nhỏ trong bảng Xây dựng, cho ảnh lớn, nút Xây và cả trang vừa bảng mà không phải cuộn: số
   * cột, hàng theo cỡ cột lưới của ngăn kéo dưới đáy; `noteH` là chiều cao dòng ghi chú đầu bảng (điểm CSS).
   */
  private static buildGrid(noteH = 0): { cols: number; rows: number } {
    // Bảng là ngăn kéo dưới đáy chia ba cột (thẻ nhóm 132px, ảnh lớn, lưới), cao 300px, màn thấp thì chừa dải tài
    // nguyên phía trên (`.sheet.build` trong style.css); lưới là cột thứ ba, ô rộng chừng 64px. Bật khung đồng thau
    // thì bảng đặt giữa hai góc dưới, thấp hơn một chút (`khungDo`, cùng công thức với CSS khối KHUNG ĐỒNG THAU).
    const kd = document.documentElement.dataset.khung ? khungDo(window.innerHeight) : null;
    const gridW = (window.innerWidth - (kd ? 2 * kd.le : 112) - 32 - 132 - 28) / 2.1;
    // Bảng hẹp đi vì khung: ô nhỏ hơn chút (56) cho màn ngoài Fold5 vẫn 4 cột × 2 hàng, khỏi 3 cột × 1 hàng.
    const cols = Math.max(3, Math.min(8, Math.floor(gridW / (kd ? 56 : 64))));
    const cell = gridW / cols;
    const room = (kd ? kd.bangCao : Math.min(300, window.innerHeight - 78)) - 50 - 22 - 42 - noteH;
    return { cols, rows: Math.max(1, Math.min(4, Math.floor(room / (cell * 0.75 + 22)))) };
  }

  /**
   * Thẻ chọn nhóm, dòng ghi chú, các mục của nhóm đang xem trong bảng Xây dựng, mục nên chọn sẵn và ghi chú cuối bảng.
   */
  private buildMenuData(state: GameState): { tabs: string; note: string; items: BuildItem[]; prefer?: string; foot?: string } {
    // Đắp đất là việc của dân, không phải công trình: chỉ hiện từ chương 2.
    const raise: BuildItem | null = inChapter2(state)
      ? { key: 'raise', act: 'chooseRaise', pic: null, icon: '⛰️', name: vi.ui.dapDat, meta: '1×1 ô', desc: vi.ui.dapDatDesc, go: goLabel('chooseRaise', false, false) }
      : null;
    // Công trình của chương 2–5 chỉ hiện khi đã sang chương ấy.
    const chapter = chapterNow(state);
    const shownOf = (types: BuildingType[]) =>
      types.filter((type) => (CHAPTER_OF[BUILDINGS[type].unlock ?? ''] ?? 1) <= chapter && (!TET_TYPES.includes(type) || tetStarted(state)));
    const card = (type: BuildingType): BuildItem => {
      const def = BUILDINGS[type];
      const have = usedOf(state, type);
      const max = limitOf(state, type);
      let why = unlockWhy(state, type);
      let badge: string | undefined;
      if (why) {
        badge = '🔒';
      } else if (dienLevel(state) < def.minDien) {
        why = vi.ui.canDienCap(def.minDien);
        badge = `Đ${def.minDien}`;
      } else if (def.barracksLevel && barracksLevel(state) < def.barracksLevel) {
        why = vi.ui.needBarracks(def.barracksLevel);
        badge = `Trại ${def.barracksLevel}`;
      }
      // Đường đầy giới hạn vẫn trải đè đổi vật liệu được.
      else if (have >= max && !isRoad(type)) {
        why = vi.reasons.datGioiHan;
        badge = `${have}/${max}`;
      } else if (!canAfford(state, def.buildCost)) why = vi.reasons.thieuTaiNguyen;
      const ms = xayMs(type, 1);
      if (!why && ms > 0 && !thoRanh(state)) why = hetThoHtml(state);
      // Bốn loại đường chung một giới hạn, ghi ở đầu nhóm.
      const count = isRoad(type) ? '' : ` · ${vi.ui.count(have, max)}`;
      const time = ms > 0 ? ` · ${vi.ui.xayTime(formatXay(realMs(state, ms)))}` : '';
      return {
        key: type,
        act: 'chooseBuild',
        attrs: `data-type="${type}"`,
        pic: thumbUrl(type),
        icon: vi.buildings[type].icon,
        name: vi.buildings[type].name,
        meta: `${def.w}×${def.d} ô${count}${time}`,
        cost: costHtml(state, def.buildCost),
        why,
        badge,
        desc: vi.buildings[type].desc,
        go: goLabel('chooseBuild', isRoad(type), isDecor(type)),
      };
    };
    // Ụ nỏ dựng trên đoạn thành Cổ Loa có sẵn, không chiếm đất: có từ chương 4.
    let uNo: BuildItem | null = null;
    if (inChapter4(state)) {
      const have = uNoCount(state);
      const max = uNoLimit(state);
      const why = have >= max ? vi.reasons.datGioiHan : !canAfford(state, U_NO.cost) ? vi.reasons.thieuTaiNguyen : '';
      uNo = {
        key: 'uNo',
        act: 'chooseUNo',
        pic: thumbUrl('uNo'),
        icon: '🎯',
        name: vi.ui.uNo,
        meta: vi.ui.uNoCard(have, max),
        cost: costHtml(state, U_NO.cost),
        why,
        go: goLabel('chooseUNo', false, false),
      };
    }
    // Công cụ dọn đường, đồ trang trí: chạm từng ô như khi trải.
    const clear: BuildItem = {
      key: 'clear',
      act: 'chooseClear',
      pic: null,
      icon: '🧹',
      name: vi.ui.clearDecor,
      meta: vi.ui.clearDecorDesc,
      go: goLabel('chooseClear', false, false),
    };
    // Các nhóm thẻ chọn ở đầu bảng; mỗi lần chỉ hiện một nhóm cho khỏi cuộn dài trên điện thoại. Thẻ Kho cất chỉ hiện
    // khi trong kho có đồ (hay đang xem thẻ ấy).
    const catN = state.khoCat.length;
    const tabs = BUILD_GROUPS.filter(({ key }) => key !== 'cat' || catN > 0 || this.buildTab === 'cat')
      .map(
        ({ key }) =>
          `<button class="tab ${key === this.buildTab ? 'on' : ''}" data-act="buildTab" data-tab="${key}">${vi.ui.buildGroups[key]}${key === 'cat' && catN ? ` (${catN})` : ''}</button>`,
      )
      .join('');
    const group = BUILD_GROUPS.find((g) => g.key === this.buildTab)!;
    if (group.key === 'mau') {
      const { items, prefer } = mauItems(state, this.mauArmed, this.mauBac, this.mauCat);
      // Nút bật tắt cất công trình thừa, và từ chương 2 (mở đắp đất) đắp bậc thang: chung một hàng cho bảng khỏi phải
      // cuộn, lời giải thích để cuối bảng.
      const bac = bacThangMo(state);
      const nut = [
        bac ? `<button class="btn ghost" data-act="mauBac">${vi.ui.mauBac(this.mauBac)}</button>` : '',
        `<button class="btn ghost" data-act="mauCat">${vi.ui.mauCat(this.mauCat)}</button>`,
      ].join('');
      // Các lời nhắc gộp một khối, đặt vào ô `foot` của lưới bảng (nhiều khối cùng ô thì chồng lên nhau).
      const hints = [bac ? vi.ui.mauBacHint : '', vi.ui.mauCatHint, vi.ui.mauHint].filter(Boolean).map((t) => `<p>${t}</p>`).join('');
      const foot = `<div class="muted xd-foot">${hints}</div>`;
      return { tabs: `<div class="build-tabs">${tabs}</div>`, note: `<p class="mau-bac">${nut}</p>`, items, prefer, foot };
    }
    if (group.key === 'cat') {
      const items = nhomCat(state).map((g): BuildItem => {
        const def = BUILDINGS[g.type];
        const cost = moveCost({ type: g.type });
        const why = state.raid.phase !== 'idle' ? vi.reasons.dangCoGiac : !canAfford(state, cost) ? vi.reasons.thieuTaiNguyen : '';
        return {
          key: `cat:${g.type}:${g.level}:${g.damaged ? 1 : 0}`,
          act: 'chooseCat',
          attrs: `data-id="${g.ids[0]}"`,
          pic: thumbUrl(g.type),
          icon: vi.buildings[g.type].icon,
          name: buildingName(g, state),
          meta: vi.ui.catMeta(g.ids.length, def.w, def.d, g.damaged),
          cost: costHtml(state, cost),
          why,
          desc: vi.ui.catDesc,
          go: vi.ui.datLai,
        };
      });
      const note = items.length ? '' : `<p class="muted">${vi.ui.catTrong}</p>`;
      return { tabs: `<div class="build-tabs">${tabs}</div>`, note, items };
    }
    const cards = shownOf(group.types).map(card);
    const note =
      group.key === 'duong'
        ? `<p class="muted">${vi.ui.roadCount(usedOf(state, 'duongDat'), limitOf(state, 'duongDat'))}. ${vi.ui.decorOnly}</p>`
        : group.key === 'trangTri'
          ? `<p class="muted">${vi.ui.decorOnly}</p>`
          : '';
    const items = group.key === 'congTrinh' ? [...cards, uNo, raise] : group.key === 'trangTri' ? [...cards, clear] : cards;
    return { tabs: `<div class="build-tabs">${tabs}</div>`, note, items: items.filter((i): i is BuildItem => !!i) };
  }

  private buildingHtml(state: GameState, id: number): string {
    const b = findBuilding(state, id)!;
    const def = BUILDINGS[b.type];
    const pips = Array.from({ length: def.maxLevel }, (_, i) => `<i class="${i < b.level ? 'on' : ''}"></i>`).join('');
    const rows: string[] = [];
    if (def.maxLevel > 1) {
      rows.push(`<div class="stat"><span>${vi.ui.level}</span><span>${b.level}/${def.maxLevel} <span class="level-pips">${pips}</span></span></div>`);
    }
    const prod = def.production[b.level - 1];
    if (RESOURCE_IDS.some((r) => (prod[r] ?? 0) > 0)) {
      rows.push(`<div class="stat"><span>${vi.ui.production}</span><span>${prodHtml(outputIn(state, b))}</span></div>`);
      // Bên kia sông: đặc sản thêm phần làm ra; cầu hư thì dân bên này không sang làm được.
      const dat = dacSanOf(b);
      if (dat && !cutOff(state, b)) rows.push(`<div class="stat"><span></span><span class="muted">${vi.benKia.dacSan[dat].icon} ${vi.benKia.dacSanBonus(vi.benKia.dacSan[dat].name, Math.round(DAC_SAN_BONUS * 100))}</span></div>`);
      if (cutOff(state, b)) rows.push(`<p class="why warn">${vi.benKia.cutOff}</p>`);
      if (b.level < def.maxLevel) {
        rows.push(`<div class="stat"><span>${vi.ui.nextLevel}</span><span>${prodHtml(def.production[b.level])}</span></div>`);
      }
    }
    const fishRate = (n: number) => `🐟 ${fmt(n)}${vi.ui.perMinute}`;
    if (b.type === 'langChai') {
      rows.push(`<div class="stat"><span>${vi.ui.fishHere}</span><span>${fishRate(fishIn(state, b))}</span></div>`);
      if (b.level < def.maxLevel) rows.push(`<div class="stat"><span>${vi.ui.nextLevel}</span><span>${fishRate(CA_PER_MIN[b.level])}</span></div>`);
    }
    if (b.type === 'benKhoi') {
      // Cá biển của bến này, và thuyền ra ngư trường quanh quần đảo nào (bến chẵn Hoàng Sa, bến lẻ Trường Sa).
      rows.push(`<div class="stat"><span>${vi.ui.seaFishHere}</span><span>${fishRate(fishIn(state, b))}</span></div>`);
      if (b.level < def.maxLevel) rows.push(`<div class="stat"><span>${vi.ui.nextLevel}</span><span>${fishRate(CA_BIEN_PER_MIN[b.level])}</span></div>`);
      const ground = seaRoute(b, seaIndex(state, b)).quanDao;
      rows.push(`<div class="stat"><span>${vi.ui.seaGround}</span><span>${vi.bien.icon} ${vi.bien.quanDao[ground].name}</span></div>`);
      rows.push(`<div class="actions"><button class="btn bronze" data-act="seeIsland" data-dao="${ground}">${vi.bien.icon} ${vi.bien.seeIsland}</button></div>`);
      rows.push(this.thuyenHtml(state, b, ground));
    }
    rows.push(...ganhRows(state, b));
    if (b.type === 'donBien') rows.push(this.garrisonHtml(state, b));
    if (b.type === 'banLang') {
      const id = plotAt(b.x, b.z);
      if (id !== null) rows.push(`<div class="stat"><span>${vi.benKia.villageMakes}</span><span>${b.damaged ? '—' : prodHtml(villageOutput(state, id))}</span></div>`);
      if (b.damaged) rows.push(`<p class="why warn">${vi.benKia.villageWrecked}</p>`);
    }
    if (PHU_SA_TYPES.includes(b.type) && b.boi && !b.damaged) {
      rows.push(`<div class="stat"><span>${vi.ui.phuSa}</span><span>${vi.ui.phuSaRow(Math.round(PHU_SA_BONUS * 100))}</span></div>`);
    }
    if (b.type === 'congDe') rows.push(this.congHtml(state, b));
    if (b.type === 'nhaThuoc') rows.push(nhaThuocHtml(state, b));
    if (b.type === 'congThanh') {
      const shot = (lv: number) => vi.ui.gateShot(CONG_THANH.dmg[lv - 1], CONG_THANH.targets[lv - 1]);
      rows.push(`<div class="stat"><span>${vi.ui.gateGuard}</span><span>${shot(b.level)}</span></div>`);
      if (b.level < def.maxLevel) rows.push(`<div class="stat"><span>${vi.ui.nextLevel}</span><span>${shot(b.level + 1)}</span></div>`);
    }
    const slots = slotsOf(b);
    if (slots) {
      const free = freeDan(state);
      rows.push(`<div class="stat workers"><span>${vi.ui.workers}</span><span>
        <button class="step" data-act="workers" data-id="${b.id}" data-delta="-1" ${b.workers > 0 ? '' : 'disabled'} aria-label="Bớt một người">−</button>
        <b>${b.workers}/${slots}</b>
        <button class="step" data-act="workers" data-id="${b.id}" data-delta="1" ${b.workers < slots && free > 0 ? '' : 'disabled'} aria-label="Thêm một người">+</button>
      </span></div>`);
      rows.push(`<div class="stat"><span></span><span class="muted">${vi.ui.freeDan(free)}</span></div>`);
    }
    if (def.housing) {
      const next = b.level < def.maxLevel ? ` → ${def.housing[b.level]}` : '';
      rows.push(`<div class="stat"><span>${vi.ui.housing}</span><span>${def.housing[b.level - 1]}${next}</span></div>`);
    }
    if (def.storage) {
      const next = b.level < def.maxLevel ? ` → +${fmt(def.storage[b.level])}` : '';
      rows.push(`<div class="stat"><span>${vi.ui.storage}</span><span>+${fmt(def.storage[b.level - 1])}${next}</span></div>`);
    }
    if (isBridge(b.type)) {
      // Cầu đứng trên sông: lũ cuốn tùy cấp cầu, không theo nền đất.
      rows.push(`<div class="stat"><span>${vi.ui.bridgeFloodLabel}</span><span class="muted">${vi.ui.bridgeFlood(BRIDGE_FLOOD[b.level - 1] ?? Infinity)}</span></div>`);
      if (b.level < def.maxLevel) rows.push(`<div class="stat"><span>${vi.ui.nextLevel}</span><span class="muted">${vi.ui.bridgeFlood(BRIDGE_FLOOD[b.level] ?? Infinity)}</span></div>`);
      rows.push(`<p class="muted">${vi.ui.bridgeRings}</p>`);
    } else if (inChapter2(state)) {
      const ground = groundOf(state, b);
      const tol = floodToleranceOf(b.type);
      rows.push(`<div class="stat"><span>${vi.ui.ground}</span><span>${vi.ui.groundLevel(ground)}</span></div>`);
      rows.push(`<div class="stat"><span></span><span class="muted">${tol >= 9 ? vi.ui.floodImmune : vi.ui.floodRisk(ground + tol)}</span></div>`);
    }
    if (b.type === 'dien') {
      rows.push(`<div class="stat"><span>${vi.ui.storage}</span><span>${fmt(storageCap(state))}</span></div>`);
      rows.push(`<div class="stat"><span>${vi.ui.dan}</span><span>${state.dan}/${housing(state)}</span></div>`);
      rows.push(`<div class="stat"><span>${vi.ui.khoanhCount}</span><span>${state.khoanh.length}/${KHOANH_N * KHOANH_N}</span></div>`);
    }

    if (b.type === 'lauNo') {
      const shot = (lv: number) => vi.ui.gateShot(LAU_NO.dmg[lv - 1], LAU_NO.targets);
      rows.push(`<div class="stat"><span>${vi.ui.lauNoShots}</span><span>${shot(b.level)}</span></div>`);
      if (b.level < def.maxLevel) rows.push(`<div class="stat"><span>${vi.ui.nextLevel}</span><span>${shot(b.level + 1)}</span></div>`);
    }
    if (isDecor(b.type)) rows.push(`<div class="stat"><span></span><span class="muted">${vi.ui.decorOnly}</span></div>`);
    if (b.type === 'doanhTrai') {
      const per = BUILDINGS.doanhTrai.troopCap![b.level - 1] ?? 0;
      rows.push(`<div class="stat"><span>${vi.ui.barracksCap(capOf(state, b), per, doanhCount(state))}</span></div>`);
    }
    const home = UNIT_TYPES.find((k) => UNITS[k].home === b.type);
    if (home) rows.push(this.homeHtml(state, home));
    if (TET_TYPES.includes(b.type)) rows.push(tetHtml(state));
    if (b.type === 'langChai' || b.type === 'benKhoi') {
      // Cả kinh đô: cá mỗi phút, phần ăn của dân và lính, số gạo cá đỡ được; cá đủ ăn thì báo dựng thêm chưa có ích
      // (bến thuyền khơi vẫn có ích vì vỏ ốc).
      const fish = fishPerMinute(state);
      const food = foodPerMinute(state);
      rows.push(`<div class="stat"><span>${vi.ui.fishAll}</span><span>${fishRate(fish)}</span></div>`);
      rows.push(`<div class="stat"><span>${vi.ui.foodAll}</span><span>${vi.resources.gao.icon} ${fmt(food)}${vi.ui.perMinute}</span></div>`);
      rows.push(`<div class="stat"><span>${vi.ui.fishSaved}</span><span>${vi.resources.gao.icon} ${fmt(Math.min(fish, food))}${vi.ui.perMinute}</span></div>`);
      if (fish >= food) rows.push(`<div class="stat"><span></span><span class="muted">${b.type === 'benKhoi' ? vi.ui.seaFishEnough : vi.ui.fishEnough}</span></div>`);
    }
    if (b.type === 'dien' && tetStarted(state)) {
      rows.push(`<h3>🎋 ${vi.ui.blessTitle}</h3>${blessingHtml(state)}`);
      rows.push(`<div class="actions"><button class="btn bronze" data-act="openTet">${icDong('tet')}${vi.ui.tet}</button></div>`);
    }
    // Rèn binh khí cần lò rèn cấp 6, tức là từ chương 2 (Điện cấp 6).
    if (b.type === 'loRen' && inChapter2(state)) rows.push(armsHtml(state));
    // Lò rèn rèn đồ sắt cho Gióng: nút mở bảng truyện Gióng. Điện: một nút Tướng mở bảng Tướng (như vòng nút).
    if (b.type === 'loRen' && giongAppeared(state) && !state.giong.ascended) {
      rows.push(`<div class="actions"><button class="btn bronze" data-act="openGiong">${icDong('ren')}${vi.ui.giongForge}</button></div>`);
    }
    if (b.type === 'dien' && tuongTheCo(state).length) {
      rows.push(`<div class="actions"><button class="btn bronze" data-act="openTuong">${icDong('tuong')}${vi.ui.tabHeroes}</button></div>`);
    }
    if (b.type === 'thanh' && b.uNo) {
      rows.push(`<div class="stat"><span>🎯&nbsp;${vi.ui.uNo}</span><span>${b.uNo === 'hu' ? vi.ui.uNoHu : vi.ui.uNoOn}</span></div>`);
      rows.push(`<p class="muted">${vi.ui.uNoDesc}</p>`);
    }
    if ((b.type === 'dien' || b.type === 'thanh') && advLook(state)) {
      rows.push(`<div class="stat"><span>${vi.ui.citadelTitle}</span><span>${vi.ui.ringsNow(wallRings(state))}</span></div>`);
    }

    const actions: string[] = [];
    // Công trình hư: báo và nút sửa đầu mục. Doanh trại thì để trên các thẻ, thẻ nào cũng thấy.
    let repair = '';
    if (b.damaged) {
      const rc = repairCost(b);
      repair = `<div class="why">${vi.ui.damaged}</div>
        <button class="btn bronze" data-act="repair" data-id="${b.id}" ${canAfford(state, rc) && state.raid.phase !== 'battle' ? '' : 'disabled'}>
        ${vi.ui.repair} · ${costHtml(state, rc)}</button>`;
      if (b.type !== 'doanhTrai') actions.push(repair);
    }
    // Cống đê: đóng mở lúc nào cũng được, kể cả giữa mùa lũ.
    if (b.type === 'congDe' && !b.damaged) {
      actions.push(`<button class="btn bronze" data-act="toggleCong" data-id="${b.id}">${b.mo ? vi.ui.congClose : vi.ui.congOpen}</button>`);
    }
    if (b.type === 'thanh' && b.uNo === 'hu') {
      // Sửa thành trước rồi mới sửa được ụ trên mặt thành.
      const rc = uNoRepairCost();
      const can = !b.damaged && canAfford(state, rc) && state.raid.phase !== 'battle';
      actions.push(`<button class="btn bronze" data-act="repairUNo" data-id="${b.id}" ${can ? '' : 'disabled'}>🎯 ${vi.ui.repairUNo} · ${costHtml(state, rc)}</button>`);
      if (b.damaged) actions.push(`<div class="why">${vi.ui.uNoBroken}</div>`);
    }
    if (b.type === 'thanh' && !b.uNo && inChapter4(state)) {
      const check = canPlaceUNo(state, b.x, b.z);
      actions.push(`<button class="btn" data-act="placeUNo" data-id="${b.id}" ${check.ok ? '' : 'disabled'}>🎯 ${vi.ui.uNo} · ${costHtml(state, U_NO.cost)}</button>`);
      if (!check.ok) actions.push(`<div class="why">${vi.reasons[check.reason]}</div>`);
    }
    if (mergeable(b) && dienLevel(state) >= BUILDINGS.lauNo.minDien) {
      // Ghép hai chòi canh cấp 8 thành lầu nỏ: bấm nút rồi chạm vào chòi thứ hai trên bản đồ.
      const pair = state.buildings.some((o) => o.id !== b.id && mergeable(o));
      const cost = mergeCost();
      const can = pair && state.raid.phase === 'idle' && canAfford(state, cost);
      actions.push(`<div class="muted">${vi.ui.mergeInfo}</div>`);
      if (b.level > LAU_NO_FROM_LEVEL) actions.push(`<div class="muted">${vi.ui.mergeLevel(mergedLevel(b, b))}</div>`);
      actions.push(`<button class="btn bronze" data-act="startMerge" data-id="${b.id}" ${can ? '' : 'disabled'}>🎯 ${vi.ui.merge} · ${costHtml(state, cost)}</button>`);
      if (!pair) actions.push(`<div class="why">${vi.ui.mergeNoPair}</div>`);
    }
    {
      const mc = moveCost(b);
      const free = state.raid.phase === 'idle' && canAfford(state, mc);
      const moveBtn = `<button class="btn ghost" data-act="startMove" data-id="${b.id}" ${free ? '' : 'disabled'}>↔ ${vi.ui.move} · ${costHtml(state, mc)}</button>`;
      // Xoay tại chỗ không tốn của: nút nhỏ cạnh nút Dời.
      actions.push(
        canRotateType(b.type)
          ? `<div class="btn-pair">${moveBtn}<button class="btn ghost" data-act="rotateBuilding" data-id="${b.id}" title="${vi.ui.turnTitle}">${icDong('xoayNha')}${vi.ui.turn}</button></div>`
          : moveBtn,
      );
    }
    const nang = nangInfo(state, b);
    if (nang) {
      actions.push(`<button class="btn" data-act="upgrade" data-id="${b.id}" ${nang.ok ? '' : 'disabled'}>
        ${nang.label} · ${nang.costHtml}${nang.time ? ` · ${nang.time}` : ''}</button>`);
      if (!nang.ok) actions.push(`<div class="why">${nang.why}</div>`);
      if (nang.doan) {
        actions.push(`<button class="btn ghost" data-act="wallUpgradeAll" data-id="${b.id}" ${nang.doan.ok ? '' : 'disabled'}>
          ${nang.doan.label} · ${nang.doan.costHtml}${nang.doan.time ? ` · ${nang.doan.time}` : ''}</button>`);
      }
    } else if (!upgradeCostOf(b) && def.maxLevel > 1) {
      actions.push(`<div class="muted" style="text-align:center">${vi.ui.maxLevel}</div>`);
    }
    if (inChapter2(state)) {
      const raise = canRaiseBuilding(state, b.id);
      if (raise.ok || (raise.reason !== 'khongDapNen' && raise.reason !== 'datCaoNhat')) {
        actions.push(`<button class="btn ghost" data-act="raiseBuilding" data-id="${b.id}" ${raise.ok ? '' : 'disabled'}>
          ⛰️ ${vi.ui.raiseGround} · ${costHtml(state, raiseCostOf(state, b))}</button>`);
      }
    }
    if (def.removable) actions.push(`<button class="btn ghost" data-act="removeWall" data-id="${b.id}">${doLabel(b)}</button>`);
    else if (catDuocLoai(b.type)) {
      const cat = canCat(state, b.id);
      actions.push(`<button class="btn ghost" data-act="catCongTrinh" data-id="${b.id}" ${cat.ok ? '' : 'disabled'}>${vi.ui.catBtn}</button>`);
    }

    const job = jobHtml(state, b.id, this.cancelArmed);
    const info = `<div class="info"><p>${esc(buildingDesc(b.type, state))}</p>${job}${rows.join('')}<div class="actions">${actions.join('')}</div></div>`;
    if (b.type === 'doanhTrai') return this.barracksHtml(state, b, info, repair);
    return info;
  }

  /** Bảng cống đê: đang đóng hay mở, xem trước mùa lũ tới khi mở. Nút đóng mở ở hàng nút cuối bảng. */
  private congHtml(state: GameState, b: Building): string {
    const rows = [`<div class="stat"><span>${vi.ui.congState}</span><span>${b.mo ? vi.ui.congIsOpen : vi.ui.congIsShut}</span></div>`];
    if (b.mo && !b.damaged) {
      const p = phuSaPreview(state);
      rows.push(`<div class="stat"><span>${vi.ui.congPreview}</span><span>${vi.ui.congPreviewText(p.level, p.boi.length, p.drown.length)}</span></div>`);
      rows.push(`<div class="stat"><span></span><span class="muted">${vi.ui.phuSaPreview(p.level)}</span></div>`);
    }
    return rows.join('');
  }

  /**
   * Một dòng binh chủng: số lính, binh khí đã rèn, nút Luyện kèm giá. Ở bảng nơi ở thì kèm lời tả binh chủng; ở thẻ
   * Luyện quân của doanh trại (`noiO`) thì thay bằng lối tới nơi ở cho gọn (sửa nơi ở hư, xem sân tập).
   */
  private unitRowHtml(state: GameState, k: UnitType, noiO?: Building): string {
    const def = UNITS[k];
    const check = canTrain(state, k);
    const why = check.ok ? '' : vi.reasons[check.reason];
    const type = def.home;
    // Nơi ở hư: lối tới nơi ở báo hư luôn (đỏ), khỏi thêm dòng lý do dài.
    const hu = !!noiO?.damaged;
    const sub = noiO
      ? `<button class="noi-o ${hu ? 'lack' : ''}" data-act="selectBuilding" data-id="${noiO.id}">${vi.buildings[type].icon} ${(hu ? vi.ui.homeHu : vi.ui.homeLink)(vi.buildings[type].name)} ›</button>`
      : `<small>${vi.units[k].desc}</small>`;
    return `<div class="unit-row">
        <span class="unit-icon">${vi.units[k].icon}</span>
        <span class="unit-info"><span><b>${vi.units[k].name}</b> × ${state.troops[k]}</span>
          ${sub}
          ${state.arms[k] ? `<small>⚔️ ${vi.ui.armsOnUnit(state.arms[k])}</small>` : ''}
          ${state.thuThach.bac[k] ? `<small>🎖 ${vi.ui.huanOnUnit(state.thuThach.bac[k])}</small>` : ''}
          ${why && !(hu && !check.ok && check.reason === 'noiOHu') ? `<small class="lack">${why}</small>` : ''}</span>
        <button class="btn small" data-act="train" data-unit="${k}" ${check.ok ? '' : 'disabled'}>${vi.ui.train}<br>${costHtml(state, def.cost)}</button>
      </div>`;
  }

  /** Bảng nơi ở riêng của một binh chủng: luyện binh chủng ấy ở đây. Tổng chỗ quân vẫn do doanh trại giữ. */
  private homeHtml(state: GameState, k: UnitType): string {
    return `${this.troopSpaceHtml(state)}
      <div class="units">${this.unitRowHtml(state, k)}</div>`;
  }

  /** Số chỗ quân đang dùng trên tổng chỗ của mọi doanh trại. */
  private troopSpaceHtml(state: GameState): string {
    return `<div class="stat"><span>${vi.ui.troopSpaceAll(troopSpace(state), troopCap(state), doanhCount(state))}</span></div>${this.thuongHtml(state)}`;
  }

  /** Dòng thương binh đang nằm chữa ở nhà thuốc (không có thì trống). */
  private thuongHtml(state: GameState): string {
    const n = soThuong(state);
    return n ? `<div class="stat"><span>${vi.ui.thuocDangChua(n)}</span><span>${linhHtml(state.thuong.linh)}</span></div>` : '';
  }

  /**
   * Bố trí giữ kinh đô: mỗi binh chủng bao nhiêu lính ra trận khi giặc, lũ đánh kinh đô (ra từ cổng trại gần giặc).
   * Cả kinh đô không quá số chỗ giữ kinh đô theo cấp Điện; lính còn lại là quân dự trữ.
   */
  private guardHtml(state: GameState): string {
    const got = guardPlan(state);
    const want = guardTargets(state);
    const used = armySpace(got);
    const owned = UNIT_TYPES.filter((k) => state.troops[k] > 0 || want[k] > 0);
    // Lý do chưa thêm được (đủ chỗ giữ kinh đô) báo một lần dưới đầu mục.
    const full = new Set<string>();
    const rows = owned.map((k) => {
      const short = want[k] - got[k];
      const minus = canGuard(state, k, -1);
      const plus = canGuard(state, k, 1);
      if (!plus.ok && plus.reason !== 'khongDuQuan') full.add(vi.reasons[plus.reason]);
      // Nữ tướng ở trại lo binh chủng này (chương 5): lính giữ kinh đô của binh chủng được cộng thêm.
      const nu = nuForUnit(state, k);
      return `<div class="unit-row army">
        <span class="unit-icon">${vi.units[k].icon}</span>
        <span class="unit-info"><b>${vi.units[k].name}</b><small>${vi.ui.haveTroops(state.troops[k])}${nu ? ` · <span title="${vi.nuTuong.guardHint(vi.nuTuong.list[nu].name)}">${vi.nuTuong.guardBoost(vi.nuTuong.list[nu].icon, vi.nuTuong.list[nu].name)}</span>` : ''}</small>
          ${short > 0 ? `<small class="lack">${vi.ui.guardShort(short)}</small>` : ''}</span>
        <button class="step" data-act="guardDelta" data-unit="${k}" data-delta="-1" ${minus.ok ? '' : 'disabled'} aria-label="Bớt một lính giữ thành phố">−</button>
        <b class="count">${got[k]}</b>
        <button class="step" data-act="guardDelta" data-unit="${k}" data-delta="1" ${plus.ok ? '' : 'disabled'} aria-label="Thêm một lính giữ thành phố">+</button>
      </div>`;
    });
    const left = reserve(state);
    const spare = UNIT_TYPES.filter((k) => left[k] > 0).map((k) => `${vi.units[k].icon} ${left[k]}`).join(' · ') || vi.ui.reserveNone;
    const manual = guardManual(state);
    // Quân dự trữ chung hàng với số chỗ giữ kinh đô; nút Bố trí tự động chung hàng với lời giải thích, cho đỡ tốn
    // chiều cao ở màn thấp.
    return `<div class="stat"><span>${vi.ui.guardInfo(used, guardCap(state))}</span><span class="muted">${vi.ui.reserveLine(spare)}</span></div>
      <div class="trai-giac"><p class="muted">${manual ? vi.ui.guardManualNote : vi.ui.guardAutoNote} <span class="trai-phu">${vi.ui.guardGate}</span></p>${manual ? `<button class="btn ghost small" data-act="guardAuto">${vi.ui.guardAuto}</button>` : ''}</div>
      ${[...full].map((t) => `<p class="why">${t}</p>`).join('')}
      ${owned.length ? `<div class="units">${rows.join('')}</div>` : `<p class="muted">${vi.ui.noTroops}</p>`}`;
  }

  /**
   * Bảng doanh trại chia thẻ cho khỏi cuộn dài: Luyện quân (binh chủng, nơi ở, lịch giặc), Giữ kinh đô (bố trí), Trại
   * (lời tả, cấp, nâng cấp, dời, xoay: `info`). Không có thẻ Tướng: các tướng đã có ở thẻ Tướng ngoài Dock. Thẻ xếp cột dọc bên trái như bảng Xây dựng; bên
   * phải là dòng chỗ quân, nút sửa (`repair`) và nội dung thẻ, cuộn riêng (`.trai-khung` ở `style.css`).
   */
  private barracksHtml(state: GameState, b: Building, info: string, repair: string): string {
    const tab = this.barracksTab;
    const tabs = (
      [
        ['quan', vi.ui.barracksTabs.quan, ''],
        ['giu', vi.ui.barracksTabs.giu, ''],
        // Nâng cấp được thì thẻ Trại có dấu ⬆.
        ['trai', vi.ui.barracksTabs.trai, upgradeCostOf(b) && canUpgrade(state, b.id).ok ? '⬆' : ''],
      ] as const
    )
      .map(
        ([key, label, mark]) =>
          `<button class="tab ${key === tab ? 'on' : ''}" data-act="barracksTab" data-tab="${key}">${label}${mark ? `<i class="tab-mark">${mark}</i>` : ''}</button>`,
      )
      .join('');
    const body =
      tab === 'giu' ? this.guardHtml(state) : tab === 'trai' ? info : this.troopsHtml(state);
    return `<div class="trai-khung">
      <div class="build-tabs barracks-tabs">${tabs}</div>
      <div class="trai-noi">${this.thuongHtml(state)}${repair ? `<div class="actions top">${repair}</div>` : ''}
        <div class="barracks-body">${body}</div></div>
    </div>`;
  }

  /**
   * Thẻ Luyện quân của doanh trại: mỗi binh chủng một dòng. Có nơi ở thì luyện ngay tại đây (nút Luyện kèm giá, lối tới
   * nơi ở); chưa có thì nút dựng nơi ở. Dưới cùng là lịch đợt giặc.
   */
  private troopsHtml(state: GameState): string {
    const homes = UNIT_TYPES.filter((k) => k !== 'no' || inChapter4(state) || state.troops.no > 0).map((k) => {
      const home = homeOf(state, k);
      if (home) return this.unitRowHtml(state, k, home);
      const type = UNITS[k].home;
      const name = vi.buildings[type].name;
      const blocker = Hud.placeBlocker(state, type);
      // Chưa có nơi ở: nút Dựng kèm giá một hàng, trọn bề ngang ô dưới tên binh chủng (nút đã nói phải dựng nơi ở mới
      // luyện được).
      return `<div class="unit-row wrap">
        <span class="unit-icon">${vi.units[k].icon}</span>
        <span class="unit-info"><span><b>${vi.units[k].name}</b> × ${state.troops[k]}</span>
          ${blocker ? `<small class="lack">${blocker}</small>` : ''}</span>
        <button class="btn small" data-act="chooseBuild" data-type="${type}" ${blocker ? 'disabled' : ''}>${vi.ui.buildHome(name)} · ${costHtml(state, BUILDINGS[type].buildCost)}</button>
      </div>`;
    }).join('');
    const raid = state.raid;
    let next = '';
    let call = '';
    if (raid.phase === 'idle') {
      const min = raid.nextAt === null ? 0 : Math.ceil((raid.nextAt - state.clock) / 60000);
      const foe = nextFoe(state);
      if (inChapter2(state) && !floodSeason(state)) next = vi.ui.calmBeforeWedding;
      else if (foe === 'thuyBinh' || foe === 'thuyHan') {
        next = foe === 'thuyBinh' ? vi.ui.nextThuyBinh(min) : vi.ui.nextThuyHan(min);
        call = vi.ui.callRaid;
      } else if (foe === 'yeu' || foe === 'trieu' || foe === 'han') {
        next = foe === 'yeu' ? vi.ui.nextYeu(min) : foe === 'trieu' ? vi.ui.nextTrieu(min) : vi.ui.nextHan(min);
        call = vi.ui.callRaid;
      } else if (floodSeason(state)) {
        next = vi.ui.nextFlood(min, nextFloodLevel(state));
        if (ruaVangCame(state) && !advJoined(state)) next += `. ${vi.ui.calmBeforeNoThan}`;
        call = vi.ui.callFlood;
      } else {
        next = raid.nextAt === null ? vi.ui.noRaidYet : vi.ui.nextRaid(min);
        call = vi.ui.callRaid;
      }
    }
    // Lịch đợt giặc và nút gọi giặc sớm chung một hàng cho đỡ tốn chiều cao.
    const giac = next || call ? `<div class="trai-giac">${next ? `<p class="muted">${next}</p>` : ''}${call ? `<button class="btn ghost small" data-act="callRaid">${call}</button>` : ''}</div>` : '';
    return `<div class="units">${homes}</div>${giac}`;
  }

  private merchantHtml(state: GameState): string {
    const visit = state.merchant.visit!;
    const secs = Math.max(0, Math.ceil((visit.leavesAt - state.clock) / 1000));
    const rows = visit.offers
      .map((o, i) => {
        const can = !o.taken && state.resources[o.give.r] >= o.give.n;
        const give = `<span class="${state.resources[o.give.r] < o.give.n && !o.taken ? 'lack' : ''}">${vi.resources[o.give.r].icon} ${fmt(o.give.n)}</span>`;
        return `<div class="offer ${o.taken ? 'taken' : ''}">
          <span class="trade"><small>${vi.ui.give}</small> ${give} <span class="arrow">→</span> <small>${vi.ui.get}</small> ${vi.resources[o.get.r].icon} ${fmt(o.get.n)}</span>
          <button class="btn small" data-act="acceptOffer" data-id="${i}" ${can ? '' : 'disabled'}>${o.taken ? vi.ui.traded : vi.ui.trade}</button>
        </div>`;
      })
      .join('');
    return `<p class="muted">${vi.ui.merchantHint} (${secs}s)</p><div class="offers">${rows}</div>`;
  }

  private settingsHtml(state: GameState, { resolution, ngayDem, bongDo, khung, khungDong }: CaiDatMay): string {
    const khungBtns = KHUNG_CHON.map(
      (k) => `<button class="btn small ${k === khung ? 'bronze' : 'ghost'}" data-act="setKhung" data-khung="${k}">${vi.ui.khungChon[k]}</button>`,
    ).join('');
    const levels = (Object.keys(vi.resolutions) as Resolution[])
      .map((r) => `<button class="btn small ${r === resolution ? 'bronze' : 'ghost'}" data-act="setResolution" data-resolution="${r}">${vi.resolutions[r]}</button>`)
      .join('');
    const ngayDemBtns = ([true, false] as const)
      .map((on) => `<button class="btn small ${on === ngayDem ? 'bronze' : 'ghost'}" data-act="setNgayDem" data-on="${on ? 1 : 0}">${on ? vi.ui.ngayDemOn : vi.ui.ngayDemOff}</button>`)
      .join('');
    const hd = huongDanBat();
    const hdBtns = ([true, false] as const)
      .map((on) => `<button class="btn small ${on === hd ? 'bronze' : 'ghost'}" data-act="setHuongDan" data-on="${on ? 1 : 0}">${on ? vi.ui.on : vi.ui.off}</button>`)
      .join('');
    const bongBtns = ([true, false] as const)
      .map((on) => `<button class="btn small ${on === bongDo ? 'bronze' : 'ghost'}" data-act="setBongDo" data-on="${on ? 1 : 0}">${on ? vi.ui.bongDoOn : vi.ui.bongDoOff}</button>`)
      .join('');
    const loiDan = loiDanBat();
    const loiDanBtns = ([true, false] as const)
      .map((on) => `<button class="btn small ${on === loiDan ? 'bronze' : 'ghost'}" data-act="setLoiDan" data-on="${on ? 1 : 0}">${on ? vi.ui.on : vi.ui.off}</button>`)
      .join('');
    const khungDongBtns = ([true, false] as const)
      .map((on) => `<button class="btn small ${on === khungDong ? 'bronze' : 'ghost'}" data-act="setKhungDong" data-on="${on ? 1 : 0}">${on ? vi.ui.khungDongOn : vi.ui.khungDongOff}</button>`)
      .join('');
    return `
      <div class="setting-row"><span>${vi.ui.sound}</span>
        <button class="btn small ghost" data-act="toggleMute">${state.settings.muted ? '🔇 ' + vi.ui.off : '🔊 ' + vi.ui.on}</button></div>
      <div class="setting-row"><span>${vi.ui.resolution}</span><div class="choices">${levels}</div></div>
      <p class="muted">${vi.ui.resolutionHint}</p>
      <div class="setting-row"><span>${vi.ui.khung}</span><div class="choices">${khungBtns}</div></div>
      <p class="muted">${vi.ui.khungHint}</p>
      <div class="setting-row"><span>${vi.ui.ngayDem}</span><div class="choices">${ngayDemBtns}</div></div>
      <p class="muted">${vi.ui.ngayDemHint}</p>
      <div class="setting-row"><span>${vi.ui.bongDo}</span><div class="choices">${bongBtns}</div></div>
      <p class="muted">${vi.ui.bongDoHint}</p>
      <div class="setting-row"><span>${vi.ui.loiDan}</span><div class="choices">${loiDanBtns}</div></div>
      <p class="muted">${vi.ui.loiDanHint}</p>
      <div class="setting-row"><span>${vi.ui.khungDong}</span><div class="choices">${khungDongBtns}</div></div>
      <p class="muted">${vi.ui.khungDongHint}</p>
      <div class="setting-row"><span>${vi.huongDan.caiDat}</span><div class="choices">${hdBtns}</div></div>
      <p class="muted">${vi.huongDan.caiDatHint}</p>
      <div class="may-settings">${cloudSettingsHtml(state, this.mayHoi)}</div>
      <h3 class="setting-title">${vi.ui.backupTitle}</h3>
      <div class="setting-row"><span>${vi.ui.saveFile}</span><div class="choices">
        <button class="btn small ghost" data-act="saveFile">💾 ${vi.ui.download}</button>
        ${canShareFile() ? `<button class="btn small ghost" data-act="shareFile">📤 ${vi.ui.share}</button>` : ''}</div></div>
      <p class="muted">${vi.ui.saveFileHint}</p>
      <div class="setting-row"><span>${vi.ui.openFile}</span>
        <button class="btn small ghost" data-act="openFile">📂 ${vi.ui.chooseFile}</button></div>
      <input type="file" id="save-file" accept=".txt,text/plain" hidden>
      <p class="muted">${vi.ui.openFileHint}</p>
      <div class="setting-row"><span>${vi.ui.exportSave}</span>
        <button class="btn small ghost" data-act="copyCode">📋 ${vi.ui.copy}</button></div>
      <p class="muted">${vi.ui.exportHint}</p>
      <div style="margin-top:12px"><b>${vi.ui.importSave}</b></div>
      <p class="muted">${vi.ui.importHint}</p>
      <textarea id="import-box" placeholder="TDVL2:..."></textarea>
      <button class="btn small ghost" data-act="importCode">📥 ${vi.ui.importSave}</button>
      <div class="actions"><button class="btn ghost danger-ghost" data-act="reset">🔄 ${vi.ui.reset}</button></div>
      <h3 class="setting-title">${vi.quyenRiengTu.open}</h3>
      <div class="setting-row"><span>${vi.quyenRiengTu.title}</span>
        <button class="btn small ghost" data-act="openPrivacy">${vi.quyenRiengTu.openBtn}</button></div>
      ${nhanTuoiHtml()}
      <p class="muted" style="text-align:center;margin-top:14px">${vi.gameTitle} · bản thử 0.5</p>
      <p class="muted" style="text-align:center"><small>${vi.vietNam.nguonTitle}: ${vi.vietNam.nguon}</small></p>`;
  }

  // ---------- Phó bản ----------

  get campaignOpen(): boolean {
    return this.camp !== null;
  }

  /**
   * Giao diện đang che kín cảnh 3D: main.ts thôi vẽ cảnh cho máy đỡ nóng. Bản đồ phó bản và các bảng mở từ cột bên
   * phải (nền giấy đặc phủ cả màn hình), bảng tướng phủ cả màn hình ở điện thoại. Máy tính thì bảng tướng là bảng gọn
   * giữa màn hình, còn thấy kinh đô quanh bảng, nên vẫn vẽ.
   */
  get cheKin(): boolean {
    if (this.camp) return true;
    if (this.sheet?.kind !== 'tuong' || !this.sheetEl.classList.contains('tg-full')) return false;
    this.tuiGon ??= typeof matchMedia === 'function' ? matchMedia('(min-width: 1100px) and (min-height: 620px)') : null;
    return !this.tuiGon?.matches;
  }

  /** Khổ máy tính của bảng tướng (cùng điều kiện với `.sheet.tg-full` trong style.css). */
  private tuiGon: MediaQueryList | null | undefined;

  /** Mở bản đồ phó bản; `step` thì mở thẳng bảng Dã ngoại, Lôi đài, Việt Nam hay Đấu thành (cột nút bên phải). */
  showCampaign(state: GameState, step?: CampStepRieng): void {
    this.closeSheet();
    // Mở ở chương có màn kế tiếp chưa thắng, hay chương mới nhất nếu đã thắng hết.
    const now = mapChapterNow(state);
    const chapter = ([1, 2, 3, 4] as const).find((c) => c <= now && this.nextStage(state, c) !== null) ?? now;
    this.camp = { chapter, stage: this.nextStage(state, chapter), step: step ?? 'stage', pick: defaultPick(state) };
    if (step === 'dau') this.camp.dau = newDauView(state);
    // Bản đồ Việt Nam: xem tỉnh của mình, chưa chọn thì xem Phú Thọ (đất Phong Châu, kinh đô Văn Lang).
    if (step === 'vietNam') this.camp.vnChon = state.vietNam?.tinh ?? '12';
    this.campaignEl.hidden = false;
    this.pop = null;
    this.refreshCampaign(state, true);
    this.updateQuest(state);
  }

  /** Màn kế tiếp chưa thắng trong chương, hoặc null khi đã thắng hết. */
  private nextStage(state: GameState, chapter: Chapter): number | null {
    const next = state.campaign.cleared + 1;
    const stages = chapterStages(chapter);
    return stages.includes(next) && next <= STAGES.length ? next : null;
  }

  closeCampaign(): void {
    this.camp = null;
    this.campHtml = '';
    this.campaignEl.hidden = true;
    this.updateQuest(this.getState());
  }

  /** Thao tác trên bản đồ chỉ đổi giao diện: chọn màn, xếp quân. */
  private campaignStep(act: string, id: number, el: HTMLElement): void {
    const camp = this.camp;
    if (!camp) return;
    const state = this.getState();
    const unit = el.dataset.unit as UnitType;
    if (act === 'campChapter') {
      camp.chapter = ([1, 2, 3, 4, 5] as const).find((c) => c === id) ?? 1;
      camp.stage = this.nextStage(state, camp.chapter);
      camp.step = 'stage';
    } else if (act === 'pickStage') {
      camp.stage = id;
      camp.step = 'stage';
    } else if (act === 'prepareStage' || act === 'prepareChallenge') {
      if (!camp.stage) return;
      camp.step = 'army';
      camp.pick = defaultPick(state, camp.stage, act === 'prepareChallenge');
      this.onAction({ kind: 'prepareField', stage: camp.stage });
    } else if (act === 'openHuan') {
      camp.step = camp.step === 'huan' ? 'stage' : 'huan';
    } else if (act === 'backToStage') {
      camp.step = 'stage';
    } else if (act === 'armyDelta') {
      stepPick(state, camp.pick, unit, Number(el.dataset.delta));
    } else if (act === 'armyRow') {
      camp.pick.rows[unit] = nextRow(camp.pick.rows[unit]);
    } else if (act === 'armyHero' && camp.stage) {
      // Phó bản chương 2, thử thách: chạm thẻ tướng để chọn tướng ra trận; tướng kiệt sức thì không chọn được.
      const hero = el.dataset.hero as HeroKind;
      if (stageHeroCheck(state, camp.stage, hero, camp.pick.challenge).ok) camp.pick.hero = hero;
    } else if (act === 'armyNu') {
      pickNu(state, camp.pick, el.dataset.nu);
    } else if (camp.dau && act === 'dauMode') {
      camp.dau.mode = el.dataset.mode === 'thu' ? 'thu' : 'that';
      camp.dau.step = 'target';
      camp.dau.that.loi = null;
      camp.dau.that.roiHoi = false;
      camp.dau.that.hoi = null;
    } else if (camp.dau && act === 'dauTarget') {
      Object.assign(camp.dau, pickTarget(state, id));
    } else if (camp.dau && act === 'dauSide') {
      camp.dau.side = el.dataset.side === 'tay' ? 'tay' : 'bac';
    } else if (camp.dau && act === 'dauNext') {
      camp.dau.step = 'army';
    } else if (camp.dau && act === 'dauBack') {
      camp.dau.step = 'target';
      camp.dau.that.loi = null;
    } else if (camp.dau && act === 'dauDelta') {
      stepDauArmy(state, camp.dau, unit, Number(el.dataset.delta));
    }
    this.refreshCampaign(state);
    // Vừa mở thẻ Đấu thật: main.ts hỏi máy chủ hồ sơ, trận gần đây.
    if (act === 'dauMode' && camp.step === 'dau' && camp.dau?.mode === 'that') this.onAction({ kind: 'dauOpened' });
  }

  /** Đang ở sân lôi đài: ẩn giao diện kinh đô (màn đánh là lớp riêng, `LoiTranUi`). */
  setLoi(on: boolean): void {
    this.root.classList.toggle('in-loi', on);
  }

  /** Phần tử gốc của giao diện (lớp màn đánh lôi đài gắn vào đây). */
  get goc(): HTMLElement {
    return this.root;
  }

  /** Bảng Bản đồ Việt Nam đang mở: xem thẻ tỉnh `tinh` (để chụp thử). */
  xemTinh(state: GameState, tinh: string): void {
    if (this.camp?.step !== 'vietNam') return;
    this.camp.vnChon = tinh;
    this.camp.vnTab = 'tinh';
    this.refreshCampaign(state);
  }

  /** Mở thẳng bảng Đấu thành (nút Đánh lại, Đánh tiếp sau trận), ở thẻ và bước chọn. */
  showDau(state: GameState, step: DauView['step'] = 'target', mode?: DauView['mode']): DauView {
    this.showCampaign(state);
    const camp = this.camp!;
    camp.step = 'dau';
    const view = newDauView(state);
    camp.dau = { ...view, step, mode: mode ?? view.mode };
    this.refreshCampaign(state, true);
    return camp.dau;
  }

  /** Bảng Đấu thành đang mở (để main.ts ghi kết quả máy chủ vào), hay null. */
  /** Bảng phó bản đang mở ở bước nào (đóng thì `null`). */
  campStep(): CampaignView['step'] | null {
    return this.camp?.step ?? null;
  }

  dauView(): DauView | null {
    return this.camp?.step === 'dau' ? (this.camp.dau ?? null) : null;
  }

  refreshCampaign(state: GameState, force = false): void {
    const camp = this.camp;
    if (!camp) return;
    for (const k of UNIT_TYPES) camp.pick.army[k] = Math.min(camp.pick.army[k], state.troops[k]);
    const hint = [vi.ui.campaignHint, vi.ui.campaignHint, vi.ui.campaignHint2, vi.ui.campaignHint3, vi.ui.campaignHint4, vi.ui.campaignHint5][camp.chapter];
    let panel = `<p class="muted">${hint}</p>`;
    if (camp.step === 'dau' && camp.dau) {
      for (const k of UNIT_TYPES) camp.dau.army[k] = Math.min(camp.dau.army[k], state.troops[k]);
      panel = dauHtml(state, camp.dau);
    } else if (camp.step === 'huan') panel = huanHtml(state);
    else if (camp.step === 'daNgoai') panel = daNgoaiHtml(state, this.anhTuong);
    else if (camp.step === 'loiDai') panel = loiDaiHtml(state, camp.loiTang ?? null);
    else if (camp.step === 'vietNam') panel = vietNamHtml(state, camp.vnChon ?? null, Date.now(), this.vnMay, camp.vnTab, camp.vnLuat);
    else if (camp.stage) panel = camp.step === 'army' ? armyHtml(state, camp.pick, camp.stage, camp.pick.challenge) : stageHtml(state, camp.stage);
    const now = mapChapterNow(state);
    const tabs =
      now > 1
        ? `<div class="camp-tabs"><span class="lb">${vi.ui.chapterTabs}</span>${([1, 2, 3, 4, 5] as const)
            .filter((c) => c <= now)
            .map((c) => `<button class="btn small ${c === camp.chapter ? 'bronze' : 'ghost'}" data-act="campChapter" data-id="${c}" aria-label="${vi.ui.chapterTab(c)}">${c}</button>`)
            .join('')}</div>`
        : '';
    const title = [vi.ui.campaignTitle, vi.ui.campaignTitle, vi.ui.campaignTitle2, vi.ui.campaignTitle3, vi.ui.campaignTitle4, vi.ui.campaignTitle5][camp.chapter];
    // Chip huân công: có từ khi thắng màn đầu tiên (mở thử thách đầu tiên).
    const huan = state.campaign.cleared > 0
      ? `<button class="huan-chip ${camp.step === 'huan' ? 'on' : ''}" data-act="openHuan" aria-label="${vi.ui.huanTitle}">${icDong('huan')}${state.thuThach.huan}</button>`
      : '';
    // Dã ngoại, Thần thú, Đấu thành mở từ cột nút bên phải màn hình chính (`updateQuest`), không còn chip ở đây.
    const map =
      camp.step === 'dau' && camp.dau
        ? dauMapHtml(state, camp.dau)
        : camp.step === 'daNgoai'
          ? daMapHtml(state)
            : camp.step === 'loiDai'
              ? loiDaiMapHtml(state, camp.loiTang ?? null, Date.now())
            : camp.step === 'vietNam'
              ? '<div class="bdv-cho-ban-do"></div>'
            : mapHtml(state, camp.stage, camp.chapter);
    const head =
      camp.step === 'dau'
        ? `${icDong('dauThanh')}${vi.dauThanh.title}`
        : camp.step === 'daNgoai'
          ? `${icDong('daNgoai')}${vi.daNgoai.title}`
          : camp.step === 'loiDai'
            ? `${icDong('loiDai')}${vi.loiDai.ten}`
            : camp.step === 'vietNam'
              ? `${icDong('vietNam')}${vi.vietNam.title}`
              : `${icDong('phoBan')}${title}`;
    const own = camp.step === 'dau' || camp.step === 'daNgoai' || camp.step === 'loiDai' || camp.step === 'vietNam';
    const html = `<div class="camp-head"><h2>${head}</h2>${own ? '' : tabs}${own ? '' : `<div class="camp-chips">${huan}</div>`}
        <button class="close" data-act="closeCampaign" aria-label="${vi.ui.close}">✕</button></div>
      <div class="camp-main"><div class="camp-map">${map}</div><div class="camp-panel">${panel}</div></div>`;
    if (html !== this.campHtml || force) {
      this.campHtml = html;
      const typing = document.activeElement instanceof HTMLInputElement && document.activeElement.classList.contains('dau-ten');
      this.campaignEl.innerHTML = html;
      const ten = this.campaignEl.querySelector<HTMLInputElement>('.dau-ten');
      if (ten && camp.dau) {
        ten.value = camp.dau.that.ten;
        if (typing) ten.focus();
      }
      if (camp.step === 'vietNam') this.banDoVN.gan(this.campaignEl.querySelector('.bdv-cho-ban-do'));
    }
    if (camp.step === 'vietNam') this.banDoVN.capNhat(state, camp.vnChon ?? null, tinhCoGiac(this.vnMay));
  }

  /** Thanh trên và nút dưới khi đang đánh ngoài bãi (hay đang trên map dã ngoại). Nút kỹ năng chỉ đổi chữ tại chỗ để không nuốt lần chạm. */
  updateField(state: GameState): void {
    const dao = this.pvp ? null : this.xemDao;
    const giac = this.pvp || dao ? null : this.giac;
    const b = this.pvp?.battle ?? this.daB ?? dao?.battle ?? giac?.battle ?? state.campaign.battle;
    this.root.classList.toggle('in-field', !!b);
    this.root.classList.toggle('in-da', !!b?.da);
    const tuDanh = this.fieldBar.querySelector<HTMLButtonElement>('[data-act="daTuDanh"]')!;
    tuDanh.hidden = !b?.da;
    this.daMini.hidden = !b?.da;
    if (!b) return;
    const hold = b.holdS !== undefined;
    const bar = this.fieldTop.querySelector<HTMLElement>('.hold-bar')!;
    if (b.da) {
      // Map dã ngoại: tên map, chỗ đang đứng; cấp chung và thanh kinh nghiệm; bản đồ nhỏ góc màn hình.
      const da = b.da;
      const d = state.daNgoai;
      const T = vi.daNgoai;
      this.fieldTop.querySelector('b')!.textContent = T.banner(T.maps[da.map], choTen(b));
      this.fieldTop.querySelector('span')!.textContent = `⭐ ${T.cap(d.cap)} · ${T.expBar(Math.floor(d.exp), canLen(d.cap))}${da.nghi ? ` · ${T.nghi}` : ''}`;
      bar.hidden = false;
      bar.classList.add('exp');
      const rider = bar.querySelector<HTMLElement>('em')!;
      if (rider.textContent !== '⭐') rider.textContent = '⭐';
      const k = `${expPct(state).toFixed(1)}%`;
      bar.querySelector<HTMLElement>('i')!.style.width = k;
      rider.style.left = k;
      tuDanh.classList.toggle('bronze', da.tuDanh);
      tuDanh.classList.toggle('ghost', !da.tuDanh);
      this.syncDaMini(state, b);
    } else if (giac) {
      // Giặc chung của tỉnh: tên tỉnh; phần trăm máu giặc đã hạ, quân còn, giây còn lại.
      const secs = Math.max(0, Math.ceil(FIELD.maxS - b.t));
      if (giac.yeu) {
        // Trừ yêu: tên yêu quái; phần trăm máu chính con yêu đã hạ.
        this.fieldTop.querySelector('b')!.textContent = vi.vietNam.yeuBanner(vi.enemies[giac.yeu], vi.enemyIcons[giac.yeu]);
        this.fieldTop.querySelector('span')!.textContent = vi.vietNam.yeuStatus(Math.round(phanYeu(b) * 100), alliesLeft(b), secs, giac.he > 1);
      } else {
        this.fieldTop.querySelector('b')!.textContent = vi.vietNam.giacBanner(vi.vietNam.tinh[giac.tinh] ?? giac.tinh);
        this.fieldTop.querySelector('span')!.textContent = vi.vietNam.giacStatus(Math.round(phanHa(b) * 100), alliesLeft(b), secs, giac.he > 1);
      }
      bar.hidden = true;
    } else if (this.pvp) {
      // Đấu thành: tên kinh đô bị đánh; phần trăm phá, sao, giây còn lại.
      const score = scorePvp(this.pvp.def);
      const xem = this.pvp.xem;
      this.fieldTop.querySelector('b')!.textContent = xem ? vi.dauThanh.replayBanner(xem.atk, xem.def) : vi.dauThanh.banner(this.pvp.name);
      this.fieldTop.querySelector('span')!.textContent = vi.dauThanh.status(Math.floor(score.pct * 100), score.stars, Math.max(0, Math.ceil(DAU_THANH.holdS - b.t)));
      bar.hidden = true;
    } else {
      const secs = Math.max(0, Math.ceil((hold ? b.holdS! : FIELD.maxS) - b.t));
      const tag = b.challenge ? ` · 🎖 ${vi.ui.challengeKinds[b.challenge].name}` : '';
      const don = battleBac(b);
      this.fieldTop.querySelector('b')!.textContent = dao
        ? vi.bien.xemBanner(vi.bien.donName(dao.dao), dao.dot)
        : don
          ? `${vi.benKia.don[don].icon} ${vi.benKia.don[don].name}`
          : `${vi.ui.stageN(b.wave)} · ${vi.stages[b.wave - 1].name}${tag}`;
      // Màn 40 giữ cửa rừng Cấm Khê cho dân rút về núi; màn 32 cầm chân giặc cho vua tới biển; trận đảo giữ đồn.
      const camKhe = hold && !dao && b.camp === undefined && b.wave === CH5_LAST;
      const holdText = dao ? vi.bien.holdBannerDao : camKhe ? vi.ui.holdBannerCamKhe : vi.ui.holdBanner;
      this.fieldTop.querySelector('span')!.textContent = hold
        ? `${holdText(enemiesLeft(b), alliesLeft(b), secs)} · ${vi.ui.holdWave(wavesArrived(b), b.waveCount ?? 1)}`
        : vi.ui.fieldBanner(enemiesLeft(b), alliesLeft(b), secs);
      // Màn cầm cự: thanh "Vua tới biển" có ngựa vua, thanh "Dân rút về núi" có trâu dắt theo, chạy theo thanh.
      bar.hidden = !hold;
      bar.classList.remove('exp');
      if (hold) {
        const rider = bar.querySelector<HTMLElement>('em')!;
        const icon = dao ? '🏝️' : camKhe ? '🐃' : '🐎';
        if (rider.textContent !== icon) rider.textContent = icon;
        const k = `${Math.round(holdProgress(b) * 1000) / 10}%`;
        bar.querySelector<HTMLElement>('i')!.style.width = k;
        rider.style.left = k;
      }
    }
    // Nhiều tướng cùng ra trận (Hai Bà, đội dã ngoại): mỗi tướng một thanh máu, tướng ngã hay kiệt sức thì thanh mờ.
    const heroHp = this.fieldTop.querySelector<HTMLElement>('.hero-hp')!;
    const setups = heroSetups(b);
    // Map dã ngoại: thanh máu nằm trên thẻ từng tướng ở đáy màn hình (`syncDaDoi`), không ở dải trên.
    const show = !b.da && setups.length >= 2;
    heroHp.hidden = !show;
    if (show) {
      const hpKey = `${b.id}:${setups.map((h) => h.kind).join(',')}:${b.thu?.kind ?? ''}`;
      if (heroHp.dataset.key !== hpKey) {
        heroHp.dataset.key = hpKey;
        heroHp.innerHTML =
          setups.map((h) => `<span class="hh" data-hero="${h.kind}"><em>${vi.ui.tuongIcons[h.kind]}</em><b>${vi.ui.heroNames[h.kind]}</b><i><u></u></i></span>`).join('') +
          (b.thu ? `<span class="hh thu" data-hero="${b.thu.kind}">${thuAnh(b.thu.kind)}<b>${vi.thanThu.ten[b.thu.kind]}</b><i><u></u></i></span>` : '');
      }
      if (b.thu) {
        // Thần thú đi theo đội dã ngoại: thanh máu sau các tướng.
        const f = b.fighters.find((x) => x.kind === b.thu!.kind);
        const el = heroHp.querySelector<HTMLElement>(`[data-hero="${b.thu.kind}"]`)!;
        const down = !f || f.state === 'gone' || f.hp <= 0;
        el.classList.toggle('down', down);
        el.querySelector<HTMLElement>('u')!.style.width = `${f && !down ? Math.round((100 * f.hp) / f.maxHp) : 0}%`;
        el.querySelector('.thu-anh')!.classList.toggle('dung', down);
      }
      for (const h of setups) {
        const f = b.fighters.find((x) => x.kind === h.kind);
        const el = heroHp.querySelector<HTMLElement>(`[data-hero="${h.kind}"]`)!;
        const down = h.down || (!!b.da && (!f || f.hp <= 0));
        el.classList.toggle('down', down);
        el.querySelector<HTMLElement>('u')!.style.width = `${f && !down ? Math.round((100 * f.hp) / f.maxHp) : 0}%`;
        el.querySelector('em')!.textContent = down ? '💤' : vi.ui.tuongIcons[h.kind];
      }
    }
    const box = this.fieldBar.querySelector<HTMLElement>('.skills')!;
    // Xem lại trận Đấu thành, trận đảo: không có nút kỹ năng (các lần bấm đã ghi tự áp), có nút đổi tốc độ, nút cờ là
    // nút thoát.
    const xem = this.pvp?.xem ?? dao;
    box.hidden = !!xem;
    const speed = this.fieldBar.querySelector<HTMLButtonElement>('[data-act="dauSpeed"]')!;
    speed.hidden = !xem;
    if (xem) speed.textContent = vi.dauThanh.replaySpeed(xem.speed);
    const flag = this.fieldBar.querySelector<HTMLButtonElement>('[data-act="retreat"]')!;
    // Map dã ngoại: nút cờ là nút xem kinh đô (đội ở lại map, vẫn treo máy).
    const flagText = xem ? '✕' : b.da ? vi.daNgoai.veXem : '🏳️';
    if (flag.textContent !== flagText) {
      flag.textContent = flagText;
      flag.title = xem ? vi.dauThanh.replayExit : b.da ? vi.daNgoai.veXemTitle : vi.ui.retreat;
    }
    if (b.da) this.syncDaDoi(b, box);
    else {
      const key = `${b.id}:${b.skills.join(',')}`;
      if (key !== this.skillKey) {
        this.skillKey = key;
        box.innerHTML = b.skills.map((k) => skillButton(b, k)).join('');
      }
    }
    for (const btn of box.querySelectorAll<HTMLButtonElement>('[data-skill]')) {
      const k = btn.dataset.skill as SkillId;
      syncSkill(btn, b, k);
      btn.classList.toggle('active', (k === 'trongTran' && b.rally > 0) || (k === 'ruaVang' && b.shield > 0) || (k === 'lenhBan' && (b.lenh ?? 0) > 0));
    }
    flag.disabled = !!b.outcome && !xem;
  }

  /**
   * Đội dã ngoại ở đáy màn hình: mỗi tướng một thẻ (ảnh bán thân, thanh máu, tên), nút kỹ năng của tướng ấy ngay dưới
   * ảnh; thần thú đi theo một thẻ không có nút. Ảnh bán thân chưa vẽ xong thì tạm biểu tượng, vẽ xong thì dựng lại.
   */
  private daBanAnh = { id: -1, anh: new Map<HeroKind, string>() };

  /** Ảnh bán thân tướng cho thẻ đội dã ngoại, nhớ theo trận cho khỏi hỏi lại mỗi khung. */
  private daBan(b: Battle, kind: HeroKind): string | null {
    const c = this.daBanAnh;
    if (c.id !== b.id) {
      c.id = b.id;
      c.anh.clear();
    }
    const got = c.anh.get(kind);
    if (got) return got;
    const src = this.anhTuong?.ban(kind) ?? null;
    if (src) c.anh.set(kind, src);
    return src;
  }

  private syncDaDoi(b: Battle, box: HTMLElement): void {
    const setups = heroSetups(b);
    const owned = new Set<SkillId>();
    const cards = setups.map((h) => {
      const sk = heroSkills(h).filter((k) => b.skills.includes(k));
      sk.forEach((k) => owned.add(k));
      return { kind: h.kind, sk, src: this.daBan(b, h.kind) };
    });
    const rest = b.skills.filter((k) => !owned.has(k));
    const key = `da:${b.id}:${b.skills.join(',')}:${cards.map((c) => `${c.kind}${c.src ? '+' : ''}`).join(',')}:${b.thu?.kind ?? ''}`;
    if (key !== this.skillKey) {
      this.skillKey = key;
      const av = (inner: string) => `<span class="da-av">${inner}</span><i class="da-hp"><u></u></i>`;
      box.innerHTML =
        cards
          .map(
            (c) =>
              `<div class="da-tg" data-hero="${c.kind}">${av(c.src ? `<img src="${c.src}" alt="" draggable="false">` : `<em>${vi.ui.tuongIcons[c.kind]}</em>`)}<b>${vi.ui.heroNames[c.kind]}</b><span class="da-sks">${c.sk.map((k) => daSkillButton(b, k)).join('')}</span></div>`,
          )
          .join('') +
        (b.thu ? `<div class="da-tg thu" data-hero="${b.thu.kind}">${av(thuAnh(b.thu.kind))}<b>${vi.thanThu.ten[b.thu.kind]}</b></div>` : '') +
        rest.map((k) => skillButton(b, k)).join('');
    }
    // Máu từng thẻ: tướng ngã (hay thú ngã) thì thẻ mờ, ảnh phủ 💤.
    const thuKind = b.thu?.kind;
    for (const el of box.querySelectorAll<HTMLElement>('.da-tg')) {
      const kind = el.dataset.hero!;
      const f = b.fighters.find((x) => x.kind === kind);
      const h = setups.find((x) => x.kind === kind);
      const down = !f || f.state === 'gone' || f.hp <= 0 || (kind !== thuKind && !!h?.down);
      el.classList.toggle('down', down);
      el.querySelector<HTMLElement>('u')!.style.width = `${f && !down ? Math.round((100 * f.hp) / f.maxHp) : 0}%`;
    }
  }

  /** Bản đồ nhỏ góc màn hình trên map dã ngoại: dựng lại khi đổi map hay boss mọc, hạ; chấm đội dời mỗi lần. */
  private syncDaMini(state: GameState, b: Battle): void {
    const da = b.da!;
    // Cổng sang map sau còn khóa thì ghi lời khóa ngay dưới bản đồ nhỏ: truyện chưa tới (`mapKhoa`) hay chưa đủ cấp.
    const sau = (da.map + 1) as DaMapId;
    const khoa = da.map < DA_MAP_CUOI ? mapKhoa(state, sau) : null;
    const cong = khoa ? `🔒 ${khoaTen(khoa)}` : da.map < DA_MAP_CUOI && state.daNgoai.cap < DA_MAP[sau].cong ? vi.daNgoai.mapCong(DA_MAP[sau].cong) : '';
    const key = `${da.map}:${da.boss ? 1 : 0}:${state.daNgoai.cap}:${cong}`;
    if (this.daMini.dataset.key !== key) {
      this.daMini.dataset.key = key;
      this.daMini.innerHTML = `${miniSvg(state, da.map, true)}<small class="da-boss"></small>${cong ? `<small class="da-cong-khoa">${cong}</small>` : ''}`;
    }
    const lead = tuongDau(b);
    const dot = this.daMini.querySelector<SVGCircleElement>('.da-me');
    if (lead && dot) {
      dot.setAttribute('cx', lead.x.toFixed(1));
      dot.setAttribute('cy', lead.z.toFixed(1));
    }
    const cho = bossCho(state, da.map);
    const txt = cho ? `👑 ${formatClock(cho * 1000)}` : `👑 ${vi.daNgoai.bossLabel}`;
    const el = this.daMini.querySelector<HTMLElement>('.da-boss')!;
    if (el.textContent !== txt) el.textContent = txt;
  }

  /** Đang xem map dã ngoại (trận không nằm trong state), hay đã về kinh đô (null). */
  setDa(b: Battle | null): void {
    this.daB = b;
    this.daMini.dataset.key = '';
    this.updateField(this.getState());
  }

  /** Chữ nổi trên map dã ngoại (kinh nghiệm, lên cấp, đồ rơi) ở điểm màn hình (px), bay lên rồi mờ đi. */
  daFloat(text: string, x: number, y: number, tone: 'exp' | 'len' | 'mon' = 'exp'): void {
    const el = document.createElement('div');
    el.className = `da-float ${tone}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    this.daFloats.appendChild(el);
    while (this.daFloats.children.length > 14) this.daFloats.firstElementChild?.remove();
    setTimeout(() => el.remove(), tone === 'exp' ? 1100 : 2200);
  }

  /** Đang xem lại trận đảo (hay đã thôi, null): thanh trận dùng trận này. */
  setXemDao(x: HudXemDao | null): void {
    this.xemDao = x;
    this.updateField(this.getState());
  }

  /** Đang đánh giặc chung (hay đã xong, null): thanh trận dùng trận này. */
  setGiac(g: HudGiac | null): void {
    this.giac = g;
    this.updateField(this.getState());
  }

  /** Đang đánh Đấu thành (hay đã xong, null): thanh trận dùng trận này. */
  setPvp(pvp: HudPvp | null): void {
    this.pvp = pvp;
    this.updateField(this.getState());
  }

  showDauResult(html: string): void {
    this.closeDauResult();
    const back = document.createElement('div');
    back.className = 'modal-back stage dau';
    back.innerHTML = html;
    this.root.appendChild(back);
  }

  closeDauResult(): void {
    this.root.querySelector('.modal-back.dau')?.remove();
  }

  /** Bảng của bản đồ Việt Nam đè lên trên (hết mùa, tỉnh quy về): nhiều bảng cùng lúc thì xếp chồng, đóng từng cái. */
  showVnThe(html: string): void {
    const back = document.createElement('div');
    back.className = 'modal-back stage bdv-noi';
    back.innerHTML = html;
    this.root.appendChild(back);
  }

  closeVnThe(): void {
    const all = this.root.querySelectorAll('.modal-back.bdv-noi');
    all[all.length - 1]?.remove();
  }

  /** Bảng Bị đánh (kinh đô bị người khác đánh khi vắng, trận đánh dở vừa nhận kết quả). */
  showDauAttacked(html: string): void {
    this.closeDauAttacked();
    const back = document.createElement('div');
    back.className = 'modal-back stage dau-bi';
    back.innerHTML = html;
    this.root.appendChild(back);
  }

  closeDauAttacked(): void {
    this.root.querySelector('.modal-back.dau-bi')?.remove();
  }

  // ---------- Truyện ----------

  get storyOpen(): boolean {
    return this.story !== null;
  }

  /** Có hộp thoại nào đang mở (kết quả trận, vắng mặt, truyện) thì chưa kể truyện mới. */
  get modalOpen(): boolean {
    return !!this.root.querySelector('.modal-back');
  }

  /**
   * Kể đoạn truyện `id`, thẻ này sang thẻ khác. Hết truyện thì là một màn hình riêng, mọi dòng cùng hiện, nút
   * Chơi tiếp. `replay`: mở lại từ bảng Lạc hầu (không báo xong truyện nữa).
   */
  showStory(id: StoryId, replay = false): void {
    this.story = { id, step: 0, replay };
    const back = document.createElement('div');
    back.className = `modal-back story-back ${isEnding(id) ? 'ending-back' : ''}`;
    back.innerHTML = isEnding(id) ? endingHtml(id) : storyHtml(id, 0);
    this.root.appendChild(back);
  }

  private storyNext(): void {
    const story = this.story;
    const back = this.root.querySelector('.modal-back.story-back');
    if (!story || !back) return;
    if (isEnding(story.id) || story.replay) {
      back.remove();
      this.story = null;
      if (!story.replay) this.onAction({ kind: 'storyDone', id: story.id });
      return;
    }
    if (story.step < vi.stories[story.id].lines.length - 1) {
      story.step += 1;
      back.innerHTML = storyHtml(story.id, story.step);
      return;
    }
    back.remove();
    this.story = null;
    this.onAction({ kind: 'storyDone', id: story.id });
  }

  showStageResult(r: StageResult): void {
    this.closeStageResult();
    const back = document.createElement('div');
    back.className = 'modal-back stage';
    back.innerHTML = stageResultHtml(r);
    this.root.appendChild(back);
  }

  closeStageResult(): void {
    this.root.querySelector('.modal-back.stage')?.remove();
  }

  // ---------- Thông báo ----------

  /** Hiện một dòng báo trong `ms` mili giây (lời dài như gợi ý của Lạc hầu thì để lâu hơn). */
  toast(message: string, bad = false, ms = TOAST_MS): void {
    const el = document.createElement('div');
    el.className = `toast ${bad ? 'bad' : ''} ${ms > TOAST_MS ? 'long' : ''}`;
    el.textContent = message;
    // Mờ dần ngay trước khi gỡ, dù dòng báo hiện lâu hay chóng.
    el.style.animation = `toast-in 0.2s ease, toast-out 0.3s ease ${(ms - 400) / 1000}s forwards`;
    this.toasts.appendChild(el);
    while (this.toasts.children.length > 3) this.toasts.firstElementChild?.remove();
    setTimeout(() => el.remove(), ms);
  }

  showOffline(ms: number, gained: Resources, built = 0, da?: DaThuong, cap = 1, chua = 0): void {
    const back = document.createElement('div');
    back.className = 'modal-back';
    const gains = RESOURCE_IDS.filter((r) => gained[r] >= 1)
      .map((r) => `<span>${vi.resources[r].icon} +${fmt(gained[r])}</span>`)
      .join('');
    back.innerHTML = `<div class="modal"><h2>${vi.ui.offlineTitle}</h2>
      <div>${vi.ui.offlineBody(formatDuration(ms))}</div>
      <div class="gains">${gains}</div>
      ${built ? `<div>${vi.ui.offlineBuilt(built)}</div>` : ''}
      ${chua ? `<div>${vi.ui.offlineChua(chua)}</div>` : ''}
      ${da?.giet ? `<div class="da-off">${vi.daNgoai.offline(da.giet, Math.round(da.exp))}${da.len ? ` ${vi.daNgoai.offlineLen(cap)}` : ''}${da.mon.length ? ` ${vi.daNgoai.offlineMon(da.mon.length)}` : ''}</div>${gomRoiHtml(da.mon)}` : ''}
      <button class="btn bronze">${vi.ui.ok}</button></div>`;
    back.querySelector('button')!.addEventListener('click', () => back.remove());
    this.root.appendChild(back);
  }

  /** Bảng tổng kết sau một đợt giặc. */
  showRaidResult(state: GameState, r: RaidResult): void {
    this.root.querySelector('.modal-back.raid')?.remove();
    const back = document.createElement('div');
    back.className = 'modal-back raid';
    const lost = UNIT_TYPES.filter((k) => r.lost[k] > 0).map((k) => `${vi.units[k].icon} ${r.lost[k]}`).join(' ') || vi.ui.raidNone;
    const stolen = RESOURCE_IDS.filter((x) => r.stolen[x] > 0).map((x) => `${vi.resources[x].icon} ${fmt(r.stolen[x])}`).join(' ') || vi.ui.raidNone;
    const damaged = state.buildings.filter((b) => b.damaged || b.uNo === 'hu').length;
    const cost = repairAllCost(state);
    const flood = r.flood > 0;
    let title: string;
    if (flood) title = '🌊 ' + (r.won && !r.drowned.length ? vi.ui.floodWonTitle : r.won ? vi.ui.floodHeldTitle : vi.ui.floodLostTitle);
    else if (r.foe === 'yeu') {
      const broken = r.wrecked.some((id) => state.buildings.find((b) => b.id === id)?.type === 'thanh');
      title = '🌙 ' + (!r.won ? vi.ui.yeuLostTitle : broken ? vi.ui.yeuHeldTitle : vi.ui.yeuWonTitle);
    }
    else if (r.foe === 'trieu') title = r.won ? '🏹 ' + vi.ui.trieuWonTitle : '🔥 ' + vi.ui.trieuLostTitle;
    else if (r.foe === 'han') title = r.won ? '🏹 ' + vi.ui.hanWonTitle : '🔥 ' + vi.ui.hanLostTitle;
    else if (r.foe === 'thuyBinh') title = r.won ? '🥁 ' + vi.ui.thuyBinhWonTitle : '🔥 ' + vi.ui.thuyBinhLostTitle;
    else if (r.foe === 'thuyHan') title = r.won ? '🥁 ' + vi.ui.thuyHanWonTitle : '🔥 ' + vi.ui.thuyHanLostTitle;
    else title = r.won ? '🥁 ' + vi.ui.raidWonTitle : '🔥 ' + vi.ui.raidLostTitle;
    back.innerHTML = `<div class="modal">
      <h2>${title}</h2>
      <div class="result-rows">
        ${flood ? `<div>${vi.ui.floodPeak(Math.round(r.flood * 10) / 10)}</div>` : ''}
        <div>${vi.ui.raidKilled(r.killed, r.total)}</div>
        <div>${vi.ui.raidLostTroops}: ${lost}</div>
        ${khiengHtml(r.thuong)}
        <div>${vi.ui.raidStolen}: ${stolen}</div>
        <div>${vi.ui.raidWrecked(r.wrecked.length)}</div>
        ${flood ? `<div>${vi.ui.floodDrowned(r.drowned.length)}</div>` : ''}
        ${r.boi ? `<div>${vi.ui.phuSaResult(r.boi)}</div>` : ''}
        ${roiHtml(r.do)}
        ${thanHtml(r.than)}
        ${r.foe === 'thuyHan' && !r.won ? `<div class="muted">⛵ ${vi.ui.shipsLeft}</div>` : ''}
      </div>
      <div class="actions">
        ${damaged ? `<button class="btn bronze" data-act="repairAll">${vi.ui.repairAll} · ${costHtml(state, cost)}</button>` : ''}
        <button class="btn ghost" data-act="dismissRaid">${vi.ui.ok}</button>
      </div></div>`;
    this.root.appendChild(back);
  }

  closeRaidResult(): void {
    this.root.querySelector('.modal-back.raid')?.remove();
  }

  /** Kiểm tra nhanh xem có thể đặt công trình loại này ở đâu đó trên vùng đã mở không (dùng để báo lỗi sớm). */
  static placeBlocker(state: GameState, type: BuildingType): string | null {
    const why = unlockWhy(state, type);
    if (why) return why;
    if (dienLevel(state) < BUILDINGS[type].minDien) return vi.ui.canDienCap(BUILDINGS[type].minDien);
    const need = BUILDINGS[type].barracksLevel;
    if (need && barracksLevel(state) < need) return vi.ui.needBarracks(need);
    // Đường đầy giới hạn vẫn vào trải được: trải đè lên ô đường loại khác thì đổi vật liệu, không thêm ô.
    if (!isRoad(type) && usedOf(state, type) >= limitOf(state, type)) return vi.reasons.datGioiHan;
    if (!canAfford(state, BUILDINGS[type].buildCost)) return vi.reasons.thieuTaiNguyen;
    if (xayMs(type, 1) > 0 && !thoRanh(state)) return hetThoText(state);
    return null;
  }
}

/**
 * Dòng "Gánh về kho" của bảng công trình có người làm: quãng đường, phần làm ra còn lại; xa thì kèm lời khuyên.
 * Công trình bên kia sông mà cầu hư thì đã có dòng báo riêng.
 */
function ganhRows(state: GameState, b: Building): string[] {
  const g = duongGanh(state, b);
  if (!g || cutOff(state, b)) return [];
  const dich = dichOf(b.type);
  const pct = Math.round(g.heSo * 100);
  const value = Number.isFinite(g.d) ? vi.ui.ganhValue(Math.round(g.d), pct) : vi.ui.ganhNoWay(pct);
  const rows = [`<div class="stat"><span>${vi.ui.ganh[dich]}</span><span class="${g.heSo < 1 ? 'warn' : ''}">🧺 ${value}</span></div>`];
  if (!Number.isFinite(g.d)) rows.push(`<p class="why warn">${vi.ui.ganhNoWayWhy}</p>`);
  else if (g.heSo < 1) rows.push(`<p class="muted">${vi.ui.ganhFar[dich]}</p>`);
  return rows;
}
