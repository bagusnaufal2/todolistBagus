create extension if not exists "pgcrypto";

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title varchar(120) not null,
  description text,
  priority varchar(10) not null default 'medium' check (priority in ('low', 'medium', 'high')),
  status varchar(10) not null default 'pending' check (status in ('pending', 'completed')),
  deadline timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_tasks_user_id on public.tasks(user_id);
create index if not exists idx_tasks_status on public.tasks(status);
create index if not exists idx_tasks_priority on public.tasks(priority);
create index if not exists idx_tasks_deadline on public.tasks(deadline);

alter table public.tasks enable row level security;

-- Policy ini tetap aman walau backend menggunakan service-role key,
-- dan juga berguna bila suatu saat frontend langsung baca data ke Supabase.
create policy if not exists "Users can read own tasks"
on public.tasks
for select
to authenticated
using (auth.uid() = user_id);

create policy if not exists "Users can create own tasks"
on public.tasks
for insert
to authenticated
with check (auth.uid() = user_id);

create policy if not exists "Users can update own tasks"
on public.tasks
for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy if not exists "Users can delete own tasks"
on public.tasks
for delete
to authenticated
using (auth.uid() = user_id);
