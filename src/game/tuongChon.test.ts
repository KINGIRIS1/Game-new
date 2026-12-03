// Đợt 9 của bản rà soát: thử thách và đánh đồn cho chọn tướng truyện đời tới chương của trận (`tuongChonDuoc`,
// `stageHeroes`, `campHeroes`); phó bản thường giữ tướng của truyện.
import { describe, expect, it } from 'vitest';
import { campHeroCheck, campHeroList, campHeroes, campTier, poiPlots, plotOf } from './benKia';
import { canStartStage, stageHeroCheck, stageHeroList, stageHeroes, startStage } from './campaign';
import { CH3_QUEST_START, CH5_QUEST_START, GIFT_IDS } from './defs';
import { createInitialState, place, type GameState } from './game';
import { TUONG_CHUONG, tuongChonCheck, tuongChonDuoc } from './son';
import { markStory } from './story';
import { SAMPLE_ARMY4 } from './testkit';
import { DIEN_END, setDien } from './testmap';
import { warningsFor } from '../ui/canhBao';
import { vi } from '../text/vi';

const ROWS = { giao: 'tien', cung: 'hau', voi: 'trung', no: 'hau' } as const;

/** Kinh đô đã hết truyện chương 5: đủ năm tướng truyện, đã thắng 40 màn, có doanh trại, quân mẫu chương 4. */
function hetTruyen(): GameState {
  const s = createInitialState(0);
  setDien(s, 10);
  s.resources = { gao: 1e6, voOc: 1e6, datDa: 1e6, sat: 1e6, go: 1e6 };
  s.dan = 40;
  s.questIndex = CH5_QUEST_START;
  s.giong = { fed: 5, gear: { ngua: true, roi: true, giap: true }, whipBroken: true, restUntil: 0, ascended: true };
  for (const g of GIFT_IDS) s.son.gifts[g] = true;
  s.son.non = true;
  s.son.won = true;
  s.adv = { no: true, restUntil: 0, kimQuy: true, won: true, layTrao: true, bien: true };
  s.caoLo = { restUntil: 0, lenhBan: true };
  s.campaign.cleared = 40;
  const barracks = place(s, 'doanhTrai', DIEN_END + 1, DIEN_END + 1);
  if (!barracks.ok) throw new Error(barracks.reason);
  barracks.value.level = 5;
  s.troops = { ...SAMPLE_ARMY4 };
  s.raid.nextAt = null;
  for (const id of ['mo', 'suGia', 'benKia', 'vuonVai', 'roiGay', 'ketChuong', 'langLieu', 'kenRe', 'ruocDau', 'doiNon', 'ketChuong2', 'cotDa', 'dietYeu', 'noThan', 'kimQuy', 'ketChuong3', 'cauHon', 'caoLoCamQuan', 'layNo', 'longNgong', 'ngocTrai', 'hetTruyen'] as const) {
    markStory(s, id);
  }
  return s;
}

describe('tướng chọn được theo đời', () => {
  it('mỗi tướng truyện một chương; trận chương N chọn được tướng chương ≤ N đã về, đời gần nhất trước', () => {
    expect(TUONG_CHUONG).toEqual({ trungTrac: 5, caoLo: 4, anDuong: 3, sonTinh: 2, giong: 1 });
    const s = hetTruyen();
    expect(tuongChonDuoc(s, 1)).toEqual(['giong']);
    expect(tuongChonDuoc(s, 2)).toEqual(['sonTinh', 'giong']);
    expect(tuongChonDuoc(s, 3)).toEqual(['anDuong', 'sonTinh', 'giong']);
    expect(tuongChonDuoc(s, 4)).toEqual(['caoLo', 'anDuong', 'sonTinh', 'giong']);
    expect(tuongChonDuoc(s, 5)).toEqual(['trungTrac', 'caoLo', 'anDuong', 'sonTinh', 'giong']);
    // Chưa về thì không có trong danh sách: chưa rước Mị Nương thì không có Sơn Tinh.
    s.son.gifts[GIFT_IDS[0]] = false;
    expect(tuongChonDuoc(s, 3)).toEqual(['anDuong', 'giong']);
    expect(tuongChonCheck(s, 'sonTinh', 3)).toEqual({ ok: false, reason: 'tuongChuaVe' });
  });

  it('tướng đời sau không đánh trận đời trước; tướng dã ngoại, truyền thuyết không chọn được; kiệt sức thì thẻ mờ', () => {
    const s = hetTruyen();
    expect(tuongChonCheck(s, 'caoLo', 3)).toEqual({ ok: false, reason: 'tuongDoiSau' });
    expect(tuongChonCheck(s, 'trungNhi', 4)).toEqual({ ok: false, reason: 'tuongDoiSau' });
    expect(tuongChonCheck(s, 'baTrieu', 5)).toEqual({ ok: false, reason: 'khongTimThay' });
    expect(tuongChonCheck(s, 'thachSanh', 5)).toEqual({ ok: false, reason: 'khongTimThay' });
    s.giong.restUntil = s.clock + 60_000;
    expect(tuongChonDuoc(s, 1)).toEqual(['giong']);
    expect(tuongChonCheck(s, 'giong', 1)).toEqual({ ok: false, reason: 'giongKietSuc' });
    // Hai Bà: còn một bà khỏe là chọn được; cả hai nghỉ thì kiệt sức.
    s.haiBa.trungTrac = s.clock + 60_000;
    expect(tuongChonCheck(s, 'trungTrac', 5).ok).toBe(true);
    s.haiBa.trungNhi = s.clock + 60_000;
    expect(tuongChonCheck(s, 'trungTrac', 5)).toEqual({ ok: false, reason: 'haiBaKietSuc' });
  });
});

describe('thử thách cho chọn tướng, phó bản thường thì không', () => {
  it('màn thường chương 3 không cho chọn; thử thách chương 3 cho chọn ba tướng; màn 16 chỉ Sơn Tinh', () => {
    const s = hetTruyen();
    expect(stageHeroes(s, 24)).toEqual([]);
    expect(stageHeroes(s, 24, true)).toEqual(['anDuong', 'sonTinh', 'giong']);
    expect(stageHeroes(s, 16, true)).toEqual(['sonTinh']);
    expect(stageHeroCheck(s, 16, 'giong', true)).toEqual({ ok: false, reason: 'chiSonTinh' });
    // Phó bản chương 2 vẫn cho chọn Sơn Tinh hay Gióng như cũ.
    expect(stageHeroes(s, 10)).toEqual(['sonTinh', 'giong']);
    // Thử thách Không tướng: không tướng nào.
    const khong = [11, 27].find((n) => stageHeroes(s, n, true).length === 0);
    expect(khong).toBeDefined();
  });

  it('chọn Gióng đánh thử thách màn 19 (chương 3): Gióng ra trận thay An Dương Vương; chọn Cao Lỗ thì không được', () => {
    const s = hetTruyen();
    expect(startStage(s, 19, { ...s.troops }, ROWS, true, 'caoLo')).toEqual({ ok: false, reason: 'tuongDoiSau' });
    expect(startStage(s, 19, { ...s.troops }, ROWS, true, 'giong').ok).toBe(true);
    expect(s.campaign.battle!.hero?.kind).toBe('giong');
    expect(s.campaign.battle!.hero2).toBeUndefined();
  });

  it('thử thách chương 5 chọn Hai Bà thì cả hai cùng ra; chọn An Dương Vương thì một mình ông', () => {
    const s = hetTruyen();
    expect(stageHeroList(s, 36, true, 'trungTrac').map((h) => h.kind)).toEqual(['trungTrac', 'trungNhi']);
    expect(stageHeroList(s, 36, true, 'anDuong').map((h) => h.kind)).toEqual(['anDuong']);
    expect(startStage(s, 36, { ...s.troops }, ROWS, true, 'anDuong').ok).toBe(true);
    expect(s.campaign.battle!.hero?.kind).toBe('anDuong');
    expect(s.campaign.battle!.hero2 ?? null).toBeNull();
  });

  it('tướng của màn kiệt sức: thử thách vẫn đánh được khi còn tướng khác chọn được; màn thường thì không', () => {
    const s = hetTruyen();
    s.adv.restUntil = s.clock + 60_000;
    expect(canStartStage(s, 24)).toEqual({ ok: false, reason: 'advKietSuc' });
    expect(canStartStage(s, 24, true).ok).toBe(true);
    expect(stageHeroCheck(s, 24, 'anDuong', true)).toEqual({ ok: false, reason: 'advKietSuc' });
    expect(startStage(s, 24, { ...s.troops }, ROWS, true, 'anDuong')).toEqual({ ok: false, reason: 'advKietSuc' });
    // Hai Bà cùng nghỉ: thử thách chương 5 vẫn đánh được với Cao Lỗ, màn thường thì khóa.
    s.haiBa.trungTrac = s.clock + 60_000;
    s.haiBa.trungNhi = s.clock + 60_000;
    expect(canStartStage(s, 36)).toEqual({ ok: false, reason: 'haiBaKietSuc' });
    expect(canStartStage(s, 36, true).ok).toBe(true);
  });

  it('chuỗi tướng chọn sẵn đều kiệt sức, chưa chọn tướng: thử thách lấy tướng khỏe đầu tiên chọn được, không đánh tay không', () => {
    const s = hetTruyen();
    const nghi = s.clock + 60_000;
    s.haiBa.trungTrac = nghi;
    s.haiBa.trungNhi = nghi;
    s.caoLo.restUntil = nghi;
    s.son.restUntil = nghi;
    s.giong.restUntil = nghi;
    // Thử thách màn 36 (Giặc dữ; thử thách màn 33 là Không tướng): chỉ An Dương Vương còn khỏe.
    expect(canStartStage(s, 36, true).ok).toBe(true);
    expect(stageHeroList(s, 36, true).map((h) => h.kind)).toEqual(['anDuong']);
    expect(startStage(s, 36, { ...s.troops }, ROWS, true).ok).toBe(true);
    expect(s.campaign.battle!.hero?.kind).toBe('anDuong');
  });

  it('lời báo kiệt sức theo tướng sẽ ra trận: tướng chọn khỏe thì không báo tướng chọn sẵn đang nghỉ; không còn ai thì báo', () => {
    const s = hetTruyen();
    s.adv.restUntil = s.clock + 60_000;
    const nghi = vi.ui.heroRestWarn(vi.ui.heroNames.anDuong, 60);
    // Màn thường không cho chọn: báo An Dương Vương nghỉ như cũ.
    expect(warningsFor(s, 3, 24)).toContain(nghi);
    // Thử thách chọn Gióng: Gióng ra trận, khỏi báo.
    expect(warningsFor(s, 3, 24, false, stageHeroList(s, 24, true, 'giong'))).toBe('');
    // Không chọn ai: lấy tướng khỏe đầu tiên, cũng khỏi báo.
    expect(warningsFor(s, 3, 24, false, stageHeroList(s, 24, true))).toBe('');
    // Không còn ai ra trận: báo không có tướng.
    expect(warningsFor(s, 3, 24, false, [])).toContain(vi.ui.noHeroWarn);
    // Chương 5 chọn Cao Lỗ khi một bà nghỉ: không báo bà nghỉ; chọn Hai Bà thì báo.
    s.haiBa.trungNhi = s.clock + 60_000;
    expect(warningsFor(s, 5, 36, false, stageHeroList(s, 36, true, 'caoLo'))).toBe('');
    expect(warningsFor(s, 5, 36, false, stageHeroList(s, 36, true, 'trungTrac'))).toContain(vi.ui.heroNames.trungNhi);
  });
});

describe('đánh đồn cho chọn tướng đời tới chương của bậc đồn', () => {
  /** Đồn bậc `tier` bờ nam, đã dò (điều quân thật ở `benKia.test.ts`). */
  function campAt(s: GameState, tier: number): number {
    const id = poiPlots().find((p) => plotOf(p).bank === 'nam' && campTier(p) === tier)!;
    s.benKia.known = [...s.benKia.known, id];
    return id;
  }

  it('đồn bậc 2 chọn được Sơn Tinh, Gióng; An Dương Vương là đời sau', () => {
    const s = hetTruyen();
    s.questIndex = CH3_QUEST_START;
    const id = campAt(s, 2);
    expect(campHeroes(s, id)).toEqual(['sonTinh', 'giong']);
    expect(campHeroCheck(s, id, 'anDuong')).toEqual({ ok: false, reason: 'tuongDoiSau' });
    expect(campHeroCheck(s, id, 'giong').ok).toBe(true);
  });

  it('chuỗi tướng chọn sẵn của đồn đều kiệt sức, chưa chọn tướng: lấy tướng khỏe đầu tiên chọn được', () => {
    const s = hetTruyen();
    const id = campAt(s, 4);
    const nghi = s.clock + 60_000;
    s.caoLo.restUntil = nghi;
    s.son.restUntil = nghi;
    s.giong.restUntil = nghi;
    // Đồn bậc 4 (chương 4): An Dương Vương đã xuống biển nên không trong chuỗi chọn sẵn, nhưng vẫn chọn được.
    expect(campHeroList(s, id).map((h) => h.kind)).toEqual(['anDuong']);
    s.adv.restUntil = nghi;
    expect(campHeroList(s, id)).toEqual([]);
  });
});
