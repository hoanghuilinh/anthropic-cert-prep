-- Bảng lưu tiến độ học, một dòng mỗi người dùng (chạy trong SQL Editor của Supabase).
-- Cột data là một Snapshot (xem src/lib/syncMerge.ts). RLS: mỗi người chỉ đọc và ghi dòng của mình.
create table public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- Chỉ người đã đăng nhập mới dùng được bảng này (khách chưa đăng nhập thì không).
grant select, insert, update on public.progress to authenticated;

create policy "read own progress" on public.progress
  for select using ((select auth.uid()) = user_id);
create policy "insert own progress" on public.progress
  for insert with check ((select auth.uid()) = user_id);
create policy "update own progress" on public.progress
  for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
