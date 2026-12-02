// Test Trừ yêu trên Postgres thật, như giacChung_test.ts: dựng lại schema, chạy migration, gọi các lệnh như máy khách.
// Người gọi lấy từ header `x-thu`, đồng hồ giả.
//
//   DAU_THANH_DB_URL=postgres://postgres@127.0.0.1:5432/postgres \
//     deno test --config supabase/functions/dau-thanh/deno.json --allow-env --allow-net --allow-read supabase/thu/
//
// Không có DAU_THANH_DB_URL thì bỏ qua. Test xóa sạch schema public và auth của cơ sở dữ liệu ấy.

import postgres from 'npm:postgres@3.4.9';
import { CAU_HINH, LUAT_MA, banChupGiac, danhYeu, mauYeu, muaTinh, nhanGiac, ngayTuan, tuanTinh, yeuTuan } from '../functions/dau-thanh/luat.js';
import { taoXuLy } from '../functions/dau-thanh/xuLy.ts';

const DB = Deno.env.get('DAU_THANH_DB_URL');

function eq(actual: unknown, expected: unknown, msg = '') {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${msg}\n  được: ${a}\n  cần:  ${e}`);
}
function ok(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

const U = (i: number) => `00000000-0000-4000-8000-${String(i + 1).padStart(12, '0')}`;
const A = U(0);
const B = U(1);
const C = U(2);
const D = U(3);
const GIO = 3_600_000;
const NGAY = 24 * GIO;

Deno.test({
  name: 'Trừ yêu: thứ Ba tới thứ Năm, máu chung cả nước, điểm về tỉnh mình, 3 trận mỗi ngày, hạ yêu quái',
  ignore: !DB,
  sanitizeResources: false,
  sanitizeOps: false,
  async fn() {
    const sql = postgres(DB!, { prepare: false, max: 3, onnotice: () => {} });
    try {
      await sql.unsafe('drop schema if exists public cascade; create schema public; drop schema if exists auth cascade;');
      await sql.unsafe(await Deno.readTextFile(new URL('./giaSupabase.sql', import.meta.url)));
      const files = [];
      for await (const f of Deno.readDir(new URL('../migrations/', import.meta.url))) if (f.name.endsWith('.sql')) files.push(f.name);
      for (const name of files.sort()) await sql.unsafe(await Deno.readTextFile(new URL(`../migrations/${name}`, import.meta.url)));
      for (let i = 0; i < 60; i++) await sql`insert into auth.users (id) values (${U(i)})`;

      // Thứ Hai 23/11/2026 giờ Việt Nam.
      let now = Date.UTC(2026, 10, 23, 5);
      const tuan = tuanTinh(now);
      const loai = yeuTuan(tuan);

      const nguoiDung = (req: Request) => {
        const id = req.headers.get('x-thu');
        return Promise.resolve(id ? { id, anDanh: true } : null);
      };
      const xuLy = taoXuLy({ sql, nguoiDung, bayGio: () => now, ngauNhien: () => 0.41 });
      const goi = async (who: string | null, body: Record<string, unknown>) => {
        const res = await xuLy(new Request('http://thu/dau-thanh', { method: 'POST', headers: who ? { 'x-thu': who } : {}, body: JSON.stringify({ luat: LUAT_MA, ...body }) }));
        return { status: res.status, ...(await res.json()) };
      };

      const ban = banChupGiac(7);
      const quan = { ...ban.troops };
      for (let lan = 0; lan < 30 && 'loi' in nhanGiac(ban.ma, quan, {}); lan++) for (const k of Object.keys(quan) as (keyof typeof quan)[]) quan[k] = Math.floor(quan[k] * 0.8);
      const nhan = nhanGiac(ban.ma, quan, {});
      if ('loi' in nhan) throw new Error(`quân thử không hợp lệ: ${nhan.chiTiet}`);
      const maChuan = nhan.ma;
      const danh = (who: string, q: unknown = quan) => goi(who, { hanh: 'yeuDanh', quan: q, hang: {}, banChup: ban.ma });

      // Tuần trước 40 người có điểm ở các tỉnh (góp của hay đánh trận): máu chung theo 40 người.
      const truoc = ngayTuan(tuan - 1);
      for (let i = 0; i < 40; i++) {
        const diem = i % 2 ? 5 : 0;
        await sql`insert into public.tinh_diem (mua, tinh, nguoi, ngay, diem, danh) values (${muaTinh(now)}, ${i % 3 ? '12' : '01'}, ${U(i + 10)}, ${truoc.tu + (i % 7)}, ${diem}, ${5 - diem})`;
      }

      ok((await goi(A, { hanh: 'chonTinh', tinh: '12' })).ok, 'A ở Phú Thọ');
      ok((await goi(A, { hanh: 'chonChuc', chuc: 'quan' })).ok, 'A làm Bồ chính quân');
      ok((await goi(B, { hanh: 'chonTinh', tinh: '01' })).ok, 'B ở Hà Nội');
      ok((await goi(B, { hanh: 'chonChuc', chuc: 'nong' })).ok, 'B làm Bồ chính nông');
      ok((await goi(C, { hanh: 'chonTinh', tinh: '79' })).ok, 'C ở TP. Hồ Chí Minh');

      // Thứ Hai: chưa có yêu quái, bảng chỉ báo loại yêu quái.
      const y0 = (await goi(A, { hanh: 'bangTinh' })).yeu;
      eq([y0.tuan, y0.loai, y0.mau, y0.con, y0.tranNay, y0.thuong], [tuan, loai, null, null, 0, []]);
      eq((await danh(A)).loi, 'yeuChuaToi');

      // Thứ Ba: yêu quái hiện, máu chung cả nước.
      now += NGAY;
      const y1 = (await goi(null, { hanh: 'bangTinh' })).yeu;
      eq([y1.loai, y1.mau, y1.con, y1.diet], [loai, mauYeu(40), mauYeu(40), null]);
      eq((await danh(D)).loi, 'chuaChonTinh', 'phải chọn tỉnh mới đánh');
      eq((await danh(A, { giao: 9999 })).loi, 'quan');
      eq((await goi(A, { hanh: 'yeuDanh', quan, banChup: 'TDVS1:hong' })).loi, 'banChup');

      // A đánh: Bồ chính quân ×1,5, máy chủ đánh lại ra như máy khách; điểm về tỉnh A.
      const d1 = await danh(A);
      eq([d1.loai, d1.he, d1.tranNay], [loai, 1.5, 1]);
      const may = danhYeu(maChuan, d1.quan, loai, d1.seed, [], 1.5);
      ok(may.sat > 0, `trận hạ được máu yêu (${may.pha})`);
      const x1 = await goi(A, { hanh: 'yeuXong', tran: d1.tran, bam: [] });
      eq([x1.sat, x1.diem, x1.tinh, x1.con, x1.diet], [may.sat, may.sat, '12', mauYeu(40) - may.sat, false]);
      eq((await goi(A, { hanh: 'yeuXong', tran: d1.tran, bam: [{ s: 0, k: 'rut' }] })).sat, may.sat, 'đóng lại trận đã xong thì trả kết quả cũ');
      eq((await goi(B, { hanh: 'yeuXong', tran: d1.tran, bam: [] })).loi, 'khongCoTran', 'không đóng trận người khác');
      eq((await goi(A, { hanh: 'bangTinh' })).yeu.trum, { nay: { ten: null, sat: may.sat, toi: true }, truoc: null }, 'A giữ danh hiệu Trừ yêu Phú Thọ');
      eq((await goi(C, { hanh: 'bangTinh' })).yeu.trum, { nay: null, truoc: null }, 'tỉnh C chưa ai trừ yêu');
      eq((await goi(null, { hanh: 'bangTinh' })).yeu.trum, null, 'chưa đăng nhập thì không có');
      const toiA = (await goi(A, { hanh: 'bangTinh' })).toi;
      eq([toiA.diemMua, toiA.diemNgay], [may.sat, 0], 'điểm trận vào điểm mùa, không vào trần góp ngày');

      // B: hệ số 1, điểm về Hà Nội.
      const d2 = await danh(B);
      eq(d2.he, 1);
      const x2 = await goi(B, { hanh: 'yeuXong', tran: d2.tran, bam: [] });
      eq(x2.sat, danhYeu(maChuan, d2.quan, loai, d2.seed, [], 1).sat);
      eq(x2.tinh, '01');

      // Người khác cùng tỉnh hạ nhiều hơn thì giữ danh hiệu (tên Đấu thành nếu có).
      await sql`insert into public.nguoi_choi (id, ten, dien, tao_luc, goi_luc) values (${D}, 'Lang Lieu', 7, now(), now())`;
      ok((await goi(D, { hanh: 'chonTinh', tinh: '12' })).ok, 'D ở Phú Thọ');
      const dD = await danh(D);
      await goi(D, { hanh: 'yeuXong', tran: dD.tran, bam: [] });
      await sql`update public.yeu_tran set sat = sat + 1000 where id = ${dD.tran}`;
      const trumA = (await goi(A, { hanh: 'bangTinh' })).yeu.trum.nay;
      eq([trumA.ten, trumA.toi], ['Lang Lieu', false], 'D giữ danh hiệu');

      // Mỗi ngày 3 trận; quá giờ gửi thì như rút quân ở bước đầu.
      const d3 = await danh(A);
      now += CAU_HINH.yeuXongMs + 1;
      eq((await goi(A, { hanh: 'yeuXong', tran: d3.tran, bam: [] })).sat, 0, 'quá giờ thì không hạ được máu nào');
      ok((await danh(A)).ok, 'trận thứ ba');
      eq((await danh(A)).loi, 'hetTran');
      eq((await goi(A, { hanh: 'bangTinh' })).yeu.tranNay, CAU_HINH.yeuTranNgay);

      // Sang ngày sau: còn ít máu thì trận này hạ yêu quái; người đã đánh (A, B) có thưởng, C không.
      now += NGAY;
      await sql`update public.yeu_quai set con = 1 where tuan = ${tuan}`;
      const d5 = await danh(A);
      // C mở trận cùng lúc, gửi kết quả sau khi A đã hạ yêu quái.
      const dC = await danh(C);
      const diemC = (await goi(C, { hanh: 'bangTinh' })).toi.diemMua;
      const x5 = await goi(A, { hanh: 'yeuXong', tran: d5.tran, bam: [] });
      eq([x5.con, x5.diet, x5.diem], [0, true, 1], 'chỉ tính phần máu còn lại');
      eq((await danh(A)).loi, 'yeuDaDiet');
      const xC = await goi(C, { hanh: 'yeuXong', tran: dC.tran, bam: [] });
      ok(xC.sat > 0, 'trận của C vẫn đánh ra sát thương');
      eq([xC.diem, xC.con, xC.diet], [0, 0, false], 'yêu quái đã bị hạ thì không có điểm');
      eq((await goi(C, { hanh: 'bangTinh' })).toi.diemMua, diemC, 'điểm mùa của C không đổi');
      eq((await goi(A, { hanh: 'bangTinh' })).yeu.thuong, [tuan]);
      eq((await goi(B, { hanh: 'bangTinh' })).yeu.thuong, [tuan]);
      eq((await goi(C, { hanh: 'bangTinh' })).yeu.thuong, [], 'đánh sau khi yêu quái đã bị hạ thì không có thưởng');

      // Thứ Sáu: yêu quái đã lui; thưởng vẫn còn.
      now += 2 * NGAY;
      eq((await danh(A)).loi, 'yeuChuaToi');
      const y2 = (await goi(A, { hanh: 'bangTinh' })).yeu;
      eq([y2.mau, y2.thuong], [null, [tuan]]);
    } finally {
      await sql.end();
    }
  },
});
