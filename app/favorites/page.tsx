import { createClient } from "@/lib/supabase/server";
import MovieGrid from "@/components/MovieGrid";
import type { Movie } from "@/types/movie";

export default async function FavoritesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // middleware redirects signed-out users before this ever renders,
  // but guard anyway in case this page is reached another way.
  if (!user) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10 text-text-muted">
        Log in to see your favorites.
      </div>
    );
  }

  const { data: favorites } = await supabase
    .from("favorites")
    .select("movie_id, movies(*)")
    .eq("user_id", user.id);

  const movies = (favorites ?? [])
    .map((f) => f.movies)
    .filter(Boolean) as unknown as Movie[];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
        Your list
      </p>
      <h1 className="mb-8 font-display text-5xl tracking-wide text-text">
        Favorites
      </h1>

      {movies.length === 0 ? (
        <p className="text-text-muted">
          You haven&apos;t favorited anything yet — tap the heart on a movie to
          save it here.
        </p>
      ) : (
        <MovieGrid
          movies={movies}
          favoriteIds={new Set(movies.map((m) => m.id))}
          isLoggedIn={true}
        />
      )}
    </div>
  );
}
