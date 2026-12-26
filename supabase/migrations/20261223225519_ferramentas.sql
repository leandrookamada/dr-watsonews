-- Fichas do Laboratório 221B. Mesmo modelo das outras tabelas do cofre:
-- RLS ligado e sem políticas = nada público; só a chave secreta (service_role) acessa.
create table public.ferramentas (
  id text primary key,                 -- nome do arquivo sem .md: <slug>
  data date not null,                  -- última revisão
  area text not null default 'ferramentas',
  categoria text not null,
  titulo text not null,
  resumo text not null,
  versao text not null,
  licenca text not null,
  recomendacao text not null check (recomendacao in ('ADOTAR', 'EXPERIMENTAR', 'SITUACIONAL', 'EVITAR')),
  nota numeric(2,1) not null check (nota between 0 and 5),
  lab text not null,
  tags text[] not null default '{}',
  corpo text not null,                 -- markdown sem o frontmatter
  anexos jsonb not null default '{}' check (jsonb_typeof(anexos) = 'object'), -- caminho relativo -> texto do arquivo
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create trigger ferramentas_atualizacao before update on public.ferramentas
  for each row when (old.* is distinct from new.*) execute function public.marcar_atualizacao();

alter table public.ferramentas enable row level security;
revoke all on public.ferramentas from anon, authenticated;
grant select, insert, update, delete on public.ferramentas to service_role;
