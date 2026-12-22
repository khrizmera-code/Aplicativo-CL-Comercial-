-- Ejecutar UNA vez en Supabase → SQL Editor. No borra las firmas.
create table public.clientes (
  codigo text primary key check (codigo ~ '^[a-z0-9-]{3,60}$'),
  creado timestamptz not null default now(),
  datos jsonb not null check (length(datos::text) < 20000),
  filas jsonb not null check (length(filas::text) < 3000000)
);
alter table public.clientes enable row level security;
revoke all on public.clientes from anon, authenticated;
grant select, insert, update, delete on public.clientes to authenticated;
create policy solo_admin on public.clientes for all to authenticated
  using (auth.jwt() ->> 'email' = 'alonsomera@gmail.com')
  with check (auth.jwt() ->> 'email' = 'alonsomera@gmail.com');

-- Los firmantes solo pueden pedir UN cliente por su código; no pueden listar los demás
create function public.obtener_cliente(p_codigo text) returns jsonb
language sql stable security definer set search_path = public as $$
  select datos || jsonb_build_object('filas', filas) from public.clientes where codigo = p_codigo
$$;
revoke all on function public.obtener_cliente(text) from public;
grant execute on function public.obtener_cliente(text) to anon, authenticated;
