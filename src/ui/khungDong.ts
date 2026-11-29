// Khung đồng thau hoa văn trống đồng (đã chốt; docs/thiet-ke.md mục Khung giao diện ở kinh đô): khung ngoài màn hình
// và khung các bảng, đồng thau đúc nổi như bộ nút đồng (`nutNoi.ts`). Hai góc trên là mặt trời trống đồng, góc dưới
// trái đôi hươu (vành hươu trên mặt trống), góc dưới phải chim tiên (chim Lạc), huy hiệu đầu bảng hai chim Lạc chầu
// mặt trời. Bản đề xuất đầu là Rồng Tiên; chủ dự án bỏ hình rồng, thay bằng hình trên mặt trống đồng, rồi chọn khung
// đồng thau trong ba khung thử (sơn mài, núi biển bỏ). Đừng thêm lại rồng.
// Mỗi mảnh hình là một SVG trọn vẹn (màu, bộ lọc nổi khối) dựng một lần thành ảnh data URI, như `nutNoi.ts`: trình
// duyệt vẽ bộ lọc một lần rồi dùng lại như ảnh thường. CSS ở cuối `style.css` (khối KHUNG ĐỒNG THAU) đọc các ảnh qua
// biến `--kd-<mảnh>` mà `apKhung` gán lên thẻ gốc. Mặc định bật, tắt ở Cài đặt (lưu từng máy); tắt thì giao diện
// trơn như trước khi có khung.

/**
 * Các mảnh hình của khung:
 * - khung ngoài màn hình: góc trên trái `tt`, góc trên phải `tp` (vuông), góc dưới trái `dt` có đôi hươu, góc dưới phải `dp`
 *   có chim tiên (rộng 1,6 lần cao), dải viền trên `vt`, dưới `vd`, trái `vl`, phải `vr` (ảnh lặp); bảng phủ kín màn (bản
 *   đồ phó bản) không có chỗ cho hai góc ấy nên hai góc dưới dùng nút góc như góc trên: `nt`, `np`;
 * - khung bảng: bốn góc `bt1` (trên trái), `bt2` (trên phải), `bt3` (dưới trái), `bt4` (dưới phải), huy hiệu đầu bảng
 *   `huy` (hai chim Lạc chầu mặt trời trống đồng).
 */
export const MANH = ['tt', 'tp', 'dt', 'dp', 'nt', 'np', 'vt', 'vd', 'vl', 'vr', 'bt1', 'bt2', 'bt3', 'bt4', 'huy'] as const;
export type Manh = (typeof MANH)[number];

type P = [number, number];

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

// ---------------------------------------------------------------------------------------------------------------
// Màu và bộ lọc.

interface Ve {
  /** `<defs>`: dải màu `g` (mặt trời, hươu, chim), `gb` (dải viền), bộ lọc `f` (nổi khối, viền, bóng). */
  defs: string;
  /** Nét khắc, nét chi tiết trên hình. */
  net: string;
  /** Vệt sáng dưới nét khắc. */
  sang: string;
  /** Màu giữa của dải `g`, cho nét vẽ chân hươu, gạc (nét thẳng không tô được bằng dải màu). */
  giua: string;
}

/** Bộ lọc nổi khối: ánh sáng chếch trên trái, viền ngoài `vien` dày `day`, bóng đổ nhẹ. */
const locNoi = (id: string, sang: string, vien: string, day: number, bong: number, manh = 1) => `
  <filter id="${id}" x="-20%" y="-20%" width="140%" height="150%">
    <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/>
    <feSpecularLighting in="b" surfaceScale="4" specularConstant="${manh}" specularExponent="20" lighting-color="${sang}" result="s">
      <fePointLight x="-40" y="-60" z="120"/>
    </feSpecularLighting>
    <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
    <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".6" result="lit"/>
    <feMorphology in="SourceAlpha" operator="dilate" radius="${day}" result="d"/>
    <feFlood flood-color="${vien}"/>
    <feComposite in2="d" operator="in" result="vien"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="sb"/>
    <feOffset in="sb" dx="1" dy="2.5" result="so"/>
    <feFlood flood-color="#120a03" flood-opacity="${bong}"/>
    <feComposite in2="so" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="vien"/><feMergeNode in="lit"/></feMerge>
  </filter>`;

const doc = (id: string, stops: [number, string][], x2 = 0.3, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

/** Đồng thau trống Ngọc Lũ: cùng dải màu, cùng bộ lọc với bộ nút đồng. */
const VE: Ve = {
  defs:
    doc('g', [[0, '#fbe6a6'], [0.45, '#d9a84a'], [1, '#8a5a14']]) +
    doc('gb', [[0, '#f3d58c'], [0.5, '#c8963a'], [1, '#7a5420']], 0, 1) +
    locNoi('f', '#fff2c4', '#4a2c08', 1.4, 0.55, 1.1),
  net: '#5a3b14',
  sang: '#fff0b8',
  giua: '#c8963a',
};

// ---------------------------------------------------------------------------------------------------------------
// Hoa văn dùng chung.

/** Nét khắc chìm: vệt sáng lệch xuống phải rồi nét sẫm đè lên, như `khac` của `nutNoi.ts`. */
function khac(ve: Ve, d: string, w = 1.6): string {
  return (
    `<path d="${d}" fill="none" stroke="${ve.sang}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".7" transform="translate(.5 .6)"/>` +
    `<path d="${d}" fill="none" stroke="${ve.net}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}

/** Ngôi sao `n` cánh như giữa mặt trống. */
function sao(n: number, r1: number, r2: number, cx: number, cy: number): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? r2 : r1;
    pts.push(`${f1(cx + r * Math.cos(a))},${f1(cy + r * Math.sin(a))}`);
  }
  return pts.join(' ');
}

/** Mặt trời trống đồng: mặt tròn, vành vạch, sao mười bốn cánh, nhụy. */
function matTroi(ve: Ve, cx: number, cy: number, r: number): string {
  const vach = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    return `<line x1="${f1(cx + r * 0.72 * c)}" y1="${f1(cy + r * 0.72 * s)}" x2="${f1(cx + r * 0.86 * c)}" y2="${f1(cy + r * 0.86 * s)}" stroke="${ve.net}" stroke-width="${f1(r * 0.05)}"/>`;
  }).join('');
  return (
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#g)"/>` +
    khac(ve, `M${cx} ${f1(cy - r * 0.9)} A${f1(r * 0.9)} ${f1(r * 0.9)} 0 1 1 ${f1(cx - 0.01)} ${f1(cy - r * 0.9)}`, r * 0.06) +
    khac(ve, `M${cx} ${f1(cy - r * 0.68)} A${f1(r * 0.68)} ${f1(r * 0.68)} 0 1 1 ${f1(cx - 0.01)} ${f1(cy - r * 0.68)}`, r * 0.05) +
    vach +
    `<polygon points="${sao(14, r * 0.6, r * 0.22, cx, cy)}" fill="url(#g)" stroke="${ve.net}" stroke-width="${f1(r * 0.05)}" stroke-linejoin="round"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${f1(r * 0.13)}" fill="${ve.net}"/>`
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Hươu ở vành hươu trên mặt trống Ngọc Lũ. Vẽ đứng trên đất ở y = 0, quay mặt sang phải (vào giữa màn hình).

const nui = (a: P[]) => a.map(([x, y]) => `${x} ${y}`).join(' L');

/** Hươu: thân thon, cổ dài, chân mảnh, đốm khắc trên mình; hươu đực (`gac`) có gạc nhánh. */
function huou(ve: Ve, x: number, y: number, s: number, gac: boolean): string {
  const F = 'url(#g)';
  const chan = ([a, b, c]: P[]) =>
    `<path d="M${nui([a, b, c])}" fill="none" stroke="${ve.giua}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  const g =
    chan([[-18, -20], [-22, -10], [-20, 0]]) +
    chan([[-12, -20], [-15, -10], [-13, 0]]) +
    chan([[8, -20], [10, -10], [8, 0]]) +
    chan([[13, -20], [16, -10], [15, 0]]) +
    `<path d="M-25 -31 L-33 -36 L-29 -27Z" fill="${F}"/>` +
    `<path d="M-26 -31 C-20 -39 8 -39 17 -33 C21 -29 20 -22 14 -20 C0 -17 -16 -17 -23 -21 C-28 -24 -29 -28 -26 -31Z" fill="${F}"/>` +
    `<path d="M11 -33 C15 -42 19 -50 23 -56 L30 -54 C26 -45 23 -36 19 -26Z" fill="${F}"/>` +
    `<path d="M23 -59 C27 -63 34 -61 41 -54 C39 -51 33 -51 28 -52 C24 -53 22 -56 23 -59Z" fill="${F}"/>` +
    `<path d="M25 -59 L19 -63 L26 -61Z" fill="${F}"/>` +
    (gac
      ? `<path d="M27 -60 C25 -68 21 -74 15 -78 M22 -70 L14 -70 M19 -74 L16 -82 M29 -60 C31 -68 35 -74 41 -78 M33 -69 L40 -67 M36 -73 L41 -82" fill="none" stroke="${ve.giua}" stroke-width="2.4" stroke-linecap="round"/>`
      : '') +
    khac(ve, 'M-22 -26 C-10 -30 4 -30 14 -26', 1.1) +
    [-15, -7, 1, 9].map((cx) => `<circle cx="${cx}" cy="-32" r="1.5" fill="${ve.net}"/>`).join('') +
    `<circle cx="31" cy="-56" r="1.2" fill="${ve.net}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${g}</g>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Chim tiên (chim Lạc trên trống đồng): mỏ dài, mào lông, cánh giương, đuôi lông thẳng. Vẽ quay mặt sang trái, `lat`
// thì quay sang phải.

function chim(ve: Ve, x: number, y: number, s: number, lat: boolean): string {
  const F = 'url(#g)';
  const g =
    // Cánh xa (sau thân): lưỡi cánh dài vút ra sau như chim Lạc trên mặt trống, thấp hơn cánh gần.
    `<path d="M0 -7 C6 -16 18 -24 40 -26 C32 -21 28 -18 26 -15 L36 -14 C26 -9 14 -7 8 -5Z" fill="${F}" opacity=".88"/>` +
    // Đuôi: ba lông thẳng xòe ra sau.
    `<path d="M14 -2 C28 -8 42 -6 54 0 C42 0 30 2 14 2Z" fill="${F}"/>` +
    `<path d="M14 0 C28 0 40 6 50 14 C38 10 26 6 13 4Z" fill="${F}"/>` +
    `<path d="M12 1 C22 6 30 14 36 24 C26 16 18 10 11 5Z" fill="${F}"/>` +
    // Thân thon, cổ dài, đầu tròn, mỏ dài nhọn, mào lông.
    `<path d="M-14 -6 C-6 -12 10 -9 18 -2 C10 4 -6 5 -14 -2Z" fill="${F}"/>` +
    `<path d="M-15 -7 C-18 -10 -19 -13 -20 -16 L-16 -17 C-15 -12 -12 -8 -9 -6 L-12 -1Z" fill="${F}"/>` +
    `<circle cx="-20.5" cy="-17" r="4.6" fill="${F}"/>` +
    `<path d="M-24.5 -18.4 L-46 -14.5 L-24.5 -15.2Z" fill="${F}"/>` +
    `<path d="M-19 -21 C-16 -29 -8 -31 -4 -27 C-8 -26 -12 -24 -16 -20Z M-17 -20 C-12 -25 -5 -25 -2 -21 C-6 -21 -10 -19 -14 -18Z" fill="${F}"/>` +
    // Cánh gần: lưỡi cánh dài giương chéo lên phía sau, chóp nhọn, hai khấc lông, nét lông khắc dọc cánh.
    `<path d="M-8 -7 C-6 -20 6 -34 32 -44 C26 -36 23 -31 22 -27 L32 -28 C26 -22 22 -19 20 -16 L28 -15 C18 -10 10 -8 5 -5Z" fill="${F}"/>` +
    khac(ve, 'M-4 -10 C2 -22 12 -31 26 -39 M0 -8 C6 -15 13 -20 22 -24', 1.1) +
    khac(ve, 'M-11 -3 C-4 -6 6 -6 14 -1', 1) +
    `<circle cx="-21.4" cy="-17.8" r="1.4" fill="${ve.net}"/><circle cx="-21" cy="-18.2" r=".5" fill="${ve.sang}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${lat ? -s : s} ${s})">${g}</g>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Dải viền (ảnh lặp 40×16; dọc thì xoay thành 16×40). Mép trong là y = 16 (dải trên), y = 0 với dải dưới đã lật.

const BV = 16;

/** Dải viền ngang: vòng tròn tiếp tuyến giữa hai đường khắc, như vành hoa văn trên mặt trống. */
function vienNgang(ve: Ve): string {
  const nen = `<rect x="0" y="0" width="40" height="${BV}" fill="url(#gb)"/>`;
  const vong = [10, 30]
    .map((cx) => `<circle cx="${cx}" cy="8" r="3.4" fill="none" stroke="${ve.net}" stroke-width="1.2"/><circle cx="${cx}" cy="8" r="1.1" fill="${ve.net}"/>`)
    .join('');
  return nen + khac(ve, 'M-2 2.6 L42 2.6 M-2 13.4 L42 13.4', 1) + vong + khac(ve, 'M-7.6 10.6 L7.6 5.4 M12.4 10.6 L27.6 5.4 M32.4 10.6 L47.6 5.4', 0.9);
}

// ---------------------------------------------------------------------------------------------------------------
// Các mảnh hình.

const svgBoc = (w: number, h: number, ve: Ve, noi: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}" preserveAspectRatio="none"><defs>${ve.defs}</defs><g filter="url(#f)">${noi}</g></svg>`;

/** Góc trên trái khung ngoài (100×100; dải viền dày BV theo mép trên và mép trái): mặt trời trống đồng. */
function gocTren(ve: Ve): string {
  return `<path d="M0 0 H100 V${BV} H${BV} V100 H0Z" fill="url(#gb)"/>` + matTroi(ve, 30, 30, 28);
}

/** Góc dưới trái (160×100): đôi hươu như vành hươu trên mặt trống (hươu cái đi sau) đứng trên dải viền dưới. */
function gocTrai(ve: Ve): string {
  const bc = (BV * 100) / 140; // dải viền ở mảnh này mỏng hơn vì mảnh cao 1,4 lần góc trên
  const day = 100 - bc;
  const dai = `<path d="M0 100 H160 V${f1(day)} H${f1(bc)} V0 H0Z" fill="url(#gb)"/>`;
  return dai + huou(ve, 46, day, 0.6, false) + huou(ve, 100, day, 0.72, true);
}

/** Góc dưới phải (160×100): chim tiên bay vào giữa màn hình, đuôi vắt về góc. */
function gocChim(ve: Ve): string {
  const bc = (BV * 100) / 140;
  const dai = `<path d="M160 100 H0 V${f1(100 - bc)} H${f1(160 - bc)} V0 H160Z" fill="url(#gb)"/>`;
  return dai + chim(ve, 78, 54, 1, false);
}

/** Góc bảng (40×40): thanh nẹp chữ L theo hai mép và một nút tròn khắc vòng ở góc. */
function gocBang(ve: Ve): string {
  return (
    `<path d="M2 2 H38 V8 H8 V38 H2Z" fill="url(#gb)"/>` +
    `<circle cx="9" cy="9" r="7.5" fill="url(#g)"/>` +
    khac(ve, 'M9 3.6 A5.4 5.4 0 1 1 8.9 3.6', 1) +
    `<circle cx="9" cy="9" r="1.8" fill="${ve.net}"/>`
  );
}

const xoay = (w: number, h: number, noi: string, kieu: 'lat' | 'doc' | 'nguoc') =>
  kieu === 'lat'
    ? `<g transform="translate(${w} 0) scale(-1 1)">${noi}</g>`
    : kieu === 'doc'
      ? `<g transform="translate(0 ${h}) scale(1 -1)">${noi}</g>`
      : `<g transform="translate(${w} ${h}) scale(-1 -1)">${noi}</g>`;

/** Huy hiệu đầu bảng (240×56): mặt trời trống đồng ở giữa, hai chim Lạc hai bên bay chầu vào, như trên mặt trống. */
function huy(ve: Ve): string {
  return chim(ve, 58, 38, 0.66, true) + chim(ve, 182, 38, 0.66, false) + matTroi(ve, 120, 28, 22);
}

/** SVG trọn vẹn của một mảnh. */
export function svgManh(m: Manh): string {
  const ve = VE;
  switch (m) {
    case 'tt':
      return svgBoc(100, 100, ve, gocTren(ve));
    case 'tp':
      return svgBoc(100, 100, ve, xoay(100, 100, gocTren(ve), 'lat'));
    case 'dt':
      return svgBoc(160, 100, ve, gocTrai(ve));
    case 'nt':
      return svgBoc(100, 100, ve, xoay(100, 100, gocTren(ve), 'doc'));
    case 'np':
      return svgBoc(100, 100, ve, xoay(100, 100, gocTren(ve), 'nguoc'));
    case 'dp':
      return svgBoc(160, 100, ve, gocChim(ve));
    case 'vt':
      return svgBoc(40, BV, ve, vienNgang(ve));
    case 'vd':
      return svgBoc(40, BV, ve, xoay(40, BV, vienNgang(ve), 'doc'));
    case 'vl':
    case 'vr': {
      // Dải dọc: xoay dải ngang 90°, mép trong quay vào giữa màn hình.
      const noi = `<g transform="translate(${BV} 0) rotate(90)">${vienNgang(ve)}</g>`;
      return svgBoc(BV, 40, ve, m === 'vl' ? noi : xoay(BV, 40, noi, 'lat'));
    }
    case 'bt1':
      return svgBoc(40, 40, ve, gocBang(ve));
    case 'bt2':
      return svgBoc(40, 40, ve, xoay(40, 40, gocBang(ve), 'lat'));
    case 'bt3':
      return svgBoc(40, 40, ve, xoay(40, 40, gocBang(ve), 'doc'));
    case 'bt4':
      return svgBoc(40, 40, ve, xoay(40, 40, gocBang(ve), 'nguoc'));
    case 'huy':
      return svgBoc(240, 56, ve, huy(ve));
  }
}

const urls = new Map<Manh, string>();

/** Ảnh data URI của một mảnh, dựng một lần. */
export function urlManh(m: Manh): string {
  let u = urls.get(m);
  if (!u) {
    u = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgManh(m))}`;
    urls.set(m, u);
  }
  return u;
}

/**
 * Bật (hay tắt) khung: ghi `data-khung` lên thẻ gốc, gán ảnh từng mảnh vào biến CSS `--kd-<mảnh>`, chèn lớp khung
 * ngoài (không nhận chạm) vào đầu `hud` để nằm dưới mọi nút. Tắt thì gỡ hết, giao diện trơn như cũ.
 */
export function apKhung(hud: HTMLElement, bat: boolean): void {
  const goc = document.documentElement;
  hud.querySelector(':scope > .khung-ngoai')?.remove();
  if (!bat) {
    delete goc.dataset.khung;
    for (const m of MANH) goc.style.removeProperty(`--kd-${m}`);
    return;
  }
  goc.dataset.khung = 'dong';
  for (const m of MANH) goc.style.setProperty(`--kd-${m}`, `url("${urlManh(m)}")`);
  const el = document.createElement('div');
  el.className = 'khung-ngoai';
  el.setAttribute('aria-hidden', 'true');
  hud.prepend(el);
}
