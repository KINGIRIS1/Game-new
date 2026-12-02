import { describe, expect, it } from 'vitest';
import { startFieldBattle, stepField, yeuOf, type Battle } from './battle';
import { baiOf } from './baiChien';
import { botSnapshot, decodeSnapshot, encodeSnapshot } from './dauThanh';
import { DEFAULT_ROWS, TRU_YEU, YEU_QUAI, type Chapter } from './defs';
import { beginGiac, manGiac, pushGiac, satThuong, simulateGiac, stepGiac } from './giacChung';
import { tuanCua } from './loiDai';
import { danhYeu, nhanGiac } from './mayChu';
import { HALF_ARMY, HALF_ARMY4, SAMPLE_ARMY, SAMPLE_ARMY4, lateHeroes, playOut } from './testkit';
import { YEU_IDS, heYeu, laYeu, mauYeu, phanYeu, setupYeu, yeuDangDanh, yeuRutLuc, yeuToiLuc, yeuTuan } from './truYeu';

/** 0 giờ thứ Hai 23/11/2026 giờ Việt Nam. */
const THU_HAI = Date.UTC(2026, 10, 22, 17);
const NGAY = 86_400_000;

describe('lịch Trừ yêu', () => {
  it('thứ Hai báo trước, thứ Ba tới hết thứ Năm yêu quái hiện, thứ Sáu là giặc chung', () => {
    const tuan = tuanCua(THU_HAI);
    expect(yeuToiLuc(tuan)).toBe(THU_HAI + NGAY);
    expect(yeuRutLuc(tuan)).toBe(THU_HAI + 4 * NGAY);
    expect(yeuDangDanh(THU_HAI)).toBeNull();
    expect(yeuDangDanh(yeuToiLuc(tuan) - 1)).toBeNull();
    expect(yeuDangDanh(yeuToiLuc(tuan))).toBe(tuan);
    expect(yeuDangDanh(yeuRutLuc(tuan) - 1)).toBe(tuan);
    expect(yeuDangDanh(yeuRutLuc(tuan))).toBeNull();
    expect(yeuDangDanh(THU_HAI + 6 * NGAY)).toBeNull();
  });

  it('mỗi tuần một yêu quái theo lượt, máu chung theo số người, hệ số Bồ chính quân', () => {
    const tuan = tuanCua(THU_HAI);
    for (let t = tuan; t < tuan + 10; t++) expect(YEU_IDS).toContain(yeuTuan(t));
    expect(mauYeu(0)).toBe(TRU_YEU.nguoiMin * TRU_YEU.mauNguoi);
    expect(mauYeu(100)).toBe(100 * TRU_YEU.mauNguoi);
    expect(heYeu('quan')).toBe(TRU_YEU.heChuc);
    expect(heYeu('nong')).toBe(1);
    expect(heYeu(null)).toBe(1);
    expect(laYeu('chanTinh')).toBe(true);
    expect(laYeu('hoTinh')).toBe(false);
  });
});

/** Trận Trừ yêu chương `ch` với quân và tướng chuẩn của test cân bằng. */
function tran(ch: Chapter, army: typeof SAMPLE_ARMY, id = 1): Battle {
  const y = YEU_QUAI.chanTinh;
  const [h1 = null, h2 = null] = lateHeroes(manGiac(ch));
  return startFieldBattle({ id, stage: 0, enemies: { ...y.ho, chanTinh: 1 }, hpScale: TRU_YEU.he[ch], army, rows: DEFAULT_ROWS, hero: h1, hero2: h2, bai: baiOf(y.nen, ch), yeu: 'chanTinh' });
}

describe('trận Trừ yêu', () => {
  it('ba pha theo máu: gọi quái con ở 75%, quấn siết ở 50%, nổi giận ở 25%', () => {
    const b = tran(5, SAMPLE_ARMY4);
    const yeu = yeuOf(b)!;
    const quai = () => b.fighters.filter((f) => f.side === 'giac' && f.kind === 'tranGam').length;
    const dau = quai();
    stepField(b, 0.05);
    expect(yeu.boss?.pha).toBe(0);
    yeu.hp = yeu.maxHp * 0.7;
    stepField(b, 0.05);
    expect(yeu.boss?.pha).toBe(1);
    expect(quai()).toBe(dau + 3);
    expect(b.events.some((e) => e.kind === 'summon')).toBe(true);
    yeu.hp = yeu.maxHp * 0.45;
    stepField(b, 0.05);
    expect(yeu.boss?.siet).not.toBeNull();
    yeu.hp = yeu.maxHp * 0.2;
    stepField(b, 0.05);
    expect(yeu.boss?.gian).toBe(true);
    expect(yeu.manh).toBe(1.3);
    expect(quai()).toBeGreaterThanOrEqual(dau + 6);
  });

  it('quẫy đuôi báo trước rồi quét, quấn siết làm người máu nhiều nhất đứng yên', () => {
    const b = tran(5, SAMPLE_ARMY4);
    const kinds = new Set<string>();
    let siet: number | undefined;
    playOut(b, 'thuong', (x) => {
      for (const e of x.events) {
        kinds.add(e.kind);
        if (e.kind === 'yeuSiet' && siet === undefined) siet = e.ids?.[0];
      }
    });
    expect(kinds).toContain('yeuQuet');
    expect(kinds).toContain('yeuQuetHit');
    expect(kinds).toContain('yeuSiet');
    expect(kinds).toContain('yeuPha');
    expect(siet).toBeDefined();
  });

  it('chỉ tính máu chính con yêu; con yêu chết là thắng', () => {
    const b = tran(3, SAMPLE_ARMY);
    for (const f of b.fighters) if (f.kind === 'tranGam') f.hp = 1;
    expect(phanYeu(b)).toBe(0);
    const yeu = yeuOf(b)!;
    yeu.hp = yeu.maxHp / 2;
    expect(phanYeu(b)).toBeCloseTo(0.5);
    yeu.hp = 0;
    yeu.state = 'dead';
    stepField(b, 0.05);
    expect(b.outcome).toBe('win');
    expect(phanYeu(b)).toBe(1);
  });

  it('máy khách đánh theo khung hình ra y hệt máy chủ đánh lại một mạch', () => {
    const snap = botSnapshot(8);
    const quan = { army: { giao: 6, cung: 6, voi: 2, no: 2 }, rows: { ...DEFAULT_ROWS } };
    const run = beginGiac(setupYeu(snap, quan, 'chanTinh', 4242));
    let lan = 0;
    while (!stepGiac(run, 37 + (lan++ % 5) * 11)) {
      if (run.step === 20) pushGiac(run, 'trongTran');
      if (run.step === 700) pushGiac(run, 'rut');
    }
    const lai = simulateGiac(setupYeu(snap, quan, 'chanTinh', 4242), run.inputs);
    expect(lai.step).toBe(run.step);
    expect(phanYeu(lai.battle)).toBe(phanYeu(run.battle));
    expect(lai.battle.lost).toEqual(run.battle.lost);
  });

  it('máy chủ đánh lại ra đúng trận máy khách dựng từ cùng mã', () => {
    const ma = encodeSnapshot(botSnapshot(6));
    const nhan = nhanGiac(ma, { giao: 4, cung: 3 }, {});
    if ('loi' in nhan) throw new Error(nhan.chiTiet);
    const kq = danhYeu(nhan.ma, nhan.quan, 'chanTinh', 77, [], 1.5);
    const b = simulateGiac(setupYeu(decodeSnapshot(nhan.ma)!, nhan.quan, 'chanTinh', 77), []).battle;
    expect(kq.pha).toBe(phanYeu(b));
    expect(kq.sat).toBe(satThuong(phanYeu(b), 1.5));
    expect(kq.mat).toEqual(b.lost);
    expect(danhYeu(nhan.ma, nhan.quan, 'khongCo', 77, [], 1)).toMatchObject({ sat: 0 });
  });

  it('độ khó: đủ quân bấm thường hạ phần lớn máu yêu nhưng ít khi hạ hẳn; không bấm, nửa quân hạ ít hơn', () => {
    // Như các test cân bằng: người chơi thường (bấm chậm), tướng khi đã hết truyện, không Đền, không đồ.
    for (const ch of [2, 3, 4, 5] as Chapter[]) {
      const tb = (army: typeof SAMPLE_ARMY, play: 'thuong' | 'khongBam') => {
        let tong = 0;
        for (const id of [1, 2, 3]) tong += phanYeu(playOut(tran(ch, army, id), play));
        return tong / 3;
      };
      const du = tb(ch >= 4 ? SAMPLE_ARMY4 : SAMPLE_ARMY, 'thuong');
      const khong = tb(ch >= 4 ? SAMPLE_ARMY4 : SAMPLE_ARMY, 'khongBam');
      const nua = tb(ch >= 4 ? HALF_ARMY4 : HALF_ARMY, 'thuong');
      expect(du, `chương ${ch} đủ quân`).toBeGreaterThanOrEqual(0.55);
      expect(du, `chương ${ch} đủ quân`).toBeLessThanOrEqual(0.9);
      expect(khong, `chương ${ch} không bấm`).toBeLessThan(du);
      expect(nua, `chương ${ch} nửa quân`).toBeLessThan(du);
      expect(nua, `chương ${ch} nửa quân vẫn hạ được`).toBeGreaterThan(0.2);
    }
  });
});
