// Khung giao diện Rồng Tiên (ĐỀ XUẤT, chờ chủ dự án chọn một trong ba; docs/thiet-ke.md mục Khung giao diện ở kinh
// đô): rồng (Lạc Long Quân) và chim tiên (Âu Cơ) bọc khung ngoài màn hình và khung các bảng. Ba khung:
//   - `dong`: đồng thau đúc nổi như bộ nút đồng (`nutNoi.ts`), rồng giao long và chim Lạc như trên trống đồng;
//   - `son`: sơn mài son thếp vàng, rồng vàng, chim tiên vàng đuôi dài, mây vàng cuộn;
//   - `ngoc`: núi và biển, rồng xanh ngọc trên sóng (Lạc Long Quân về biển), chim tiên trắng trên núi (Âu Cơ lên núi).
// Mỗi mảnh hình là một SVG trọn vẹn (màu, bộ lọc nổi khối) dựng một lần thành ảnh data URI, như `nutNoi.ts`: trình
// duyệt vẽ bộ lọc một lần rồi dùng lại như ảnh thường. CSS ở cuối `style.css` (khối KHUNG RỒNG TIÊN) đọc các ảnh qua
// biến `--krt-<mảnh>` mà `apKhung` gán lên thẻ gốc. Không bật khung thì game y như cũ.

export const KHUNG_RT = ['dong', 'son', 'ngoc'] as const;
export type KhungRT = (typeof KHUNG_RT)[number];

/** Đọc tên khung (tham số `?khung=` hay `__debug.khung`); sai thì `null` (không khung). */
export function docKhungRT(v: string | null | undefined): KhungRT | null {
  return (KHUNG_RT as readonly string[]).includes(v ?? '') ? (v as KhungRT) : null;
}

/**
 * Các mảnh hình của một khung:
 * - khung ngoài màn hình: góc trên trái `tt`, góc trên phải `tp` (vuông), góc dưới trái `dt` có rồng, góc dưới phải `dp`
 *   có chim tiên (rộng 1,6 lần cao), dải viền trên `vt`, dưới `vd`, trái `vl`, phải `vr` (ảnh lặp); bảng phủ kín màn (bản
 *   đồ phó bản) không có chỗ cho rồng, chim nên hai góc dưới dùng nút góc như góc trên: `nt`, `np`;
 * - khung bảng: bốn góc `bt1` (trên trái), `bt2` (trên phải), `bt3` (dưới trái), `bt4` (dưới phải), huy hiệu đầu bảng
 *   `huy` (rồng và chim tiên chầu mặt trời trống đồng).
 */
export const MANH = ['tt', 'tp', 'dt', 'dp', 'nt', 'np', 'vt', 'vd', 'vl', 'vr', 'bt1', 'bt2', 'bt3', 'bt4', 'huy'] as const;
export type Manh = (typeof MANH)[number];

// ---------------------------------------------------------------------------------------------------------------
// Hình học: đường cong Bézier bậc ba, lấy mẫu theo chiều dài để dựng thân rồng thon đều.

type P = [number, number];
type Bez = [P, P, P, P];

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

function diem([a, b, c, d]: Bez, t: number): P {
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
}

/** Lấy mẫu cả chuỗi đường cong, cứ `buoc` đơn vị một điểm, kèm hướng tiếp tuyến (đã chuẩn hóa). */
function layMau(bs: Bez[], buoc: number): { p: P; t: P }[] {
  const day: P[] = [];
  for (const b of bs) for (let i = day.length ? 1 : 0; i <= 60; i++) day.push(diem(b, i / 60));
  const ra: { p: P; t: P }[] = [];
  let con = 0;
  for (let i = 0; i < day.length; i++) {
    const [x, y] = day[i];
    if (i > 0) con += Math.hypot(x - day[i - 1][0], y - day[i - 1][1]);
    if (i === 0 || con >= buoc || i === day.length - 1) {
      const a = day[Math.max(0, i - 1)];
      const b = day[Math.min(day.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      ra.push({ p: [x, y], t: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] });
      con = 0;
    }
  }
  return ra;
}

// ---------------------------------------------------------------------------------------------------------------
// Màu và bộ lọc từng khung.

interface Ve {
  /** `<defs>`: dải màu `g` (thân rồng), `g2` (thân chim), `gb` (dải viền), bộ lọc `f` (nổi khối, viền, bóng). */
  defs: string;
  /** Nét khắc, nét chi tiết trên mình rồng, chim. */
  net: string;
  /** Vệt sáng dưới nét khắc (đồng); khung khác dùng nhạt. */
  sang: string;
  /** Màu điểm nhấn: vạch trên dải viền, mắt, ngọc. */
  nhan: string;
  /** Màu giữa của thân rồng, cho nét vẽ chân (nét thẳng không tô được bằng dải màu). */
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

const VE: Record<KhungRT, Ve> = {
  // Đồng thau trống Ngọc Lũ: cùng dải màu, cùng bộ lọc với bộ nút đồng.
  dong: {
    defs:
      doc('g', [[0, '#fbe6a6'], [0.45, '#d9a84a'], [1, '#8a5a14']]) +
      doc('g2', [[0, '#fbe6a6'], [0.45, '#d9a84a'], [1, '#8a5a14']]) +
      doc('gb', [[0, '#f3d58c'], [0.5, '#c8963a'], [1, '#7a5420']], 0, 1) +
      locNoi('f', '#fff2c4', '#4a2c08', 1.4, 0.55, 1.1),
    net: '#5a3b14',
    sang: '#fff0b8',
    nhan: '#5a3b14',
    giua: '#c8963a',
  },
  // Sơn mài: thếp vàng trên nền son, viền đen sơn.
  son: {
    defs:
      doc('g', [[0, '#fff3c8'], [0.5, '#e8b954'], [1, '#a36d16']]) +
      doc('g2', [[0, '#fff3c8'], [0.5, '#e8b954'], [1, '#a36d16']]) +
      doc('gb', [[0, '#c9382a'], [0.55, '#8c2318'], [1, '#5a120a']], 0, 1) +
      locNoi('f', '#fff6dc', '#2a1208', 1.3, 0.5, 1),
    net: '#7a1c10',
    sang: '#fff6d8',
    nhan: '#e8b954',
    giua: '#e0ad49',
  },
  // Núi và biển: rồng xanh ngọc, chim tiên trắng ngà, dải viền xanh ngọc nét trắng.
  ngoc: {
    defs:
      doc('g', [[0, '#9fe3c8'], [0.45, '#3aa384'], [1, '#14594a']]) +
      doc('g2', [[0, '#ffffff'], [0.55, '#f3efe2'], [1, '#c8d6cb']]) +
      doc('gb', [[0, '#2d9476'], [0.55, '#1f7a63'], [1, '#124c3e']], 0, 1) +
      locNoi('f', '#ffffff', '#0d3d31', 1.3, 0.45, 0.9),
    net: '#0f4a3c',
    sang: '#ffffff',
    nhan: '#ffffff',
    giua: '#3aa384',
  },
};

// ---------------------------------------------------------------------------------------------------------------
// Hoa văn dùng chung.

/** Nét khắc chìm (đồng): vệt sáng lệch xuống phải rồi nét sẫm đè lên, như `khac` của `nutNoi.ts`. */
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

/** Một cụm mây cuộn (sơn mài, núi biển), gốc ở chân trái, rộng chừng 40 đơn vị trước khi phóng `s`. */
function may(ve: Ve, x: number, y: number, s: number, fill = 'url(#g)'): string {
  const d =
    'M0 0 C-3 -8 6 -13 11 -7 C12 -15 25 -16 28 -8 C33 -12 42 -7 39 0 C42 4 37 8 32 6 C29 10 21 10 18 6 C13 9 5 8 4 4 C1 5 -1 3 0 0Z';
  const xoan = 'M9 -2 C7 -6 12 -8 14 -5 C15 -3 13 -1 11 -2 M24 -4 C23 -9 29 -10 31 -6 C32 -4 30 -2 28 -3 M18 3 C18 0 22 0 22 2';
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><path d="${d}" fill="${fill}"/>${khac(ve, xoan, 1.4)}</g>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Rồng: thân thon dựng từ đường giữa (đuôi ở đầu chuỗi, cổ ở cuối chuỗi), vây lưng, hai chân ba móng, đầu có sừng,
// bờm, râu. Thân to `w`; đầu quay theo hướng cuối đường cộng thêm `ngoc` độ (âm là ngẩng lên).

interface RongOpts {
  w: number;
  ngang: number;
  /** Ngọc rồng giỡn trước mõm (sơn mài). */
  ngoc?: boolean;
  /** Bỏ hai chân (rồng nhỏ trên huy hiệu). */
  khongChan?: boolean;
}

function rong(ve: Ve, bs: Bez[], o: RongOpts): string {
  const { w } = o;
  const mau = layMau(bs, w * 0.35);
  const n = mau.length;
  // Bề dày theo chỗ: đuôi thon nhọn, thân đầy, cổ thót nhẹ.
  const be = (i: number) => {
    const u = i / (n - 1);
    const duoi = Math.sin((Math.PI / 2) * Math.min(1, u / 0.55));
    return w * (0.12 + 0.88 * duoi) * (u > 0.88 ? 1 - (u - 0.88) * 1.4 : 1);
  };
  const trai: string[] = [];
  const phai: string[] = [];
  mau.forEach(({ p, t }, i) => {
    const h = be(i) / 2;
    // Pháp tuyến bên lưng (bên trái theo chiều từ đuôi tới cổ; y hướng xuống nên là (t.y, −t.x)).
    trai.push(`${f1(p[0] + t[1] * h)},${f1(p[1] - t[0] * h)}`);
    phai.push(`${f1(p[0] - t[1] * h)},${f1(p[1] + t[0] * h)}`);
  });
  const than = `<polygon points="${trai.join(' ')} ${phai.reverse().join(' ')}" fill="url(#g)" stroke-linejoin="round"/>`;
  // Vây lưng: răng cưa vuốt về phía đuôi.
  let vay = '';
  for (let i = 2; i < n - 3; i += 2) {
    const { p, t } = mau[i];
    const h = be(i) / 2;
    const nx = t[1];
    const ny = -t[0];
    const a: P = [p[0] + nx * h - t[0] * w * 0.18, p[1] + ny * h - t[1] * w * 0.18];
    const b: P = [p[0] + nx * h + t[0] * w * 0.22, p[1] + ny * h + t[1] * w * 0.22];
    const c: P = [p[0] + nx * (h + w * 0.42) - t[0] * w * 0.34, p[1] + ny * (h + w * 0.42) - t[1] * w * 0.34];
    vay += `<polygon points="${f1(a[0])},${f1(a[1])} ${f1(b[0])},${f1(b[1])} ${f1(c[0])},${f1(c[1])}" fill="url(#g)"/>`;
  }
  // Chân: hai chân bên bụng, mỗi chân ba móng.
  let chan = '';
  if (!o.khongChan)
    for (const u of [0.42, 0.74]) {
      const i = Math.round(u * (n - 1));
      const { p, t } = mau[i];
      const h = be(i) / 2;
      const nx = -t[1];
      const ny = t[0];
      const goc: P = [p[0] + nx * h * 0.6, p[1] + ny * h * 0.6];
      const goi: P = [goc[0] + nx * w * 0.55 - t[0] * w * 0.25, goc[1] + ny * w * 0.55 - t[1] * w * 0.25];
      const ban: P = [goi[0] + t[0] * w * 0.35 + nx * w * 0.25, goi[1] + t[1] * w * 0.35 + ny * w * 0.25];
      chan += `<path d="M${f1(goc[0])} ${f1(goc[1])} L${f1(goi[0])} ${f1(goi[1])} L${f1(ban[0])} ${f1(ban[1])}" fill="none" stroke="${ve.giua}" stroke-width="${f1(w * 0.26)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      // Ba móng xòe quanh hướng chéo xuống phía trước.
      const g0 = Math.atan2(t[1] + ny, t[0] + nx);
      for (const k of [-0.6, 0, 0.6]) {
        const mx = ban[0] + Math.cos(g0 + k) * w * 0.28;
        const my = ban[1] + Math.sin(g0 + k) * w * 0.28;
        chan += `<line x1="${f1(ban[0])}" y1="${f1(ban[1])}" x2="${f1(mx)}" y2="${f1(my)}" stroke="${ve.giua}" stroke-width="${f1(w * 0.12)}" stroke-linecap="round"/>`;
      }
    }
  // Vảy: hàng chấm khắc dọc sống lưng và dọc bụng.
  const sat = mau.slice(1, -2);
  const vay2 = sat
    .map(({ p, t }, j) => {
      const h = be(j + 1) / 2;
      const r = Math.max(0.5, h * 0.22);
      return `<circle cx="${f1(p[0] + t[1] * h * 0.25)}" cy="${f1(p[1] - t[0] * h * 0.25)}" r="${f1(r)}" fill="${ve.net}" opacity=".75"/>`;
    })
    .join('');
  const bung = khac(ve, `M${sat.map(({ p, t }, j) => `${f1(p[0] - t[1] * be(j + 1) * 0.3)} ${f1(p[1] + t[0] * be(j + 1) * 0.3)}`).join(' L')}`, Math.max(0.6, w * 0.07));
  // Đầu: đặt ở cổ, quay theo hướng cuối thân.
  const cuoi = mau[n - 1];
  const goc = (Math.atan2(cuoi.t[1], cuoi.t[0]) * 180) / Math.PI + o.ngang;
  const k = w / 12;
  const dau =
    `<g transform="translate(${f1(cuoi.p[0])} ${f1(cuoi.p[1])}) rotate(${f1(goc)}) scale(${f1(k)})">` +
    // Bờm lửa sau gáy, sừng.
    `<path d="M2 -6 C-4 -16 2 -24 9 -21 C5 -18 6 -14 10 -11 Z M-3 -3 C-12 -9 -10 -19 -3 -18 C-5 -14 -3 -10 1 -7 Z M-4 2 C-14 2 -16 -6 -10 -8 C-10 -5 -7 -2 -2 -1 Z" fill="url(#g)"/>` +
    `<path d="M11 -9 C12 -18 19 -22 25 -20 C20 -18 17 -14 16 -8 Z" fill="url(#g)"/>` +
    // Sọ, mõm trên cong lên, hàm dưới há.
    `<path d="M-3 -6 C4 -11 12 -11 18 -9 C23 -8 27 -8 32 -7.5 C37 -7.5 39 -4 35.5 -2.5 L24 -1.5 L33 3 C30 7.5 22 8.5 14 7.5 C8 8.5 1 8 -3 6 Z" fill="url(#g)"/>` +
    khac(ve, 'M24 -1.5 L33 3 M20 -6.5 C24 -6 28 -6 31 -5.5', 1.1) +
    // Râu xoắn trước mõm, râu cằm.
    khac(ve, 'M34 -6 C42 -12 47 -5 42 -2 C40 -1 39 -3 41 -4', 1.2) +
    khac(ve, 'M18 7.5 C18 14 12 16 9 12', 1.2) +
    // Mắt.
    `<ellipse cx="14.5" cy="-4.8" rx="2.8" ry="2.1" fill="${ve.net}"/><circle cx="15.3" cy="-5.4" r=".8" fill="${ve.sang}"/>` +
    (o.ngoc ? `<circle cx="47" cy="2" r="5" fill="url(#g)"/>${khac(ve, 'M44.5 1 C45 -1 48 -1.5 49 .5', 1)}` : '') +
    `</g>`;
  return `<g>${chan}${vay}${than}${vay2}${bung}${dau}</g>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Chim tiên (chim Lạc trên trống đồng): mỏ dài, mào lông, cánh giương, đuôi dài. Vẽ quay mặt sang trái, `lat` thì
// quay sang phải. `kieu`: 'lac' đuôi lông thẳng như trên trống, 'phuong' ba lông đuôi dài cuộn (sơn mài), 'hac'
// chân dài thả sau (chim trắng núi biển).

function chim(ve: Ve, x: number, y: number, s: number, lat: boolean, kieu: 'lac' | 'phuong' | 'hac'): string {
  const F = 'url(#g2)';
  const duoi =
    kieu === 'phuong'
      ? `<path d="M14 -2 C32 -10 52 -6 62 6 C66 12 60 17 56 13 C54 11 57 9 58 10 C50 2 34 0 14 2Z" fill="${F}"/>` +
        `<path d="M14 0 C30 2 44 12 50 24 C52 30 46 32 44 28 C43 26 46 25 47 26 C40 16 28 8 13 4Z" fill="${F}"/>` +
        `<path d="M12 1 C22 8 28 20 28 32 C27 38 21 37 21 33 C21 31 24 31 24 32 C22 22 18 12 11 5Z" fill="${F}"/>` +
        `<circle cx="58" cy="9" r="2.4" fill="${ve.net}"/><circle cx="45" cy="27" r="2.2" fill="${ve.net}"/><circle cx="22" cy="33" r="2" fill="${ve.net}"/>`
      : `<path d="M14 -2 C28 -8 42 -6 54 0 C42 0 30 2 14 2Z" fill="${F}"/>` +
        `<path d="M14 0 C28 0 40 6 50 14 C38 10 26 6 13 4Z" fill="${F}"/>` +
        `<path d="M12 1 C22 6 30 14 36 24 C26 16 18 10 11 5Z" fill="${F}"/>`;
  const chan = kieu === 'hac' ? khac(ve, 'M4 4 L18 16 L21 15 M2 5 L14 19 L17 19', 1.4) : '';
  const g =
    // Cánh xa (sau thân): nhỏ, giương lên phía sau, mép lông răng cưa.
    `<path d="M0 -8 C0 -22 10 -32 24 -35 L21 -29 L30 -30 L25 -24 L33 -22 L27 -18 L33 -15 C24 -11 14 -9 8 -6Z" fill="${F}" opacity=".88"/>` +
    duoi +
    chan +
    // Thân thon, cổ dài, đầu tròn, mỏ dài nhọn, mào lông.
    `<path d="M-14 -6 C-6 -12 10 -9 18 -2 C10 4 -6 5 -14 -2Z" fill="${F}"/>` +
    `<path d="M-15 -7 C-18 -10 -19 -13 -20 -16 L-16 -17 C-15 -12 -12 -8 -9 -6 L-12 -1Z" fill="${F}"/>` +
    `<circle cx="-20.5" cy="-17" r="4.6" fill="${F}"/>` +
    `<path d="M-24.5 -18.4 L-46 -14.5 L-24.5 -15.2Z" fill="${F}"/>` +
    `<path d="M-19 -21 C-16 -29 -8 -31 -4 -27 C-8 -26 -12 -24 -16 -20Z M-17 -20 C-12 -25 -5 -25 -2 -21 C-6 -21 -10 -19 -14 -18Z" fill="${F}"/>` +
    // Cánh gần: giương cao, ba tầng lông, mép răng cưa.
    `<path d="M-9 -7 C-13 -22 -5 -36 10 -43 L8 -35 L18 -39 L14 -31 L24 -33 L18 -25 L27 -25 L20 -19 L26 -17 C18 -12 10 -9 6 -5Z" fill="${F}"/>` +
    khac(ve, 'M-6 -10 C-6 -22 0 -31 9 -38 M-1 -9 C3 -18 10 -25 18 -30 M3 -7 C9 -12 15 -16 22 -20', 1.1) +
    khac(ve, 'M-11 -3 C-4 -6 6 -6 14 -1', 1) +
    `<circle cx="-21.4" cy="-17.8" r="1.4" fill="${ve.net}"/><circle cx="-21" cy="-18.2" r=".5" fill="${ve.sang}"/>`;
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${lat ? -s : s} ${s})">${g}</g>`;
}

// ---------------------------------------------------------------------------------------------------------------
// Dải viền (ảnh lặp 40×16; dọc thì xoay thành 16×40). Mép trong là y = 16 (dải trên), y = 0 với dải dưới đã lật.

const BV = 16;

function vienNgang(id: KhungRT, ve: Ve, duoi: boolean): string {
  const nen = `<rect x="0" y="0" width="40" height="${BV}" fill="url(#gb)"/>`;
  if (id === 'dong') {
    // Vòng tròn tiếp tuyến giữa hai đường khắc.
    const vong = [10, 30]
      .map((cx) => `<circle cx="${cx}" cy="8" r="3.4" fill="none" stroke="${ve.net}" stroke-width="1.2"/><circle cx="${cx}" cy="8" r="1.1" fill="${ve.net}"/>`)
      .join('');
    return nen + khac(ve, 'M-2 2.6 L42 2.6 M-2 13.4 L42 13.4', 1) + vong + khac(ve, 'M-7.6 10.6 L7.6 5.4 M12.4 10.6 L27.6 5.4 M32.4 10.6 L47.6 5.4', 0.9);
  }
  if (id === 'son') {
    // Hai chỉ vàng, dây sóng vàng có chấm ở giữa.
    return (
      nen +
      `<path d="M-1 2.2 L41 2.2 M-1 13.8 L41 13.8" stroke="${ve.nhan}" stroke-width="1.2"/>` +
      `<path d="M0 8 C5 4 15 4 20 8 C25 12 35 12 40 8" fill="none" stroke="${ve.nhan}" stroke-width="1.3"/>` +
      `<circle cx="10" cy="5.6" r="1.1" fill="${ve.nhan}"/><circle cx="30" cy="10.4" r="1.1" fill="${ve.nhan}"/>`
    );
  }
  // Núi biển: dải dưới là sóng cuộn, dải trên là mây.
  if (duoi)
    return (
      nen +
      `<path d="M-1 14.6 L41 14.6" stroke="${ve.nhan}" stroke-width=".9" opacity=".8"/>` +
      [0, 20]
        .map((x) => `<path d="M${x} 13 C${x + 3} 6 ${x + 11} 3 ${x + 16} 7 C${x + 19} 10 ${x + 15} 13 ${x + 12} 11 C${x + 10} 9.5 ${x + 12} 8 ${x + 14} 9" fill="none" stroke="${ve.nhan}" stroke-width="1.3" stroke-linecap="round"/>`)
        .join('')
    );
  return (
    nen +
    `<path d="M-1 1.4 L41 1.4" stroke="${ve.nhan}" stroke-width=".9" opacity=".8"/>` +
    [0, 20]
      .map((x) => `<path d="M${x + 2} 10 C${x + 2} 6 ${x + 8} 5 ${x + 9} 8 C${x + 10} 4 ${x + 17} 4 ${x + 17} 9 C${x + 17} 12 ${x + 13} 12 ${x + 13} 10" fill="none" stroke="${ve.nhan}" stroke-width="1.2" stroke-linecap="round"/>`)
      .join('')
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Các mảnh hình.

const svgBoc = (w: number, h: number, ve: Ve, noi: string, loc = true) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}" preserveAspectRatio="none"><defs>${ve.defs}</defs>${loc ? `<g filter="url(#f)">${noi}</g>` : noi}</svg>`;

/** Một ngọn sóng trắng cuộn sang phải (núi biển), chân ở `y`, rộng `w`, cao `h`; lòng sóng có nét xoắn. */
function songCuon(ve: Ve, x: number, y: number, w: number, h: number): string {
  const X = (u: number) => f1(x + u * w);
  const Y = (v: number) => f1(y - v * h);
  return (
    `<path d="M${X(0)} ${Y(0)} C${X(0.06)} ${Y(0.62)} ${X(0.42)} ${Y(1.02)} ${X(0.74)} ${Y(0.9)} C${X(1)} ${Y(0.8)} ${X(1.02)} ${Y(0.42)} ${X(0.82)} ${Y(0.4)} C${X(0.7)} ${Y(0.4)} ${X(0.7)} ${Y(0.58)} ${X(0.8)} ${Y(0.58)} C${X(0.7)} ${Y(0.7)} ${X(0.52)} ${Y(0.6)} ${X(0.56)} ${Y(0.36)} C${X(0.6)} ${Y(0.16)} ${X(0.82)} ${Y(0.06)} ${X(1.08)} ${Y(0)}Z" fill="url(#g2)"/>` +
    `<path d="M${X(0.16)} ${Y(0.36)} C${X(0.26)} ${Y(0.66)} ${X(0.5)} ${Y(0.8)} ${X(0.7)} ${Y(0.76)}" fill="none" stroke="${ve.giua}" stroke-width="1.2" stroke-linecap="round"/>`
  );
}

/** Góc trên trái khung ngoài (100×100; dải viền dày BV theo mép trên và mép trái). */
function gocTren(id: KhungRT, ve: Ve): string {
  const dai = `<path d="M0 0 H100 V${BV} H${BV} V100 H0Z" fill="url(#gb)"/>`;
  if (id === 'dong') return dai + matTroi(ve, 30, 30, 28);
  if (id === 'son') return dai + may(ve, 10, 32, 0.9) + `<circle cx="10" cy="10" r="7" fill="url(#g)"/>` + khac(ve, 'M10 5 A5 5 0 1 1 9.9 5', 1);
  return dai + may(ve, 6, 30, 0.8, 'url(#g2)') + may(ve, 30, 20, 0.5, 'url(#g2)');
}

/** Góc dưới trái (160×100): rồng nằm trên dải viền dưới, đuôi xoắn ở góc, ngẩng đầu nhìn vào giữa màn hình. */
function gocRong(id: KhungRT, ve: Ve): string {
  const bc = (BV * 100) / 140; // dải viền ở mảnh này mỏng hơn vì mảnh cao 1,4 lần góc trên
  const dai = `<path d="M0 100 H160 V${f1(100 - bc)} H${f1(bc)} V0 H0Z" fill="url(#gb)"/>`;
  const bs: Bez[] = [
    [[24, 74], [12, 60], [34, 50], [40, 66]],
    [[40, 66], [46, 82], [62, 82], [74, 64]],
    [[74, 64], [86, 46], [102, 48], [110, 62]],
    [[110, 62], [116, 72], [128, 70], [134, 56]],
  ];
  const r = rong(ve, bs, { w: id === 'dong' ? 12 : 11, ngang: -18, ngoc: id === 'son' });
  if (id === 'son') return dai + may(ve, 92, 30, 0.75) + r + may(ve, 44, 92, 0.6);
  if (id === 'ngoc') {
    // Sóng trùm lên khúc thân sát dải viền: rồng như trồi lên từ biển.
    const song = [4, 36, 68, 100].map((x, i) => songCuon(ve, x, 100 - bc + 0.5, i % 2 ? 26 : 30, i % 2 ? 17 : 22)).join('');
    return dai + r + song;
  }
  return dai + r;
}

/** Góc dưới phải (160×100): chim tiên bay vào giữa màn hình, đuôi dài vắt về góc. */
function gocChim(id: KhungRT, ve: Ve): string {
  const bc = (BV * 100) / 140;
  const dai = `<path d="M160 100 H0 V${f1(100 - bc)} H${f1(160 - bc)} V0 H160Z" fill="url(#gb)"/>`;
  if (id === 'ngoc') {
    // Ba ngọn núi ở góc, chim tiên trắng bay trên đỉnh.
    const nui =
      `<path d="M58 ${f1(100 - bc)} L90 52 L104 68 L122 38 L154 ${f1(100 - bc)}Z" fill="url(#g)"/>` +
      khac(ve, 'M90 52 L84 70 M122 38 L114 60 L120 76 M104 68 L100 80', 1.2) +
      `<path d="M122 38 L115 50 L122 47 L128 52Z M90 52 L86 60 L91 58 L95 62Z" fill="url(#g2)"/>`;
    return dai + nui + may(ve, 60, 46, 0.55, 'url(#g2)') + chim(ve, 82, 34, 1, false, 'hac');
  }
  return dai + (id === 'son' ? may(ve, 104, 26, 0.7) : '') + chim(ve, 78, 54, 1, false, id === 'son' ? 'phuong' : 'lac');
}

/** Góc bảng (40×40): thanh nẹp chữ L theo hai mép và một nút hoa văn ở góc. */
function gocBang(id: KhungRT, ve: Ve): string {
  const nep = `<path d="M2 2 H38 V8 H8 V38 H2Z" fill="url(#gb)"/>`;
  if (id === 'dong')
    return nep + `<circle cx="9" cy="9" r="7.5" fill="url(#g)"/>` + khac(ve, 'M9 3.6 A5.4 5.4 0 1 1 8.9 3.6', 1) + `<circle cx="9" cy="9" r="1.8" fill="${ve.net}"/>`;
  if (id === 'son') return nep + `<path d="M5 18 C2 10 8 4 15 6 C12 2 22 0 24 6 C28 5 30 9 27 12" fill="none" stroke="${ve.nhan}" stroke-width="2.4" stroke-linecap="round"/>` + `<circle cx="7" cy="7" r="5" fill="url(#g)"/>`;
  return nep + `<path d="M4 20 C2 12 8 5 15 7 C14 3 22 2 23 7 C27 6 29 10 26 12" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>` + `<circle cx="7" cy="7" r="5" fill="url(#g2)"/>`;
}

const xoay = (w: number, h: number, noi: string, kieu: 'lat' | 'doc' | 'nguoc') =>
  kieu === 'lat'
    ? `<g transform="translate(${w} 0) scale(-1 1)">${noi}</g>`
    : kieu === 'doc'
      ? `<g transform="translate(0 ${h}) scale(1 -1)">${noi}</g>`
      : `<g transform="translate(${w} ${h}) scale(-1 -1)">${noi}</g>`;

/** Huy hiệu đầu bảng (240×56): mặt trời trống đồng ở giữa, rồng bên trái, chim tiên bên phải, cùng chầu vào giữa. */
function huy(id: KhungRT, ve: Ve): string {
  const bs: Bez[] = [
    [[6, 40], [16, 26], [28, 50], [42, 38]],
    [[42, 38], [50, 31], [56, 29], [64, 30]],
  ];
  const r = rong(ve, bs, { w: 8, ngang: -8, khongChan: true });
  const nen = id === 'son' ? may(ve, 30, 50, 0.55) + may(ve, 170, 50, 0.55) : id === 'ngoc' ? may(ve, 28, 52, 0.5, 'url(#g2)') + may(ve, 176, 52, 0.5, 'url(#g2)') : '';
  return nen + r + chim(ve, 182, 38, 0.66, false, id === 'son' ? 'phuong' : id === 'ngoc' ? 'hac' : 'lac') + matTroi(ve, 120, 28, 22);
}

/** SVG trọn vẹn của một mảnh. */
export function svgManh(id: KhungRT, m: Manh): string {
  const ve = VE[id];
  switch (m) {
    case 'tt':
      return svgBoc(100, 100, ve, gocTren(id, ve));
    case 'tp':
      return svgBoc(100, 100, ve, xoay(100, 100, gocTren(id, ve), 'lat'));
    case 'dt':
      return svgBoc(160, 100, ve, gocRong(id, ve));
    case 'nt':
      return svgBoc(100, 100, ve, xoay(100, 100, gocTren(id, ve), 'doc'));
    case 'np':
      return svgBoc(100, 100, ve, xoay(100, 100, gocTren(id, ve), 'nguoc'));
    case 'dp':
      return svgBoc(160, 100, ve, gocChim(id, ve));
    case 'vt':
      return svgBoc(40, BV, ve, vienNgang(id, ve, false));
    case 'vd':
      return svgBoc(40, BV, ve, id === 'ngoc' ? vienNgang(id, ve, true) : xoay(40, BV, vienNgang(id, ve, false), 'doc'));
    case 'vl':
    case 'vr': {
      // Dải dọc: xoay dải ngang 90°, mép trong quay vào giữa màn hình. Núi biển: dải trơn có chỉ trắng, chấm.
      const ngang =
        id === 'ngoc'
          ? `<rect x="0" y="0" width="40" height="${BV}" fill="url(#gb)"/><path d="M-1 3.5 L41 3.5" stroke="${ve.nhan}" stroke-width="1"/><circle cx="10" cy="9.5" r="1.3" fill="${ve.nhan}" opacity=".85"/><circle cx="30" cy="9.5" r="1.3" fill="${ve.nhan}" opacity=".85"/>`
          : vienNgang(id, ve, false);
      const noi = `<g transform="translate(${BV} 0) rotate(90)">${ngang}</g>`;
      return svgBoc(BV, 40, ve, m === 'vl' ? noi : xoay(BV, 40, noi, 'lat'));
    }
    case 'bt1':
      return svgBoc(40, 40, ve, gocBang(id, ve));
    case 'bt2':
      return svgBoc(40, 40, ve, xoay(40, 40, gocBang(id, ve), 'lat'));
    case 'bt3':
      return svgBoc(40, 40, ve, xoay(40, 40, gocBang(id, ve), 'doc'));
    case 'bt4':
      return svgBoc(40, 40, ve, xoay(40, 40, gocBang(id, ve), 'nguoc'));
    case 'huy':
      return svgBoc(240, 56, ve, huy(id, ve));
  }
}

const urls = new Map<string, string>();

/** Ảnh data URI của một mảnh, dựng một lần. */
export function urlManh(id: KhungRT, m: Manh): string {
  const k = `${id}:${m}`;
  let u = urls.get(k);
  if (!u) {
    u = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgManh(id, m))}`;
    urls.set(k, u);
  }
  return u;
}

/**
 * Bật khung `id` (hay tắt khi `null`): ghi `data-khung` lên thẻ gốc, gán ảnh từng mảnh vào biến CSS `--krt-<mảnh>`,
 * chèn lớp khung ngoài (không nhận chạm) vào đầu `hud` để nằm dưới mọi nút.
 */
export function apKhung(hud: HTMLElement, id: KhungRT | null): void {
  const goc = document.documentElement;
  hud.querySelector(':scope > .khung-ngoai')?.remove();
  if (!id) {
    delete goc.dataset.khung;
    for (const m of MANH) goc.style.removeProperty(`--krt-${m}`);
    return;
  }
  goc.dataset.khung = id;
  for (const m of MANH) goc.style.setProperty(`--krt-${m}`, `url("${urlManh(id, m)}")`);
  const el = document.createElement('div');
  el.className = 'khung-ngoai';
  el.setAttribute('aria-hidden', 'true');
  hud.prepend(el);
}
