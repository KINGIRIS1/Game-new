#!/usr/bin/env node
// Tìm lại hệ số tầng Lôi đài (LOI_HE ở src/game/defs.ts) theo chuẩn ở src/game/loiChuan.ts. In bảng Markdown.

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const GIUP = `Tìm lại hệ số tầng Lôi đài (LOI_HE) theo chuẩn độ khó:
- tầng thường thứ i trong chương: (62 + 3,7 × i)% ngưỡng thua của đồ vừa, tính theo luật của chính kiểu tầng ấy;
- tầng mốc: trung bình nhân ngưỡng thua của đồ vừa và đồ tốt (đồ vừa thua, đồ tốt thắng).

  node scripts/tim-loi-he.mjs [tầng ...] [i<số> ...] [--het] [--lk]

  12 13 …     Đo các tầng này
  i3 i8 i10   Đo tầng thứ i của cả năm chương (vd. i3 là tầng 3, 13, 23, 33, 43)
  --het       Đo cả 50 tầng (chậm, vài phút)
  --lk        Tầng mốc còn phải thua cả khi đồ vừa có mọi liên kết đội chuẩn bật được ở cấp 3
  --giup      Hiện hướng dẫn này

In bảng ngưỡng, hệ số đề nghị, kết quả ba chuẩn ở hệ số ấy, và mảng LOI_HE đã thay các tầng đã đo để dán vào defs.ts.
Đổi LOI_HE xong thì chạy lại: npx vitest run src/game/loiDai.test.ts src/game/lienKet.test.ts`;

const argv = process.argv.slice(2);
const tangs = new Set();
const opts = {};
for (const a of argv) {
  if (a === '--giup' || a === '-h' || a === '--help') opts.giup = true;
  else if (a === '--het') for (let t = 1; t <= 50; t++) tangs.add(t);
  else if (a === '--lk') opts.lk = true;
  else if (/^i\d+$/.test(a)) for (let c = 0; c < 5; c++) tangs.add(c * 10 + Number(a.slice(1)));
  else if (/^\d+$/.test(a) && Number(a) >= 1 && Number(a) <= 50) tangs.add(Number(a));
  else {
    console.error(`Không hiểu tham số ${a}. Xem --giup.`);
    process.exit(1);
  }
}
if (opts.giup || !tangs.size) {
  console.log(GIUP);
  process.exit(0);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const server = await createServer({ root: ROOT, logLevel: 'error', appType: 'custom', server: { middlewareMode: true } });
try {
  const { timLoiHe, inBang } = await server.ssrLoadModule('/scripts/timLoiHe.ts');
  const t0 = Date.now();
  console.log(inBang(timLoiHe([...tangs].sort((a, b) => a - b), opts)));
  console.log(`\n(${((Date.now() - t0) / 1000).toFixed(0)} giây)`);
} finally {
  await server.close();
}
