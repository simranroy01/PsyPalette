begin;

-- Existing encrypted rows are retained so their contents can be combined by
-- the application, which has the encryption key. Block any new duplicate.
create function public.require_single_saved_container()
returns trigger language plpgsql set search_path = '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id::text, 0));
  if exists (select 1 from public.saved_containers where user_id = new.user_id) then
    raise unique_violation using message = 'This account already has a saved jar.';
  end if;
  return new;
end;
$$;

create trigger require_single_saved_container_before_insert
before insert on public.saved_containers for each row execute function public.require_single_saved_container();

-- Install the database-level unique index whenever the existing data permits.
do $$
begin
  if not exists (select user_id from public.saved_containers group by user_id having count(*) > 1) then
    create unique index saved_containers_one_per_account on public.saved_containers (user_id);
  end if;
end;
$$;

-- Commit the encrypted combined contents and remove the older copies together.
-- SECURITY INVOKER retains the account's existing RLS and column privileges.
create function public.combine_saved_containers(
  p_id uuid, p_revision integer, p_source_ids uuid[], p_source_revisions integer[],
  p_encrypted_payload text, p_slip_count integer
)
returns setof public.saved_containers language plpgsql security invoker set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  current_jar public.saved_containers%rowtype;
  matched integer;
begin
  if owner_id is null or cardinality(p_source_ids) is null or cardinality(p_source_ids) < 1
    or cardinality(p_source_ids) <> cardinality(p_source_revisions) or p_id = any(p_source_ids) then
    return;
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(owner_id::text, 0));
  select * into current_jar from public.saved_containers
    where id = p_id and user_id = owner_id and revision = p_revision for update;
  if not found then return; end if;
  perform 1 from public.saved_containers as jar
    join unnest(p_source_ids, p_source_revisions) as source(id, revision)
      on jar.id = source.id and jar.revision = source.revision
    where jar.user_id = owner_id for update of jar;
  get diagnostics matched = row_count;
  if matched <> cardinality(p_source_ids) then return; end if;
  update public.saved_containers set encrypted_payload = p_encrypted_payload, slip_count = p_slip_count
    where id = p_id and user_id = owner_id and revision = p_revision returning * into current_jar;
  if not found then return; end if;
  delete from public.saved_containers where user_id = owner_id and id = any(p_source_ids);
  get diagnostics matched = row_count;
  if matched <> cardinality(p_source_ids) then raise exception 'Saved jar contents changed'; end if;
  return next current_jar;
end;
$$;

revoke execute on function public.combine_saved_containers(uuid, integer, uuid[], integer[], text, integer) from public, anon, authenticated;
grant execute on function public.combine_saved_containers(uuid, integer, uuid[], integer[], text, integer) to authenticated;

commit;
