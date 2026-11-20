-- Apagar a própria conta (os registos em daily_logs são apagados em cascata)
create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Utilizador não autenticado';
  end if;

  delete from auth.users where id = auth.uid();
end;
$$;

-- Só utilizadores com sessão iniciada podem chamar a função
revoke execute on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
