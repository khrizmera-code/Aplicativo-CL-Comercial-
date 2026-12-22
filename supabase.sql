-- Ejecutar en Supabase → SQL Editor (administrador: alonsomera@gmail.com)
create table public.firmas (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  codigo text not null check (length(codigo) <= 60),
  contrato text not null check (length(contrato) <= 60),
  direccion text not null check (length(direccion) <= 200),
  nombre text not null check (length(nombre) between 5 and 100),
  cedula text not null check (cedula ~ '^[0-9]{5,15}$'),
  firma text not null check (firma like 'data:image/png;base64,%' and length(firma) < 500000),
  carta jsonb not null check (length(carta::text) < 20000),
  unique (codigo, contrato, cedula)
);
alter table public.firmas enable row level security;
revoke all on public.firmas from anon, authenticated;
grant insert (codigo, contrato, direccion, nombre, cedula, firma, carta) on public.firmas to anon;
grant select on public.firmas to authenticated;
create policy firmar on public.firmas for insert to anon with check (true);
create policy solo_admin on public.firmas for select to authenticated
  using (auth.jwt() ->> 'email' = 'alonsomera@gmail.com');
