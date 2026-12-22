begin;

create table public.saved_containers (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  encrypted_payload text not null check (char_length(encrypted_payload) between 40 and 160000),
  slip_count integer not null check (slip_count between 0 and 18),
  revision integer not null default 1 check (revision > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index saved_containers_owner_updated on public.saved_containers (user_id, updated_at desc);

create function public.touch_saved_container()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := now();
  return new;
end;
$$;

create trigger touch_saved_container_before_update
before update on public.saved_containers for each row execute function public.touch_saved_container();

alter table public.saved_containers enable row level security;
revoke all on public.saved_containers from public, anon, authenticated;
grant select, delete on public.saved_containers to authenticated;
grant insert (id, user_id, encrypted_payload, slip_count) on public.saved_containers to authenticated;
grant update (encrypted_payload, slip_count) on public.saved_containers to authenticated;

create policy "Read own saved containers" on public.saved_containers for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own saved containers" on public.saved_containers for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own saved containers" on public.saved_containers for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Delete own saved containers" on public.saved_containers for delete to authenticated using ((select auth.uid()) = user_id);

commit;
