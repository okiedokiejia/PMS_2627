-- Apagar a conta do utilizador e todos os seus dados
create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Utilizador não autenticado';
  end if;

  -- Apagar as metas, os favoritos e os registos diários
  delete from public.weekly_goals where user_id = current_user_id;
  delete from public.resource_favorites where user_id = current_user_id;
  delete from public.daily_logs where user_id = current_user_id;

  -- Apagar a conta
  delete from auth.users where id = current_user_id;
end;
$$;

-- Segurança: só quem tem sessão iniciada pode apagar a própria conta
revoke execute on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
