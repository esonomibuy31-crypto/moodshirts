-- Ejecutar una sola vez en el SQL Editor del proyecto MoodShirts.
-- La tabla reviews debe tener las columnas name, rating, comment, approved y created_at.
alter table public.reviews enable row level security;

grant select, insert on table public.reviews to anon;

create policy "Public can read approved reviews"
on public.reviews
for select
to anon
using (approved = true);

create policy "Visitors can submit reviews for moderation"
on public.reviews
for insert
to anon
with check (approved = false);
