// Tìm lại hệ số tầng Lôi đài `LOI_HE` theo chuẩn (`src/game/loiChuan.ts`). Chạy qua `scripts/tim-loi-he.mjs`.

import { LIEN_KET_IDS, LOI_DAI, LOI_HE } from '../src/game/defs';
import { createInitialState } from '../src/game/game';
import { chiSoLk, gopLk, lienKetBat } from '../src/game/lienKet';
import { DOI_THUONG, danhVoiHe, heDeNghi, nguongThua } from '../src/game/loiChuan';
import { chuongTang, kieuTang, laMoc } from '../src/game/loiDai';
import type { ChiSoDo } from '../src/game/trangBi';

export interface DongHe {
  tang: number;
  kieu: string;
  hien: number;
  vua: number;
  tot?: number;
  lk?: number;
  deNghi: number;
  /** Kết quả ba chuẩn ở hệ số đề nghị. */
  kq: { vua: string; tot?: string; lk?: string };
}

/** Đồ vừa cộng mọi liên kết đội chuẩn bật được, đều cấp 3. */
function themLk(tang: number): (kind: string, d: ChiSoDo | undefined) => ChiSoDo | undefined {
  const s = createInitialState(0);
  s.lienKet = { than: Object.fromEntries(LIEN_KET_IDS.map((id) => [id, 40])) };
  const bat = lienKetBat(s, DOI_THUONG[chuongTang(tang)], 'doi');
  return (kind, d) => gopLk(d, chiSoLk(kind as never, bat));
}

/** Đo các tầng `tangs`. `lk`: tầng mốc phải thua cả khi đồ vừa có liên kết cấp 3. */
export function timLoiHe(tangs: number[], o: { lk?: boolean } = {}): DongHe[] {
  return tangs.map((tang) => {
    const moc = laMoc(tang);
    const vua = nguongThua(tang, 'vua');
    const tot = moc ? nguongThua(tang, 'tot') : undefined;
    const lk = moc && o.lk ? nguongThua(tang, 'vua', { them: themLk(tang) }) : undefined;
    const deNghi = heDeNghi(tang, { vua, tot, lk });
    const kq = {
      vua: danhVoiHe(tang, deNghi, 'vua').kq ?? 'thua',
      ...(moc ? { tot: danhVoiHe(tang, deNghi, 'tot').kq ?? 'thua' } : {}),
      ...(lk !== undefined ? { lk: danhVoiHe(tang, deNghi, 'vua', themLk(tang)).kq ?? 'thua' } : {}),
    };
    return { tang, kieu: kieuTang(tang), hien: LOI_HE[tang - 1], vua, tot, lk, deNghi, kq };
  });
}

const so = (x: number | undefined) => (x === undefined ? '' : x.toFixed(2).replace('.', ','));

export function inBang(rows: DongHe[]): string {
  const dong = rows.map((r) => {
    const muon = laMoc(r.tang) ? `vừa ${r.kq.vua}, tốt ${r.kq.tot}${r.kq.lk ? `, liên kết ${r.kq.lk}` : ''}` : `vừa ${r.kq.vua}`;
    return `| ${r.tang} | ${r.kieu} | ${so(r.hien)} | ${so(r.vua)} | ${so(r.tot)} | ${so(r.lk)} | **${so(r.deNghi)}** | ${muon} |`;
  });
  const he = [...LOI_HE];
  for (const r of rows) he[r.tang - 1] = r.deNghi;
  const mang = Array.from({ length: LOI_DAI.tang / LOI_DAI.moiChuong }, (_, c) => `  ${he.slice(c * 10, c * 10 + 10).join(', ')},`).join('\n');
  return [
    '| Tầng | Kiểu | Hiện | Ngưỡng đồ vừa | Ngưỡng đồ tốt | Ngưỡng đồ vừa + liên kết 3 | Đề nghị | Ở hệ số đề nghị |',
    '|---|---|---|---|---|---|---|---|',
    ...dong,
    '',
    'LOI_HE đề nghị (chỉ thay các tầng đã đo):',
    'export const LOI_HE: number[] = [',
    mang,
    '];',
  ].join('\n');
}
