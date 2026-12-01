-- Demi & Ryleigh, 2026-12-01: adds Juice, Coke and Water to the Non-alcoholic tab.
-- Only needed if supabase_demi_ryleigh_reset.sql was ALREADY run (that file now includes them).
-- Safe to run more than once. Does not touch orders.
with new_drinks (name, description, category, sort) as (values
  ('Juice', '', 'Non-alcoholic', 40),
  ('Coke', '', 'Non-alcoholic', 41),
  ('Lemonade', '', 'Non-alcoholic', 42),
  ('Water', '', 'Non-alcoholic', 43),
  ('Sparkling water', '', 'Non-alcoholic', 44)
)
insert into drinks (name, description, category, sort)
  select m.name, m.description, m.category, m.sort from new_drinks m
  where not exists (select 1 from drinks d where d.name = m.name and d.category = m.category);

-- Keep the tab in order: Punch, Juice, Coke, Lemonade, Water, Sparkling water.
update drinks set sort = 42 where name = 'Lemonade' and category = 'Non-alcoholic';
update drinks set sort = 44 where name = 'Sparkling water' and category = 'Non-alcoholic';
