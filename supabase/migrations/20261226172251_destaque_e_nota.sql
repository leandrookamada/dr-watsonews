-- O que o jornal aceita e as tabelas recusavam ou perdiam:
-- confiança com decimal, guia fixado no topo da área e ficha sem nota (menos de 3 critérios com dado).
alter table public.noticias
  alter column confianca type numeric;
alter table public.guias
  add column destaque boolean not null default false;
alter table public.ferramentas
  alter column nota drop not null;
