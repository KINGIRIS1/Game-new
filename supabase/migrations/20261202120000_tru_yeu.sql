-- Trừ yêu: yêu quái cổ tích đánh chung cả nước (docs/thiet-ke.md, Kế hoạch: Trừ yêu, công trình tỉnh, kiểu đánh giặc
-- chung mới). Như các bảng tỉnh: mọi lệnh đi qua Edge Function `dau-thanh`; máy khách không đọc ghi thẳng.

-- Yêu quái mỗi tuần (loại tính từ số tuần, `yeuTuan`): máu chung cả nước lúc hiện ra (theo số người có điểm tỉnh tuần
-- trước), máu còn, lúc bị hạ. Dòng được tạo khi có người xem hay đánh lúc yêu quái đang hiện.
create table public.yeu_quai (
  tuan integer primary key,
  loai text not null check (loai ~ '^[a-zA-Z]{2,20}$'),
  mau integer not null check (mau > 0),
  con integer not null check (con >= 0),
  diet timestamptz
);

-- Trận Trừ yêu: bắt đầu (`yeuDanh`) cất bản chụp, quân, hạt giống, hệ số chức; xong (`yeuXong`) máy chủ đánh lại, ghi
-- sát thương, điểm tỉnh mình, rồi bỏ bản chụp cho nhẹ.
create table public.yeu_tran (
  id bigint generated always as identity primary key,
  nguoi uuid not null references auth.users (id) on delete cascade,
  tuan integer not null,
  loai text not null,
  tinh_ta text not null check (tinh_ta ~ '^[0-9]{2}$'),
  ngay integer not null,
  he real not null,
  seed bigint not null,
  ban_chup text not null,
  quan jsonb not null,
  bat_dau timestamptz not null default now(),
  xong boolean not null default false,
  sat integer,
  ket_qua jsonb
);
create index yeu_tran_ngay on public.yeu_tran (nguoi, ngay);
create index yeu_tran_tuan on public.yeu_tran (tuan);

alter table public.yeu_quai enable row level security;
alter table public.yeu_tran enable row level security;
revoke all on public.yeu_quai, public.yeu_tran from anon, authenticated;

-- Dọn thêm trận Trừ yêu cũ quá 60 ngày, yêu quái cũ quá 9 tuần.
create or replace function public.don_viet_nam() returns void
language sql
set search_path = ''
as $$
  delete from public.tinh_diem where ngay < floor((extract(epoch from now()) + 25200) / 86400)::int - 120;
  delete from public.giac_tran where bat_dau < now() - interval '60 days';
  delete from public.giac_chung where tuan < floor((extract(epoch from now()) + 25200 + 3 * 86400) / 604800)::int - 9;
  delete from public.tinh_dau where tuan < floor((extract(epoch from now()) + 25200 + 3 * 86400) / 604800)::int - 10;
  delete from public.mua_ket where mua < floor((extract(epoch from now()) + 25200 + 3 * 86400) / 604800 / 4)::int - 13;
  delete from public.yeu_tran where bat_dau < now() - interval '60 days';
  delete from public.yeu_quai where tuan < floor((extract(epoch from now()) + 25200 + 3 * 86400) / 604800)::int - 9;
$$;
revoke execute on function public.don_viet_nam() from public, anon, authenticated;
