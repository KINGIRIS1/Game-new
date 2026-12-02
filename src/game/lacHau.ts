// Sổ Lạc hầu (đợt 5 của bản rà soát, docs/de-xuat/ra-soat-du-an.md mục B3.4; docs/thiet-ke.md mục Lạc hầu và bản
// lưu: Sổ Lạc hầu): mọi lời Lạc hầu nói một lần lấy chung một nguồn. Mỗi lời là một khóa trong `state.hinted` như
// trước (bản lưu không đổi): lời kế đã tới lúc mà chưa nói (`loiKe`), ghi là đã nói (`ghiLoi`), lời nào đã có chỉ tay
// nói thay (`imLang`), sổ xem lại suy từ thứ tự khóa trong `hinted` (`soLoi`). Chữ của từng lời ở giao diện
// (`ui/lacHau.ts`), hàng đợi hiện từng lời cũng ở giao diện.

import { BAI_HINT } from './campaign';
import { hasHan, poiPlots } from './benKia';
import { daoKhoa, nextDaoHint } from './dao';
import { daMo, mapMo } from './daNgoai';
import { DA_MAP, NEW_HINTS, type BuildingType, type DaMapId } from './defs';
import { nextHint, type GameState } from './game';
import { daChi, type HuongDanId } from './huongDan';
import { coLienKet } from './lienKet';
import { loiDaiMo } from './loiDai';
import { nextNuHint, nuKhoa } from './nuTuong';
import { thuCo } from './thanThu';
import { GANH_HINT, needsGanhHint } from './vanChuyen';

/** Một lời Lạc hầu nói một lần. */
export interface Loi {
  /** Khóa ghi vào `hinted` khi đã nói. */
  khoa: string;
  /** Khóa ghi kèm mà không nói riêng: map dã ngoại thấp hơn map vừa báo (lên cấp nhanh thì khỏi báo map đã qua). */
  kem?: string[];
  /** Mục chỉ tay (`huongDan.ts`) nói thay lời này: bật chỉ tay, hay mục ấy đã chỉ, thì chỉ ghi sổ, không hiện. */
  chiTay?: HuongDanId;
}

/** Map dã ngoại có lời báo riêng khi sang được (Núi Nưa trở đi: đất các tướng đời sau, `vi.daNgoai.hintMap`). */
export const MAP_BAO: DaMapId[] = [6, 7, 8, 9, 10];

/** Khóa của các lời không theo loại (một lời mỗi khóa). */
/** Khóa lời đồn quân Hán: quân Hán đắp lại đồn ở chỗ trại quân Triệu cũ bên kia sông (`hasHan`). */
export const DON_HAN_HINT = 'donHan';

const KHOA_LE = ['cayDa', 'trangBi', 'lienKet', 'daNgoai', 'loiDai', GANH_HINT, BAI_HINT, DON_HAN_HINT];

const co = (s: GameState, khoa: string): boolean => s.hinted.includes(khoa);
const mapKhoa = (id: DaMapId): string => `daNgoai${id}`;

/**
 * Lời kế tới lúc mà chưa nói, theo thứ tự ưu tiên (cùng tới một lúc thì lời trước nói trước): công trình mới mở, nữ
 * tướng theo về, đóng đảo, cây dại, món đồ đầu tiên, liên kết tướng, dã ngoại và map mới, Lôi đài, thần thú, gánh hàng.
 * Lời trận có vật cản (`BAI_HINT`) không vào đây: nó nằm sẵn trên thẻ màn, thẻ đồn tới khi đánh trận ấy.
 */
export function loiKe(s: GameState): Loi | null {
  const type = nextHint(s);
  if (type) return { khoa: type };
  const nu = nextNuHint(s);
  if (nu) return { khoa: nuKhoa(nu) };
  const dao = nextDaoHint(s);
  if (dao) return { khoa: daoKhoa(dao), chiTay: dao === 'mo' ? 'dongDao' : undefined };
  if (!co(s, DON_HAN_HINT) && poiPlots().some((id) => s.benKia.known.includes(id) && hasHan(s, id))) return { khoa: DON_HAN_HINT };
  if (s.cayDa.list.length && !co(s, 'cayDa')) return { khoa: 'cayDa' };
  if (s.trangBi.kho.length && !co(s, 'trangBi')) return { khoa: 'trangBi' };
  if (!co(s, 'lienKet') && coLienKet(s)) return { khoa: 'lienKet' };
  if (daMo(s)) {
    if (!co(s, 'daNgoai')) return { khoa: 'daNgoai', chiTay: 'daNgoai' };
    // Đủ cấp và truyện đã tới map mới: báo map cao nhất vừa mở, các map thấp hơn ghi kèm.
    const moi = MAP_BAO.filter((id) => s.daNgoai.cap >= DA_MAP[id].cong && mapMo(s, id));
    const cao = moi[moi.length - 1];
    if (cao && !co(s, mapKhoa(cao))) return { khoa: mapKhoa(cao), kem: moi.slice(0, -1).map(mapKhoa).filter((k) => !co(s, k)) };
  }
  if (!co(s, 'loiDai') && loiDaiMo(s)) return { khoa: 'loiDai', chiTay: 'loiDai' };
  const thu = thuCo(s).find((k) => !co(s, `thanThu_${k}`));
  if (thu) return { khoa: `thanThu_${thu}`, chiTay: thu === 'thuLac' ? 'thanThu' : undefined };
  if (needsGanhHint(s)) return { khoa: GANH_HINT };
  return null;
}

/** Ghi lời là đã nói (kể cả khóa kèm). Khóa kèm ghi trước, để lời nói thật đứng trên cùng Sổ (sổ đọc từ cuối lên). */
export function ghiLoi(s: GameState, loi: Loi): void {
  const moi = [...(loi.kem ?? []), loi.khoa].filter((k) => !co(s, k));
  if (moi.length) s.hinted = [...s.hinted, ...moi];
}

/**
 * Lời này chỉ ghi sổ, không hiện: chỉ tay đã nói thay (`chiTayBat` là cài đặt Hướng dẫn chỉ tay của máy này; mục chỉ
 * tay ấy đã chỉ rồi thì cũng thôi, khỏi nói hai lần).
 */
export function imLang(s: GameState, loi: Loi, chiTayBat: boolean): boolean {
  return !!loi.chiTay && (chiTayBat || daChi(s, loi.chiTay));
}

/** Khóa trong `hinted` có phải một lời Lạc hầu không (khóa chỉ tay `hd:` và khóa khác không vào sổ). */
export function laLoi(khoa: string): boolean {
  return (
    NEW_HINTS.includes(khoa as BuildingType) ||
    KHOA_LE.includes(khoa) ||
    khoa.startsWith('nu:') ||
    khoa.startsWith('dao:') ||
    khoa.startsWith('thanThu_') ||
    MAP_BAO.some((id) => khoa === mapKhoa(id))
  );
}

/** Sổ Lạc hầu: các lời đã nói, mới nhất trước (thứ tự ghi trong `hinted` là thứ tự đã nói). */
export function soLoi(s: GameState): string[] {
  return s.hinted.filter(laLoi).reverse();
}
