-- Parents' side of matching: what they can share and what they'd like to learn. Safe to run more than once.
alter table families add column if not exists can_share text[] not null default '{}';
alter table families add column if not exists want_to_learn text[] not null default '{}';

-- Give the demo families some topics so matching shows the parent side too.
with topics as (
  select array['Managing meltdowns','Sleep routines','School & IEP support','Therapies (OT, speech)',
               'Picky eating','Screen time','Siblings','The diagnosis journey','Self-care for parents',
               'Toilet training','Communication & AAC','Social skills'] as t
)
update families f set
  can_share = (select array_agg(x) from (select unnest(t) x from topics order by md5(f.id::text || x) limit 3) s),
  want_to_learn = (select array_agg(x) from (select unnest(t) x from topics order by md5(x || f.id::text) limit 2) s)
where f.is_demo;
