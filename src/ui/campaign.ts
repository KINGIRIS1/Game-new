// Giao diện phó bản: bản đồ đường tới núi Trâu (chương 1), đường lên núi Tản Viên (chương 2)
// và đường giữ thành Cổ Loa (chương 3),
// thẻ màn (kèm khung thử thách), bảng xếp quân (màn thường hay thử thách), bảng Huân công và bảng kết quả trận.
// Chỉ dựng chuỗi HTML; Hud lo việc gắn vào trang và bắt sự kiện.

import { baiById, stageBai, type Bai } from '../game/baiChien';
import { heroSkills, type HeroKind, type HeroSetup } from '../game/battle';
import { CAMPS, campHeroCheck, campHeroList, campHeroes, donBac, resultBac } from '../game/benKia';
import { BAI_HINT, CH2_LAST, canStartStage, chapterStages, stageDef, stageHeroCheck, stageHeroList, stageHeroes, stageOpen, stageReward, unitAllowed } from '../game/campaign';
import { CH5_LAST, HAI_BA_KINDS, haiBaJoined, haiBaResting, isHaiBa } from '../game/chuong5';
import { CH4_LAST } from '../game/caoLo';
import { CH3_LAST } from '../game/coLoa';
import { BOSSES, CHALLENGES, HUAN_BRANCHES, HUAN_COST, NU_TUONG, NU_TUONG_IDS, ROWS, UNITS, UNIT_TYPES, stageEnemies, type Chapter, type EnemyType, type HuanBranch, type NuTuongId, type Row, type TuongId, type UnitType } from '../game/defs';
import { armySpace, fieldCap, fitArmy } from '../game/doanhTrai';
import type { FailReason, GameState, Result, StageResult } from '../game/game';
import { nuJoined, nuTuongList, phoTuongOf } from '../game/nuTuong';
import { giftOfStage, heroFor, heroesFor, restingHero } from '../game/son';
import { challengeEnemies, challengeOf, challengeOpen, challengeWon, huanNextCost, huanReward } from '../game/thuThach';
import { vi } from '../text/vi';
import { costHtml, esc, skillIconImg } from './format';
import { roiHtml, roiNoteHtml } from './trangBi';
import { lkHuyHieu, thanHtml } from './lienKet';
import { lienKetBat } from '../game/lienKet';
import { khiengHtml } from './nhaThuoc';

/** Lựa chọn trên bảng xếp quân: số lính mang theo, hàng đứng của từng binh chủng, tướng ra trận. */
export interface ArmyPick {
  army: Record<UnitType, number>;
  rows: Record<UnitType, Row>;
  /** Tướng người chơi chạm chọn (phó bản chương 2: Sơn Tinh hay Gióng). Chưa chọn thì lấy tướng chọn sẵn. */
  hero?: HeroKind | null;
  /** Màn và chế độ đang xếp quân (thử thách Hai binh chủng chỉ mang được hai binh chủng). */
  stage: number;
  challenge: boolean;
  /** Điều quân đánh đồn giặc bên kia sông (khoảnh có đồn) thay cho màn phó bản; `stage` khi ấy là 0. */
  don?: number;
  /** Nữ tướng đi theo làm phó tướng (chương 5); null là không mang ai. */
  nu?: NuTuongId | null;
}

/** Chương có bản đồ phó bản: cả năm chương. */
export type MapChapter = Chapter;

/**
 * Vị trí các màn trên bản đồ (hệ tọa độ 100 × 160), đi từ Phong Châu ở dưới lên núi ở trên.
 * Chương 1 lên núi Trâu, chương 2 lên núi Tản Viên ba đỉnh. Chương 3 lên núi Thất Diệu rồi quay về giữ thành Cổ Loa.
 */
const NODES: Record<MapChapter, [number, number][]> = {
  1: [
    [26, 144],
    [62, 131],
    [80, 110],
    [46, 95],
    [20, 76],
    [55, 61],
    [80, 42],
    [50, 24],
  ],
  2: [
    [32, 142],
    [70, 130],
    [84, 108],
    [50, 98],
    [20, 84],
    [44, 64],
    [76, 52],
    [50, 30],
  ],
  3: [
    [32, 138],
    [16, 112],
    [25, 84],
    [52, 96],
    [80, 88],
    [86, 58],
    [60, 44],
    [72, 24],
  ],
  // Chương 4: xuôi sông từ thành Cổ Loa ra cửa sông (màn 25–28), quay về giữ thành (29–31), rồi theo dải lông ngỗng
  // về phương Nam ra biển Mộ Dạ (màn 32).
  4: [
    [40, 136],
    [70, 124],
    [84, 102],
    [88, 78],
    [52, 92],
    [24, 80],
    [36, 58],
    [56, 22],
  ],
  // Chương 5: từ Mê Linh xuống cửa sông Hát tế cờ (màn 33, 34), hạ thành Cổ Loa, thành Luy Lâu (35, 36). Màn 37–40
  // (bờ biển Hợp Phố, đường vào Lãng Bạc, hồ Lãng Bạc, núi rừng Cấm Khê) để chỗ sẵn cho phần sau.
  5: [
    [34, 136],
    [14, 110],
    [50, 100],
    [82, 86],
    [86, 52],
    [62, 60],
    [42, 44],
    [22, 22],
  ],
};
const START: [number, number] = [12, 154];
/** Tên đất ở chỗ xuất quân: kinh đô Phong Châu, chương 5 là đất Mê Linh. */
const startName = (chapter: MapChapter) => (chapter === 5 ? 'Mê Linh' : 'Phong Châu');

/** Chương 4: lông ngỗng trắng Mị Châu rắc dọc đường chạy về phương Nam, từ thành Cổ Loa ra biển. */
const FEATHERS = [
  [33, 70, -40],
  [39, 63, 20],
  [35, 52, -10],
  [43, 46, 35],
  [41, 38, -25],
  [50, 32, 15],
  [47, 24, -30],
]
  .map(([x, y, a]) => `<ellipse class="feather" cx="${x}" cy="${y}" rx="1.9" ry="0.75" transform="rotate(${a} ${x} ${y})"/>`)
  .join('');

/** Núi, sông và tên đất vẽ sau đường đi, khác nhau ở mỗi chương. */
const SCENERY: Record<MapChapter, string> = {
  1: `<path class="mtn far" d="M8 30 L24 10 L40 30 Z M60 30 L78 8 L96 30 Z"/>
    <path class="mtn" d="M30 34 L50 4 L70 34 Z"/>
    <text class="label" x="50" y="40">Núi Trâu</text>
    <path class="river" d="M-2 122 C 20 112, 40 128, 62 118 S 92 104, 104 112"/>
    <path class="river" d="M-2 58 C 18 50, 34 66, 58 56 S 90 44, 104 50"/>`,
  2: `<path class="flood" d="M-2 112 C 20 100, 44 122, 70 108 S 96 96, 104 104 L104 122 C 84 128, 60 116, 36 128 S 6 128, -2 124 Z"/>
    <path class="mtn far" d="M4 40 L20 16 L36 40 Z M64 40 L80 16 L96 40 Z"/>
    <path class="mtn" d="M30 42 L50 6 L70 42 Z"/>
    <path class="cloud" d="M14 28 q 6 -5 12 0 q 5 -4 10 1 z M66 24 q 6 -5 12 0 q 5 -4 10 1 z"/>
    <text class="label" x="50" y="47">Núi Tản Viên</text>
    <path class="river" d="M-2 118 C 20 106, 44 126, 70 114 S 96 102, 104 110"/>
    <path class="river" d="M104 74 C 84 66, 62 84, 40 74 S 10 62, -2 68"/>
    <text class="label" x="84" y="82">Sông Đà</text>`,
  3: `<path class="mtn far" d="M0 92 L7 76 L14 92 Z M8 86 L14 72 L20 86 Z M22 84 L28 70 L34 84 Z M30 92 L37 76 L44 92 Z"/>
    <path class="mtn" d="M4 100 L13 82 L22 100 Z M16 98 L25 74 L34 98 Z M28 100 L36 84 L44 100 Z"/>
    <text class="label" x="22" y="66">Núi Thất Diệu</text>
    <path class="mtn far" d="M74 66 L86 46 L98 66 Z"/>
    <text class="label" x="88" y="43">Tiên Du</text>
    <ellipse class="citadel" cx="72" cy="24" rx="22" ry="11"/>
    <ellipse class="citadel" cx="72" cy="24" rx="15" ry="7.5"/>
    <ellipse class="citadel" cx="72" cy="24" rx="8" ry="4"/>
    <text class="label" x="72" y="9">Thành Cổ Loa</text>
    <path class="river" d="M-2 128 C 20 118, 44 136, 70 122 S 96 112, 104 118"/>
    <path class="river" d="M48 74 C 60 80, 74 66, 88 72 S 100 74, 104 72"/>
    <text class="label" x="62" y="69">Sông Đuống</text>`,
  4: `<path class="flood" d="M-2 0 L104 0 L104 12 C 80 18, 60 8, 40 14 S 6 16, -2 12 Z"/>
    <text class="label" x="22" y="9">Biển Mộ Dạ</text>
    <path class="mtn" d="M66 26 L76 10 L86 26 Z"/>
    <text class="label" x="84" y="32">Núi Mộ Dạ</text>
    <path class="river" d="M-2 126 C 24 120, 50 134, 72 120 S 92 96, 90 70 S 98 40, 104 30"/>
    <ellipse class="citadel" cx="30" cy="96" rx="16" ry="8"/>
    <ellipse class="citadel" cx="30" cy="96" rx="10.5" ry="5.3"/>
    <ellipse class="citadel" cx="30" cy="96" rx="5.5" ry="2.8"/>
    <text class="label" x="30" y="111">Thành Cổ Loa</text>
    ${FEATHERS}
    <text class="label" x="80" y="60">Cửa sông</text>`,
  5: `<path class="river" d="M6 160 C 4 140, 14 126, 8 112 S 2 84, 12 70 S 26 50, 20 36"/>
    <text class="label" x="25" y="98">Sông Hát</text>
    <path class="river" d="M-2 124 C 24 120, 44 130, 66 118 S 92 110, 104 102"/>
    <ellipse class="citadel" cx="50" cy="100" rx="14" ry="7"/>
    <ellipse class="citadel" cx="50" cy="100" rx="9" ry="4.5"/>
    <text class="label" x="50" y="113">Cổ Loa</text>
    <rect class="citadel" x="73" y="79" width="18" height="14" rx="1.5"/>
    <text class="label" x="82" y="100">Luy Lâu</text>
    <path class="flood" d="M78 0 L104 0 L104 44 C 96 40, 90 30, 84 24 S 74 8, 78 0 Z"/>
    <text class="label" x="92" y="40">Hợp Phố</text>
    <ellipse class="flood" cx="44" cy="44" rx="12" ry="7"/>
    <text class="label" x="44" y="56">Lãng Bạc</text>
    <path class="mtn far" d="M2 26 L12 10 L22 26 Z M26 22 L34 8 L42 22 Z"/>
    <path class="mtn" d="M8 30 L20 12 L32 30 Z"/>
    <text class="label" x="22" y="36">Cấm Khê</text>`,
};

const allEnemies = (n: number) => {
  const def = stageDef(n);
  return def ? stageEnemies(def) : {};
};
export const hasBoss = (n: number) => BOSSES.some((k) => (allEnemies(n)[k] ?? 0) > 0);

/** Biểu tượng trùm trên bản đồ: chính tên trùm của màn ấy. */
function bossIcon(n: number): string {
  const boss = BOSSES.find((k) => (allEnemies(n)[k] ?? 0) > 0);
  if (!boss) return '';
  return stageDef(n)!.chapter === 1 ? '👹' : vi.enemyIcons[boss];
}

export function mapHtml(state: GameState, selected: number | null, chapter: MapChapter = 1): string {
  const stages = chapterStages(chapter);
  // Chương chưa làm đủ màn (chương 5) thì chỉ vẽ các màn đã có.
  const points = NODES[chapter].slice(0, stages.length);
  const road = [START, ...points].map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const nodes = points.map(([x, y], i) => {
    const n = stages[i];
    const cleared = n <= state.campaign.cleared;
    const open = !cleared && stageOpen(state, n);
    const cls = cleared ? 'cleared' : open ? 'open' : 'locked';
    const r = hasBoss(n) ? 7.5 : 6;
    const gift = giftOfStage(n);
    const mark = cleared ? '✓' : open ? String(n) : '🔒';
    // Đã thắng thử thách của màn: ngôi sao đồng bên dưới.
    const star = challengeWon(state, n) ? `<text class="star" y="${r + 3.6}">★</text>` : '';
    return `<g class="node ${cls} ${selected === n ? 'sel' : ''}" data-act="pickStage" data-id="${n}" transform="translate(${x} ${y})">
      <circle class="halo" r="${r + 3}"/>
      <circle class="ring" r="${r}"/>
      <circle class="core" r="${r * 0.66}"/>
      <text class="num" y="${cleared || open ? 1.8 : 1.6}">${mark}</text>
      ${hasBoss(n) ? `<text class="boss" y="${-r - 1.5}">${bossIcon(n)}</text>` : ''}
      ${gift && !state.son.gifts[gift] ? `<text class="boss" y="${-r - 1.5}">${vi.gifts[gift].icon}</text>` : ''}
      ${star}
    </g>`;
  }).join('');
  const title = [vi.ui.campaignTitle, vi.ui.campaignTitle, vi.ui.campaignTitle2, vi.ui.campaignTitle3, vi.ui.campaignTitle4, vi.ui.campaignTitle5][chapter];
  return `<svg class="map" viewBox="0 0 100 160" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${title}">
    ${SCENERY[chapter]}
    <path class="road" d="${road}"/>
    <text class="start" x="${START[0]}" y="${START[1] + 1}">🏯</text>
    <text class="label" x="${START[0] + 19}" y="${START[1] + 2}">${startName(chapter)}</text>
    ${nodes}
  </svg>`;
}

export function enemyList(n: number, list?: Partial<Record<EnemyType, number>>): string {
  const def = stageDef(n);
  // Màn cầm cự: kể cả các đợt kéo tới sau.
  const enemies = list ?? (def ? stageEnemies(def) : {});
  return (Object.keys(enemies) as EnemyType[])
    .filter((k) => (enemies[k] ?? 0) > 0)
    .map((k) => `<span title="${vi.enemies[k]}">${vi.enemyIcons[k]} ${enemies[k]}</span>`)
    .join(' · ');
}

/** Lý do chưa đánh được màn `n` (hay thử thách của màn), rỗng khi đánh được. */
export function stageBlocker(state: GameState, n: number, challenge = false): string {
  const check = canStartStage(state, n, challenge);
  if (check.ok) return '';
  if (check.reason === 'chuaDuCapDien') return vi.ui.canDienCap(stageDef(n)!.minDien);
  return vi.reasons[check.reason];
}

/** Dòng báo tướng nào cùng ra trận (chương 5: Hai Bà, hay một bà khi bà kia đang nghỉ). */
export function heroNote(heroes: HeroSetup | HeroSetup[] | null): string {
  const list = Array.isArray(heroes) ? heroes : heroes ? [heroes] : [];
  const hero = list[0];
  if (!hero) return '';
  if (isHaiBa(hero.kind)) {
    if (list.length > 1) return `<p class="hero-note">🐘 ${vi.ui.haiBaJoin}</p>`;
    return `<p class="hero-note">${vi.ui.tuongIcons[hero.kind]} ${vi.ui.haiBaOne(vi.ui.heroNames[hero.kind])}</p>`;
  }
  if (hero.kind === 'caoLo') return `<p class="hero-note">${vi.ui.tuongIcons.caoLo} ${vi.ui.caoLoJoins}</p>`;
  if (hero.kind === 'anDuong') return `<p class="hero-note">🏹 ${hero.glow ? vi.ui.advHienLinhJoins : vi.ui.advJoins}</p>`;
  if (hero.kind === 'sonTinh') return `<p class="hero-note">⛰️ ${hero.glow ? vi.ui.sonHienLinhJoins : vi.ui.sonJoins}</p>`;
  return `<p class="hero-note">🐎 ${hero.glow ? vi.ui.giongHienLinhJoins : vi.ui.giongJoins}</p>`;
}

/** Đền Phù Đổng đã dựng mà đang hư: quân ta mất phần cộng thêm của đền. */
const templeDamaged = (state: GameState) => state.buildings.some((b) => b.type === 'denPhuDong' && b.damaged);

/**
 * Lời báo đỏ trước khi xuất quân: tướng lẽ ra ra trận đang kiệt sức (ai ra thay, hay không có tướng),
 * Đền Phù Đổng đang hư.
 */
export function battleWarnings(state: GameState, stage: number, challenge = false): string {
  // Thử thách Không tướng: không tướng nào ra trận, nên không cần báo tướng kiệt sức.
  return warningsFor(state, stageDef(stage)?.chapter ?? 1, stage, challenge && challengeOf(stage)?.kind === 'khongTuong');
}

/** Lời báo đỏ trước một trận ngoài bãi có tướng như trận chương `chapter` (màn `stage` nếu là màn phó bản). */
export function warningsFor(state: GameState, chapter: Chapter, stage?: number, heroless = false): string {
  const out: string[] = [];
  // Chương 5: báo từng bà đang kiệt sức; một bà nghỉ thì bà kia ra trận một mình, cả hai nghỉ thì màn khóa.
  const haiBa = !heroless && chapter === 5 && haiBaJoined(state);
  const rest = heroless || haiBa ? null : restingHero(state, chapter, stage);
  if (haiBa) {
    const resting = HAI_BA_KINDS.filter((k) => haiBaResting(state, k));
    for (const k of resting) {
      const secs = Math.ceil((state.haiBa[k] - state.clock) / 1000);
      const other = HAI_BA_KINDS.find((o) => o !== k)!;
      const tail = resting.length === 1 ? ` ${vi.ui.heroStandIn(vi.ui.heroNames[other])}` : '';
      out.push(`💤 ${vi.ui.heroRestWarn(vi.ui.heroNames[k], secs)}${tail}`);
    }
  }
  if (rest) {
    const standIn = heroFor(state, chapter, stage);
    const tail = standIn ? vi.ui.heroStandIn(vi.ui.heroNames[standIn.kind]) : vi.ui.noHeroWarn;
    out.push(`💤 ${vi.ui.heroRestWarn(vi.ui.heroNames[rest.kind], rest.secs)} ${tail}`);
  }
  if (templeDamaged(state)) out.push(`🏮 ${vi.ui.templeDamaged}`);
  return out.map((t) => `<p class="why warn">${esc(t)}</p>`).join('');
}

export function stageHtml(state: GameState, n: number): string {
  const text = vi.stages[n - 1];
  const first = n > state.campaign.cleared;
  const why = stageBlocker(state, n);
  const gift = giftOfStage(n);
  return `<div class="stage-card">
    <h3>${vi.ui.stageN(n)} · ${esc(text.name)} ${hasBoss(n) ? `<span class="tag">👹 ${vi.ui.stageBoss}</span>` : ''}</h3>
    <p class="intro">${esc(text.intro)}</p>
    <div class="stat"><span>${vi.ui.enemyArmy}</span><b>${enemyList(n)}</b></div>
    ${baiHtml(baiById(stageBai(n)))}
    ${baiHintHtml(state, baiById(stageBai(n)))}
    ${holdNote(n)}
    <div class="stat"><span>${first ? vi.ui.firstReward : vi.ui.replayReward}</span>${costHtml(null, stageReward(state, n))}</div>
    ${gift && !state.son.gifts[gift] ? `<div class="stat"><span>${vi.ui.giftWon}</span><b>${vi.gifts[gift].icon} ${esc(vi.gifts[gift].name)}</b></div>` : ''}
    ${roiNoteHtml(state, stageDef(n)!.chapter, first)}
    ${heroNote(heroesFor(state, stageDef(n)!.chapter, n))}
    ${battleWarnings(state, n)}
    ${challengeHtml(state, n)}
    <div class="actions nut-day">
      ${why ? `<span class="why">${esc(why)}</span>` : ''}
      <button class="btn" data-act="prepareStage" ${why ? 'disabled' : ''}>${vi.ui.prepare}</button>
    </div>
  </div>`;
}

/**
 * Hàng Địa hình: vật cản trên bãi (mỗi dáng một lần, theo thứ tự trong bố cục), rồi vùng nước, bùn làm chậm. Bãi
 * phẳng (chưa có bố cục) ghi bãi trống.
 */
export function baiHtml(bai: Bai | undefined): string {
  const t = vi.ui.baiChien;
  const can = [...new Set(bai?.can.map((c) => t.can[c.ve]) ?? [])];
  const cham = [...new Set(bai?.cham.map((v) => t.cham[v.loai]) ?? [])];
  const parts = [can.join(', '), cham.length ? `${cham.join(', ')} (${t.chamNote})` : ''].filter(Boolean);
  const text = parts.length ? parts.join('; ') : t.flat;
  return `<div class="stat"><span>${t.label}</span><b>${esc(text.charAt(0).toUpperCase() + text.slice(1))}</b></div>`;
}

/** Lời Lạc hầu nhắc về vật cản, kèm thẻ màn, thẻ đồn có vật cản cho tới khi đánh trận có vật cản đầu tiên. */
export function baiHintHtml(state: GameState, bai: Bai | undefined): string {
  return bai && !state.hinted.includes(BAI_HINT) ? `<p class="loi-lac-hau">${esc(vi.ui.baiChien.hint)}</p>` : '';
}

/** Luật thử thách màn `n`: kiểu, binh chủng được mang (Hai binh chủng). */
function challengeRules(n: number): string {
  const ch = challengeOf(n)!;
  const kind = vi.ui.challengeKinds[ch.kind];
  const units = ch.units ? `<p class="rule">${vi.ui.challengeUnits(ch.units.map((k) => `${vi.units[k].icon} ${vi.units[k].name}`).join(', '))}</p>` : '';
  // Màn 1–4: thử thách có thêm giặc, ghi quân giặc của thử thách.
  const foes = ch.extra ? `<div class="stat"><span>${vi.ui.challengeFoes}</span><b>${enemyList(n, challengeEnemies(n))}</b></div>` : '';
  return `<p class="rule">${kind.icon} ${esc(kind.rule)}</p>${units}${foes}<p class="muted">${ch.extra ? vi.ui.challengeMore : vi.ui.challengeTougher}</p>`;
}

/** Khung thử thách dưới thẻ màn: mở khi đã thắng màn ở chế độ thường. */
function challengeHtml(state: GameState, n: number): string {
  const ch = challengeOf(n);
  if (!ch) return '';
  const kind = vi.ui.challengeKinds[ch.kind];
  if (!challengeOpen(state, n)) return `<div class="challenge-box locked"><h4>🎖 ${vi.ui.challenge} · ${esc(kind.name)}</h4><p class="muted">${vi.ui.challengeLocked}</p></div>`;
  const why = stageBlocker(state, n, true);
  const done = challengeWon(state, n);
  return `<div class="challenge-box ${done ? 'done' : ''}">
    <h4>🎖 ${vi.ui.challenge} · ${esc(kind.name)}</h4>
    ${challengeRules(n)}
    <div class="stat"><span>${done ? vi.ui.challengeDone : vi.ui.challengeHuan}</span><b>${done ? '' : `🎖 ${huanReward(n)}`}</b></div>
    <div class="actions">
      ${why ? `<span class="why">${esc(why)}</span>` : ''}
      <button class="btn bronze" data-act="prepareChallenge" ${why ? 'disabled' : ''}>${vi.ui.challengeOpen}</button>
    </div>
  </div>`;
}

/** Bảng Huân công: năm nhánh, mỗi nhánh bốn bậc. `gon`: chỉ các nhánh (thẻ Sức mạnh của bảng Tướng ghi số đang có ở đầu thẻ). */
export function huanHtml(state: GameState, gon = false): string {
  const tt = state.thuThach;
  const rows = HUAN_BRANCHES.map((k: HuanBranch) => {
    const info = k === 'tuong' ? vi.ui.huanTuong : vi.units[k];
    const bac = tt.bac[k];
    const cost = huanNextCost(state, k);
    const pips = HUAN_COST.map((_, i) => `<i class="${i < bac ? 'on' : ''}"></i>`).join('');
    const btn =
      cost === null
        ? `<span class="muted">${vi.ui.huanMax}</span>`
        : `<button class="btn small bronze" data-act="buyHuan" data-branch="${k}" ${tt.huan >= cost ? '' : 'disabled'}>${vi.ui.huanBuy(cost)}</button>`;
    return `<div class="unit-row huan">
      <span class="unit-icon">${info.icon}</span>
      <span class="unit-info"><b>${info.name}</b><small>${vi.ui.huanTier(bac)} <span class="pips">${pips}</span></small>${k === 'tuong' ? `<small>${vi.ui.huanTuong.desc}</small>` : ''}</span>
      ${btn}
    </div>`;
  }).join('');
  if (gon) return `<div class="units">${rows}</div>`;
  return `<div class="stage-card">
    <h3>🎖 ${vi.ui.huanTitle}</h3>
    <p class="muted">${vi.ui.huanHint}</p>
    <div class="stat"><span>${vi.ui.huanHave}</span><b>🎖 ${tt.huan}</b></div>
    <div class="stat"><span>${vi.ui.challengesWon}</span><b>${tt.won.length}/${CHALLENGES.length}</b></div>
    <div class="units">${rows}</div>
    <div class="actions"><button class="btn ghost" data-act="backToStage">${vi.ui.back}</button></div>
  </div>`;
}

const heroIcon = (k: HeroKind) => vi.ui.tuongIcons[k as TuongId] ?? '⚔️';
/** Tên trên thẻ chọn tướng: Gióng về trời thì Phù Đổng Thiên Vương; Hai Bà là một lựa chọn. */
const heroName = (state: GameState, k: HeroKind) =>
  isHaiBa(k) ? vi.ui.haiBaTen : k === 'giong' && state.giong.ascended ? vi.ui.phuDong : vi.ui.heroNames[k];
const KIET_SUC = new Set(['giongKietSuc', 'sonKietSuc', 'advKietSuc', 'caoLoKietSuc', 'haiBaKietSuc']);

/** Bảng xếp quân cho chọn tướng nào: danh sách, kiểm từng tướng, tướng ra trận khi chọn. */
interface ChonTuong {
  roster: HeroKind[];
  check: (k: HeroKind) => Result;
  ra: (k?: HeroKind | null) => HeroSetup[];
  /** Thử thách, đánh đồn: ghi luật chọn theo đời. */
  theoDoi: boolean;
}

const chonMan = (state: GameState, stage: number, challenge: boolean): ChonTuong => ({
  roster: stageHeroes(state, stage, challenge),
  check: (k) => stageHeroCheck(state, stage, k, challenge),
  ra: (k) => stageHeroList(state, stage, challenge, k),
  theoDoi: challenge,
});

const chonDon = (state: GameState, id: number): ChonTuong => ({
  roster: campHeroes(state, id),
  check: (k) => campHeroCheck(state, id, k),
  ra: (k) => campHeroList(state, id, k),
  theoDoi: true,
});

/**
 * Chọn tướng ra trận khi trận cho chọn hơn một tướng (phó bản chương 2; thử thách, đánh đồn: tướng truyện đời tới
 * chương của trận): mỗi trận một lựa chọn (Hai Bà cùng ra), chạm để đổi. Tướng kiệt sức thì thẻ mờ đi. Không đếm
 * ngược từng giây: bảng vẽ lại liên tục thì nuốt mất lần chạm.
 */
function heroPickHtml(state: GameState, chon: ChonTuong, pick: HeroKind | null | undefined): string {
  const dangRa = chon.ra(pick);
  if (chon.roster.length < 2) return heroNote(dangRa);
  const dau = dangRa[0]?.kind;
  const opts = chon.roster
    .map((k) => {
      const check = chon.check(k);
      const sel = !!dau && (dau === k || (isHaiBa(dau) && isHaiBa(k)));
      const note = check.ok
        ? chon
            .ra(k)
            .flatMap(heroSkills)
            .map((sk) => `${skillIconImg(sk, 'sk-ic-sm')} ${esc(vi.skills[sk].name)}`)
            .join(' · ')
        : esc(!check.ok && KIET_SUC.has(check.reason) ? vi.ui.heroResting : vi.reasons[(check as { reason: FailReason }).reason]);
      return `<button class="hero-opt ${sel ? 'sel' : ''}" data-act="armyHero" data-hero="${k}" aria-pressed="${sel}" ${check.ok ? '' : 'disabled'}>
        <span class="unit-icon">${heroIcon(k)}</span>
        <span class="unit-info"><b>${esc(heroName(state, k))}</b><small>${note}</small></span>
      </button>`;
    })
    .join('');
  return `<div class="hero-pick"><h4>${vi.ui.heroPickTitle}</h4>${chon.theoDoi ? `<p class="muted">${vi.ui.heroPickDoi}</p>` : ''}<div class="hero-opts">${opts}</div></div>`;
}

export function armyHtml(state: GameState, pick: ArmyPick, stage: number, challenge = false): string {
  const don = pick.don !== undefined ? donBac(state, pick.don) : null;
  const chon = pick.don !== undefined ? chonDon(state, pick.don) : chonMan(state, stage, challenge);
  const hero = chon.ra(pick.hero)[0] ?? null;
  const owned = UNIT_TYPES.filter((k) => state.troops[k] > 0 && unitAllowed(stage, challenge, k));
  const banned = UNIT_TYPES.filter((k) => state.troops[k] > 0 && !unitAllowed(stage, challenge, k));
  const total = UNIT_TYPES.reduce((s, k) => s + pick.army[k], 0);
  const cap = fieldCap(state);
  const space = armySpace(pick.army);
  const rows = owned
    .map((k) => {
      const n = pick.army[k];
      const more = n < state.troops[k] && space + UNITS[k].space <= cap;
      return `<div class="unit-row army">
        <span class="unit-icon">${vi.units[k].icon}</span>
        <span class="unit-info"><b>${vi.units[k].name}</b><small>${vi.ui.haveTroops(state.troops[k])}</small></span>
        <button class="row-chip ${pick.rows[k]}" data-act="armyRow" data-unit="${k}">${vi.rows[pick.rows[k]]}</button>
        <button class="step" data-act="armyDelta" data-unit="${k}" data-delta="-1" ${n <= 0 ? 'disabled' : ''}>−</button>
        <b class="count">${n}</b>
        <button class="step" data-act="armyDelta" data-unit="${k}" data-delta="1" ${more ? '' : 'disabled'}>+</button>
      </div>`;
    })
    .join('');
  const kind = challenge ? challengeOf(stage)!.kind : null;
  const bannedHtml = banned.length
    ? `<p class="muted">${banned.map((k) => vi.units[k].icon).join(' ')} ${vi.ui.challengeUnitBanned}</p>`
    : '';
  // Liên kết tướng sẽ bật: tướng ra trận có bạn liên kết đã về (`lienKet.ts`).
  const raTran = kind === 'khongTuong' ? [] : chon.ra(pick.hero);
  const lkLine = raTran.length ? lkHuyHieu(lienKetBat(state, raTran.map((h) => h.kind), 'duyen')) : '';
  return `<div class="stage-card">
    <h3>${don ? vi.benKia.campArmyTitle(vi.benKia.don[don].name) : kind ? vi.ui.challengeArmyTitle(vi.ui.challengeKinds[kind].name) : vi.ui.armyTitle}</h3>
    ${kind ? challengeRules(stage) : `<p class="muted">${vi.ui.armyHint}</p>`}
    ${kind === 'khongTuong' ? `<p class="rule">${vi.ui.challengeKinds.khongTuong.icon} ${vi.ui.challengeNoHero}</p>` : heroPickHtml(state, chon, pick.hero)}
    ${lkLine}
    ${nuPickHtml(state, pick)}
    ${don ? warningsFor(state, CAMPS[don].chapter) : battleWarnings(state, stage, challenge)}
    ${owned.length ? `<div class="stat"><span>${vi.ui.fieldSpace(space, cap)}</span></div><div class="units">${rows}</div>` : `<p class="why">${vi.ui.noTroops}</p>`}
    ${bannedHtml}
    <div class="actions nut-day">
      <button class="btn ghost" data-act="${don ? 'donBack' : 'backToStage'}">${vi.ui.back}</button>
      <button class="btn" data-act="${don ? 'donMarch' : 'march'}" ${total || hero ? '' : 'disabled'}>${vi.ui.march}</button>
    </div>
  </div>`;
}

/** Hàng kế tiếp khi chạm vào chip hàng: Tiền → Trung → Hậu → Tiền. */
export const nextRow = (r: Row): Row => ROWS[(ROWS.indexOf(r) + 1) % ROWS.length];

/**
 * Mặc định mang hết lính đang có, đứng theo hàng đã chọn lần trước. Nhiều lính hơn số chỗ một trận phó bản thì
 * chọn bớt, giữ tỉ lệ các binh chủng.
 */
export function defaultPick(state: GameState, stage = 0, challenge = false): ArmyPick {
  // Thử thách Hai binh chủng: chỉ mang hai binh chủng được chỉ định.
  const troops = { ...state.troops };
  for (const k of UNIT_TYPES) if (!unitAllowed(stage, challenge, k)) troops[k] = 0;
  return { army: fitArmy(troops, fieldCap(state)), rows: { ...state.campaign.rows }, stage, challenge, nu: phoTuongOf(state) };
}

/** Chạm thẻ nữ tướng ở bảng xếp quân: chọn người ấy làm phó tướng; chạm lại người đang chọn (hay thẻ Không) thì bỏ. */
export function pickNu(state: GameState, pick: ArmyPick, id: string | undefined): void {
  const nu = NU_TUONG_IDS.find((n) => n === id) ?? null;
  pick.nu = !nu || pick.nu === nu || !nuJoined(state, nu) ? null : nu;
}

/**
 * Chọn phó tướng ở bảng xếp quân, khi đã có nữ tướng theo về: mỗi thẻ một nữ tướng, ghi binh chủng được cộng; chạm
 * lại để bỏ. Binh chủng không mang theo (hay bị cấm ở thử thách Hai binh chủng) thì thẻ ghi cho biết.
 */
function nuPickHtml(state: GameState, pick: ArmyPick): string {
  const list = nuTuongList(state);
  if (!list.length) return '';
  const opts = list
    .map((n) => {
      const sel = pick.nu === n;
      const unit = NU_TUONG[n].unit;
      const note = pick.army[unit] > 0 ? vi.nuTuong.boost(vi.units[unit].icon, vi.units[unit].name) : vi.nuTuong.noUnit(vi.units[unit].icon, vi.units[unit].name);
      return `<button class="hero-opt nu-opt ${sel ? 'sel' : ''}" data-act="armyNu" data-nu="${n}" aria-pressed="${sel}">
        <span class="unit-icon">${vi.nuTuong.list[n].icon}</span>
        <span class="unit-info"><b>${vi.nuTuong.list[n].name}</b><small>${esc(note)}</small></span>
      </button>`;
    })
    .join('');
  return `<div class="hero-pick"><h4>${vi.nuTuong.pickTitle}</h4><p class="muted">${vi.nuTuong.pickHint}</p><div class="hero-opts">${opts}</div></div>`;
}

/** Thêm hay bớt một lính binh chủng `k` mang theo, không quá số lính có và số chỗ một trận phó bản. */
export function stepPick(state: GameState, pick: ArmyPick, k: UnitType, delta: number): void {
  if (delta > 0 && !unitAllowed(pick.stage, pick.challenge, k)) return;
  const n = Math.max(0, Math.min(state.troops[k], pick.army[k] + delta));
  const next = { ...pick.army, [k]: n };
  if (delta > 0 && armySpace(next) > fieldCap(state)) return;
  pick.army[k] = n;
}

/** Lời dặn màn cầm cự: màn 32 cầm chân giặc cho vua tới biển, màn 40 giữ cửa rừng cho dân rút về núi. */
function holdNote(n: number): string {
  const def = stageDef(n);
  if (!def?.holdS) return '';
  const waves = (def.waves?.length ?? 0) + 1;
  return def.terrain === 'camKhe'
    ? `<p class="hero-note">⛰️ ${vi.ui.holdInfoCamKhe(def.holdS, waves)}</p>`
    : `<p class="hero-note">🌊 ${vi.ui.holdInfo(def.holdS, waves)}</p>`;
}

export function stageResultHtml(r: StageResult): string {
  const lost = UNIT_TYPES.filter((k) => r.lost[k] > 0).map((k) => `${vi.units[k].icon} ${r.lost[k]}`).join(' ') || vi.ui.raidNone;
  const won1st = r.outcome === 'win' && r.first;
  // Trận đánh đồn bên kia sông.
  const don = resultBac(r);
  let title: string;
  if (don) title = r.outcome === 'win' ? `🚩 ${vi.benKia.campWon}` : r.outcome === 'retreat' ? `🏳️ ${vi.ui.stageRetreatTitle}` : `🔥 ${vi.benKia.campLost}`;
  else if (r.challenge) title = r.outcome === 'win' ? `🎖 ${vi.ui.challengeWonTitle(r.stage)}` : r.outcome === 'retreat' ? `🏳️ ${vi.ui.stageRetreatTitle}` : `🔥 ${vi.ui.challengeLostTitle}`;
  else if (won1st && r.stage === CH5_LAST) title = `⛰️ ${vi.ui.hatWinTitle}`;
  else if (won1st && r.stage === CH4_LAST) title = `🌊 ${vi.ui.seaWinTitle}`;
  else if (won1st && r.stage === CH3_LAST) title = `🐢 ${vi.ui.advWinTitle}`;
  else if (won1st && r.stage === CH2_LAST) title = `⛰️ ${vi.ui.sonWinTitle}`;
  else if (r.outcome === 'win') title = `🥁 ${vi.ui.stageWonTitle(r.stage)}`;
  else if (r.outcome === 'retreat') title = `🏳️ ${vi.ui.stageRetreatTitle}`;
  else title = `🔥 ${vi.ui.stageLostTitle}`;
  const won = r.outcome === 'win';
  return `<div class="modal">
    <h2>${title}</h2>
    <div class="result-rows">
      <div>${esc(don ? vi.benKia.don[don].name : vi.stages[r.stage - 1].name)}</div>
      ${don && won ? `<div>${don === 5 ? vi.benKia.hanWon : vi.benKia.campCleared}</div>` : ''}
      <div>${vi.ui.raidKilled(r.killed, r.total)}</div>
      <div>${vi.ui.raidLostTroops}: ${lost}</div>
      ${khiengHtml(r.thuong)}
      ${won && !r.challenge ? `<div>${don ? vi.benKia.campReward : r.first ? vi.ui.firstReward : vi.ui.replayReward}: ${costHtml(null, r.reward)}</div>` : ''}
      ${won && r.challenge ? `<div>${r.challenge.huan ? vi.ui.huanGot(r.challenge.huan) : vi.ui.huanAgain}</div>` : ''}
      ${r.gift ? `<div>${vi.ui.giftWon}: ${vi.gifts[r.gift].icon} ${esc(vi.gifts[r.gift].name)}</div>` : ''}
      ${roiHtml(r.do)}
      ${thanHtml(r.than)}
    </div>
    <div class="actions">
      ${don ? '' : `<button class="btn ghost" data-act="fieldToMap">${vi.ui.toMap}</button>`}
      <button class="btn bronze" data-act="leaveField">${vi.ui.toCity}</button>
    </div>
  </div>`;
}
