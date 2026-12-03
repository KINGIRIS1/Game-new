// Chương 2: Sơn Tinh, Thủy Tinh. Vua Hùng thứ mười tám kén rể cho Mị Nương, thách cưới năm lễ vật.
// Đủ lễ vật thì Sơn Tinh đến trước rước Mị Nương, cùng ra trận; Thủy Tinh nổi giận dâng nước đánh kinh đô.
// Kèm việc chọn tướng cho từng trận: mỗi trận một tướng, Gióng, Sơn Tinh hay An Dương Vương. Phó bản chương 2 thì
// người chơi chọn Sơn Tinh hay Gióng hiển linh ở bảng xếp quân (`stageHeroes` ở campaign.ts).

import { heroSetups, type Battle, type HeroKind, type HeroSetup } from './battle';
import { laTuongDa, tuongDaVe } from './tuongDa';
import { laTuongTt, ttVe } from './tuongTt';
import { CAO_LO_AT, caoLoHienLinh, caoLoJoined, caoLoSetup } from './caoLo';
import { HAI_BA_KINDS, chuong5Won, haiBaJoined, haiBaSetups, hieuTrieuOpen, isHaiBa, restHaiBa } from './chuong5';
import { advJoined, advSetup } from './coLoa';
import { ADV_REST_MS, CAO_LO_REST_MS, CH2_QUEST_START, GIFTS, GIFT_IDS, GIONG_REST_MS, SON_REST_MS, STAGES, type Chapter, type GiftId } from './defs';
import { canAfford, pay, scheduleFirstFlood, type FailReason, type GameState, type Result, type SonState } from './game';
import { giongReady, heroSetup } from './giong';
import { ganDo } from './trangBi';

const ok = <T>(value: T): Result<T> => ({ ok: true, value });
const fail = (reason: FailReason): Result<never> => ({ ok: false, reason });

export function initialSon(): SonState {
  return { gifts: { comNep: false, banhChung: false, voi9Nga: false, ga9Cua: false, ngua9HongMao: false }, restUntil: 0, non: false, won: false };
}

/** Nhận xong thưởng nhiệm vụ cuối chương 1 thì sang chương 2. */
export const inChapter2 = (s: GameState) => s.questIndex >= CH2_QUEST_START;
export const giftCount = (s: GameState) => GIFT_IDS.filter((g) => s.son.gifts[g]).length;
/** Đủ năm lễ vật: Sơn Tinh đã rước Mị Nương, cùng ra trận. */
export const sonJoined = (s: GameState) => giftCount(s) === GIFT_IDS.length;
export const sonResting = (s: GameState) => s.clock < s.son.restUntil;

/** Sơn Tinh có ra trận lần này không, đã mở Dời non chưa. */
export function sonSetup(s: GameState): HeroSetup | null {
  if (!sonJoined(s) || sonResting(s)) return null;
  return { kind: 'sonTinh', bamboo: false, glow: s.son.won, non: s.son.non };
}

/**
 * Thứ tự tướng ưu tiên ra trận chương này (`stage`: màn phó bản; không có là trận giữ kinh đô), sau Hai Bà (chương 5,
 * `heroesFor`) và trước Sơn Tinh, Gióng:
 * - chương 5: Cao Lỗ (khi cả hai bà đều kiệt sức);
 * - chương 4: phó bản màn 25 có An Dương Vương, màn 26–32 có Cao Lỗ; giữ kinh đô có An Dương Vương tới khi vua
 *   xuống biển, rồi Cao Lỗ;
 * - chương 3: An Dương Vương.
 */
function leadsFor(s: GameState, chapter: Chapter, stage?: number): ('anDuong' | 'caoLo')[] {
  if (chapter === 5) return ['caoLo'];
  if (chapter === 4) {
    if (stage === undefined) return s.adv.bien ? ['caoLo'] : ['anDuong', 'caoLo'];
    return stage <= CAO_LO_AT ? ['anDuong'] : ['caoLo'];
  }
  return chapter === 3 ? ['anDuong'] : [];
}

/** Màn phó bản chỉ Sơn Tinh ra trận được, Gióng không đánh thay (màn 16). */
export const sonOnly = (stage?: number) => stage !== undefined && !!STAGES[stage - 1]?.sonOnly;

/**
 * Tướng ra trận. Trận chương 4 và chương 3 có tướng của chương (`leadsFor`) khi tướng ấy đã về với kinh đô và không
 * kiệt sức; An Dương Vương xuống biển rồi thì không giữ kinh đô nữa. Trận chương 2 (phó bản chương 2, mùa lũ), hay
 * khi tướng của chương chưa có hoặc đang nghỉ, có Sơn Tinh khi Sơn Tinh đã rước Mị Nương và không kiệt sức. Còn lại
 * có Gióng nếu Gióng đã thành tráng sĩ và không kiệt sức; màn chỉ Sơn Tinh (`sonOnly`) thì Gióng không ra thay.
 * `pick`: người chơi chọn Gióng ở bảng xếp quân phó bản chương 2 (`stageHeroes`) thì Gióng ra trận thay Sơn Tinh.
 */
export function heroFor(s: GameState, chapter: Chapter, stage?: number, pick?: HeroKind | null): HeroSetup | null {
  return heroesFor(s, chapter, stage, pick)[0] ?? null;
}

/**
 * Các tướng ra trận (một, hay hai với Hai Bà). Chương 5: Hai Bà cùng ra, bà nào kiệt sức thì bà kia ra một mình; cả
 * hai kiệt sức thì như `heroFor` của chương trước (Cao Lỗ, Sơn Tinh, Gióng). Phó bản chương 5 cần ít nhất một bà
 * (`canStartStage`). Tướng mang theo chỉ số đồ đang mặc lúc vào trận (`ganDo`).
 */
export function heroesFor(s: GameState, chapter: Chapter, stage?: number, pick?: HeroKind | null): HeroSetup[] {
  return chonTuong(s, chapter, stage, pick).map((h) => ganDo(s, h));
}

/** Các tướng ra trận, chưa gắn chỉ số đồ (`ganDo`). */
function chonTuong(s: GameState, chapter: Chapter, stage?: number, pick?: HeroKind | null): HeroSetup[] {
  if (chapter === 5) {
    const ba = haiBaSetups(s);
    if (ba.length) return ba;
  }
  const one = soloHero(s, chapter, stage, pick);
  return one ? [one] : [];
}

function soloHero(s: GameState, chapter: Chapter, stage?: number, pick?: HeroKind | null): HeroSetup | null {
  for (const lead of leadsFor(s, chapter, stage)) {
    const hero = lead === 'anDuong' ? advSetup(s) : caoLoSetup(s);
    if (hero) return hero;
  }
  const giong = sonOnly(stage) ? null : heroSetup(s);
  if (pick === 'giong' && giong) return giong;
  return (chapter >= 2 ? sonSetup(s) : null) ?? giong;
}

/**
 * Chương truyện của từng tướng truyện, cho thử thách và đánh đồn: trận chương N chọn được tướng có chương ≤ N (tướng
 * đời sau không đánh trận của đời trước). Hai Bà là một lựa chọn, đứng tên Trưng Trắc, chọn thì cả hai cùng ra.
 * Tướng dã ngoại, tướng truyền thuyết không có ở đây: họ chỉ đánh ở dã ngoại, Lôi đài.
 */
export const TUONG_CHUONG: Partial<Record<HeroKind, Chapter>> = { trungTrac: 5, caoLo: 4, anDuong: 3, sonTinh: 2, giong: 1 };

/** Thứ tự tướng chọn được, tướng đời gần nhất trước (cùng thứ tự với tướng chọn sẵn của chương). */
const TUONG_THU_TU = Object.keys(TUONG_CHUONG) as HeroKind[];

/** Tướng truyện `kind` đã về với kinh đô (chưa xét kiệt sức). Hai Bà: lựa chọn đứng tên `trungTrac`. */
function tuongVe(s: GameState, kind: HeroKind): boolean {
  if (kind === 'giong') return giongReady(s);
  if (kind === 'sonTinh') return sonJoined(s);
  if (kind === 'anDuong') return advJoined(s);
  if (kind === 'caoLo') return caoLoJoined(s);
  return isHaiBa(kind) && haiBaJoined(s);
}

/**
 * Tướng người chơi chọn được ở trận chương `chapter` (thử thách, đánh đồn): tướng truyện đã về, chương ≤ `chapter`,
 * kể cả tướng đang kiệt sức (thẻ mờ). Hai Bà đứng tên `trungTrac`.
 */
export function tuongChonDuoc(s: GameState, chapter: Chapter): HeroKind[] {
  return TUONG_THU_TU.filter((k) => TUONG_CHUONG[k]! <= chapter && tuongVe(s, k));
}

/** Tướng `kind` ra trận chương `chapter` được không: đúng đời, đã về, không kiệt sức (Hai Bà: còn ít nhất một bà khỏe). */
export function tuongChonCheck(s: GameState, kind: HeroKind, chapter: Chapter): Result {
  const c = TUONG_CHUONG[isHaiBa(kind) ? 'trungTrac' : kind];
  if (c === undefined) return fail('khongTimThay');
  if (c > chapter) return fail('tuongDoiSau');
  if (!tuongVe(s, kind)) return fail('tuongChuaVe');
  return tuongRa(s, kind).length ? ok(undefined) : fail(KIET_SUC[isHaiBa(kind) ? 'trungTrac' : kind]!);
}

const KIET_SUC: Partial<Record<HeroKind, FailReason>> = {
  giong: 'giongKietSuc',
  sonTinh: 'sonKietSuc',
  anDuong: 'advKietSuc',
  caoLo: 'caoLoKietSuc',
  trungTrac: 'haiBaKietSuc',
};

/**
 * Tướng ra trận khi người chơi chọn `kind` (thử thách, đánh đồn): như khi tướng ấy ra trận của chương mình (Hai Bà:
 * bà nào khỏe thì ra), mang chỉ số đồ (`ganDo`). Chưa về hay đang kiệt sức thì rỗng.
 */
export function tuongRa(s: GameState, kind: HeroKind): HeroSetup[] {
  const ra = isHaiBa(kind)
    ? haiBaSetups(s)
    : [kind === 'giong' ? heroSetup(s) : kind === 'sonTinh' ? sonSetup(s) : kind === 'anDuong' ? advSetup(s) : kind === 'caoLo' ? caoLoSetup(s) : null];
  return ra.filter((h): h is HeroSetup => !!h).map((h) => ganDo(s, h));
}

/**
 * Tướng ra trận thử thách, đánh đồn chương `chapter` khi người chơi chưa chọn (hay chọn tướng không ra được): tướng
 * chọn sẵn của chương (`heroesFor`); chuỗi chọn sẵn đều kiệt sức thì tướng khỏe đầu tiên trong `roster` (danh sách chọn
 * được, như `tuongChonDuoc`), để trận không đánh mà không có tướng khi còn tướng chọn được (`tuongRa`).
 */
export function tuongMacDinh(s: GameState, chapter: Chapter, roster: readonly HeroKind[], stage?: number): HeroSetup[] {
  const san = heroesFor(s, chapter, stage);
  if (san.length) return san;
  const khoe = roster.find((k) => tuongChonCheck(s, k, chapter).ok);
  return khoe ? tuongRa(s, khoe) : [];
}

/**
 * Tướng lẽ ra cùng ra trận chương này mà đang kiệt sức: ai, còn nghỉ bao nhiêu giây.
 * Null khi tướng đứng đầu đang khỏe, hay chưa có tướng nào. Để giao diện báo trước khi xuất quân.
 */
export function restingHero(s: GameState, chapter: Chapter, stage?: number): { kind: HeroKind; secs: number } | null {
  const order: { kind: HeroKind; joined: boolean; until: number }[] = [];
  if (chapter === 5) for (const kind of HAI_BA_KINDS) order.push({ kind, joined: haiBaJoined(s), until: s.haiBa[kind] });
  for (const lead of leadsFor(s, chapter, stage)) {
    if (lead === 'anDuong') order.push({ kind: 'anDuong', joined: advJoined(s), until: s.adv.restUntil });
    else order.push({ kind: 'caoLo', joined: caoLoJoined(s), until: s.caoLo.restUntil });
  }
  if (chapter >= 2) order.push({ kind: 'sonTinh', joined: sonJoined(s), until: s.son.restUntil });
  order.push({ kind: 'giong', joined: giongReady(s), until: s.giong.restUntil });
  const first = order.find((h) => h.joined);
  if (!first || s.clock >= first.until) return null;
  return { kind: first.kind, secs: Math.ceil((first.until - s.clock) / 1000) };
}

/** Sau trận: tướng đã kiệt sức thì phải nghỉ một lúc mới ra trận lại được (Hai Bà: bà nào kiệt sức thì bà ấy nghỉ). */
export function restAfter(s: GameState, battle: Battle): void {
  for (const hero of heroSetups(battle)) {
    if (!hero.down) continue;
    if (isHaiBa(hero.kind)) restHaiBa(s, hero.kind);
    else if (hero.kind === 'anDuong') s.adv.restUntil = s.clock + ADV_REST_MS;
    else if (hero.kind === 'caoLo') s.caoLo.restUntil = s.clock + CAO_LO_REST_MS;
    else if (hero.kind === 'sonTinh') s.son.restUntil = s.clock + SON_REST_MS;
    else s.giong.restUntil = s.clock + GIONG_REST_MS;
  }
}

/**
 * Lễ vật này dâng được ở kinh đô chưa: cơm nếp dâng gạo, bánh chưng dâng bánh trên gác bếp (`GIFTS.banh`). Voi, gà,
 * ngựa phải giành ở phó bản.
 */
export function canOffer(s: GameState, id: GiftId): Result {
  if (!inChapter2(s)) return fail('canChuong2');
  if (s.son.gifts[id]) return fail('daCoLeVat');
  const banh = GIFTS[id].banh;
  if (banh) return s.tet.banh.chung < banh ? fail('thieuBanh') : ok(undefined);
  const cost = GIFTS[id].cost;
  if (!cost) return fail('leVatPhoBan');
  if (!canAfford(s, cost)) return fail('thieuTaiNguyen');
  return ok(undefined);
}

/** Đã có thêm lễ vật: đủ cả năm thì Sơn Tinh rước Mị Nương, Thủy Tinh nổi giận. */
function gotGift(s: GameState, id: GiftId): void {
  s.son.gifts[id] = true;
  if (sonJoined(s)) scheduleFirstFlood(s);
}

/** Dâng một lễ vật làm ở kinh đô. */
export function offerGift(s: GameState, id: GiftId): Result<GiftId> {
  const check = canOffer(s, id);
  if (!check.ok) return check;
  const banh = GIFTS[id].banh;
  if (banh) s.tet.banh.chung -= banh;
  else pay(s, GIFTS[id].cost!);
  gotGift(s, id);
  return ok(id);
}

/** Lễ vật giành được khi thắng lần đầu màn `stage`, nếu có. */
export function giftOfStage(stage: number): GiftId | undefined {
  return GIFT_IDS.find((g) => GIFTS[g].stage === stage);
}

/** Thắng lần đầu một màn có lễ vật: mang lễ vật về. */
export function winGift(s: GameState, stage: number): GiftId | undefined {
  const id = giftOfStage(stage);
  if (!id || s.son.gifts[id]) return undefined;
  gotGift(s, id);
  return id;
}

export type SonLook = 'cauHon' | 'trangSi';

/** Dáng Sơn Tinh đứng trước Điện: đến cầu hôn (chờ lễ vật), rồi cầm gậy thần ra trận. Kết chương thì về núi. */
export function sonLook(s: GameState): SonLook | null {
  if (!inChapter2(s) || s.son.won) return null;
  return sonJoined(s) ? 'trangSi' : 'cauHon';
}

/**
 * Tướng `kind` ra trận ở dã ngoại (`daNgoai.ts`): như khi ra phó bản nhưng không xét kiệt sức (dã ngoại không khóa
 * tướng, không làm tướng phải nghỉ). Chưa về với kinh đô thì null. Mang chỉ số đồ đang mặc (`ganDo`).
 */
export function tuongSetup(s: GameState, kind: HeroKind): HeroSetup | null {
  const h = tuongGoc(s, kind);
  return h ? ganDo(s, h) : null;
}

function tuongGoc(s: GameState, kind: HeroKind): HeroSetup | null {
  if (kind === 'giong') return giongReady(s) ? { kind, bamboo: s.giong.whipBroken, glow: s.giong.ascended, non: false } : null;
  if (kind === 'sonTinh') return sonJoined(s) ? { kind, bamboo: false, glow: s.son.won, non: s.son.non } : null;
  if (kind === 'anDuong') return advJoined(s) ? { kind, bamboo: false, glow: s.adv.bien, non: false, kimQuy: s.adv.kimQuy } : null;
  if (kind === 'caoLo') return caoLoJoined(s) ? { kind, bamboo: false, glow: caoLoHienLinh(s), non: false, lenhBan: s.caoLo.lenhBan } : null;
  // Tướng dã ngoại: về khi hạ boss map của mình lần đầu.
  if (laTuongDa(kind)) return tuongDaVe(s, kind) ? { kind, bamboo: false, glow: false, non: false } : null;
  // Tướng truyền thuyết: về khi thắng tầng Thử tài của Lôi đài lần đầu.
  if (laTuongTt(kind)) return ttVe(s, kind) ? { kind, bamboo: false, glow: false, non: false } : null;
  if (!haiBaJoined(s)) return null;
  // Hai Bà: như khi ra phó bản (hiển linh sau truyện; Trưng Nhị có Hiệu triệu khi đã mở).
  return { kind, bamboo: false, glow: chuong5Won(s), non: false, ...(kind === 'trungNhi' ? { hieuTrieu: hieuTrieuOpen(s) } : {}) };
}
