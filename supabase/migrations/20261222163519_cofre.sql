-- Cópia do cofre Obsidian. A fonte é o cofre; scripts/supabase.mjs grava aqui por id.
-- Acesso: só a chave secreta (service_role). RLS ligado e sem políticas = nada público.

create table public.noticias (
  id text primary key,                 -- nome do arquivo sem .md: AAAA-MM-DD-<slug>
  data date not null,
  area text not null,
  secao text,
  titulo text not null,
  veredito text check (veredito in ('CONFIRMADO', 'PROVÁVEL', 'EXAGERADO', 'NÃO VERIFICÁVEL', 'BULLSHIT')),
  confianca smallint check (confianca between 0 and 100),
  contestado boolean not null default false,
  checagem text,
  tags text[] not null default '{}',
  corpo text not null,                 -- markdown sem o frontmatter
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table public.edicoes (
  id text primary key,                 -- AAAA-MM-DD-<área>
  data date not null,
  area text not null,
  tags text[] not null default '{}',
  corpo text not null,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table public.dossies (
  id text primary key,
  data date not null,
  area text not null,
  titulo text not null,
  tags text[] not null default '{}',
  corpo text not null,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index noticias_area_data_idx on public.noticias (area, data desc);
create index noticias_tags_idx on public.noticias using gin (tags);
create index edicoes_area_data_idx on public.edicoes (area, data desc);

-- atualizado_em só muda quando o conteúdo muda; reenviar o cofre inteiro não mexe nele.
create function public.marcar_atualizacao() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.atualizado_em := now();
  return new;
end $$;
revoke execute on function public.marcar_atualizacao() from public, anon, authenticated;

create trigger noticias_atualizacao before update on public.noticias
  for each row when (old.* is distinct from new.*) execute function public.marcar_atualizacao();
create trigger edicoes_atualizacao before update on public.edicoes
  for each row when (old.* is distinct from new.*) execute function public.marcar_atualizacao();
create trigger dossies_atualizacao before update on public.dossies
  for each row when (old.* is distinct from new.*) execute function public.marcar_atualizacao();

alter table public.noticias enable row level security;
alter table public.edicoes enable row level security;
alter table public.dossies enable row level security;

revoke all on public.noticias, public.edicoes, public.dossies from anon, authenticated;
grant select, insert, update, delete on public.noticias, public.edicoes, public.dossies to service_role;
