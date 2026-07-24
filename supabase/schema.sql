-- Run this once in your Supabase project's SQL Editor
-- (Dashboard -> SQL Editor -> New query -> paste -> Run)

-- 1. Profiles table: one row per user, holds the admin flag.
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

create policy "profiles are readable by their owner"
  on profiles for select
  using (auth.uid() = id);

create policy "profiles are updatable by their owner"
  on profiles for update
  using (auth.uid() = id);

-- Auto-create a profile row whenever someone signs up.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Helper used inside policies to check "is the current user an admin?".
create or replace function public.is_admin()
returns boolean as $$
  select coalesce(
    (select is_admin from public.profiles where id = auth.uid()),
    false
  );
$$ language sql stable security definer set search_path = public;

-- 2. Movies table: the catalog, managed via the admin dashboard.
create table if not exists movies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  poster_url text,
  category text not null,
  release_year int,
  rating numeric(3, 1),
  trailer_url text,
  created_at timestamptz not null default now()
);

alter table movies enable row level security;

create policy "movies are readable by everyone"
  on movies for select
  using (true);

create policy "movies are insertable by admins"
  on movies for insert
  with check (public.is_admin());

create policy "movies are updatable by admins"
  on movies for update
  using (public.is_admin());

create policy "movies are deletable by admins"
  on movies for delete
  using (public.is_admin());

-- 3. Favorites: a join table between users and movies.
create table if not exists favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  movie_id uuid not null references movies(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);

alter table favorites enable row level security;

create policy "users manage their own favorites"
  on favorites for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Sample data so the site isn't empty on first run.
insert into movies (title, description, poster_url, category, release_year, rating, trailer_url)
values
  ('Neon Horizon', 'A courier in a rain-soaked megacity uncovers a conspiracy hidden in plain sight.', 'https://picsum.photos/seed/neon-horizon/400/600', 'Sci-Fi', 2024, 8.1, null),
  ('The Last Laugh', 'Two rival stand-up comedians are forced to share a tour bus across the country.', 'https://picsum.photos/seed/last-laugh/400/600', 'Comedy', 2023, 7.2, null),
  ('Quiet Harbor', 'A retired fisherman confronts a secret from his past when a stranger arrives in town.', 'https://picsum.photos/seed/quiet-harbor/400/600', 'Drama', 2022, 8.6, null),
  ('Hollow House', 'A family moves into a house that remembers everyone who has ever lived there.', 'https://picsum.photos/seed/hollow-house/400/600', 'Horror', 2024, 7.8, null),
  ('Paper Hearts', 'Two pen pals meet in person for the first time after a decade of letters.', 'https://picsum.photos/seed/paper-hearts/400/600', 'Romance', 2021, 7.0, null),
  ('Little Static', 'A stray robot befriends a lonely inventor in a floating junkyard city.', 'https://picsum.photos/seed/little-static/400/600', 'Animation', 2023, 8.3, null)
on conflict do nothing;

-- 5. Make yourself an admin after you sign up once through the app:
-- update profiles set is_admin = true where email = 'you@example.com';
