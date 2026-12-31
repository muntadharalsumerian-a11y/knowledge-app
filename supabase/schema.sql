create table sections (
  id text primary key, title text not null,
  text text not null default '', sort int not null default 0);
create table items (
  id bigint generated always as identity primary key,
  section_id text not null references sections(id) on delete cascade,
  type text not null check (type in ('img','video','audio')),
  title text not null, url text not null default '');

-- الزوار يقرأون فقط
alter table sections enable row level security;
alter table items enable row level security;
create policy "read sections" on sections for select using (true);
create policy "read items" on items for select using (true);
grant select on sections, items to anon;

insert into sections values
 ('yoga','اليوغا','شرح مختصر عن اليوغا.',1),
 ('breath','التنفس','تمارين التنفس.',2),
 ('chakra','الكونداليني والشاكرات','شرح الشاكرات.',3),
 ('zodiac','الأبراج','أسماء الأبراج وشرحها.',4),
 ('freq','الترددات','أصوات للنوم والراحة والاسترخاء.',5);
insert into items (section_id,type,title) values
 ('yoga','video','درس للمبتدئين'),
 ('freq','audio','تردد النوم'),
 ('freq','audio','تردد الراحة'),
 ('freq','audio','تردد الاسترخاء');
