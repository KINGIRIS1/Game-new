// Canh nhịp bong bóng lời dân (`LoiDan` ở `ui/loiDan.ts`): mỗi khung chỉ một tia xét người bị che, xét lại người nói
// trước khi nói, `ep` bỏ lượt dò dở, chạm lúc phải im không nói. Chạy trên Node: giả `document` tối thiểu.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createInitialState, type GameState } from '../game/game';
import type { DanThay } from '../render/world';
import { LoiDan, type DanNguon, type Vung } from './loiDan';

/** Thẻ giả đủ cho phần đặt bong bóng (`LoiDan.dat`). */
function the() {
  return {
    className: '',
    textContent: '',
    hidden: false,
    offsetWidth: 120,
    offsetHeight: 40,
    style: { transform: '', opacity: '', setProperty() {} },
    remove() {},
    appendChild<T>(c: T): T {
      return c;
    },
  };
}

const VUNG: Vung = { left: 0, top: 0, right: 800, bottom: 400 };

/** Hai thợ rèn cùng một lò rèn giữa màn hình; người có mã trong `che` đang bị công trình che. Ghi lại từng tia. */
function nguon(che: Set<string>): { n: DanNguon; tia: string[] } {
  const dan: DanThay[] = [
    { ref: 'b1:0', bId: 1, cho: 'loRen', job: 'thoRen', out: false },
    { ref: 'b1:1', bId: 1, cho: 'loRen', job: 'thoRen', out: false },
  ];
  const tia: string[] = [];
  const n: DanNguon = {
    danThay: () => dan,
    danDiem: (ref) => ({ x: ref === 'b1:0' ? 380 : 420, y: 200 }),
    danKhuat: (ref) => {
      tia.push(ref);
      return che.has(ref);
    },
    ngayDemOn: false,
  };
  return { n, tia };
}

/** Phần riêng của `LoiDan` test cần nhìn. */
interface Ben {
  bongs: { ref: string }[];
  dang: unknown;
}
const ben = (l: LoiDan) => l as unknown as Ben;

describe('Lời dân: nhịp dò người nói, người đáp', () => {
  let s: GameState;
  beforeEach(() => {
    vi.stubGlobal('document', { createElement: the });
    // Bốc người đầu tiên, câu đầu tiên: lần nào cũng như nhau.
    vi.spyOn(Math, 'random').mockReturnValue(0);
    s = createInitialState(0);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  /** Chạy một khung, trả số tia khung ấy bắn. */
  const khung = (l: LoiDan, n: DanNguon, tia: string[], im = false) => {
    const truoc = tia.length;
    l.update(s, n, VUNG, 0.016, im);
    return tia.length - truoc;
  };

  it('mỗi khung một tia: xét người nói, người đáp, xét lại người nói rồi mới nói', () => {
    const { n, tia } = nguon(new Set());
    const l = new LoiDan(the() as unknown as HTMLElement);
    l.choNgay();
    expect(khung(l, n, tia)).toBe(1);
    expect(khung(l, n, tia)).toBe(1);
    expect(ben(l).bongs).toEqual([]);
    expect(khung(l, n, tia)).toBe(1);
    expect(tia).toEqual(['b1:0', 'b1:1', 'b1:0']);
    // Câu đối đáp: người nói rồi người đáp.
    expect(ben(l).bongs.map((b) => b.ref)).toEqual(['b1:0', 'b1:1']);
    // Đang có bong bóng thì không dò nữa.
    expect(khung(l, n, tia)).toBe(0);
  });

  it('người nói khuất ở khung chốt thì không nói, bốc người khác', () => {
    const che = new Set<string>();
    const { n, tia } = nguon(che);
    const l = new LoiDan(the() as unknown as HTMLElement);
    l.choNgay();
    khung(l, n, tia);
    khung(l, n, tia);
    // Người đi gánh vừa khuất sau mái nhà trong lúc dò người đáp.
    che.add('b1:0');
    expect(khung(l, n, tia)).toBe(1);
    expect(ben(l).bongs).toEqual([]);
    // Bốc người kia; người đầu vẫn khuất nên không ai đáp; xét lại người nói rồi nói một mình.
    for (let i = 0; i < 3; i++) expect(khung(l, n, tia)).toBe(1);
    expect(tia.slice(3)).toEqual(['b1:1', 'b1:0', 'b1:1']);
    expect(ben(l).bongs.map((b) => b.ref)).toEqual(['b1:1']);
  });

  it('`ep` giữa lượt dò thì bỏ lượt dò dở', () => {
    const { n, tia } = nguon(new Set());
    const l = new LoiDan(the() as unknown as HTMLElement);
    l.choNgay();
    khung(l, n, tia);
    expect(ben(l).dang).not.toBeNull();
    expect(l.ep(s, n, 1, 'thoRen:0')).toBe('thoRen:0');
    expect(ben(l).dang).toBeNull();
  });

  it('chạm người dân lúc phải im thì không nói; hết im thì nói', () => {
    const { n, tia } = nguon(new Set());
    const l = new LoiDan(the() as unknown as HTMLElement);
    khung(l, n, tia, true);
    expect(l.cham(380, 210, s, n)).toBe(false);
    expect(ben(l).bongs).toEqual([]);
    khung(l, n, tia);
    expect(l.cham(380, 210, s, n)).toBe(true);
    expect(ben(l).bongs[0].ref).toBe('b1:0');
  });
});
