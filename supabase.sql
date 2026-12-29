-- Run once in a dedicated Supabase project.
begin;
create table public.portfolio_owners (
  id uuid primary key references auth.users(id) on delete cascade
);
create table public.portfolio (
  id int primary key check (id = 1),
  revision integer not null default 0,
  content jsonb
);
insert into public.portfolio (id) values (1);

alter table public.portfolio_owners enable row level security;
alter table public.portfolio enable row level security;
revoke all on public.portfolio_owners, public.portfolio from anon, authenticated, public;
grant select on public.portfolio_owners to authenticated;
grant select on public.portfolio to anon, authenticated;
grant update (revision, content) on public.portfolio to authenticated;

create policy own_membership on public.portfolio_owners for select to authenticated
  using (id = (select auth.uid()));
create policy read_published on public.portfolio for select to anon, authenticated using (true);
create policy publish_portfolio on public.portfolio for update to authenticated
  using (exists (select 1 from public.portfolio_owners where id = (select auth.uid())))
  with check (exists (select 1 from public.portfolio_owners where id = (select auth.uid())));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-images', 'portfolio-images', true, 5242880,
        array['image/png','image/jpeg','image/webp']);
create policy add_portfolio_image on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-images' and
    exists (select 1 from public.portfolio_owners where id = (select auth.uid())));
commit;
