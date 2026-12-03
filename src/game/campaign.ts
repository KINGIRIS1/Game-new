// Phó bản, đánh ngoài bãi chiến. Chương 1: tám màn từ Phong Châu tới chân núi Trâu.
// Chương 2: tám màn lên núi Tản Viên, ba màn đầu giành lễ vật thách cưới.
// Chương 3: ba màn diệt yêu tinh núi Thất Diệu, năm màn cùng An Dương Vương đánh quân Triệu Đà.
// Chương 4: bốn màn dẹp thủy binh Triệu đội lốt cướp sông, ba màn chặn quân Triệu Đà trước thành Cổ Loa, màn cuối
// cầm chân giặc cho vua ra biển Mộ Dạ.
// Chọn lính mang theo, xếp hàng theo binh chủng, xuất quân; lính chết thì mất, thắng thì có thưởng.

import { retreatField, startFieldBattle, stepField, type HeroKind } from './battle';
import { baiById, stageBai } from './baiChien';
import { finishCamp } from './benKia';
import { CH4_LAST, LAY_TRAO_AT, LENH_BAN_AT, caoLoJoined, caoLoResting } from './caoLo';
import { inChapter4 } from './chuong4';
import { CH5_LAST, MA_VIEN_AT, haiBaSetups, inChapter5 } from './chuong5';
import { CH3_LAST, KIM_QUY_AT, advJoined, advResting, inChapter3 } from './coLoa';
import { armySpace, fieldCap } from './doanhTrai';
import { REPLAY_SHARE, RESOURCE_IDS, STAGES, UNIT_TYPES, type Chapter, type Cost, type NguonDo, type NuTuongId, type Row, type StageDef, type UnitType } from './defs';
import { BATTLE_STEP, countOf, dienLevel, gain, scheduleThuyHan, troopBonus, type FailReason, type GameState, type Result, type StageResult } from './game';
import { giongReady, giongResting } from './giong';
import { heroesFor, inChapter2, restAfter, sonJoined, sonOnly, sonResting, tuongChonCheck, tuongChonDuoc, tuongMacDinh, tuongRa, winGift } from './son';
import { challengeField, challengeOf, challengeOpen, huanTiers, winChallenge } from './thuThach';
import { phoTuongCheck, phoTuongOf, rememberPhoTuong } from './nuTuong';
import { roiDo } from './trangBi';
import { ganLienKet, ghiThan } from './lienKet';
import { truQuanNga } from './nhaThuoc';

/** Thắng màn này lần đầu thì roi sắt gãy. */
export const WHIP_BREAKS_AT = 6;
/** Màn cuối chương 1: thắng lần đầu thì Gióng bay về trời. */
export const CH1_LAST = 8;
/** Thắng màn này lần đầu thì Sơn Tinh dời được non. */
export const NON_AT = 14;
/** Màn cuối chương 2: thắng lần đầu thì Thủy Tinh rút quân. */
export const CH2_LAST = 16;

/** Các màn của một chương, theo số màn. */
export function chapterStages(chapter: Chapter): number[] {
  return STAGES.map((d, i) => (d.chapter === chapter ? i + 1 : 0)).filter(Boolean);
}

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (reason: FailReason): Result<never> => ({ ok: false, reason });

export function stageDef(n: number): StageDef | undefined {
  return STAGES[n - 1];
}

/** Thưởng khi thắng màn `n`: đủ ở lần đầu, một phần khi đánh lại. */
export function stageReward(state: GameState, n: number): Cost {
  const def = stageDef(n);
  if (!def) return {};
  if (n > state.campaign.cleared) return { ...def.reward };
  const out: Cost = {};
  for (const r of RESOURCE_IDS) if (def.reward[r]) out[r] = Math.max(5, Math.round((def.reward[r]! * REPLAY_SHARE) / 5) * 5);
  return out;
}

/** Màn đã mở trên bản đồ (đã qua màn trước). Chưa đủ điều kiện khác vẫn có thể đang mở. */
export function stageOpen(state: GameState, n: number): boolean {
  return !!stageDef(n) && n <= state.campaign.cleared + 1;
}

/** Trận thử thách Không tướng: không tướng nào ra trận, nên không cần tướng của màn. */
const heroless = (n: number, challenge: boolean) => challenge && challengeOf(n)?.kind === 'khongTuong';

/** Kiểm tra màn `n` (hay thử thách của màn, `challenge`) có đánh được không, chưa tính quân mang theo. */
export function canStartStage(state: GameState, n: number, challenge = false): Result {
  const def = stageDef(n);
  if (!def) return fail('khongTimThay');
  if (countOf(state, 'doanhTrai') === 0) return fail('canDoanhTrai');
  if (def.chapter === 2 && !inChapter2(state)) return fail('canChuong2');
  if (def.chapter === 3 && !inChapter3(state)) return fail('canChuong3');
  if (def.chapter === 4 && !inChapter4(state)) return fail('canChuong4');
  if (def.chapter === 5 && !inChapter5(state)) return fail('canChuong5');
  if (!stageOpen(state, n)) return fail('manKhoa');
  if (challenge && !challengeOpen(state, n)) return fail('thuThachKhoa');
  // Thử thách cho chọn tướng (`stageHeroes`): còn một tướng chọn được đang khỏe thì không cần tướng của màn.
  const coTuong = challenge && stageHeroes(state, n, true).some((k) => stageHeroCheck(state, n, k, true).ok);
  const needs: Partial<StageDef> = heroless(n, challenge) || coTuong ? {} : def;
  if (needs.needsGiong && !giongReady(state)) return fail('canThanhGiong');
  if (needs.needsGiong && giongResting(state)) return fail('giongKietSuc');
  if (needs.needsSon && !sonJoined(state)) return fail('canSonTinh');
  // Sơn Tinh kiệt sức thì Gióng hiển linh đánh thay được, trừ màn chỉ Sơn Tinh đánh được.
  if (needs.needsSon && sonResting(state)) {
    if (sonOnly(n) || !giongReady(state)) return fail('sonKietSuc');
    if (giongResting(state)) return fail('tuongKietSuc');
  }
  if (needs.needsAdv && !advJoined(state)) return fail('canAnDuong');
  if (needs.needsAdv && advResting(state)) return fail('advKietSuc');
  if (needs.needsCaoLo && !caoLoJoined(state)) return fail('canCaoLo');
  if (needs.needsCaoLo && caoLoResting(state)) return fail('caoLoKietSuc');
  // Chương 5: cần ít nhất một bà khỏe; cả hai bà kiệt sức thì màn khóa.
  if (def.chapter === 5 && !heroless(n, challenge) && !coTuong && !haiBaSetups(state).length) return fail('haiBaKietSuc');
  if (dienLevel(state) < def.minDien) return fail('chuaDuCapDien');
  if (state.raid.phase !== 'idle') return fail('dangCoGiac');
  if (state.campaign.battle) return fail('dangDanhPhoBan');
  return ok(undefined);
}

/**
 * Tướng ra trận màn `n`: như màn thường, trừ thử thách Không tướng. `pick`: tướng người chơi chọn ở bảng xếp quân
 * (`stageHeroes`); không chọn, hay tướng ấy không ra trận được, thì lấy tướng chọn sẵn.
 */
export function stageHero(state: GameState, n: number, challenge = false, pick?: HeroKind | null) {
  return stageHeroList(state, n, challenge, pick)[0] ?? null;
}

/**
 * Các tướng ra trận màn `n` (chương 5: Hai Bà, bà nào khỏe thì ra). `pick` chọn được (`stageHeroCheck`) thì tướng ấy
 * ra (`tuongRa`), không thì tướng chọn sẵn; thử thách mà chuỗi chọn sẵn đều kiệt sức thì tướng khỏe đầu tiên chọn được
 * (`tuongMacDinh`), như `canStartStage` đã cho mở màn.
 */
export function stageHeroList(state: GameState, n: number, challenge = false, pick?: HeroKind | null) {
  const def = stageDef(n);
  if (!def || heroless(n, challenge)) return [];
  if (pick && stageHeroCheck(state, n, pick, challenge).ok) return tuongRa(state, pick);
  if (challenge) return tuongMacDinh(state, def.chapter, stageHeroes(state, n, true), n);
  return heroesFor(state, def.chapter, n);
}

/**
 * Các tướng người chơi chọn được ở bảng xếp quân màn `n`, theo thứ tự chọn sẵn, kể cả tướng đang kiệt sức.
 * - Thử thách: mọi tướng truyện đã về tới chương của màn (`tuongChonDuoc`: chương 1 Gióng, chương 2 thêm Sơn Tinh,
 *   chương 3 thêm An Dương Vương, chương 4 thêm Cao Lỗ, chương 5 thêm Hai Bà); màn 16 chỉ Sơn Tinh.
 * - Màn thường: chỉ phó bản chương 2 cho chọn, Sơn Tinh (đã rước Mị Nương) hay Gióng hiển linh; màn 16 chỉ Sơn Tinh.
 *   Các chương khác tướng ra trận theo thứ tự của `heroFor`.
 */
export function stageHeroes(state: GameState, n: number, challenge = false): HeroKind[] {
  const def = stageDef(n);
  if (!def || heroless(n, challenge)) return [];
  if (challenge) return tuongChonDuoc(state, def.chapter).filter((k) => !sonOnly(n) || k === 'sonTinh');
  if (def.chapter !== 2) return [];
  const out: HeroKind[] = [];
  if (sonJoined(state)) out.push('sonTinh');
  if (giongReady(state) && !sonOnly(n)) out.push('giong');
  return out;
}

/** Tướng `kind` ra trận màn `n` được không: phải có trong `stageHeroes` và không kiệt sức. */
export function stageHeroCheck(state: GameState, n: number, kind: HeroKind, challenge = false): Result {
  const def = stageDef(n);
  if (!def) return fail('khongTimThay');
  if (challenge && !heroless(n, challenge)) {
    if (sonOnly(n) && kind !== 'sonTinh') return fail('chiSonTinh');
    return tuongChonCheck(state, kind, def.chapter);
  }
  if (kind === 'sonTinh') {
    if (def.chapter !== 2) return fail('canChuong2');
    if (!sonJoined(state)) return fail('canSonTinh');
    if (sonResting(state)) return fail('sonKietSuc');
  } else if (kind === 'giong') {
    if (def.chapter !== 2) return fail('canChuong2');
    if (sonOnly(n)) return fail('chiSonTinh');
    if (!giongReady(state)) return fail('canThanhGiong');
    if (giongResting(state)) return fail('giongKietSuc');
  } else return fail('khongTimThay');
  return stageHeroes(state, n, challenge).includes(kind) ? ok(undefined) : fail('khongTimThay');
}

/** Thử thách Hai binh chủng: binh chủng `k` có được mang không. Màn thường và các kiểu thử thách khác mang được hết. */
export function unitAllowed(n: number, challenge: boolean, k: UnitType): boolean {
  const ch = challenge ? challengeOf(n) : undefined;
  return ch?.kind !== 'haiBinh' || ch.units!.includes(k);
}

/**
 * Xuất quân đánh màn `n` với số lính `army`, đứng theo hàng `rows`. `challenge`: đánh thử thách của màn (đã thắng
 * màn ấy ở chế độ thường). `pick`: tướng chọn ở bảng xếp quân (phó bản chương 2); bỏ trống thì lấy tướng chọn sẵn.
 * `nu`: nữ tướng đi theo làm phó tướng (`null` là không mang ai; bỏ trống thì người chọn lần trước).
 */
export function startStage(
  state: GameState,
  n: number,
  army: Record<UnitType, number>,
  rows: Record<UnitType, Row>,
  challenge = false,
  pick?: HeroKind | null,
  nu?: NuTuongId | null,
): Result {
  const check = canStartStage(state, n, challenge);
  if (!check.ok) return check;
  const nuCheck = phoTuongCheck(state, nu);
  if (!nuCheck.ok) return nuCheck;
  if (pick && !heroless(n, challenge)) {
    const heroCheck = stageHeroCheck(state, n, pick, challenge);
    if (!heroCheck.ok) return heroCheck;
  }
  if (UNIT_TYPES.some((k) => (army[k] ?? 0) < 0 || (army[k] ?? 0) > state.troops[k])) return fail('khongDuQuan');
  if (UNIT_TYPES.some((k) => (army[k] ?? 0) > 0 && !unitAllowed(n, challenge, k))) return fail('thuThachBinhChung');
  // Nhiều doanh trại cho nhiều quân dự trữ, nhưng mỗi trận phó bản chỉ mang tối đa chừng này chỗ (38 từ Điện 5).
  if (armySpace(army) > fieldCap(state)) return fail('quaChoPhoBan');
  const def = stageDef(n)!;
  // Liên kết tướng bật khi bạn liên kết đã về (`lienKet.ts`), cộng như chỉ số đồ.
  const lk = ganLienKet(state, stageHeroList(state, n, challenge, pick));
  const [hero = null, hero2 = null] = lk.heroes;
  // Có tướng thì ra trận một mình cũng được.
  if (!hero && UNIT_TYPES.every((k) => !army[k])) return fail('chuaChonQuan');
  state.campaign.rows = { ...rows };
  state.campaign.lastResult = null;
  rememberPhoTuong(state, nu);
  state.campaign.battle = startFieldBattle({
    id: state.nextBattleId++,
    stage: n,
    enemies: def.enemies,
    waves: def.waves,
    holdS: def.holdS,
    hpScale: def.hpScale,
    army: { ...army },
    rows: { ...rows },
    hero,
    hero2,
    bonus: troopBonus(state),
    arms: state.arms,
    huan: huanTiers(state),
    nuTuong: phoTuongOf(state),
    bai: stageBai(n),
    ...(challenge ? challengeField(n) : {}),
  });
  if (lk.bat.length) state.campaign.battle.lk = lk.bat.map((x) => x.id);
  return ok(undefined);
}

/** Rút quân: trận kết thúc ngay, lính còn sống trở về. */
export function retreat(state: GameState): Result {
  const battle = state.campaign.battle;
  if (!battle || battle.outcome) return fail('khongTimThay');
  retreatField(battle);
  finishStage(state);
  return ok(undefined);
}

/** Ghi kết quả trận vừa xong: trừ lính tử trận, cộng thưởng nếu thắng. Trận vẫn giữ để vẽ cảnh cuối. */
function finishStage(state: GameState): void {
  const battle = state.campaign.battle!;
  // Trận đánh đồn bên kia sông có cách ghi riêng.
  if (battle.camp !== undefined) return finishCamp(state, battle);
  const outcome = battle.outcome ?? 'lose';
  const thuong = truQuanNga(state, battle.lost);
  const won = outcome === 'win';
  // Thử thách không cho của cải, không mở màn mới, không kể truyện: chỉ cho huân công lần đầu thắng.
  const challenge = battle.challenge;
  const first = won && !challenge && battle.wave > state.campaign.cleared;
  const reward = won && !challenge ? stageReward(state, battle.wave) : {};
  if (won && !challenge) {
    gain(state, reward);
    state.campaign.cleared = Math.max(state.campaign.cleared, battle.wave);
  }
  const huan = won && challenge ? winChallenge(state, battle.wave) : 0;
  restAfter(state, battle);
  // Giữa chương roi sắt gãy, Gióng nhổ tre quật giặc. Phá xong giặc ở núi Trâu thì Gióng bay về trời.
  if (first && battle.wave === WHIP_BREAKS_AT) state.giong.whipBroken = true;
  if (first && battle.wave === CH1_LAST) {
    state.giong.ascended = true;
    battle.ascend = true;
  }
  // Chương 2: ba màn đầu giành lễ vật, giữa chương Sơn Tinh dời non, đánh lui Thủy Tinh thì kết chương.
  const gift = first ? winGift(state, battle.wave) : undefined;
  if (first && battle.wave === NON_AT) state.son.non = true;
  if (first && battle.wave === CH2_LAST) {
    state.son.won = true;
    battle.sonWin = true;
  }
  // Chương 3: giữa chương Rùa Vàng hứa che chở quân ta, đánh tan Triệu Đà thì kết chương.
  if (first && battle.wave === KIM_QUY_AT) state.adv.kimQuy = true;
  if (first && battle.wave === CH3_LAST) {
    state.adv.won = true;
    battle.advWin = true;
  }
  // Chương 4: thắng màn 25 thì Cao Lỗ cầm quân (`caoLoJoined`); màn 28 Trọng Thủy đã tráo lẫy nỏ thần; màn 30 có
  // Lệnh bắn; hộ giá ra tới biển thì vua theo Rùa Vàng xuống biển.
  if (first && battle.wave === LAY_TRAO_AT) state.adv.layTrao = true;
  if (first && battle.wave === LENH_BAN_AT) state.caoLo.lenhBan = true;
  if (first && battle.wave === CH4_LAST) {
    state.adv.bien = true;
    battle.seaWin = true;
  }
  // Chương 5: thắng màn 37 thì biết Mã Viện sang, thủy quân Hán kéo tới đánh kinh đô; giữ được Cấm Khê thì kết chương.
  if (first && battle.wave === MA_VIEN_AT) scheduleThuyHan(state);
  if (first && battle.wave === CH5_LAST) battle.hatWin = true;
  // Thắng thì có khi rơi đồ cho tướng (`trangBi.ts`): thắng lần đầu chắc rơi, đánh lại có khi rơi; cấp đồ, bộ theo
  // chương của màn.
  const nguon: NguonDo = challenge ? (huan > 0 ? 'thuDau' : 'thuLai') : first ? 'manDau' : 'manLai';
  const roi = won ? roiDo(state, nguon, stageDef(battle.wave)!.chapter) : null;
  const than = won ? ghiThan(state, battle.lk ?? []) : [];
  const result: StageResult = {
    stage: battle.wave,
    outcome,
    first,
    killed: battle.killed,
    total: battle.total,
    lost: { ...battle.lost },
    reward,
    ...(gift ? { gift } : {}),
    ...(challenge ? { challenge: { kind: challenge, huan } } : {}),
    ...(roi ? { do: roi } : {}),
    ...(thuong ? { thuong } : {}),
    ...(than.length ? { than } : {}),
  };
  state.campaign.lastResult = result;
}

/** Trận phó bản chạy theo đồng hồ chơi, từng bước nhỏ như trận giữ kinh đô. */
export function updateCampaign(state: GameState, ms: number): void {
  const battle = state.campaign.battle;
  if (!battle || battle.outcome) return;
  let left = ms / 1000;
  while (left > 1e-9) {
    const dt = Math.min(BATTLE_STEP, left);
    left -= dt;
    if (stepField(battle, dt)) {
      finishStage(state);
      return;
    }
  }
}

/** Xem xong kết quả: rời bãi chiến, về kinh đô. */
export function leaveBattlefield(state: GameState): void {
  const battle = state.campaign.battle;
  if (battle && !battle.outcome) return;
  state.campaign.battle = null;
  state.campaign.lastResult = null;
}

// ---------- Lạc hầu nhắc bãi có vật cản ----------

/**
 * Khóa trong `hinted`: đã đánh trận ngoài bãi có vật cản đầu tiên. Tới lúc ấy thẻ màn, thẻ đồn có bãi vật cản kèm lời
 * Lạc hầu nhắc (quân đi vòng, lội chậm, tên bắn qua); đánh rồi thì thôi nhắc.
 */
export const BAI_HINT = 'baiChien';

/** Đang đánh ngoài bãi có vật cản (phó bản, thử thách hay đồn giặc) mà chưa ghi là đã đánh trận như thế. */
export function needsBaiHint(s: GameState): boolean {
  return !!baiById(s.campaign.battle?.bai) && !s.hinted.includes(BAI_HINT);
}

export function markBaiHinted(s: GameState): void {
  if (!s.hinted.includes(BAI_HINT)) s.hinted = [...s.hinted, BAI_HINT];
}
