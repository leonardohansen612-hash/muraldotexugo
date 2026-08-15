create extension if not exists pgcrypto;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Anônimo',
  message text not null default '',
  image_url text not null default '',
  source text not null default 'qr',
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;

-- MVP: leitura pública e criação pública; atualização/exclusão públicas para simplificar o primeiro deploy.
-- Antes de uso definitivo, recomendamos proteger ações de admin com autenticação/Edge Function.
create policy "public read posts" on public.posts for select using (true);
create policy "public create posts" on public.posts for insert with check (true);
create policy "public update posts" on public.posts for update using (true) with check (true);
create policy "public delete posts" on public.posts for delete using (true);

insert into storage.buckets (id, name, public)
values ('mural','mural',true)
on conflict (id) do update set public = true;

create policy "public mural uploads" on storage.objects for insert with check (bucket_id='mural');
create policy "public mural read" on storage.objects for select using (bucket_id='mural');
