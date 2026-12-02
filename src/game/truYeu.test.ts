import { describe, expect, it } from 'vitest';
import { alliesLeft, bodyRadius, damageFighter, heroSetups, nearestEnemyOf, retreatField, startFieldBattle, stepField, yeuOf, type Battle } from './battle';
import { THAN_TO, baiById, baiOf, sdfCan } from './baiChien';
import { botSnapshot, decodeSnapshot, encodeSnapshot, validateSnapshot } from './dauThanh';
import { DEFAULT_ROWS, FIELD, TRU_YEU, YEU_QUAI, type Chapter, type YeuId } from './defs';
import { beginGiac, manGiac, pushGiac, satThuong, simulateGiac, stepGiac } from './giacChung';
import { tuanCua } from './loiDai';
import { danhYeu, nhanGiac } from './mayChu';
import { HALF_ARMY, HALF_ARMY4, SAMPLE_ARMY, SAMPLE_ARMY4, lateHeroes, playOut } from './testkit';
import { YEU_IDS, heTran, heYeu, laYeu, mauYeu, phanYeu, setupYeu, yeuDangDanh, yeuRutLuc, yeuToiLuc, yeuTuan } from './truYeu';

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
    expect(laYeu('daiBang')).toBe(true);
    expect(laYeu('hoTinh')).toBe(false);
    expect(new Set(Array.from({ length: YEU_IDS.length }, (_, i) => yeuTuan(tuan + i))).size).toBe(YEU_IDS.length);
  });
});

/** Trận Trừ yêu chương `ch` với quân và tướng chuẩn của test cân bằng; `khac` thì có thêm tướng hợp truyện. */
function tran(ch: Chapter, army: typeof SAMPLE_ARMY, id = 1, loai: YeuId = 'chanTinh', khac = false): Battle {
  const y = YEU_QUAI[loai];
  const [h1 = null, h2 = null] = lateHeroes(manGiac(ch));
  const heroThem = khac ? [{ kind: y.khac, bamboo: false, glow: false, non: false }] : undefined;
  return startFieldBattle({ id, stage: 0, enemies: { ...y.ho, [loai]: 1 }, hpScale: heTran(loai, ch), army, rows: DEFAULT_ROWS, hero: h1, hero2: h2, heroThem, bai: baiOf(y.nen, ch), yeu: loai });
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

  for (const loai of YEU_IDS) {
    it(`${loai}: máy khách đánh theo khung hình ra y hệt máy chủ đánh lại một mạch`, () => {
      const snap = botSnapshot(10);
      snap.tt = ['thachSanh', 'lacLongQuan'];
      const quan = { army: { giao: 6, cung: 6, voi: 2, no: 2 }, rows: { ...DEFAULT_ROWS } };
      const run = beginGiac(setupYeu(snap, quan, loai, 4242));
      let lan = 0;
      while (!stepGiac(run, 37 + (lan++ % 5) * 11)) {
        if (run.step === 20) pushGiac(run, 'trongTran');
        if (run.step === 900) pushGiac(run, 'rut');
      }
      const lai = simulateGiac(setupYeu(snap, quan, loai, 4242), run.inputs);
      expect(lai.step).toBe(run.step);
      expect(phanYeu(lai.battle)).toBe(phanYeu(run.battle));
      expect(lai.battle.lost).toEqual(run.battle.lost);
    });
  }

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

  for (const loai of YEU_IDS) {
    it(`độ khó ${loai}: đủ quân bấm thường hạ phần lớn máu yêu nhưng ít khi hạ hẳn; không bấm, nửa quân hạ ít hơn; có tướng hợp truyện hạ nhiều hơn`, () => {
      // Như các test cân bằng: người chơi thường (bấm chậm), tướng khi đã hết truyện, không Đền, không đồ.
      for (const ch of [2, 3, 4, 5] as Chapter[]) {
        const tb = (army: typeof SAMPLE_ARMY, play: 'thuong' | 'khongBam', khac = false) => {
          let tong = 0;
          for (const id of [1, 2, 3]) tong += phanYeu(playOut(tran(ch, army, id, loai, khac), play));
          return tong / 3;
        };
        const du = tb(ch >= 4 ? SAMPLE_ARMY4 : SAMPLE_ARMY, 'thuong');
        const khong = tb(ch >= 4 ? SAMPLE_ARMY4 : SAMPLE_ARMY, 'khongBam');
        const nua = tb(ch >= 4 ? HALF_ARMY4 : HALF_ARMY, 'thuong');
        const khac = tb(ch >= 4 ? SAMPLE_ARMY4 : SAMPLE_ARMY, 'thuong', true);
        expect(du, `chương ${ch} đủ quân`).toBeGreaterThanOrEqual(0.55);
        expect(du, `chương ${ch} đủ quân`).toBeLessThanOrEqual(0.9);
        expect(khong, `chương ${ch} không bấm`).toBeLessThan(du);
        expect(nua, `chương ${ch} nửa quân`).toBeLessThan(du);
        expect(nua, `chương ${ch} nửa quân vẫn hạ được`).toBeGreaterThan(0.2);
        expect(khac, `chương ${ch} có tướng hợp truyện`).toBeGreaterThan(du);
      }
    }, 60_000);
  }
});

describe('yêu quái giữa vật cản', () => {
  for (const loai of YEU_IDS)
    it(`${loai}: lách vật cản như thân to nhất của lưới tìm đường, không lọt vào vật cản mà vẫn tới được quân ta`, () => {
      for (const ch of [2, 3, 4, 5] as Chapter[]) {
        const bai = baiById(baiOf(YEU_QUAI[loai].nen, ch));
        if (!bai) continue;
        const b = tran(ch, ch >= 4 ? SAMPLE_ARMY4 : SAMPLE_ARMY, 1, loai);
        let sat = Infinity;
        let gan = Infinity;
        let me = 0;
        for (let i = 0; i < 1200 && !b.outcome; i++) {
          stepField(b, 0.05);
          const y = yeuOf(b)!;
          if (y.state === 'dead') break;
          // Hồ ly mê hoặc từ nửa máu: cho tới ngay để lính bị mê đi giữa vật cản.
          if (i === 0 && YEU_QUAI[loai].me) y.hp = y.maxHp * 0.45;
          sat = Math.min(sat, sdfCan(bai, y.x, y.z));
          for (const f of b.fighters) {
            if (f.side !== 'ta' || f.state === 'dead' || f.state === 'gone' || f.state === 'aboard') continue;
            gan = Math.min(gan, Math.hypot(f.x - y.x, f.z - y.z));
            // Quân ta, kể cả người bị mê, bị nhả ra, bị đẩy, cũng không lọt vào vật cản.
            const r = Math.min(bodyRadius(f.kind), THAN_TO);
            if (sdfCan(bai, f.x, f.z) < r - 0.02) throw new Error(`chương ${ch}: ${f.kind}${(f.me ?? 0) > 0 ? ' (bị mê)' : ''} lọt vào vật cản lúc ${b.t.toFixed(2)}`);
            if ((f.me ?? 0) > 0) me++;
          }
        }
        expect(sat, `chương ${ch}`).toBeGreaterThanOrEqual(THAN_TO - 0.05);
        expect(gan, `chương ${ch}`).toBeLessThan(3);
        if (YEU_QUAI[loai].me) expect(me, `chương ${ch}: có lính bị mê đi giữa vật cản`).toBeGreaterThan(0);
      }
    });
});

describe('đại bàng tinh', () => {
  it('bay lên thì quân đánh gần không trúng, cung thủ và Thạch Sanh trúng; hết lượt bay thì báo trước rồi sà xuống cắp lính', () => {
    const b = tran(3, SAMPLE_ARMY, 1, 'daiBang');
    const yeu = yeuOf(b)!;
    let bay = false;
    let bao: { tx?: number; tz?: number } | undefined;
    let sa: number[] | undefined;
    for (let i = 0; i < 2400 && !sa; i++) {
      stepField(b, 0.05);
      for (const e of b.events) {
        if (e.kind === 'yeuBay' && e.len === 1) bay = true;
        if (e.kind === 'yeuSaBao') bao = e;
        if (e.kind === 'yeuSa') sa = e.ids;
      }
      if (yeu.boss?.bay?.tren) {
        const giao = b.fighters.find((f) => f.side === 'ta' && f.kind === 'giao')!;
        const hp = yeu.hp;
        damageFighter(b, { kind: 'giao', dmg: 50 }, yeu);
        expect(yeu.hp).toBe(hp);
        expect(nearestEnemyOf(b, giao)?.kind).not.toBe('daiBang');
        damageFighter(b, { kind: 'cung', dmg: 1 }, yeu);
        damageFighter(b, { kind: 'thachSanh', dmg: 1 }, yeu);
        expect(yeu.hp).toBeCloseTo(hp - 1 - TRU_YEU.khacHe);
      }
    }
    expect(bay).toBe(true);
    expect(bao).toBeDefined();
    expect(sa?.length).toBe(1);
    const cap = b.fighters.find((f) => f.id === sa![0])!;
    expect(cap.state).toBe('dead');
    expect(Object.values(b.lost).reduce((a, c) => a + c, 0)).toBeGreaterThanOrEqual(1);
    expect(yeu.boss?.bay?.tren).toBe(false);
  });

  it('đang bay thì không chen người dưới đất', () => {
    const b = tran(3, SAMPLE_ARMY, 1, 'daiBang');
    const yeu = yeuOf(b)!;
    for (let i = 0; i < 2400 && !yeu.boss?.bay?.tren; i++) stepField(b, 0.05);
    expect(yeu.boss?.bay?.tren).toBe(true);
    // Một lính đứng choáng ngay dưới con yêu, ở góc bãi xa mọi người.
    const linh = b.fighters.find((f) => f.side === 'ta' && f.kind === 'giao' && f.state !== 'dead')!;
    yeu.x = linh.x = 1.5;
    yeu.z = linh.z = 1.5;
    linh.stun = 1;
    stepField(b, 0.05);
    expect(yeu.boss?.bay?.tren).toBe(true);
    expect(Math.hypot(linh.x - 1.5, linh.z - 1.5)).toBeLessThan(0.01);
  });

  it('còn nửa máu thì mỗi lần sà cắp hai lính', () => {
    const b = tran(3, SAMPLE_ARMY, 2, 'daiBang');
    const yeu = yeuOf(b)!;
    stepField(b, 0.05);
    yeu.hp = yeu.maxHp * 0.45;
    stepField(b, 0.05);
    expect(yeu.boss?.cap).toBe(2);
  });
});

describe('ngư tinh', () => {
  it('nằm yên ở bờ nước; sóng dữ báo trước rồi đẩy lùi, làm chậm quân ta', () => {
    const b = tran(3, SAMPLE_ARMY, 1, 'nguTinh');
    const yeu = yeuOf(b)!;
    const x0 = yeu.x;
    const z0 = yeu.z;
    let bao = false;
    let hit = false;
    for (let i = 0; i < 600 && !hit; i++) {
      stepField(b, 0.05);
      for (const e of b.events) {
        if (e.kind === 'yeuSong') bao = true;
        if (e.kind === 'yeuSongHit') hit = bao;
      }
    }
    expect(hit).toBe(true);
    expect(b.fighters.some((f) => f.side === 'ta' && (f.slow ?? 0) > 0)).toBe(true);
    expect(Math.abs(yeu.x - x0) + Math.abs(yeu.z - z0)).toBeLessThan(1);
  });

  it('nuốt lính ở nửa máu: bị đánh đủ máu thì nhả ra, quá giờ thì lính ngã; người trong bụng không tính là còn', () => {
    const def = YEU_QUAI.nguTinh.nuot!;
    const mo = () => {
      const b = tran(3, SAMPLE_ARMY, 3, 'nguTinh');
      const yeu = yeuOf(b)!;
      stepField(b, 0.05);
      yeu.hp = yeu.maxHp * 0.45;
      // Kéo một lính ta tới sát miệng.
      const linh = b.fighters.find((f) => f.side === 'ta' && f.kind === 'giao')!;
      linh.x = yeu.x;
      linh.z = yeu.z + 1;
      for (let i = 0; i < 40 && linh.state !== 'aboard'; i++) stepField(b, 0.05);
      return { b, yeu, linh };
    };
    const a = mo();
    expect(a.linh.state).toBe('aboard');
    expect(alliesLeft(a.b)).toBe(a.b.fighters.filter((f) => f.side === 'ta' && f.state !== 'dead' && f.state !== 'gone').length - a.yeu.boss!.nuot!.bung.length);
    a.yeu.hp -= a.yeu.maxHp * (def.nhaRa + 0.01);
    stepField(a.b, 0.05);
    expect(a.linh.state).not.toBe('aboard');
    expect(a.linh.state).not.toBe('dead');

    const c = mo();
    expect(c.linh.state).toBe('aboard');
    let tieu = false;
    for (let i = 0; i < (def.tieu + 0.5) / 0.05 && c.linh.state === 'aboard'; i++) {
      // Giữ máu yêu cao để không nhả, không qua pha.
      c.yeu.hp = Math.max(c.yeu.hp, c.yeu.maxHp * 0.3);
      stepField(c.b, 0.05);
      if (c.b.events.some((e) => e.kind === 'yeuTieu' && e.ids?.includes(c.linh.id))) tieu = true;
    }
    expect(c.linh.state).toBe('dead');
    expect(tieu).toBe(true);
    expect(c.b.lost.giao).toBeGreaterThanOrEqual(1);
  });
});

describe('ngư tinh: hết trận mà còn người trong bụng', () => {
  const mo = () => {
    const b = tran(3, SAMPLE_ARMY, 3, 'nguTinh');
    const yeu = yeuOf(b)!;
    stepField(b, 0.05);
    yeu.hp = yeu.maxHp * 0.45;
    const linh = b.fighters.find((f) => f.side === 'ta' && f.kind === 'giao')!;
    linh.x = yeu.x;
    linh.z = yeu.z + 1;
    for (let i = 0; i < 40 && linh.state !== 'aboard'; i++) stepField(b, 0.05);
    expect(linh.state).toBe('aboard');
    return { b, yeu, linh };
  };

  it('rút quân (hay thua) thì người trong bụng mất, vào số quân ngã', () => {
    const { b, yeu, linh } = mo();
    const nga = b.lost.giao;
    retreatField(b);
    expect(b.outcome).toBe('retreat');
    expect(linh.state).toBe('dead');
    expect(b.lost.giao).toBe(nga + 1);
    expect(yeu.boss?.nuot?.bung).toEqual([]);
  });

  it('hạ được con yêu thì người trong bụng được nhả ra, còn sống', () => {
    const { b, yeu, linh } = mo();
    const nga = b.lost.giao;
    damageFighter(b, { kind: 'giao', dmg: yeu.maxHp * 10 }, yeu);
    expect(yeu.state).toBe('dead');
    stepField(b, 0.05);
    expect(b.outcome).toBe('win');
    expect(['move', 'fight']).toContain(linh.state);
    expect(b.lost.giao).toBe(nga);
  });
});

describe('hồ ly chín đuôi', () => {
  it('còn nửa máu thì mê hoặc lính gần: lính bị mê đánh quân ta, hết giờ thì trở lại; không mê tướng', () => {
    const def = YEU_QUAI.hoLy.me!;
    const b = tran(3, SAMPLE_ARMY, 1, 'hoLy');
    const yeu = yeuOf(b)!;
    stepField(b, 0.05);
    expect(yeu.boss?.me).toBeUndefined();
    yeu.hp = yeu.maxHp * 0.45;
    // Kéo hai lính ta tới cạnh hồ ly, một lính khác đứng cạnh họ.
    const giao = b.fighters.filter((f) => f.side === 'ta' && f.kind === 'giao');
    giao[0].x = yeu.x + 0.8;
    giao[0].z = yeu.z + 0.8;
    giao[1].x = yeu.x - 0.8;
    giao[1].z = yeu.z + 0.8;
    let ids: number[] | undefined;
    for (let i = 0; i < 20 && !ids; i++) {
      stepField(b, 0.05);
      ids = b.events.find((e) => e.kind === 'yeuMe')?.ids;
    }
    expect(ids?.length).toBe(def.n);
    const bi = b.fighters.filter((f) => ids!.includes(f.id));
    expect(bi.every((f) => f.kind in b.lost && (f.me ?? 0) > 0)).toBe(true);
    // Người bị mê nhắm người phe mình: đưa một người bị mê và một lính ta ra góc bãi xa mọi người, người ấy bị đánh.
    const m = bi[0];
    const v = b.fighters.find((f) => f.side === 'ta' && f.kind === 'cung' && f.state !== 'dead')!;
    m.x = 0.5;
    m.z = 0.5;
    v.x = 0.5;
    v.z = 1.1;
    m.cd = 0;
    const hpV = v.hp;
    stepField(b, 0.05);
    expect(v.hp).toBeLessThan(hpV);
    for (let i = 0; i < (def.t + 0.2) / 0.05; i++) {
      yeu.hp = Math.max(yeu.hp, yeu.maxHp * 0.3);
      stepField(b, 0.05);
    }
    expect(bi.filter((f) => f.state !== 'dead').every((f) => !((f.me ?? 0) > 0) || (f.me ?? 0) > def.t - 1)).toBe(true);
  });
  it('lính bị mê đi vòng vật cản tới người phe mình, không đi xuyên', () => {
    const b = tran(3, SAMPLE_ARMY, 1, 'hoLy');
    const bai = baiById(baiOf(YEU_QUAI.hoLy.nen, 3))!;
    stepField(b, 0.05);
    // Tìm một vật cản có chỗ trống hai bên theo chiều ngang.
    let cho: { x: number; z: number; d: number } | null = null;
    for (let z = 1; z < FIELD.d - 1 && !cho; z += 0.25)
      for (let x = 1; x < FIELD.w - 1 && !cho; x += 0.25)
        for (let d = 1; d <= 3 && !cho; d += 0.25)
          if (sdfCan(bai, x, z) < -0.3 && x - d > 0.5 && x + d < FIELD.w - 0.5 && sdfCan(bai, x - d, z) > 0.6 && sdfCan(bai, x + d, z) > 0.6) cho = { x, z, d };
    expect(cho).not.toBeNull();
    const { x, z, d } = cho!;
    const [m, v] = b.fighters.filter((f) => f.side === 'ta' && f.kind === 'giao');
    // Chỉ còn người bị mê và một lính ta đứng choáng bên kia vật cản; con yêu ở góc xa.
    for (const f of b.fighters) if (f !== m && f !== v && f.kind !== 'hoLy') (f.hp = 0), (f.state = 'dead');
    const yeu = yeuOf(b)!;
    yeu.x = FIELD.w - 0.5;
    yeu.z = z > FIELD.d / 2 ? 0.5 : FIELD.d - 0.5;
    m.x = x - d;
    m.z = z;
    m.me = 10;
    v.x = x + d;
    v.z = z;
    v.stun = 10;
    for (let i = 0; i < 36; i++) {
      stepField(b, 0.05);
      expect(sdfCan(bai, m.x, m.z), `lúc ${b.t.toFixed(2)}`).toBeGreaterThanOrEqual(0.27 - 0.02);
    }
    expect(m.state).toBe('fight');
    expect(v.hp).toBeLessThan(v.maxHp);
  });
});

describe('mộc tinh', () => {
  it('rễ báo trước vòng đỏ rồi trồi lên: người trong vòng đứng yên nhưng vẫn đánh', () => {
    const b = tran(3, SAMPLE_ARMY, 1, 'mocTinh');
    let bao = false;
    let ids: number[] | undefined;
    for (let i = 0; i < 400 && !ids?.length; i++) {
      stepField(b, 0.05);
      for (const e of b.events) {
        if (e.kind === 'yeuReBao') bao = true;
        if (e.kind === 'yeuRe' && bao) ids = e.ids;
      }
    }
    expect(ids?.length).toBeGreaterThan(0);
    const troi = b.fighters.filter((f) => ids!.includes(f.id) && f.state !== 'dead' && f.state !== 'gone');
    const cho = troi.map((f) => [f.x, f.z]);
    let danh = false;
    for (let i = 0; i < 20; i++) {
      stepField(b, 0.05);
      if (troi.some((f) => f.swing > 0.25)) danh = true;
    }
    // Đứng yên (chỉ xê dịch chút vì người quanh chen), ai tới gần thì vẫn ra đòn.
    troi.forEach((f, i) => f.state !== 'dead' && expect(Math.hypot(f.x - cho[i][0], f.z - cho[i][1])).toBeLessThan(0.4));
    expect(danh).toBe(true);
  });

  it('mỗi giây tự mọc lại máu, nổi giận thì mọc nhanh hơn', () => {
    const def = YEU_QUAI.mocTinh.hoi!;
    const b = tran(3, SAMPLE_ARMY, 2, 'mocTinh');
    const yeu = yeuOf(b)!;
    // Tách quân ta ra xa để không ai đánh tới.
    for (const f of b.fighters) if (f.side === 'ta') f.stun = 99;
    stepField(b, 0.05);
    yeu.hp = yeu.maxHp * 0.8;
    stepField(b, 1);
    expect(yeu.hp).toBeCloseTo(yeu.maxHp * (0.8 + def.moi), 0);
    yeu.hp = yeu.maxHp * 0.2;
    stepField(b, 0.05);
    const h = yeu.hp;
    stepField(b, 1);
    expect(yeu.hp - h).toBeCloseTo(yeu.maxHp * def.moi * def.gian, 0);
  });
});

describe('tướng hợp truyện', () => {
  it('bản chụp mang tướng truyền thuyết đã về; trận Trừ yêu cho tướng hợp truyện theo làm tướng thứ ba', () => {
    const snap = botSnapshot(10);
    const quan = { army: { giao: 6, cung: 6, voi: 2, no: 2 }, rows: { ...DEFAULT_ROWS } };
    expect(setupYeu(snap, quan, 'chanTinh', 1).heroThem).toBeUndefined();
    snap.tt = ['thachSanh', 'lacLongQuan'];
    expect(validateSnapshot(snap)).toBeNull();
    expect(setupYeu(snap, quan, 'chanTinh', 1).heroThem?.map((h) => h.kind)).toEqual(['thachSanh']);
    expect(setupYeu(snap, quan, 'nguTinh', 1).heroThem?.map((h) => h.kind)).toEqual(['lacLongQuan']);
    const b = simulateGiac(setupYeu(snap, quan, 'nguTinh', 1), []).battle;
    expect(heroSetups(b).map((h) => h.kind)).toContain('lacLongQuan');
    expect(b.skills).toContain('dietNgu');
  });

  it('bản chụp sửa tay: mã lạ, trùng, chương chưa tới thì bị từ', () => {
    const snap = botSnapshot(6);
    for (const tt of [['thachSanh', 'thachSanh'], ['giong'], 'thachSanh']) {
      expect(decodeSnapshot(encodeSnapshot({ ...snap, tt } as never))).toBeUndefined();
    }
    expect(validateSnapshot({ ...snap, tt: ['thachSanh'] })).toBeNull();
    expect(validateSnapshot({ ...snap, tt: ['lacLongQuan'] })).toMatch(/chưa về/);
  });
});
