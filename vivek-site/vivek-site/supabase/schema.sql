-- Run this once: Supabase Dashboard -> SQL Editor -> New query -> paste -> Run

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  mobile text check (char_length(mobile) <= 20),
  enquiry_type text,
  company text check (char_length(company) <= 120),
  message text not null check (char_length(message) between 5 and 2000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.episodes (
  id uuid primary key default gen_random_uuid(),
  youtube_id text not null,
  title text not null,
  tag text,
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.ebooks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  price_inr int not null,
  mrp_inr int,
  cover_url text,
  pay_url text,
  position int not null default 0,
  active boolean not null default true
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  ebook_slug text not null,
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  status text not null default 'pending',
  razorpay_order_id text,     -- used later when Razorpay is added
  razorpay_payment_id text,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
alter table public.episodes enable row level security;
alter table public.ebooks enable row level security;
alter table public.orders enable row level security;

-- Visitors can only SEND messages / start orders, never read them
create policy "visitors send messages" on public.contact_messages for insert to anon with check (true);
create policy "visitors start orders" on public.orders for insert to anon with check (status = 'pending');
-- Visitors can read published content
create policy "public episodes" on public.episodes for select to anon using (published);
create policy "public ebooks" on public.ebooks for select to anon using (active);
-- You (signed-in admin) can do everything
create policy "admin messages" on public.contact_messages for all to authenticated using (true) with check (true);
create policy "admin orders" on public.orders for all to authenticated using (true) with check (true);
create policy "admin episodes" on public.episodes for all to authenticated using (true) with check (true);
create policy "admin ebooks" on public.ebooks for all to authenticated using (true) with check (true);

-- Starting content (edit later from Supabase Table Editor)
insert into public.episodes (youtube_id, title, tag, position) values
 ('TB8VZw0IzEE','3D Animation & Graphic Design in the AI Era','Ep. 1 · Creativity · AI',1),
 ('OLwlCmkY3QM','How AI Can Change Your Business, Career & Income','Ep. 2 · AI · Business',2),
 ('HqALDaCI6P4','The Future of Students in the AI Era','Ep. 3 · Students · Future',3),
 ('yVSc1ZHQQlY','Students Can Buy & Sell Smarter | Ashtha Kumari | Axyon.in','Ep. 4 · Students · Business',4);

insert into public.ebooks (slug, title, description, price_inr, mrp_inr, cover_url, pay_url) values
 ('22-laws-of-power','The 22 Laws of Power',
  'A modern, ethical guide to building influence, respect and freedom. 22 laws, each with one action you can take this week.',
  9, 299, '/images/ebook-cover.jpg', 'https://www.instamojo.com/YOUR_LINK');
