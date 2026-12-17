-- Presentes: entregas especiais da Thata (individuais ou coletivas)
-- Aditivo: não altera nenhuma tabela, política ou dado existente.

create table if not exists public.presentes (
  id uuid primary key default gen_random_uuid(),
  consulente_id uuid not null references public.perfis(id) on delete cascade,
  lote uuid not null,                         -- agrupa uma mesma entrega para várias pessoas
  titulo text not null,                       -- aceita {nome}
  mensagem text not null,                     -- aceita {nome} e **destaque**
  imagem text,                                -- caminho no app ou URL pública
  imagem_estilo text not null default 'foto' check (imagem_estilo in ('foto','recorte')),
  botao text not null default 'Abrir meu presente',
  destino text,                               -- '#/trilha', '#/sobre', 'item:<título>', 'https://...'
  status text not null default 'pendente' check (status in ('pendente','adiado','aberto')),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  adiado_em timestamptz,
  aberto_em timestamptz
);
create index if not exists presentes_consulente_idx on public.presentes(consulente_id);
create index if not exists presentes_lote_idx on public.presentes(lote);

alter table public.presentes enable row level security;
revoke all on public.presentes from anon;

create policy presentes_ler on public.presentes for select to authenticated
  using ((consulente_id = (select auth.uid()) and ativo) or (select privado.eh_admin()));
create policy presentes_admin_inserir on public.presentes for insert to authenticated
  with check ((select privado.eh_admin()));
create policy presentes_admin_editar on public.presentes for update to authenticated
  using ((select privado.eh_admin())) with check ((select privado.eh_admin()));
create policy presentes_admin_apagar on public.presentes for delete to authenticated
  using ((select privado.eh_admin()));

-- A consulente só pode registrar que abriu ou adiou o próprio presente
create or replace function public.presente_marcar(p_id uuid, p_status text)
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  if p_status not in ('adiado','aberto') then raise exception 'status inválido'; end if;
  update public.presentes
     set status = p_status,
         adiado_em = case when p_status = 'adiado' then now() else adiado_em end,
         aberto_em = case when p_status = 'aberto' then now() else aberto_em end
   where id = p_id and consulente_id = (select auth.uid()) and ativo and status <> 'aberto';
end;
$$;
revoke all on function public.presente_marcar(uuid, text) from public, anon;
grant execute on function public.presente_marcar(uuid, text) to authenticated;

-- Imagens dos presentes (leitura pública; envio só pela terapeuta)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('presentes', 'presentes', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy presentes_admin_enviar on storage.objects for insert to authenticated
  with check (bucket_id = 'presentes' and (select privado.eh_admin()));
create policy presentes_admin_trocar on storage.objects for update to authenticated
  using (bucket_id = 'presentes' and (select privado.eh_admin()));
create policy presentes_admin_apagar_img on storage.objects for delete to authenticated
  using (bucket_id = 'presentes' and (select privado.eh_admin()));
grant select, insert, update, delete on public.presentes to authenticated;
