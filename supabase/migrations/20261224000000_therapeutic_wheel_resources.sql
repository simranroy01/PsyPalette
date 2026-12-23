insert into public.workspace_resources (id) values
  ('ifs-parts-mapping-wheel'),
  ('dbt-skills-wheel'),
  ('schema-modes-wheel')
on conflict do nothing;
