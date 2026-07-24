"use client";

import { useMemo, useState } from "react";
import type { Movie, SortOption } from "@/types/movie";
import { CATEGORIES } from "@/types/movie";
import MovieCard from "./MovieCard";

export default function MovieGrid({
  movies,
  favoriteIds,
  isLoggedIn,
}: {
  movies: Movie[];
  favoriteIds: Set<string>;
  isLoggedIn: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [sort, setSort] = useState<SortOption>("newest");

  const visible = useMemo(() => {
    let list = movies;

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((m) => m.title.toLowerCase().includes(q));
    }

    if (category !== "All") {
      list = list.filter((m) => m.category === category);
    }

    list = [...list].sort((a, b) => {
      switch (sort) {
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "rating-desc":
          return (b.rating ?? 0) - (a.rating ?? 0);
        case "year-desc":
          return (b.release_year ?? 0) - (a.release_year ?? 0);
        case "newest":
        default:
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
      }
    });

    return list;
  }, [movies, query, category, sort]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="search"
          placeholder="Search by title..."
          className="w-full rounded-full border border-border bg-bg-elevated px-4 py-2 text-sm text-text placeholder:text-text-muted focus:border-marquee-gold focus:outline-none sm:max-w-xs"
        />

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-full border border-border bg-bg-elevated px-3 py-2 text-sm text-text focus:border-marquee-gold focus:outline-none"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-full border border-border bg-bg-elevated px-3 py-2 text-sm text-text focus:border-marquee-gold focus:outline-none"
          >
            <option value="newest">Newest added</option>
            <option value="title-asc">Title A–Z</option>
            <option value="rating-desc">Rating: high to low</option>
            <option value="year-desc">Release year: new to old</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-text-muted">
          No movies match your search. Try a different title or category.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {visible.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorited={favoriteIds.has(movie.id)}
              isLoggedIn={isLoggedIn}
            />
          ))}
        </div>
      )}
    </div>
  );
}
