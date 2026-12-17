-- Ejecutar una sola vez en el SQL Editor del proyecto MoodShirts.
-- Adapta la columna de fecha si se creó como "create_at" y añade el campo de moderación si falta.
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'reviews' and column_name = 'create_at'
  ) and not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'reviews' and column_name = 'created_at'
  ) then
    alter table public.reviews rename column create_at to created_at;
  end if;
end
$$;

alter table public.reviews
  add column if not exists approved boolean not null default false;

alter table public.reviews enable row level security;

grant select, insert on table public.reviews to anon;

drop policy if exists "Public can read approved reviews" on public.reviews;
drop policy if exists "Visitors can submit reviews for moderation" on public.reviews;
drop policy if exists "Visitors can submit reviews for automatic publication" on public.reviews;

create policy "Public can read approved reviews"
on public.reviews
for select
to anon
using (approved = true);

create policy "Visitors can submit reviews for automatic publication"
on public.reviews
for insert
to anon
with check (approved = true);
