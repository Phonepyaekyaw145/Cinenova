# MovieHub

A full-stack movie showcase built with **Next.js (App Router)**, **TypeScript**,
**Tailwind CSS**, and **Supabase** (Postgres + Auth). Sample movie data only —
no video streaming.

## Features

- Browse movies with search, category filter, and sort (newest, title, rating, year)
- Movie detail pages with an optional external trailer link
- User accounts: sign up, log in, log out (Supabase Auth)
- Favorites: logged-in users can save/unsave movies
- Admin dashboard: full CRUD (create, edit, delete movies) for admin users only

## 1. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com) (you already have
   one for San Thaw Tar — this can be your second free project).
2. In your new project, go to **SQL Editor -> New query**, paste in the contents
   of [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates the
   `movies`, `favorites`, and `profiles` tables, sets up row-level security so
   only admins can add/edit/delete movies, and inserts 6 sample movies.
3. Go to **Settings -> API** and copy your **Project URL** and **anon public key**.

## 2. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in the two values from step 1:

```
cp .env.local.example .env.local
```

## 3. Install and run

```
npm install
npm run dev
```

Visit http://localhost:3000.

## 4. Make yourself an admin

1. Sign up for an account through the site's **Sign up** page.
2. Back in the Supabase SQL Editor, run:

```sql
update profiles set is_admin = true where email = 'you@example.com';
```

3. Log out and back in (or just refresh) — you'll now see an **Admin** link in
   the navbar with a CRUD dashboard at `/admin`.

## 5. Deploy

Push this to a GitHub repo and import it into [Vercel](https://vercel.com),
same as your jewelry site. Add the two `NEXT_PUBLIC_SUPABASE_*` env vars in the
Vercel project settings before deploying.

## Project structure

```
app/
  page.tsx                 Home page (browse/search/sort/category)
  movies/[id]/page.tsx     Movie detail page
  favorites/page.tsx       Logged-in user's favorites
  login/, signup/          Auth pages
  auth/actions.ts          login / signup / logout server actions
  actions/favorites.ts     toggleFavorite server action
  admin/                   Admin dashboard + add/edit pages + CRUD actions
components/                Navbar, MovieCard, MovieGrid, FavoriteButton, MovieForm
lib/supabase/              Browser client, server client, middleware session refresh
types/movie.ts             Movie type + category list
supabase/schema.sql        Tables, RLS policies, sample data
```

## Notes

- Posters can be any image URL — the sample data uses placeholder images from
  picsum.photos. Swap in real posters (or wire up TMDB) whenever you like.
- `next.config.ts` currently allows images from any HTTPS host since admins can
  paste arbitrary poster URLs. Tighten `images.remotePatterns` to a specific
  domain if you move to a fixed image source later.
