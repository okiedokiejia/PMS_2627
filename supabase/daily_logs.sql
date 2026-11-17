-- Registos diários do cuidador (um por utilizador por dia)
create table public.daily_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  log_date date not null,
  mood smallint not null check (mood between 1 and 5),
  stress smallint not null check (stress between 1 and 5),
  slept_well text check (slept_well in ('yes', 'partial', 'no')),
  felt_tired text check (felt_tired in ('yes', 'partial', 'no')),
  self_time text check (self_time in ('yes', 'partial', 'no')),
  had_help text check (had_help in ('yes', 'no')),
  note text check (char_length(note) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, log_date)
);

-- Segurança: cada utilizador só vê e mexe nos seus próprios registos
alter table public.daily_logs enable row level security;

create policy "Ver os próprios registos"
  on public.daily_logs for select
  using ((select auth.uid()) = user_id);

create policy "Criar os próprios registos"
  on public.daily_logs for insert
  with check ((select auth.uid()) = user_id);

create policy "Atualizar os próprios registos"
  on public.daily_logs for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Apagar os próprios registos"
  on public.daily_logs for delete
  using ((select auth.uid()) = user_id);