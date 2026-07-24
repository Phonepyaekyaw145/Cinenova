import Image from "next/image";
import Link from "next/link";
import type { Movie } from "@/types/movie";
import FavoriteButton from "./FavoriteButton";

export default function MovieCard({
  movie,
  isFavorited,
  isLoggedIn,
}: {
  movie: Movie;
  isFavorited: boolean;
  isLoggedIn: boolean;
}) {
  return (
    <div className="group overflow-hidden rounded-lg bg-bg-card">
      <Link href={`/movies/${movie.id}`} className="block">
        <div className="relative aspect-[2/3] w-full overflow-hidden">
          {movie.poster_url ? (
            <Image
              src={movie.poster_url}
              alt={movie.title}
              fill
              sizes="(max-width: 768px) 50vw, 220px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-bg-elevated text-text-muted">
              No poster
            </div>
          )}
        </div>
      </Link>

      <div className="ticket-tear flex items-center justify-between gap-2 p-3">
        <div className="min-w-0">
          <Link href={`/movies/${movie.id}`}>
            <p className="truncate font-medium text-text">{movie.title}</p>
          </Link>
          <p className="text-xs text-text-muted">
            {movie.category}
            {movie.release_year ? ` · ${movie.release_year}` : ""}
            {movie.rating ? ` · ★ ${movie.rating}` : ""}
          </p>
        </div>
        <FavoriteButton
          movieId={movie.id}
          initialFavorited={isFavorited}
          isLoggedIn={isLoggedIn}
        />
      </div>
    </div>
  );
}
