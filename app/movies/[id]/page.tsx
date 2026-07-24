import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import FavoriteButton from "@/components/FavoriteButton";

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: movie } = await supabase
    .from("movies")
    .select("*")
    .eq("id", id)
    .single();

  if (!movie) notFound();

  let isFavorited = false;
  if (user) {
    const { data: favorite } = await supabase
      .from("favorites")
      .select("movie_id")
      .eq("user_id", user.id)
      .eq("movie_id", id)
      .maybeSingle();
    isFavorited = !!favorite;
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Link href="/" className="text-sm text-text-muted hover:text-marquee-gold">
        ← Back to catalog
      </Link>

      <div className="mt-6 grid gap-8 sm:grid-cols-[240px_1fr]">
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-bg-card">
          {movie.poster_url ? (
            <Image
              src={movie.poster_url}
              alt={movie.title}
              fill
              sizes="240px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-text-muted">
              No poster
            </div>
          )}
        </div>

        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-4xl tracking-wide text-text">
              {movie.title}
            </h1>
            <FavoriteButton
              movieId={movie.id}
              initialFavorited={isFavorited}
              isLoggedIn={!!user}
            />
          </div>

          <p className="mt-2 text-sm text-text-muted">
            {movie.category}
            {movie.release_year ? ` · ${movie.release_year}` : ""}
            {movie.rating ? ` · ★ ${movie.rating}` : ""}
          </p>

          <p className="mt-6 leading-relaxed text-text">
            {movie.description || "No synopsis yet."}
          </p>

          {movie.trailer_url && (
            <a
              href={movie.trailer_url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-marquee-gold px-5 py-2 text-sm font-medium text-bg hover:opacity-90"
            >
              Watch trailer ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
