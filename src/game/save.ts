// Lưu game vào localStorage và xuất/nhập mã lưu (hay tệp lưu, cũng chứa đúng mã đó) để sao lưu hoặc chuyển máy.
// Bản lưu cũ (phiên bản 1 của lát cắt 1, 2 của lát cắt 2a, 3 của lát cắt 2b, 4 của lát cắt 3a,
// 5 của lát cắt 3b, 6 của chương 2, 7 của chương 3, 8 của cấp 6–7, 9 của Hội Tết, 10 của cấp 8) được nâng lên phiên bản
// hiện tại khi nạp. Phiên bản 13 là chương 4 phần 2 (lính nỏ, ụ nỏ, thủy binh Triệu), 14 là chương 4 phần 3 (Cao Lỗ,
// vua xuống biển), 15 là chương 4 phần 4 (thử thách phó bản, huân công), 16 thêm gỗ (xưởng mộc), 17 thêm cây đá mọc trên ô
// trống, 18 nới lưới qua sông (76×76, bên kia sông). Bản lưu còn ở kinh đô nhỏ (trước phiên bản 11) được dựng lại thành
// kinh đô lớn theo mẫu (`xepLai.ts`).

import { isDauThanhState } from './dauThat';
import { isThanThuState } from './thanThu';
import { isLoiDaiState } from './loiDai';
import { isVietNamState } from './vietNam';
import { isLienKetState } from './lienKet';
import { isTruyenThuyetState } from './tuongTt';
import { deflateSync, inflateSync } from 'fflate';
import {
  ARMS,
  BUILDINGS,
  GEAR_IDS,
  GIFT_IDS,
  HUAN_BRANCHES,
  HUAN_COST,
  MERCHANT_FIRST_MS,
  QUEST_INSERTED_V4,
  QUIZ_TURNS,
  PHU_SA_TYPES,
  DA_MAP_IDS,
  RESOURCE_IDS,
  ROWS,
  STAGES,
  NU_TUONG_IDS,
  UNIT_TYPES,
  isBridge,
  raiseBuildingCost,
  type BuildingType,
  type NuTuongId,
  type ResourceId,
} from './defs';
import { initialCaoLo } from './caoLo';
import { initialBenKia, isBenKiaState, noGarrison } from './benKia';
import { initialCayDa, isCayDaState } from './cayDa';
import { DAO_IDS, giacMoi, initialDao, isDaoState } from './dao';
import { initialDaNgoai, isDaNgoaiState } from './daNgoai';
import { initialAdv } from './coLoa';
import { inChapter4 } from './chuong4';
import { inChapter5, initialHaiBa, maVienCame } from './chuong5';
import { SAVE_VERSION, autoAssign, housing, initialCampaign, initialGiong, initialRaid, scheduleHan, scheduleThuyBinh, scheduleThuyHan, type GameState } from './game';
import { GRID, RIVER_HEIGHT, baseHeights, isRiver } from './map';
import { initialSon } from './son';
import { initialTet } from './tet';
import { initialThuThach } from './thuThach';
import { initialXay } from './xay';
import { initialTrangBi, isTrangBiState } from './trangBi';
import { footprintTop, levelFootprint } from './terrain';
import { AREA, KHOANH_N, START_KHOANH, V11_AREA, squareKhoanh } from './khoanh';
import { gopDoanhTrai, growDien, isLegacyLayout, legacyBaseHeights, levelLegacyFootprints, relayLegacy } from './xepLai';
import { initialThuong, isThuongState } from './nhaThuoc';
import { catDuocLoai } from './khoCat';

export { SAVE_VERSION };

/** Giữ nguyên khóa cũ để người chơi lát cắt 1 không mất tiến trình. */
export const SAVE_KEY = 'thoi-dai-van-lang/save/v1';
/** Mã lưu đời đầu: JSON đổi thẳng sang base64. Vẫn nhập được. */
const CODE_PREFIX_V1 = 'TDVL1:';
/** Mã lưu hiện tại: JSON được nén (deflate) rồi mới đổi sang base64, ngắn hơn chừng 4–8 lần. */
const CODE_PREFIX = 'TDVL2:';
/** Mã hay tệp lưu dài hơn chừng này chắc chắn không phải mã lưu. */
const CODE_MAX_LENGTH = 1_000_000;

export function serialize(state: GameState): string {
  return JSON.stringify(state);
}

/** Đọc lại state từ JSON. Trả về undefined nếu dữ liệu hỏng hoặc sai phiên bản. */
export function deserialize(json: string): GameState | undefined {
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return undefined;
  }
  const upgraded = migrate(raw);
  if (!isGameState(upgraded)) return undefined;
  // Đấu thành trực tuyến sai dạng thì bỏ (coi như chưa tham gia), không bỏ cả bản lưu.
  if (upgraded.dauThanh !== undefined && !isDauThanhState(upgraded.dauThanh)) delete upgraded.dauThanh;
  // Thần thú sai dạng thì nuôi lại từ đầu (`thuNay` tạo mới), không bỏ cả bản lưu.
  if (upgraded.thanThu !== undefined && !isThanThuState(upgraded.thanThu)) delete upgraded.thanThu;
  // Lôi đài sai dạng thì leo lại từ đầu, không bỏ cả bản lưu.
  if (upgraded.loiDai !== undefined && !isLoiDaiState(upgraded.loiDai)) delete upgraded.loiDai;
  // Bản đồ Việt Nam sai dạng thì coi như chưa chọn tỉnh, không bỏ cả bản lưu.
  if (upgraded.vietNam !== undefined && !isVietNamState(upgraded.vietNam)) delete upgraded.vietNam;
  // Liên kết tướng sai dạng thì thân về 0; tướng truyền thuyết sai dạng thì coi như chưa ai về.
  if (upgraded.lienKet !== undefined && !isLienKetState(upgraded.lienKet)) delete upgraded.lienKet;
  if (upgraded.truyenThuyet !== undefined && !isTruyenThuyetState(upgraded.truyenThuyet)) delete upgraded.truyenThuyet;
  lowerRiverBed(upgraded);
  cleanXay(upgraded);
  return upgraded;
}

/**
 * Ô sông luôn ở độ cao lòng sông (`RIVER_HEIGHT`). Trước khi cấm đắp nền cầu, bấm Đắp nền ở bảng cầu nâng các ô sông
 * dưới cầu lên, cầu lơ lửng khỏi bờ: hạ về lòng sông và hoàn số đất đá đã bỏ ra đắp. Chạy mỗi lần nạp, đã đúng thì
 * không đổi gì (không cần lên phiên bản).
 */
function lowerRiverBed(state: GameState): void {
  for (const b of state.buildings) {
    if (!isBridge(b.type)) continue;
    const def = BUILDINGS[b.type];
    const top = state.heights[b.z * GRID + b.x];
    for (let h = RIVER_HEIGHT; h < top; h++) state.resources.datDa += raiseBuildingCost(def.w, def.d, h).datDa ?? 0;
  }
  for (let z = 0; z < GRID; z++) for (let x = 0; x < GRID; x++) if (isRiver(x, z)) state.heights[z * GRID + x] = RIVER_HEIGHT;
}

type Raw = Record<string, unknown>;

const isObj = (v: unknown): v is Raw => !!v && typeof v === 'object';
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** Nâng dần bản lưu cũ lên phiên bản hiện tại. */
function migrate(raw: unknown): unknown {
  let v = raw;
  // Bản lưu cũ chưa có kho cất công trình (bản lưu 37); các bước nâng xếp lại kinh đô theo mẫu đọc tới kho nên có sẵn
  // kho trống từ đầu.
  if (isObj(v) && isNum(v.version) && v.version < 37 && !Array.isArray(v.khoCat)) v.khoCat = [];
  // Kinh đô nhỏ (trước phiên bản 11) dựng lại theo mẫu với Điện 10×10 ngay ở bước 10 → 11; từ phiên bản 11 tới 19
  // Điện còn 5×5, tới bước 19 → 20 mới nới móng.
  const grow = isObj(v) && isNum(v.version) && v.version >= 11 && v.version < 20;
  // Kinh đô nhỏ dựng lại theo mẫu ở bước 10 → 11 đã theo móng bây giờ: tới bước 25 → 26 không nới móng nữa.
  const relaid = isObj(v) && isNum(v.version) && v.version < 11;
  if (isObj(v) && v.version === 1 && Array.isArray(v.buildings)) v = migrate1to2(v);
  if (isObj(v) && v.version === 2) v = migrate2to3(v);
  if (isObj(v) && v.version === 3) v = migrate3to4(v);
  if (isObj(v) && v.version === 4) v = migrate4to5(v);
  if (isObj(v) && v.version === 5) v = migrate5to6(v);
  if (isObj(v) && v.version === 6) v = migrate6to7(v);
  if (isObj(v) && v.version === 7) v = migrate7to8(v);
  if (isObj(v) && v.version === 8) v = migrate8to9(v);
  if (isObj(v) && v.version === 9) v = migrate9to10(v);
  if (isObj(v) && v.version === 10) v = migrate10to11(v);
  if (isObj(v) && v.version === 11) v = migrate11to12(v);
  if (isObj(v) && v.version === 12) v = migrate12to13(v);
  if (isObj(v) && v.version === 13) v = migrate13to14(v);
  if (isObj(v) && v.version === 14) v = migrate14to15(v);
  if (isObj(v) && v.version === 15) v = migrate15to16(v);
  if (isObj(v) && v.version === 16) v = migrate16to17(v);
  if (isObj(v) && v.version === 17) v = migrate17to18(v);
  // Bản lưu 18 lưu từ bản dựng dở của phần bên kia sông (chưa có trạng thái bên kia): thêm vào.
  if (isObj(v) && v.version === 18 && !isObj(v.benKia)) v.benKia = initialBenKia();
  if (isObj(v) && v.version === 18 && isObj(v.benKia)) {
    const k = v.benKia as Raw;
    k.villages ??= [];
    k.dug ??= [];
    k.garrison ??= noGarrison();
  }
  if (isObj(v) && v.version === 18) v = migrate18to19(v);
  if (isObj(v) && v.version === 19) v = migrate19to20(v, grow);
  if (isObj(v) && v.version === 20) v = migrate20to21(v);
  if (isObj(v) && v.version === 21) v = migrate21to22(v);
  if (isObj(v) && v.version === 22) v = migrate22to23(v);
  if (isObj(v) && v.version === 23) v = migrate23to24(v);
  if (isObj(v) && v.version === 24) v = migrate24to25(v);
  if (isObj(v) && v.version === 25) v = migrate25to26(v, !relaid);
  if (isObj(v) && v.version === 26) v = migrate26to27(v);
  if (isObj(v) && v.version === 27) v = migrate27to28(v);
  if (isObj(v) && v.version === 28) v = migrate28to29(v);
  if (isObj(v) && v.version === 29) v = migrate29to30(v);
  if (isObj(v) && v.version === 30) v = migrate30to31(v);
  if (isObj(v) && v.version === 31) v = migrate31to32(v);
  if (isObj(v) && v.version === 32) v = migrate32to33(v);
  if (isObj(v) && v.version === 33) v = migrate33to34(v);
  if (isObj(v) && v.version === 34) v = migrate34to35(v);
  if (isObj(v) && v.version === 35) v = migrate35to36(v);
  if (isObj(v) && v.version === 36) v = migrate36to37(v);
  return v;
}

/** Phiên bản 1 → 2 (lát cắt 2a): thêm dân, người làm, đồng hồ chơi và thuyền buôn. */
function migrate1to2(s: Raw): Raw {
  for (const b of s.buildings as Raw[]) b.workers = 0;
  s.version = 2;
  s.clock = 0;
  s.danProgress = 0;
  s.merchant = { nextAt: MERCHANT_FIRST_MS, visit: null, seq: 0 };
  if (!isValidBuildings(s.buildings)) return s;
  // Người chơi cũ đã có ruộng, bến đang làm ăn: cho đủ dân ở và chia vào làm ngay.
  // Phần quân đội thêm sớm ở đây để tính được gạo ăn; bước 2 → 3 đặt lại y như vậy.
  s.troops = { giao: 0, cung: 0, voi: 0 };
  const state = s as unknown as GameState;
  state.dan = housing(state);
  autoAssign(state);
  return s;
}

/** Phiên bản 2 → 3 (lát cắt 2b): thêm quân đội và lịch giặc. */
function migrate2to3(s: Raw): Raw {
  s.version = 3;
  s.troops = { giao: 0, cung: 0, voi: 0 };
  s.raid = initialRaid();
  return s;
}

/** Phiên bản 3 → 4 (lát cắt 3a): thêm phó bản, mã trận, và nhiệm vụ "Đánh màn 1" chèn vào giữa chuỗi. */
function migrate3to4(s: Raw): Raw {
  s.version = 4;
  s.campaign = initialCampaign();
  s.nextBattleId = 1;
  if (isNum(s.questIndex) && s.questIndex >= QUEST_INSERTED_V4) s.questIndex += 1;
  // Trận giữ kinh đô đang dở trong bản lưu cũ chưa có mã và kỹ năng.
  const raid = s.raid;
  if (isObj(raid) && isObj(raid.battle)) {
    Object.assign(raid.battle, { id: 0, mode: 'raid', rally: 0, skillCd: {}, outcome: null });
  }
  return s;
}

/** Phiên bản 4 → 5 (lát cắt 3b): thêm Thánh Gióng và các đoạn truyện. */
function migrate4to5(s: Raw): Raw {
  s.version = 5;
  s.giong = initialGiong();
  // Người chơi cũ đã qua đầu game thì không kể lại đoạn mở đầu, các đoạn về Gióng vẫn kể.
  s.story = { seen: isNum(s.questIndex) && s.questIndex > 0 ? ['mo'] : [] };
  // Trận đang dở trong bản lưu cũ chưa có Gióng và danh sách kỹ năng.
  for (const holder of [s.raid, s.campaign]) {
    if (isObj(holder) && isObj(holder.battle)) Object.assign(holder.battle, { skills: ['trongTran'], hero: null, bonus: 0 });
  }
  return s;
}

/** Phiên bản 5 → 6 (chương 2): thêm độ cao ô đất, Sơn Tinh, mùa lũ. */
function migrate5to6(s: Raw): Raw {
  s.version = 6;
  s.son = initialSon();
  // Công trình cũ được đắp móng phẳng bằng chỗ cao nhất dưới móng, như khi dựng mới. Bản lưu còn ở kinh đô nhỏ
  // thì dùng độ cao và cỡ móng của kinh đô nhỏ, để bước 10 → 11 dựng lại cho đúng.
  if (isLegacyLayout(s)) {
    const heights = legacyBaseHeights();
    if (isValidBuildings(s.buildings)) levelLegacyFootprints(heights, s.buildings as GameState['buildings']);
    s.heights = heights;
  } else {
    s.heights = baseHeights();
    if (isValidBuildings(s.buildings)) {
      const state = s as unknown as GameState;
      for (const b of state.buildings) levelFootprint(state, b, footprintTop(state, b.type, b.x, b.z));
    }
  }
  const raid = s.raid;
  if (isObj(raid)) {
    Object.assign(raid, { foe: 'an', floods: 0, floodsHeld: 0, water: 0 });
    if (isObj(raid.lastResult)) Object.assign(raid.lastResult, { flood: 0, drowned: [] });
  }
  // Trận đang dở trong bản lưu cũ chưa có lũ, và tướng chưa ghi là ai.
  for (const holder of [s.raid, s.campaign]) {
    if (!isObj(holder) || !isObj(holder.battle)) continue;
    const battle = holder.battle;
    Object.assign(battle, { flood: 0, floodTo: 0, water: 0, drowned: [], swim: false });
    if (isObj(battle.hero)) Object.assign(battle.hero, { kind: 'giong', non: false });
  }
  return s;
}

/** Phiên bản 6 → 7 (chương 3): thêm An Dương Vương, đếm đêm yêu tinh và đợt quân Triệu. */
function migrate6to7(s: Raw): Raw {
  s.version = 7;
  s.adv = initialAdv();
  const raid = s.raid;
  if (isObj(raid)) {
    Object.assign(raid, { nights: 0, nightsHeld: 0, trieu: 0, trieuHeld: 0 });
    if (isObj(raid.lastResult)) raid.lastResult.foe = isNum(raid.lastResult.flood) && raid.lastResult.flood > 0 ? 'thuy' : 'an';
  }
  // Trận đang dở trong bản lưu cũ chưa ghi ai đánh, chưa có Rùa Vàng, chưa có Đền Cổ Loa.
  for (const holder of [s.raid, s.campaign]) {
    if (!isObj(holder) || !isObj(holder.battle)) continue;
    const battle = holder.battle;
    Object.assign(battle, { foe: isNum(battle.floodTo) && battle.floodTo > 0 ? 'thuy' : 'an', shield: 0, crossbows: false });
  }
  return s;
}

/** Phiên bản 7 → 8 (cấp 6–7): thêm bậc binh khí đã rèn, mọi binh chủng chưa rèn. */
function migrate7to8(s: Raw): Raw {
  s.version = 8;
  s.arms = { giao: 0, cung: 0, voi: 0 };
  for (const holder of [s.raid, s.campaign]) {
    if (isObj(holder) && isObj(holder.battle)) holder.battle.arms = { giao: 0, cung: 0, voi: 0 };
  }
  return s;
}

/** Phiên bản 8 → 9 (Hội Tết): thêm phần Tết. Người đã qua kết chương 1 sẽ được kể truyện Lang Liêu rồi tới Tết đầu. */
function migrate8to9(s: Raw): Raw {
  s.version = 9;
  s.tet = initialTet();
  return s;
}

/** Phiên bản 9 → 10 (cấp 8, lầu nỏ): không thêm gì vào state; công trình được lên cấp 8, có thêm loại lầu nỏ. */
function migrate9to10(s: Raw): Raw {
  s.version = 10;
  return s;
}

/**
 * Phiên bản 10 → 11 (kinh đô lớn): lưới 55×55, công trình nhiều ô to hơn một ô mỗi chiều. Kinh đô nhỏ được dựng lại
 * theo mẫu của chương đang chơi, miễn phí, giữ cấp và người làm; phần không còn chỗ và đất đã đắp được trả lại của.
 */
function migrate10to11(s: Raw): Raw {
  s.version = 11;
  // Dựng lại theo mẫu cần biết đất đã mở: hình vuông theo cấp Điện (xem bước 11 → 12). Kinh đô dựng lại với Điện
  // 10×10 nên đất mở theo khung mẫu bây giờ (`AREA`, nới một khoảnh so với đất phiên bản 11).
  s.khoanh = v11Khoanh(s, AREA);
  if (isLegacyLayout(s) && Array.isArray(s.heights) && isValidBuildings(s.buildings) && isObj(s.raid) && isObj(s.resources)) {
    relayLegacy(s as unknown as GameState);
  }
  return s;
}

/** Đất đã mở ở phiên bản 11: hình vuông neo góc sông, cạnh theo cấp Điện (`sides`), khớp đúng lưới khoảnh. */
function v11Khoanh(s: Raw, sides: readonly number[] = V11_AREA): number[] {
  const dien = Array.isArray(s.buildings) ? (s.buildings as Raw[]).find((b) => isObj(b) && b.type === 'dien') : undefined;
  const level = dien && isNum(dien.level) ? Math.min(Math.max(Math.round(dien.level), 1), sides.length) : 1;
  return squareKhoanh(sides[level - 1]);
}

/**
 * Phiên bản 11 → 12: mở đất bằng khoảnh tự chọn. Đất đang mở (hình vuông theo cấp Điện) đổi thành danh sách khoảnh,
 * không công trình nào rơi ra ngoài. Đã mở nhiều hơn lượt của cấp (Điện 6: 64 khoảnh, lượt 60) thì giữ nguyên đất,
 * chỉ chưa phát thêm được.
 */
function migrate11to12(s: Raw): Raw {
  s.version = 12;
  if (!isKhoanhList(s.khoanh)) s.khoanh = v11Khoanh(s);
  return s;
}

const isKhoanhList = (v: unknown): v is number[] =>
  Array.isArray(v) && v.every((id) => Number.isInteger(id) && id >= 0 && id < KHOANH_N * KHOANH_N) && new Set(v).size === v.length;

/**
 * Phiên bản 12 → 13 (lính nỏ, ụ nỏ, thủy binh Triệu): thêm số lính nỏ, bậc rèn của lính nỏ, hàng đứng của lính nỏ,
 * số đợt thủy binh, lẫy nỏ thần chưa bị tráo. Người đang ở chương 4 thì thủy binh tới sau ít phút.
 */
function migrate12to13(s: Raw): Raw {
  s.version = 13;
  if (isObj(s.troops)) s.troops.no = 0;
  // Bố trí giữ kinh đô ở từng doanh trại (nhiều doanh trại) chưa có lính nỏ.
  if (Array.isArray(s.buildings)) for (const b of s.buildings) if (isObj(b) && isObj(b.guard)) b.guard.no = 0;
  if (isObj(s.arms)) s.arms.no = 0;
  if (isObj(s.adv)) s.adv.layTrao = false;
  const camp = s.campaign;
  if (isObj(camp) && isObj(camp.rows)) camp.rows.no = 'hau';
  const raid = s.raid;
  if (isObj(raid)) {
    Object.assign(raid, { thuyBinh: 0, thuyBinhHeld: 0 });
    if (isObj(raid.lastResult) && isObj(raid.lastResult.lost)) raid.lastResult.lost.no = 0;
  }
  // Trận đang dở trong bản lưu cũ chưa có lính nỏ và thuyền.
  for (const holder of [s.raid, s.campaign]) {
    if (!isObj(holder)) continue;
    if (isObj(holder.battle)) {
      const b = holder.battle;
      if (isObj(b.arms)) b.arms.no = 0;
      if (isObj(b.lost)) b.lost.no = 0;
      b.boats = [];
    }
    if (isObj(holder.lastResult) && isObj(holder.lastResult.lost)) holder.lastResult.lost.no = 0;
  }
  if (isObj(raid) && raid.phase === 'idle' && isNum(s.questIndex)) {
    const state = s as unknown as GameState;
    if (inChapter4(state)) scheduleThuyBinh(state);
  }
  return s;
}

/**
 * Phiên bản 13 → 14 (Cao Lỗ, màn 25–32, vua xuống biển): thêm Cao Lỗ (nghỉ tới lúc nào, đã có Lệnh bắn chưa) và
 * An Dương Vương đã xuống biển chưa. Người chơi phiên bản 13 chưa đánh được màn nào sau màn 24, nên đều là chưa.
 */
function migrate13to14(s: Raw): Raw {
  s.version = 14;
  s.caoLo = initialCaoLo();
  if (isObj(s.adv)) s.adv.bien = false;
  return s;
}

/**
 * Phiên bản 14 → 15 (thử thách phó bản và huân công): thêm thử thách đã thắng, huân công đang có, bậc huân công từng
 * nhánh. Người chơi phiên bản 14 chưa đánh thử thách nào.
 */
function migrate14to15(s: Raw): Raw {
  s.version = 15;
  s.thuThach = initialThuThach();
  return s;
}

/**
 * Phiên bản 15 → 16 (gỗ, xưởng mộc): kho có 0 gỗ, trận đang dở hay vừa xong chưa bị cướp gỗ, Lạc hầu chưa gợi ý
 * công trình mới nào.
 */
function migrate15to16(s: Raw): Raw {
  s.version = 16;
  if (isObj(s.resources)) s.resources.go = 0;
  for (const holder of [s.raid, s.campaign]) {
    if (!isObj(holder)) continue;
    if (isObj(holder.battle) && isObj(holder.battle.stolen)) holder.battle.stolen.go = 0;
    if (isObj(holder.lastResult) && isObj(holder.lastResult.stolen)) holder.lastResult.stolen.go = 0;
  }
  s.hinted = [];
  return s;
}

/**
 * Phiên bản 16 → 17 (cây, đá mọc trên ô trống): chưa có cây đá nào, cái đầu tiên mọc sau `CAY_DA_FIRST_MS` theo
 * đồng hồ chơi.
 */
function migrate16to17(s: Raw): Raw {
  s.version = 17;
  s.cayDa = initialCayDa(isNum(s.clock) ? s.clock : 0);
  return s;
}

/** Cạnh lưới từ phiên bản 11 tới 17 (kinh đô lớn, sông ở mép lưới). */
const GRID_V17 = 55;

/**
 * Phiên bản 17 → 18 (bên kia sông): lưới nới từ 55×55 lên 76×76, sông nằm giữa lưới, bên kia sông là đất thật. Tọa
 * độ ô giữ nguyên, chỉ dàn lại mảng độ cao (ô sông, ô bên kia lấy độ cao tự nhiên) và đường đi của giặc trong trận
 * đang dở (chỉ số ô). Bản lưu vừa dựng lại từ kinh đô nhỏ ở bước 10 → 11 đã theo lưới mới thì để nguyên độ cao.
 */
function migrate17to18(s: Raw): Raw {
  s.version = 18;
  s.benKia = initialBenKia();
  const old = s.heights;
  if (!Array.isArray(old) || old.length !== GRID_V17 * GRID_V17) return s;
  const heights = baseHeights();
  for (let z = 0; z < GRID_V17; z++) for (let x = 0; x < GRID_V17; x++) if (!isRiver(x, z)) heights[z * GRID + x] = old[z * GRID_V17 + x];
  s.heights = heights;
  const regrid = (i: unknown) => (isNum(i) ? Math.floor(i / GRID_V17) * GRID + (i % GRID_V17) : i);
  const raid = s.raid;
  const battle = isObj(raid) && isObj(raid.battle) ? raid.battle : null;
  if (battle && Array.isArray(battle.fighters)) {
    for (const f of battle.fighters as Raw[]) if (isObj(f) && Array.isArray(f.path)) f.path = f.path.map(regrid);
  }
  return s;
}

/** Phiên bản 18 → 19 (Điện cấp 9, 10): không thêm gì vào state; Điện và chín loại công trình được lên cấp 10. */
function migrate18to19(s: Raw): Raw {
  s.version = 19;
  return s;
}

/**
 * Phiên bản 19 → 20 (Điện 10×10, dời và xoay được): đất mở sẵn lúc đầu nới thành 25 khoảnh như ván mới (khoảnh nào
 * chưa phát thì mở luôn, không tốn của); Điện 5×5 nới về phía rừng thành 10×10, công trình vướng dời sang chỗ trống
 * gần nhất (`growDien`). `grow`: bản lưu vốn từ phiên bản 11 trở lên (kinh đô nhỏ đã dựng lại với Điện 10×10 ở bước
 * 10 → 11).
 */
function migrate19to20(s: Raw, grow: boolean): Raw {
  s.version = 20;
  if (Array.isArray(s.khoanh)) s.khoanh = [...new Set([...s.khoanh, ...START_KHOANH])].sort((a, b) => a - b);
  if (grow && isValidBuildings(s.buildings) && Array.isArray(s.heights) && Array.isArray(s.khoanh) && isObj(s.resources) && isObj(s.cayDa)) {
    growDien(s as unknown as GameState);
  }
  return s;
}

/**
 * Phiên bản 20 → 21 (chương 5: vào chương khi nhận thưởng nhiệm vụ 51, quân Hán đánh kinh đô): thêm số đợt quân Hán.
 * Người chơi đã sang chương 5 thì đợt quân Hán đầu tới sau một lúc, như lúc vừa vào chương.
 */
function migrate20to21(s: Raw): Raw {
  s.version = 21;
  const raid = s.raid;
  if (isObj(raid)) {
    raid.han = 0;
    raid.hanHeld = 0;
    if (raid.phase === 'idle' && isNum(s.questIndex) && isNum(s.clock)) {
      const state = s as unknown as GameState;
      if (inChapter5(state)) scheduleHan(state);
    }
  }
  return s;
}

/** Phiên bản 21 → 22 (chương 5 PR 2): Hai Bà Trưng ra trận, mỗi bà nghỉ riêng khi kiệt sức. */
function migrate21to22(s: Raw): Raw {
  s.version = 22;
  s.haiBa = initialHaiBa();
  return s;
}

/**
 * Phiên bản 22 → 23 (chương 5 PR 3): Mã Viện sang, thủy quân Hán và lâu thuyền đánh kinh đô. Thêm số đợt thủy quân Hán
 * đã tới, đã giữ được, số lâu thuyền đã đánh chìm. Đã thắng màn 37 mà chưa có đợt thủy quân Hán thì xếp đợt đầu.
 */
function migrate22to23(s: Raw): Raw {
  s.version = 23;
  const raid = s.raid;
  if (isObj(raid)) {
    raid.thuyHan = 0;
    raid.thuyHanHeld = 0;
    raid.lauSunk = 0;
    if (raid.phase === 'idle' && isNum(s.clock) && isObj(s.campaign)) {
      const state = s as unknown as GameState;
      if (maVienCame(state)) scheduleThuyHan(state);
    }
  }
  return s;
}

/**
 * Phiên bản 23 → 24 (chương 5 PR 4): bốn nữ tướng, thử thách màn 33–40, huân công bậc 4. Trường mới đều tùy chọn
 * (nữ tướng ở doanh trại `Building.nuTuong`, phó tướng chọn lần trước `campaign.phoTuong`); nữ tướng theo về tính từ
 * màn đã thắng, nên bản lưu cũ đã qua màn 34 có ngay Lê Chân.
 */
function migrate23to24(s: Raw): Raw {
  s.version = 24;
  return s;
}

/**
 * Phiên bản 24 → 25: thời gian xây, tốp thợ, nhà thợ hồ, đố sử (`xay.ts`). Bản lưu cũ chưa có việc xây nào đang làm:
 * mọi công trình đã xong như trước.
 */
function migrate24to25(s: Raw): Raw {
  s.version = 25;
  s.xay = initialXay();
  return s;
}

/**
 * Phiên bản 25 → 26 (một doanh trại lớn): các doanh trại nhập làm một đại doanh 8×8, bốn nơi ở nới ra 4×4, công
 * trình vướng dời đi, trại thừa và phần bị dỡ hoàn của (`gopDoanhTrai`). `grow`: còn móng cũ (không phải kinh đô nhỏ
 * vừa dựng lại theo mẫu).
 */
function migrate25to26(s: Raw, grow: boolean): Raw {
  s.version = 26;
  const xay = s.xay;
  if (isValidBuildings(s.buildings) && Array.isArray(s.heights) && Array.isArray(s.khoanh) && isObj(s.resources) && isObj(s.cayDa) && isObj(xay) && Array.isArray(xay.viec)) {
    gopDoanhTrai(s as unknown as GameState, grow);
  }
  return s;
}

/** Phiên bản 26 → 27: trang bị tướng, kho đồ rỗng. */
function migrate26to27(s: Raw): Raw {
  s.version = 27;
  s.trangBi = initialTrangBi();
  return s;
}

/** Phiên bản 27 → 28 (đóng đảo): chưa có đồn đảo, thuyền chiến, lính đóng nào. */
function migrate27to28(s: Raw): Raw {
  s.version = 28;
  s.dao = initialDao();
  return s;
}

/** Phiên bản 28 → 29 (giặc đánh đảo): mỗi đồn đảo chưa có đợt giặc nào, chưa hư. */
function migrate28to29(s: Raw): Raw {
  s.version = 29;
  if (isObj(s.dao)) for (const id of DAO_IDS) if (isObj((s.dao as Raw)[id])) Object.assign((s.dao as Raw)[id] as Raw, giacMoi());
  return s;
}

/** Phiên bản 29 → 30 (dã ngoại): cấp chung 1, đội chưa ra dã ngoại. */
function migrate29to30(s: Raw): Raw {
  s.version = 30;
  s.daNgoai = initialDaNgoai();
  return s;
}

/** Thêm giờ boss mọc lại (0: đang có) cho các map dã ngoại mới. */
function themBossDa(s: Raw): void {
  const d = s.daNgoai;
  if (isObj(d) && Array.isArray(d.boss)) while (d.boss.length < DA_MAP_IDS.length) d.boss.push(0);
}

/** Phiên bản 30 → 31 (map dã ngoại 6, Núi Nưa): thêm giờ boss mọc lại cho map mới. */
function migrate30to31(s: Raw): Raw {
  s.version = 31;
  themBossDa(s);
  return s;
}

/** Phiên bản 31 → 32 (map dã ngoại 7, Đầm Dạ Trạch): thêm giờ boss mọc lại cho map mới. */
function migrate31to32(s: Raw): Raw {
  s.version = 32;
  themBossDa(s);
  return s;
}

/** Phiên bản 32 → 33 (map dã ngoại 8, Núi Vệ): thêm giờ boss mọc lại cho map mới. */
function migrate32to33(s: Raw): Raw {
  s.version = 33;
  themBossDa(s);
  return s;
}

/** Phiên bản 33 → 34 (map dã ngoại 9, Bạch Đằng): thêm giờ boss mọc lại cho map mới. */
function migrate33to34(s: Raw): Raw {
  s.version = 34;
  themBossDa(s);
  return s;
}

/** Phiên bản 34 → 35 (map dã ngoại 10, sông Như Nguyệt): thêm giờ boss mọc lại cho map mới. */
function migrate34to35(s: Raw): Raw {
  s.version = 35;
  themBossDa(s);
  return s;
}

/** Phiên bản 35 → 36 (nhà thuốc nam): chưa có thương binh nào. */
function migrate35to36(s: Raw): Raw {
  s.version = 36;
  s.thuong = initialThuong();
  return s;
}

/** Phiên bản 36 → 37: thêm kho cất công trình (`khoCat.ts`), lúc đầu trống. */
function migrate36to37(s: Raw): Raw {
  s.version = 37;
  s.khoCat = [];
  return s;
}

const isBanh = (v: unknown, test: (x: unknown) => boolean): boolean => isObj(v) && test(v.chung) && test(v.giay);
const isBool = (x: unknown) => typeof x === 'boolean';

function isValidBuildings(list: unknown): boolean {
  if (!Array.isArray(list)) return false;
  return list.every(isValidBuilding) && list.some((b: Raw) => b.type === 'dien');
}

function isValidBuilding(b: unknown): boolean {
  if (!isObj(b)) return false;
  return (
    isNum(b.id) &&
    isNum(b.x) &&
    isNum(b.z) &&
    isNum(b.level) &&
    isNum(b.workers) &&
    b.workers >= 0 &&
    typeof b.type === 'string' &&
    b.type in BUILDINGS &&
    b.level >= 1 &&
    b.level <= BUILDINGS[b.type as BuildingType].maxLevel &&
    (b.guard === undefined || (isObj(b.guard) && UNIT_TYPES.every((k) => isNum((b.guard as Raw)[k]) && ((b.guard as Raw)[k] as number) >= 0))) &&
    (b.uNo === undefined || ((b.uNo === 'ok' || b.uNo === 'hu') && b.type === 'thanh')) &&
    (b.rot === undefined || [0, 1, 2, 3].includes(b.rot as number)) &&
    (b.mo === undefined || (b.mo === true && b.type === 'congDe')) &&
    (b.boi === undefined || (b.boi === true && PHU_SA_TYPES.includes(b.type as BuildingType)))
  );
}

/**
 * Việc xây đang làm hợp lệ: mỗi phần việc là dựng mới (công trình chờ dựng hợp lệ, nằm gọn trong lưới), nâng một cấp
 * hay đổi loại; số phần đã xong, công đã làm, lượt đố sử trong giới hạn.
 */
function isXayState(v: unknown): boolean {
  if (!isObj(v) || !Array.isArray(v.viec) || !isNum(v.nextId) || !isNum(v.seq)) return false;
  if (!Array.isArray(v.daHoi) || !v.daHoi.every(isNum)) return false;
  return v.viec.every((j: unknown) => {
    if (!isObj(j) || !isNum(j.id) || !isNum(j.tho) || !isNum(j.xong) || !isNum(j.lam) || !isNum(j.hoi)) return false;
    if (!Array.isArray(j.o) || !j.o.length || j.xong < 0 || j.xong >= j.o.length || j.lam < 0 || j.hoi < 0 || j.hoi > QUIZ_TURNS) return false;
    if (j.cau !== undefined && !isNum(j.cau)) return false;
    return j.o.every((p: unknown) => {
      if (!isObj(p) || !isNum(p.id) || !isNum(p.ms) || p.ms < 0 || !isObj(p.gia)) return false;
      if (!Object.entries(p.gia).every(([r, n]) => RESOURCE_IDS.includes(r as ResourceId) && isNum(n) && n >= 0)) return false;
      if (p.len !== undefined && p.len !== true) return false;
      if (p.uNo !== undefined && p.uNo !== true) return false;
      if (p.doi !== undefined && !(typeof p.doi === 'string' && p.doi in BUILDINGS)) return false;
      if (p.dao !== undefined && !DAO_IDS.includes(p.dao as never)) return false;
      if (p.thuyen !== undefined && !DAO_IDS.includes(p.thuyen as never)) return false;
      if (p.moi === undefined) return p.len === true || p.doi !== undefined || p.dao !== undefined || p.thuyen !== undefined;
      const b = p.moi as Raw;
      return isValidBuilding(b) && b.id === p.id && b.level === 1 && buildingsInGrid([b as unknown as GameState['buildings'][number]]);
    });
  });
}

/**
 * Dọn việc xây sau khi nạp: phần việc chưa xong mà công trình nâng, đổi loại không còn thì bỏ; việc không còn phần
 * nào chưa xong thì bỏ. Đã đúng thì không đổi gì.
 */
function cleanXay(state: GameState): void {
  const ids = new Set(state.buildings.map((b) => b.id));
  for (const j of state.xay.viec) {
    const done = j.o.slice(0, j.xong);
    const rest = j.o.slice(j.xong).filter((p) => p.moi || p.dao || ids.has(p.id));
    j.o = [...done, ...rest];
  }
  state.xay.viec = state.xay.viec.filter((j) => j.xong < j.o.length);
}

/** Mọi công trình nằm gọn trong lưới, không ô nào dưới sông; riêng cầu thì nằm trọn trên sông. */
function buildingsInGrid(list: GameState['buildings']): boolean {
  return list.every((b) => {
    const def = BUILDINGS[b.type];
    if (b.x < 0 || b.z < 0 || b.x + def.w > GRID || b.z + def.d > GRID) return false;
    const bridge = isBridge(b.type);
    for (let dx = 0; dx < def.w; dx++) for (let dz = 0; dz < def.d; dz++) if (isRiver(b.x + dx, b.z + dz) !== bridge) return false;
    return true;
  });
}

function isGameState(v: unknown): v is GameState {
  if (!isObj(v) || v.version !== SAVE_VERSION) return false;
  if (!Array.isArray(v.heights) || v.heights.length !== GRID * GRID || !v.heights.every(isNum)) return false;
  if (!isKhoanhList(v.khoanh) || v.khoanh.length === 0) return false;
  if (!Array.isArray(v.hinted) || !v.hinted.every((t) => typeof t === 'string')) return false;
  if (!isCayDaState(v.cayDa)) return false;
  if (!isBenKiaState(v.benKia)) return false;
  if (!isXayState(v.xay)) return false;
  if (!isTrangBiState(v.trangBi)) return false;
  if (!isDaoState(v.dao)) return false;
  if (!isDaNgoaiState(v.daNgoai)) return false;
  const son = v.son;
  if (!isObj(son) || !isObj(son.gifts) || !isNum(son.restUntil) || typeof son.non !== 'boolean' || typeof son.won !== 'boolean') return false;
  if (!GIFT_IDS.every((k) => typeof (son.gifts as Raw)[k] === 'boolean')) return false;
  const adv = v.adv;
  if (!isObj(adv) || typeof adv.no !== 'boolean' || !isNum(adv.restUntil) || typeof adv.kimQuy !== 'boolean' || typeof adv.won !== 'boolean') return false;
  if (typeof adv.layTrao !== 'boolean' || typeof adv.bien !== 'boolean') return false;
  const cao = v.caoLo;
  if (!isObj(cao) || !isNum(cao.restUntil) || typeof cao.lenhBan !== 'boolean') return false;
  const ba = v.haiBa;
  if (!isObj(ba) || !isNum(ba.trungTrac) || !isNum(ba.trungNhi)) return false;
  const tt = v.thuThach;
  if (!isObj(tt) || !isNum(tt.huan) || tt.huan < 0 || !Array.isArray(tt.won) || !tt.won.every((n) => isNum(n) && n >= 1 && n <= STAGES.length)) return false;
  if (!isObj(tt.bac) || !HUAN_BRANCHES.every((k) => isNum((tt.bac as Raw)[k]) && ((tt.bac as Raw)[k] as number) >= 0 && ((tt.bac as Raw)[k] as number) <= HUAN_COST.length)) return false;
  const g = v.giong;
  if (!isObj(g) || !isNum(g.fed) || !isNum(g.restUntil) || !isObj(g.gear)) return false;
  if (!GEAR_IDS.every((k) => typeof (g.gear as Raw)[k] === 'boolean')) return false;
  if (typeof g.whipBroken !== 'boolean' || typeof g.ascended !== 'boolean') return false;
  if (!isObj(v.story) || !Array.isArray(v.story.seen)) return false;
  const tet = v.tet;
  if (!isObj(tet) || !isNum(tet.seq) || !(tet.nextAt === null || isNum(tet.nextAt)) || !isNum(tet.openUntil)) return false;
  if (!isBanh(tet.banh, isNum) || !isBanh(tet.offered, isBool) || !isBanh(tet.blessing, isBool)) return false;
  const troops = v.troops;
  if (!isObj(troops) || !UNIT_TYPES.every((k) => isNum(troops[k]) && troops[k] >= 0)) return false;
  if (!isThuongState(v.thuong)) return false;
  const arms = v.arms;
  if (!isObj(arms) || !UNIT_TYPES.every((k) => isNum(arms[k]) && arms[k] >= 0 && arms[k] <= ARMS.length)) return false;
  const raid = v.raid;
  if (!isObj(raid) || !isNum(raid.wave) || !isNum(raid.won) || !(raid.nextAt === null || isNum(raid.nextAt))) return false;
  if (!['idle', 'warning', 'battle'].includes(raid.phase as string)) return false;
  if (!['an', 'thuy', 'yeu', 'trieu', 'thuyBinh', 'han', 'thuyHan'].includes(raid.foe as string) || !isNum(raid.floods) || !isNum(raid.floodsHeld) || !isNum(raid.water)) return false;
  if (![raid.nights, raid.nightsHeld, raid.trieu, raid.trieuHeld, raid.thuyBinh, raid.thuyBinhHeld, raid.han, raid.hanHeld, raid.thuyHan, raid.thuyHanHeld, raid.lauSunk].every(isNum)) return false;
  const camp = v.campaign;
  if (!isObj(camp) || !isNum(camp.cleared) || !isObj(camp.rows)) return false;
  if (camp.phoTuong !== undefined && !NU_TUONG_IDS.includes(camp.phoTuong as NuTuongId)) return false;
  if (!UNIT_TYPES.every((k) => ROWS.includes((camp.rows as Raw)[k] as never))) return false;
  if (!(camp.battle === null || isObj(camp.battle)) || !(camp.lastResult === null || isObj(camp.lastResult))) return false;
  const res = v.resources;
  if (!isObj(res) || !RESOURCE_IDS.every((r) => isNum(res[r]))) return false;
  if (!isValidBuildings(v.buildings) || !buildingsInGrid(v.buildings as GameState['buildings'])) return false;
  // Kho cất công trình: công trình hợp lệ, loại cất được, mã không trùng công trình đang ở kinh đô hay trong kho.
  if (!Array.isArray(v.khoCat) || !v.khoCat.every((b: Raw) => isValidBuilding(b) && catDuocLoai(b.type as BuildingType))) return false;
  const ids = new Set((v.buildings as Raw[]).map((b) => b.id));
  for (const b of v.khoCat as Raw[]) {
    if (ids.has(b.id)) return false;
    ids.add(b.id);
  }
  const m = v.merchant;
  if (!isObj(m) || !isNum(m.nextAt) || !isNum(m.seq) || !(m.visit === null || isObj(m.visit))) return false;
  const settings = v.settings;
  return (
    isNum(v.dan) &&
    isNum(v.danProgress) &&
    isNum(v.clock) &&
    isNum(v.nextId) &&
    isNum(v.nextBattleId) &&
    isNum(v.questIndex) &&
    isNum(v.lastSeen) &&
    isObj(settings) &&
    typeof settings.muted === 'boolean'
  );
}

/** Mã lưu để chép hay cất vào tệp lưu. Nén đồng bộ để nút Chép, Gửi chạy ngay trong lúc bấm (Safari đòi vậy). */
export function toCode(state: GameState): string {
  return CODE_PREFIX + toBase64(deflateSync(new TextEncoder().encode(serialize(state)), { level: 9 }));
}

/** Đọc mã lưu (mới hay đời đầu). Bỏ qua dấu cách và xuống dòng do ứng dụng nhắn tin chèn vào. */
export function fromCode(code: string): GameState | undefined {
  const text = code.length > CODE_MAX_LENGTH ? '' : code.replace(/\s+/g, '');
  try {
    let bytes: Uint8Array;
    if (text.startsWith(CODE_PREFIX)) bytes = inflateSync(fromBase64(text.slice(CODE_PREFIX.length)));
    else if (text.startsWith(CODE_PREFIX_V1)) bytes = fromBase64(text.slice(CODE_PREFIX_V1.length));
    else return undefined;
    return deserialize(new TextDecoder().decode(bytes));
  } catch {
    // Mã hỏng: base64 sai hay dữ liệu nén sai.
    return undefined;
  }
}

/** Tên tệp lưu, theo giờ máy: thoi-dai-van-lang-2026-11-01-1430.txt. Đuôi .txt để ứng dụng nhắn tin nào cũng gửi được. */
export function saveFileName(now: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  const day = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
  return `thoi-dai-van-lang-${day}-${two(now.getHours())}${two(now.getMinutes())}.txt`;
}

export function toBase64(bytes: Uint8Array): string {
  let bin = '';
  for (const byte of bytes) bin += String.fromCharCode(byte);
  return btoa(bin);
}

export function fromBase64(text: string): Uint8Array {
  return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
}

export function loadFromStorage(storage: Storage): GameState | undefined {
  try {
    const json = storage.getItem(SAVE_KEY);
    return json ? deserialize(json) : undefined;
  } catch {
    return undefined;
  }
}

export function saveToStorage(storage: Storage, state: GameState): boolean {
  try {
    storage.setItem(SAVE_KEY, serialize(state));
    return true;
  } catch {
    return false;
  }
}
