import { createClient } from "@/lib/supabase/server";
import MovieGrid from "@/components/MovieGrid";
import type { Movie } from "@/types/movie";

export default async function HomePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: movies } = await supabase
    .from("movies")
    .select("*")
    .order("created_at", { ascending: false });

  let favoriteIds = new Set<string>();
  if (user) {
    const { data: favorites } = await supabase
      .from("favorites")
      .select("movie_id")
      .eq("user_id", user.id);
    favoriteIds = new Set((favorites ?? []).map((f) => f.movie_id));
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
        Now showing
      </p>
      <h1 className="mb-8 font-display text-5xl tracking-wide text-text">
        Browse the catalog
      </h1>

      <MovieGrid
        movies={(movies as Movie[]) ?? []}
        favoriteIds={favoriteIds}
        isLoggedIn={!!user}
      />
    </div>
  );
}
