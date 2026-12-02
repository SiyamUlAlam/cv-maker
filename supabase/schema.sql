create table if not exists cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null default 'My CV',
  template text not null default 'academic',
  data jsonb not null default '{}',
  show_personal boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table cvs enable row level security;
create policy "own cvs read"   on cvs for select using (auth.uid() = user_id);
create policy "own cvs insert" on cvs for insert with check (auth.uid() = user_id);
create policy "own cvs update" on cvs for update using (auth.uid() = user_id);
create policy "own cvs delete" on cvs for delete using (auth.uid() = user_id);
