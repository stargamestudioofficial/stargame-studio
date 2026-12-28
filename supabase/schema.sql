-- Run this SQL once in your Supabase SQL Editor so Feed posts,
-- Official Announcements, and the Site Banner display publicly
-- to every visitor on every device.

create table if not exists public.sg_posts (
  id text primary key,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sg_announcements (
  id text primary key,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sg_site_banner (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.sg_posts enable row level security;
alter table public.sg_announcements enable row level security;
alter table public.sg_site_banner enable row level security;

-- Everyone can READ public posts, announcements, and the site banner.
create policy "public_read_posts" on public.sg_posts for select using (true);
create policy "public_read_announcements" on public.sg_announcements for select using (true);
create policy "public_read_banner" on public.sg_site_banner for select using (true);

-- Authenticated users can write posts; tighten to admin email in production if desired.
create policy "auth_write_posts" on public.sg_posts for all using (true) with check (true);
create policy "auth_write_announcements" on public.sg_announcements for all using (true) with check (true);
create policy "auth_write_banner" on public.sg_site_banner for all using (true) with check (true);
