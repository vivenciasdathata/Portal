-- Vivências da Thata — estrutura do portal com login
-- Perfis: 'admin' (terapeuta) e 'consulente'

create table public.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  papel text not null default 'consulente' check (papel in ('admin','consulente')),
  nome text not null,                     -- primeiro nome, exibido na saudação
  usuario text unique,                    -- login da consulente (nome de usuário)
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

-- Ficha clínica: SOMENTE a terapeuta lê/escreve
create table public.fichas (
  consulente_id uuid primary key references public.perfis(id) on delete cascade,
  nome_completo text,
  data_nascimento date,
  queixa text,
  fase text,
  observacoes text,
  atualizado_em timestamptz not null default now()
);

-- Itens da jornada de cada consulente (material, áudios, meditação, encontro…)
create table public.itens (
  id uuid primary key default gen_random_uuid(),
  consulente_id uuid not null references public.perfis(id) on delete cascade,
  secao text not null,                    -- ex.: 'Sentido Biológico', 'Integração e sustentação'
  tipo text not null check (tipo in ('pdf','audio','video','meditacao','imagem','texto','encontro','calendario','relato')),
  titulo text not null,
  subtitulo text,
  descricao text,
  url text,                               -- link do YouTube etc.
  arquivo text,                           -- caminho no cofre 'materiais' (<consulente_id>/arquivo.pdf)
  capa text,                              -- URL pública de imagem de capa (opcional)
  dados jsonb not null default '{}'::jsonb, -- extras (data do encontro, nº de dias, afirmação…)
  ordem int not null default 0,
  liberado boolean not null default false,
  liberado_em timestamptz,
  criado_em timestamptz not null default now()
);
create index itens_consulente_idx on public.itens(consulente_id, ordem);

-- Progresso: itens concluídos e dias do calendário
create table public.progresso (
  consulente_id uuid not null references public.perfis(id) on delete cascade,
  item_id uuid not null references public.itens(id) on delete cascade,
  dia int not null default 0,             -- 0 = item concluído; 1..21 = dia do calendário
  feito_em timestamptz not null default now(),
  primary key (item_id, dia)
);
create index progresso_consulente_idx on public.progresso(consulente_id);

-- Função auxiliar: quem está logada é a terapeuta?
create or replace function public.eh_admin()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from public.perfis p where p.id = (select auth.uid()) and p.papel = 'admin');
$$;
revoke all on function public.eh_admin() from public, anon;
grant execute on function public.eh_admin() to authenticated;

-- Segurança por linha
alter table public.perfis    enable row level security;
alter table public.fichas    enable row level security;
alter table public.itens     enable row level security;
alter table public.progresso enable row level security;

-- perfis: cada uma vê o próprio; admin vê e edita todos
create policy perfis_ler on public.perfis for select to authenticated
  using (id = (select auth.uid()) or (select public.eh_admin()));
create policy perfis_admin_editar on public.perfis for update to authenticated
  using ((select public.eh_admin())) with check ((select public.eh_admin()));
create policy perfis_admin_inserir on public.perfis for insert to authenticated
  with check ((select public.eh_admin()));
create policy perfis_admin_apagar on public.perfis for delete to authenticated
  using ((select public.eh_admin()));

-- fichas: só admin
create policy fichas_admin on public.fichas for all to authenticated
  using ((select public.eh_admin())) with check ((select public.eh_admin()));

-- itens: consulente vê só os seus e liberados; admin faz tudo
create policy itens_ler on public.itens for select to authenticated
  using ((consulente_id = (select auth.uid()) and liberado) or (select public.eh_admin()));
create policy itens_admin_inserir on public.itens for insert to authenticated
  with check ((select public.eh_admin()));
create policy itens_admin_editar on public.itens for update to authenticated
  using ((select public.eh_admin())) with check ((select public.eh_admin()));
create policy itens_admin_apagar on public.itens for delete to authenticated
  using ((select public.eh_admin()));

-- progresso: consulente marca/desmarca o próprio, apenas em itens liberados dela
create policy progresso_ler on public.progresso for select to authenticated
  using (consulente_id = (select auth.uid()) or (select public.eh_admin()));
create policy progresso_marcar on public.progresso for insert to authenticated
  with check (
    consulente_id = (select auth.uid())
    and exists (select 1 from public.itens i where i.id = item_id and i.consulente_id = (select auth.uid()) and i.liberado)
  );
create policy progresso_desmarcar on public.progresso for delete to authenticated
  using (consulente_id = (select auth.uid()) or (select public.eh_admin()));

-- Anônimos não acessam nada
revoke all on public.perfis, public.fichas, public.itens, public.progresso from anon;

-- Cofre privado de PDFs e imagens
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('materiais', 'materiais', false, 20971520, array['application/pdf','image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy materiais_ler on storage.objects for select to authenticated
  using (
    bucket_id = 'materiais'
    and (
      (select public.eh_admin())
      or exists (
        select 1 from public.itens i
        where i.arquivo = storage.objects.name
          and i.consulente_id = (select auth.uid())
          and i.liberado
      )
    )
  );
create policy materiais_admin_enviar on storage.objects for insert to authenticated
  with check (bucket_id = 'materiais' and (select public.eh_admin()));
create policy materiais_admin_editar on storage.objects for update to authenticated
  using (bucket_id = 'materiais' and (select public.eh_admin()));
create policy materiais_admin_apagar on storage.objects for delete to authenticated
  using (bucket_id = 'materiais' and (select public.eh_admin()));
