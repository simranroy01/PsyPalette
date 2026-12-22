begin;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 60),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function public.create_workspace_profile()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), 60))
  on conflict (id) do nothing;
  return new;
end;
$$;
revoke execute on function public.create_workspace_profile() from public, anon, authenticated;
create trigger create_workspace_profile_after_signup
after insert on auth.users for each row execute function public.create_workspace_profile();

insert into public.profiles (id, full_name)
select id, left(trim(coalesce(raw_user_meta_data ->> 'full_name', '')), 60)
from auth.users on conflict (id) do nothing;

create function public.touch_workspace_profile()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger touch_workspace_profile_before_update
before update on public.profiles for each row execute function public.touch_workspace_profile();

alter table public.profiles enable row level security;
revoke all on public.profiles from public, anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
create policy "Read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "Update own profile" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Stable IDs from lib/activity-catalog.ts. Only non-clinical resource metadata belongs here.
create table public.workspace_resources (id text primary key);
insert into public.workspace_resources (id) values
  ('emotion-explorer'), ('flashcards'), ('animation-sample'), ('sorting-layout'),
  ('mapping-studio'), ('leaves-on-a-stream'), ('tug-of-war-with-a-monster'),
  ('passengers-on-the-bus'), ('dropping-anchor'), ('quicksand'), ('the-unwelcome-guest'),
  ('chinese-finger-trap'), ('the-chessboard'), ('container-exercise');
alter table public.workspace_resources enable row level security;
revoke all on public.workspace_resources from public, anon, authenticated;

create table public.favourites (
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  resource_id text not null references public.workspace_resources(id),
  created_at timestamptz not null default now(),
  primary key (user_id, resource_id)
);
alter table public.favourites enable row level security;
revoke all on public.favourites from public, anon, authenticated;
grant select, delete on public.favourites to authenticated;
grant insert (user_id, resource_id) on public.favourites to authenticated;
create policy "Read own favourites" on public.favourites for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own favourites" on public.favourites for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Delete own favourites" on public.favourites for delete to authenticated using ((select auth.uid()) = user_id);

create table public.recent_resources (
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  resource_id text not null references public.workspace_resources(id),
  opened_at timestamptz not null default now(),
  primary key (user_id, resource_id)
);
create function public.touch_recent_resource()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.opened_at := now();
  return new;
end;
$$;
create trigger touch_recent_resource_before_update
before update on public.recent_resources for each row execute function public.touch_recent_resource();
alter table public.recent_resources enable row level security;
revoke all on public.recent_resources from public, anon, authenticated;
grant select, delete on public.recent_resources to authenticated;
grant insert (user_id, resource_id), update (user_id, resource_id) on public.recent_resources to authenticated;
create policy "Read own recent resources" on public.recent_resources for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own recent resources" on public.recent_resources for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own recent resources" on public.recent_resources for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Delete own recent resources" on public.recent_resources for delete to authenticated using ((select auth.uid()) = user_id);

commit;
