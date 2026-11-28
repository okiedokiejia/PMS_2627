-- Recursos de apoio para cuidadores informais (iguais para todos os utilizadores)
create table public.resources (
  id uuid primary key default gen_random_uuid(),
  category text not null
    check (category in ('mental_health', 'rights', 'social_support', 'caregiver_networks', 'daily_life')),
  title text not null,
  summary text not null,
  description text not null,
  provider text,
  phone text,
  website text,
  sort_order smallint not null default 0,
  created_at timestamptz not null default now()
);

-- Segurança: quem tem sessão iniciada pode consultar os recursos
alter table public.resources enable row level security;

create policy "Ver os recursos"
  on public.resources for select
  to authenticated
  using (true);

-- Recursos iniciais
insert into public.resources
  (category, title, summary, description, provider, phone, website, sort_order)
values
  (
    'rights',
    'Estatuto do Cuidador Informal',
    'Pedir o estatuto e os apoios',
    'Sabe como pedir o reconhecimento do estatuto e a que apoios tens acesso: formação, aconselhamento, grupos de autoajuda e descanso do cuidador.',
    'Segurança Social',
    '300 502 502',
    'https://www.gov.pt/servicos/requerer-o-reconhecimento-do-estatuto-do-cuidador-informal',
    1
  ),
  (
    'rights',
    'Subsídio de apoio ao cuidador',
    'Apoio mensal ao cuidador principal',
    'Sabe se tens direito ao apoio mensal para o cuidador informal principal e como o pedir.',
    'Segurança Social',
    '300 502 502',
    'https://www.gov.pt/servicos/requerer-o-subsidio-de-apoio-ao-cuidador-informal-principal',
    2
  ),
  (
    'social_support',
    'Descanso do cuidador',
    'Tempo para descansar',
    'Sabe como ter períodos de descanso enquanto a pessoa de quem cuidas fica temporariamente em cuidados continuados, num lar ou com apoio domiciliário.',
    'Centro de saúde',
    null,
    'https://www.sns24.gov.pt/pt/tema/cuidador-informal/ser-cuidador-informal/',
    3
  ),
  (
    'mental_health',
    'Autocuidado do cuidador',
    'Cuidar de ti enquanto cuidas',
    'Guia da Ordem dos Psicólogos com conselhos para cuidares da tua saúde psicológica e saberes quando pedir ajuda.',
    'Ordem dos Psicólogos',
    null,
    'https://www.ordemdospsicologos.pt/pt/noticia/5710',
    4
  ),
  (
    'caregiver_networks',
    'Alzheimer Portugal',
    'Grupos e apoio a quem cuida na demência',
    'Grupos de suporte para familiares e amigos, linha de apoio e outros serviços para quem cuida de uma pessoa com demência.',
    'Alzheimer Portugal',
    '963 604 626',
    'https://alzheimerportugal.org/categoria/respostas-e-servicos/servicos-alzheimer-portugal/',
    5
  ),
  (
    'daily_life',
    'Guia prático do cuidador',
    'Informação útil para quem cuida',
    'Informação sobre saúde, apoios, direitos e contactos úteis, reunida num só sítio.',
    'gov.pt',
    null,
    'https://www.gov.pt/guias/guia-pratico-do-cuidador-informal',
    6
  ),
  (
    'mental_health',
    'Lidar com o stress',
    'Stress, cansaço e pausas',
    'Dicas para gerires o stress e o cansaço, técnicas de relaxamento e como fazer pausas enquanto cuidas.',
    'gov.pt',
    null,
    'https://www.gov.pt/guias/aconselhamento',
    7
  ),
  (
    'social_support',
    'Cuidados continuados',
    'Apoio de saúde em casa ou internamento',
    'Cuidados de saúde e apoio social para quem precisa de recuperação ou de apoio prolongado. Se a pessoa de quem cuidas está em casa, fala com a equipa de família do centro de saúde. Se está internada, fala com o hospital.',
    'Centro de saúde ou hospital',
    null,
    'https://www.gov.pt/guias/acesso-a-cuidados-de-saude-para-pessoas-com-doencas-incapacitantes',
    8
  ),
  (
    'caregiver_networks',
    'Portugal AVC',
    'Grupos de ajuda mútua no pós-AVC',
    'Grupos de ajuda mútua gratuitos para sobreviventes de AVC e cuidadores em várias zonas do país, e aconselhamento psicológico à distância sem custos.',
    'Portugal AVC',
    '928 060 600 / 928 146 265',
    'https://www.portugalavc.pt/gams',
    9
  ),
  (
    'daily_life',
    'Formação para cuidadores',
    'Cursos e manuais gratuitos',
    'Curso online gratuito sobre a gestão segura do medicamento e manuais sobre quedas, demência, alimentação e outros temas do dia a dia.',
    'gov.pt',
    null,
    'https://www.gov.pt/guias/oferta-formativa',
    10
  );
