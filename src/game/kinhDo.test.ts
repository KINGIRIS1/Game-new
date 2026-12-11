// Kinh đô theo đời (đợt 4 của bản rà soát): tên kinh đô, người ngồi ngai, tượng Vua Hùng theo chương.

import { describe, expect, it } from 'vitest';
import { LUY_LAU_AT } from './chuong5';
import { CH2_QUEST_START, CH3_QUEST_START, CH4_QUEST_START, CH5_QUEST_START } from './defs';
import { createInitialState } from './game';
import { coTuongVuaHung, kinhDoCua, ngaiCua } from './kinhDo';
import { tomTat } from './manVao';
import { startUpgrade } from './xay';
import { buildingName } from '../ui/format';
import { jobName } from '../ui/xay';

const at = (questIndex: number) => {
  const s = createInitialState(0);
  s.questIndex = questIndex;
  return s;
};

describe('kinh đô theo đời', () => {
  it('chương 1–2: kinh đô Phong Châu, Vua Hùng ngồi ngai, chưa có tượng', () => {
    for (const q of [0, CH2_QUEST_START]) {
      const s = at(q);
      expect(kinhDoCua(s)).toBe('phongChau');
      expect(ngaiCua(s)).toBe('vuaHung');
      expect(coTuongVuaHung(s)).toBe(false);
    }
  });

  it('chương 3–4: kinh đô Cổ Loa, An Dương Vương ngồi ngai, Vua Hùng thành tượng thờ; vua xuống biển thì ngai bỏ trống', () => {
    for (const q of [CH3_QUEST_START, CH4_QUEST_START]) {
      const s = at(q);
      expect(kinhDoCua(s)).toBe('coLoa');
      expect(ngaiCua(s)).toBe('anDuong');
      expect(coTuongVuaHung(s)).toBe(true);
    }
    const bien = at(CH4_QUEST_START);
    bien.adv.bien = true;
    expect(kinhDoCua(bien)).toBe('coLoa');
    expect(ngaiCua(bien)).toBe('trong');
    expect(coTuongVuaHung(bien)).toBe(true);
  });

  it('chương 5: kinh đô Mê Linh, ngai bỏ trống tới khi Trưng Trắc lên ngôi (thắng màn 36)', () => {
    const s = at(CH5_QUEST_START);
    s.adv.bien = true;
    expect(kinhDoCua(s)).toBe('meLinh');
    s.campaign.cleared = LUY_LAU_AT - 1;
    expect(ngaiCua(s)).toBe('trong');
    s.campaign.cleared = LUY_LAU_AT;
    expect(ngaiCua(s)).toBe('trungTrac');
    expect(coTuongVuaHung(s)).toBe(true);
  });

  it('Điện mang một tên theo đời ở mọi chỗ gọi tên: bảng, dòng báo, việc của thợ hồ', () => {
    const s = at(CH3_QUEST_START);
    const dien = s.buildings.find((b) => b.type === 'dien')!;
    expect(buildingName(dien, s)).toBe('Tháp chỉ huy Thành Khiên');
    for (const r of Object.keys(s.resources) as (keyof typeof s.resources)[]) s.resources[r] = 1e9;
    const viec = startUpgrade(s, dien.id);
    expect(viec.ok && viec.value).toBeTruthy();
    if (!viec.ok || !viec.value) return;
    expect(jobName(s, viec.value)).toContain('Tháp chỉ huy Thành Khiên');
    expect(jobName(s, viec.value)).not.toContain('Vua Hùng');
  });

  it('màn hình vào game mang tên kinh đô của đời đang chơi', () => {
    expect(tomTat(at(0), 0).kinhDo).toBe('phongChau');
    expect(tomTat(at(CH3_QUEST_START), 0).kinhDo).toBe('coLoa');
    expect(tomTat(at(CH5_QUEST_START), 0).kinhDo).toBe('meLinh');
  });
});
