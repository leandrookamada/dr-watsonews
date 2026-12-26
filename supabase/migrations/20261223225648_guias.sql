-- Guias da Baker Street e registro de validação. Mesmo modelo das outras tabelas do cofre:
-- RLS ligado e sem políticas = nada público; só a chave secreta (service_role) acessa.
create table public.guias (
  id text primary key,                 -- nome do arquivo sem .md: AAAA-MM-DD-<slug>
  data date not null,
  categoria text not null,
  titulo text not null,
  resumo text not null,
  rascunho boolean not null default true, -- só a pessoa publica
  tags text[] not null default '{}',
  corpo text not null,                 -- markdown sem o frontmatter
  anexos jsonb not null default '{}' check (jsonb_typeof(anexos) = 'object'), -- caminho relativo -> imagem em base64
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table public.validacoes (
  id text primary key,                 -- nome do arquivo sem .md
  corpo text not null,                 -- markdown inteiro
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create trigger guias_atualizacao before update on public.guias
  for each row when (old.* is distinct from new.*) execute function public.marcar_atualizacao();
create trigger validacoes_atualizacao before update on public.validacoes
  for each row when (old.* is distinct from new.*) execute function public.marcar_atualizacao();

alter table public.guias enable row level security;
alter table public.validacoes enable row level security;
revoke all on public.guias, public.validacoes from anon, authenticated;
grant select, insert, update, delete on public.guias, public.validacoes to service_role;
