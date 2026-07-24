"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleFavorite } from "@/app/actions/favorites";

export default function FavoriteButton({
  movieId,
  initialFavorited,
  isLoggedIn,
}: {
  movieId: string;
  initialFavorited: boolean;
  isLoggedIn: boolean;
}) {
  const [favorited, setFavorited] = useState(initialFavorited);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleClick() {
    if (!isLoggedIn) {
      router.push("/login?next=/");
      return;
    }

    const next = !favorited;
    setFavorited(next); // optimistic
    startTransition(async () => {
      const result = await toggleFavorite(movieId, favorited);
      if (result.error) {
        setFavorited(favorited); // revert on failure
      }
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      aria-pressed={favorited}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
        favorited
          ? "border-velvet bg-velvet text-white"
          : "border-border bg-bg-elevated text-text-muted hover:border-velvet hover:text-velvet"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={favorited ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
        className="h-4 w-4"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s-6.7-4.3-9.3-8.1C.9 10.1 1.6 6.6 4.4 5.1c2.3-1.2 4.9-.5 6.6 1.4.5.6 1 1.3 1 1.3s.5-.7 1-1.3c1.7-1.9 4.3-2.6 6.6-1.4 2.8 1.5 3.5 5 1.7 7.8C18.7 16.7 12 21 12 21z"
        />
      </svg>
    </button>
  );
}
