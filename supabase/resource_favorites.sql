-- Recursos guardados nos favoritos de cada utilizador
create table public.resource_favorites (
  user_id uuid not null default auth.uid()
    references auth.users (id) on delete cascade,
  resource_id uuid not null
    references public.resources (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, resource_id)
);

-- Segurança: cada utilizador só vê e mexe nos seus próprios favoritos
alter table public.resource_favorites enable row level security;

create policy "Ver os próprios favoritos"
  on public.resource_favorites for select
  using ((select auth.uid()) = user_id);

create policy "Guardar os próprios favoritos"
  on public.resource_favorites for insert
  with check ((select auth.uid()) = user_id);

create policy "Remover os próprios favoritos"
  on public.resource_favorites for delete
  using ((select auth.uid()) = user_id);
