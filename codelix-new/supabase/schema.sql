-- ============================================================
-- Codelix admin panel — Supabase schema
-- Run this once in the Supabase SQL Editor (Project > SQL Editor > New query).
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE throughout.
-- ============================================================

-- ───────────── BLOG POSTS ─────────────
create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,               -- markdown, same format as src/data/blogData.js
  cover_image_url text,
  tags text[] not null default '{}',
  read_time text,                      -- e.g. "5 min read" — kept as free text to match existing data
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_published_idx on blog_posts (published, published_at desc);

-- ───────────── CASE STUDIES ─────────────
-- full shape, matching every field the richest static entries use (see
-- internal-ops-erp-case-study in caseStudiesData.js) — not just the core
-- fields every entry has, but every optional section the detail page
-- (CaseStudyDetailV2.jsx) conditionally renders when present: snapshot,
-- challenge images, delivery process, results note, services delivered,
-- core features, why-this-stack, future scalability, a named quote, and
-- the "concept, not a live build" flag. All of the optional ones are
-- nullable/empty-default — the public page already skips each section
-- gracefully when its field is absent, so nothing is required beyond the
-- fields every existing case study already has.
create table if not exists case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  category text not null,              -- one of the CaseStudyV2 filter tabs, e.g. "Web Development"
  industry text,                       -- one of the WorkV2 industry-filter options, e.g. "FinTech"
  tags text[] not null default '{}',   -- tech stack, shown as pills
  tools text[] not null default '{}',  -- usually the same list as tags
  overview text[] not null default '{}',
  outcomes jsonb not null default '[]',
  challenges text[] not null default '{}',
  solutions text[] not null default '{}',
  cover_image_url text,
  is_concept boolean not null default false,
  snapshot jsonb not null default '[]',          -- array of { label, value } — "Engagement at a Glance"
  challenge_image_1_url text,
  challenge_image_1_alt text,
  challenge_image_2_url text,
  challenge_image_2_alt text,
  process jsonb not null default '[]',           -- array of { phase, time, body } — "How We Delivered It"
  results_note text,
  services text[] not null default '{}',         -- "Services Delivered"
  features text[] not null default '{}',         -- "Core Features"
  why_stack text[] not null default '{}',
  scalability text[] not null default '{}',
  quote_text text,
  quote_role text,
  quote_name text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists case_studies_published_idx on case_studies (published, published_at desc);

-- safe to re-run against a database where case_studies was already
-- created from an earlier version of this schema (before the columns
-- above existed) — CREATE TABLE IF NOT EXISTS alone wouldn't add them.
alter table case_studies add column if not exists industry text;
alter table case_studies add column if not exists is_concept boolean not null default false;
alter table case_studies add column if not exists snapshot jsonb not null default '[]';
alter table case_studies add column if not exists challenge_image_1_url text;
alter table case_studies add column if not exists challenge_image_1_alt text;
alter table case_studies add column if not exists challenge_image_2_url text;
alter table case_studies add column if not exists challenge_image_2_alt text;
alter table case_studies add column if not exists process jsonb not null default '[]';
alter table case_studies add column if not exists results_note text;
alter table case_studies add column if not exists services text[] not null default '{}';
alter table case_studies add column if not exists features text[] not null default '{}';
alter table case_studies add column if not exists why_stack text[] not null default '{}';
alter table case_studies add column if not exists scalability text[] not null default '{}';
alter table case_studies add column if not exists quote_text text;
alter table case_studies add column if not exists quote_role text;
alter table case_studies add column if not exists quote_name text;
-- the grid card's shorter title, description and tech tags (empty = use the
-- page's own), and the 1200x630 link-preview image (empty = use the cover)
alter table case_studies add column if not exists card_title text;
alter table case_studies add column if not exists card_description text;
alter table case_studies add column if not exists card_tags text[] not null default '{}';
alter table case_studies add column if not exists share_image_url text;

-- ───────────── TESTIMONIALS ─────────────
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,                           -- e.g. "CEO, Harmony Inc."
  quote text not null,
  avatar_url text,
  is_featured boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists testimonials_featured_idx on testimonials (is_featured, sort_order);

-- ───────────── updated_at auto-touch ─────────────
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists blog_posts_set_updated_at on blog_posts;
create trigger blog_posts_set_updated_at
  before update on blog_posts
  for each row execute function set_updated_at();

drop trigger if exists case_studies_set_updated_at on case_studies;
create trigger case_studies_set_updated_at
  before update on case_studies
  for each row execute function set_updated_at();

-- ───────────── Row Level Security ─────────────
alter table blog_posts enable row level security;
alter table case_studies enable row level security;
alter table testimonials enable row level security;

-- public (anon) can only read published rows
drop policy if exists "Public can read published posts" on blog_posts;
create policy "Public can read published posts"
  on blog_posts for select
  to anon
  using (published = true);

drop policy if exists "Public can read published case studies" on case_studies;
create policy "Public can read published case studies"
  on case_studies for select
  to anon
  using (published = true);

drop policy if exists "Public can read testimonials" on testimonials;
create policy "Public can read testimonials"
  on testimonials for select
  to anon
  using (is_featured = true);

-- authenticated (logged-in admin) can do everything
drop policy if exists "Authenticated full access to posts" on blog_posts;
create policy "Authenticated full access to posts"
  on blog_posts for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated full access to case studies" on case_studies;
create policy "Authenticated full access to case studies"
  on case_studies for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated full access to testimonials" on testimonials;
create policy "Authenticated full access to testimonials"
  on testimonials for all
  to authenticated
  using (true)
  with check (true);

-- ───────────── Storage bucket for images ─────────────
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "Public can view media" on storage.objects;
create policy "Public can view media"
  on storage.objects for select
  to public
  using (bucket_id = 'media');

drop policy if exists "Authenticated can upload media" on storage.objects;
create policy "Authenticated can upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media');

drop policy if exists "Authenticated can update media" on storage.objects;
create policy "Authenticated can update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media');

drop policy if exists "Authenticated can delete media" on storage.objects;
create policy "Authenticated can delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media');

-- ───────────── Seed: migrate the 5 real testimonials already live on the
-- site (Ourwork.jsx / HomepageV2.jsx) so nothing breaks once the public
-- pages switch over to reading from this table. ─────────────
insert into testimonials (name, role, quote, is_featured, sort_order)
values
  ('Rajesh Mehta', 'CEO, Mehta Industries', 'Working with the Codelix team was a great experience. They understood our requirements clearly and delivered the project as planned. Their technical knowledge, commitment, and attention to detail made the entire process smooth.', true, 1),
  ('Priya Shah', 'Founder, Nexa Digital Solutions', 'What impressed us most was their communication and problem-solving approach. The team was always responsive, understood our expectations, and made sure everything was delivered professionally.', true, 2),
  ('Amit Patel', 'CTO, PixelTech Solutions', 'Excellent team to work with! They delivered the project on time and maintained great quality throughout. The team was supportive, technically strong, and easy to collaborate with.', true, 3),
  ('Neha Desai', 'Director, Nova Enterprises', 'As our business started growing, we needed a technology partner who could understand our challenges and build solutions accordingly. The Codelix team understood our business requirements and delivered a solution that made our daily operations much smoother.', true, 4),
  ('Karan Joshi', 'COO, Orbit Technologies', 'The best thing about working with Codelix is their honest approach. They don''t just agree with every requirement; they suggest better solutions whenever needed. The entire experience was collaborative, transparent, and focused on achieving the right results.', true, 5)
on conflict do nothing;

-- ───────────── ENQUIRIES ─────────────
-- Every public form (contact, careers, booking). Written only by
-- /api/contact with the service role key; read in /admin/enquiries.
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  form_type text not null,
  name text not null,
  email text not null,
  phone text,
  message text,
  company text,
  designation text,
  service text,
  budget text,
  timeline text,
  referral text,
  discipline text,
  portfolio text,
  booking_date text,
  booking_time text
);

-- where the enquiry came from: channel, site, first page, pages read, device
-- (src/lib/leadSource.js → api/contact.js). Run once in the Supabase SQL editor.
alter table enquiries add column if not exists lead_source jsonb;

alter table enquiries enable row level security;

drop policy if exists "Authenticated can read enquiries" on enquiries;
create policy "Authenticated can read enquiries"
  on enquiries for select
  to authenticated
  using (true);

-- ───────────── CONSULTATION SLOTS ─────────────
-- One booking per date + time. /api/contact already checks before saving;
-- this index is the backstop for two bookings sent at the same instant.
-- The database refuses the second insert (error 23505) and the API turns
-- that into "this time was just booked". Fails if duplicate slots already
-- exist: delete or move those rows first.
create unique index if not exists enquiries_booking_slot_unique
  on enquiries (booking_date, booking_time)
  where form_type = 'booking';
