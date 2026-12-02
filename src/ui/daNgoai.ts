// Giao diện dã ngoại (docs/thiet-ke.md mục Kế hoạch: dã ngoại): bảng mở từ nút Dã ngoại ở cột nút bên phải màn hình chính (cấp chung, chọn đội,
// chọn thần thú đi theo, năm map, treo máy, ra map hay gọi đội về), bản đồ nhỏ của map (dùng ở bảng và góc màn hình khi đang trên map), dải
// cấp chung ở bảng tướng.

import type { Battle } from '../game/battle';
import { DA_MAP, DA_MAP_CUOI, DA_MAP_IDS, DA_TUONG, THAN_THU_IDS, type DaMapId } from '../game/defs';
import { bossCho, canLen, daMo, dangTreo, doiNay, khuDangDung, mapKhoa, mapMo, nhipTreo, tuongCo, type DaKhoa } from '../game/daNgoai';
import { boCuc, khuTai } from '../game/daNgoaiMap';
import { capBonus, capKhu, tuongDau } from '../game/daNgoaiTran';
import type { GameState } from '../game/game';
import { chiSoTuong } from '../game/trangBi';
import { formatDuration, vi } from '../text/vi';
import { lienKetBat } from '../game/lienKet';
import { lkHuyHieu } from './lienKet';
import { capThu, thuDiTheo, thuVe } from '../game/thanThu';
import { thuAnh } from './thanThu';
import { icDong } from './nutNoi';
import type { AnhTuong } from './trangBi';

const t = () => vi.daNgoai;

/** Phần trăm thanh kinh nghiệm tới cấp sau. */
export function expPct(s: GameState): number {
  const need = canLen(s.daNgoai.cap);
  return Number.isFinite(need) ? Math.min(100, (100 * s.daNgoai.exp) / need) : 100;
}

/** Dải cấp chung: cấp, thanh kinh nghiệm, phần cộng. Dùng ở bảng dã ngoại và bảng tướng. */
export function capBarHtml(s: GameState): string {
  const d = s.daNgoai;
  const need = canLen(d.cap);
  return `<div class="da-cap"><b>⭐ ${t().cap(d.cap)}</b><span class="da-exp"><i style="width:${expPct(s).toFixed(1)}%"></i></span>
    <small>${t().expBar(Math.floor(d.exp), need)} · ${t().capNote(Math.round(capBonus(d.cap) * 100))}</small></div>`;
}

/** Tên boss của map. */
const bossTen = (map: DaMapId) => vi.enemies[DA_MAP[map].boss];

/** Màu nền bản đồ nhỏ theo nền map. */
const NEN: Record<DaMapId, string> = { 1: '#7f9b55', 2: '#7d9a7a', 3: '#5f6c74', 4: '#b4a57a', 5: '#6f8b5a', 6: '#6a7d5c', 7: '#7c8a62', 8: '#7a7650', 9: '#76806a', 10: '#77965a' };

/**
 * Bản đồ nhỏ của map (SVG theo ô map, xoay cho khớp hướng camera): lối đi, năm khu có số, trại, cổng, khu boss (mờ
 * khi boss chưa mọc lại). `me` thêm chấm đội (giao diện dời chấm theo `.da-me`).
 */
export function miniSvg(s: GameState, map: DaMapId, me: boolean): string {
  const bc = boCuc(map);
  const W = 80;
  const loi = bc.loi.map((p) => `${p.x.toFixed(1)},${p.z.toFixed(1)}`).join(' ');
  const khu = bc.khu
    .map((k, i) => `<circle cx="${k.x}" cy="${k.z}" r="${k.r}" class="mk"/><text x="${k.x}" y="${k.z + 2.2}" class="mt">${i + 1}</text>`)
    .join('');
  const co = bossCho(s, map) === 0;
  const boss = `<circle cx="${bc.boss.x}" cy="${bc.boss.z}" r="${bc.boss.r}" class="mb ${co ? 'co' : ''}"/><text x="${bc.boss.x}" y="${bc.boss.z + 2.6}" class="mt">👑</text>`;
  const cong = (p: { x: number; z: number }, cls: string) => `<rect x="${p.x - 2.2}" y="${p.z - 2.2}" width="4.4" height="4.4" class="mc ${cls}" transform="rotate(45 ${p.x} ${p.z})"/>`;
  const sau = (map + 1) as DaMapId;
  const congSau = bc.congSau ? cong(bc.congSau, map < DA_MAP_CUOI && (s.daNgoai.cap < DA_MAP[sau].cong || !mapMo(s, sau)) ? 'khoa' : '') : '';
  const trai = `<circle cx="${bc.trai.x}" cy="${bc.trai.z}" r="2.6" class="mtr"/><text x="${bc.trai.x}" y="${bc.trai.z + 2}" class="mt">⛺</text>`;
  const dot = me ? `<circle class="da-me" cx="${s.daNgoai.cho?.x ?? bc.trai.x}" cy="${s.daNgoai.cho?.z ?? bc.trai.z}" r="2.4"/>` : '';
  // Camera map nhìn thẳng theo trục: x sang phải, z xuống dưới màn hình, như trục SVG (không phải xoay).
  return `<svg class="da-map-svg" viewBox="-2 -2 ${W + 4} ${W + 4}" aria-hidden="true"><g>
    <rect x="0" y="0" width="${W}" height="${W}" rx="4" fill="${NEN[map]}" class="mbg"/>
    <polyline points="${loi}" class="ml"/>${khu}${boss}${cong(bc.congTruoc, '')}${congSau}${trai}${dot}</g></svg>`;
}

/** Lời khóa của map chưa tới lúc theo truyện (`mapKhoa`): mở ở chương mấy, hay sau mốc truyện nào. */
export function khoaTen(k: DaKhoa): string {
  const K = vi.daNgoai.mapKhoa;
  return 'chuong' in k ? K.chuong(k.chuong) : K[k.moSau];
}

/** Bản đồ ở nửa trái bảng (chỗ bản đồ phó bản): map đội đang ở hay ở lần cuối. */
export function daMapHtml(s: GameState): string {
  const d = s.daNgoai;
  return `<div class="da-map"><h3>${vi.daNgoai.maps[d.map]}</h3>${miniSvg(s, d.map, d.dangO)}</div>`;
}

/**
 * Bảng dã ngoại: cấp chung, đội, năm map, treo máy, nút ra map. `anh`: ảnh bán thân tướng (như bảng Tướng, Lôi đài);
 * chưa vẽ xong thì biểu tượng tướng.
 */
export function daNgoaiHtml(s: GameState, anh: AnhTuong | null = null): string {
  const T = t();
  if (!daMo(s)) return `<p>${T.locked}</p>`;
  const d = s.daNgoai;
  const doi = doiNay(s);
  const chips = tuongCo(s)
    .map((k) => {
      const on = doi.includes(k);
      const full = !on && doi.length >= DA_TUONG.max;
      const src = anh?.ban(k) ?? null;
      const hinh = src ? `<img class="da-ban" src="${src}" alt="" draggable="false">` : `<em>${vi.ui.tuongIcons[k]}</em>`;
      return `<button class="da-hero ${on ? 'on' : ''}" data-act="daDoi" data-hero="${k}" ${full ? 'disabled' : ''}>${hinh}<span>${vi.ui.heroNames[k]}</span><small>${chiSoTuong(s, k).lucChien}</small></button>`;
    })
    .join('');
  const maps = DA_MAP_IDS.map((id) => {
    const m = DA_MAP[id];
    const toi = id <= d.xa && d.cap >= m.cong;
    const cho = bossCho(s, id);
    const here = id === d.map;
    const boss = cho ? T.bossCho(bossTen(id), formatDuration(cho * 1000)) : T.bossCo(bossTen(id));
    const khoa = mapKhoa(s, id);
    const sub = khoa ? `🔒 ${khoaTen(khoa)}` : d.cap < m.cong ? T.mapCong(m.cong) : `${T.mapCap(m.cap[0], m.cap[1])} · ${boss}`;
    return `<button class="da-mapi ${here ? 'on' : ''}" data-act="daMap" data-id="${id}" ${toi ? '' : 'disabled'}>
      <b>${id}. ${T.maps[id]}${here ? ` <small>· ${T.mapHere}</small>` : ''}</b><small>${sub}</small></button>`;
  }).join('');
  // Thú đi theo đội (đợt 6 của bản rà soát): chọn ngay ở đây; cho ăn, xem kỹ năng ở thẻ Thần thú của bảng Tướng.
  const theo = thuDiTheo(s);
  const thus = THAN_THU_IDS.filter((id) => thuVe(s, id))
    .map(
      (id) =>
        `<button class="da-hero da-thu ${id === theo ? 'on' : ''}" data-act="thuChon" data-thu="${id}" aria-pressed="${id === theo}">${thuAnh(id)}<span>${vi.thanThu.ten[id]}</span><small>${vi.thanThu.cap(capThu(s, id))}</small></button>`,
    )
    .join('');
  const khu = khuDangDung(s);
  const treo = !d.dangO ? T.treoNone : dangTreo(s) ? T.treoOn(khu + 1, Math.round(nhipTreo(s) * 10) / 10) : T.treoOff;
  const btns = d.dangO
    ? `<button class="btn bronze" data-act="daVao">${icDong('daNgoai')}${T.xem}</button><button class="btn ghost" data-act="daVe">${T.ve}</button>`
    : `<button class="btn bronze" data-act="daVao">${icDong('daNgoai')}${T.vao}</button>`;
  return `<p class="muted">${T.intro}</p>
    ${capBarHtml(s)}
    <h4>${T.doiTitle}</h4><div class="da-heroes">${chips}</div>${lkHuyHieu(lienKetBat(s, doi, 'doi'))}<p class="muted small">${T.doiNote}</p>
    ${thus ? `<h4>${T.thuTitle}</h4><div class="da-heroes da-thus">${thus}</div>` : ''}
    <div class="stat"><span>⏳ ${T.treoTitle}</span><b>${treo}</b></div>
    <h4>${T.mapsTitle}</h4><div class="da-maps">${maps}</div>
    <p class="muted small">${T.note}</p>
    <div class="da-btns nut-day">${btns}<button class="btn small ${d.tuDanh ? 'bronze' : 'ghost'}" data-act="daTuDanh" title="${T.tuDanhTitle}">${T.tuDanh}${d.tuDanh ? ' ✓' : ''}</button></div>`;
}

/** Tên chỗ tướng đầu đang đứng: khu mấy (cấp quái), khu boss, trại, đường đi. */
export function choTen(b: Battle): string {
  const da = b.da!;
  const lead = tuongDau(b);
  const bc = boCuc(da.map);
  if (!lead) return t().trai;
  const k = khuTai(bc, lead.x, lead.z, 1);
  if (k >= 0) {
    const [lo, hi] = capKhu(da.map, k);
    return t().khu(k + 1, lo, hi);
  }
  if (Math.hypot(lead.x - bc.boss.x, lead.z - bc.boss.z) <= bc.boss.r + 1) return t().khuBoss;
  if (Math.hypot(lead.x - bc.trai.x, lead.z - bc.trai.z) <= 6) return t().trai;
  return t().duong;
}

