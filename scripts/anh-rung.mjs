#!/usr/bin/env node
// Vẽ sẵn ảnh rừng 2D (kinh đô: cây hiện bằng ảnh khi thu nhỏ, `src/render/rung2d.ts`): public/anh-rung/rung.webp, và ghi
// dấu vân tay mẫu cây vào src/render/anhRungDau.ts. Chỉ vẽ lại khi mẫu cây đổi (hay chưa có ảnh); --het thì vẽ lại.
// Chạy sau khi đổi dáng, màu cây (test anhRung.test.ts nhắc khi quên).
// Cách dùng: node scripts/anh-rung.mjs [--het]

import { createRequire } from 'node:module';
import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'anh-rung');
const FILE = path.join(OUT, 'rung.webp');
const DAU = path.join(ROOT, 'src', 'render', 'anhRungDau.ts');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { createServer } = await import(require.resolve('vite', { paths: [ROOT] }));
const het = process.argv.includes('--het');

const server = await createServer({ root: ROOT, configFile: false, server: { port: 5211, strictPort: false }, logLevel: 'error' });
await server.listen();
const url = server.resolvedUrls.local[0];

// Dấu vân tay tính trong Node như test: phần vẽ tạo canvas khi nạp module, giả lập `document` cho đủ dùng.
const ctx = new Proxy({}, { get: (_t, k) => (k === 'canvas' ? {} : () => ({ addColorStop() {} })), set: () => true });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ctx }) };
const anh = await server.ssrLoadModule('/src/render/anhRung.ts');
const dau = anh.rungHash();
const cu = await access(DAU).then(
  async () => (await server.ssrLoadModule('/src/render/anhRungDau.ts')).RUNG_DAU,
  () => '',
);
delete globalThis.document;

const co = await access(FILE).then(() => true, () => false);
const can = het || !co || cu !== dau;
console.log(can ? 'Vẽ lại ảnh rừng.' : 'Ảnh rừng đã khớp mẫu cây, không vẽ lại.');

const browser = await chromium.launch();
const loi = [];
try {
  if (can) {
    const page = await browser.newPage();
    page.on('pageerror', (e) => loi.push(String(e)));
    page.on('console', (m) => m.type() === 'error' && loi.push(m.text()));
    await page.goto(url + 'package.json');
    const b64 = await page.evaluate(async () => {
      const anh = await import('/src/render/anhRung.ts');
      const renderer = anh.rungRenderer();
      anh.renderRung(renderer);
      const out = document.createElement('canvas');
      out.width = anh.RUNG_W;
      out.height = anh.RUNG_H;
      const g = out.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(renderer.domElement, 0, 0, out.width, out.height);
      return out.toDataURL('image/webp', 0.9).split(',')[1];
    });
    await mkdir(OUT, { recursive: true });
    const buf = Buffer.from(b64, 'base64');
    await writeFile(FILE, buf);
    console.log(`Đã ghi public/anh-rung/rung.webp (${(buf.length / 1024).toFixed(0)} KB)`);
  }
  await writeFile(
    DAU,
    `// Tệp sinh bởi scripts/anh-rung.mjs, đừng sửa tay. Dấu vân tay mẫu cây của ảnh public/anh-rung/rung.webp: game dùng
// làm ?v= cho trình duyệt tải ảnh mới khi ảnh đổi; anhRung.test.ts so với mẫu cây hiện tại.

export const RUNG_DAU = '${dau}';
`,
  );
  console.log('Đã ghi src/render/anhRungDau.ts');
} finally {
  if (loi.length) console.log(loi.map((l) => '  ! ' + l).join('\n'));
  await browser.close();
  await server.close();
}
