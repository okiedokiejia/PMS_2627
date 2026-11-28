-- Permitir registos só com o humor (guardados a partir da página inicial)
-- O stress passa a ser opcional; quando existe, continua a ter de estar entre 1 e 5
alter table public.daily_logs
  alter column stress drop not null;