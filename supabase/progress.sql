-- Bảng lưu tiến độ học, một dòng mỗi người dùng (chạy trong SQL Editor của Supabase).
-- Chạy lại nhiều lần vẫn an toàn. Cột data là một Snapshot (xem src/lib/syncMerge.ts).
-- RLS: mỗi người chỉ đọc và ghi dòng của mình; khách chưa đăng nhập không có quyền.

create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Project tạo với "Grant API access to new tables automatically" tắt, nên phải cấp quyền tay.
grant select, insert, update on public.progress to authenticated;

drop policy if exists "read own progress" on public.progress;
drop policy if exists "insert own progress" on public.progress;
drop policy if exists "update own progress" on public.progress;

create policy "read own progress" on public.progress
  for select using ((select auth.uid()) = user_id);
create policy "insert own progress" on public.progress
  for insert with check ((select auth.uid()) = user_id);
create policy "update own progress" on public.progress
  for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Kiểm tra: phải thấy 6 dòng (3 quyền và 3 quy tắc)
select 'quyền' as loai, privilege_type as ten
  from information_schema.role_table_grants
  where table_schema = 'public' and table_name = 'progress' and grantee = 'authenticated'
union all
select 'quy tắc', policyname from pg_policies where tablename = 'progress';
