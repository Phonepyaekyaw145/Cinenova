import { CATEGORIES } from "@/types/movie";
import type { Movie } from "@/types/movie";

export default function MovieForm({
  movie,
  action,
  submitLabel,
}: {
  movie?: Movie;
  action: (formData: FormData) => void;
  submitLabel: string;
}) {
  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm text-text-muted">
        Title
        <input
          type="text"
          name="title"
          defaultValue={movie?.title}
          required
          className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-text-muted">
        Description
        <textarea
          name="description"
          defaultValue={movie?.description ?? ""}
          rows={4}
          className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-text-muted">
        Poster URL
        <input
          type="url"
          name="poster_url"
          defaultValue={movie?.poster_url ?? ""}
          placeholder="https://..."
          className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1 text-sm text-text-muted">
          Category
          <select
            name="category"
            defaultValue={movie?.category ?? CATEGORIES[0]}
            required
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm text-text-muted">
          Release year
          <input
            type="number"
            name="release_year"
            defaultValue={movie?.release_year ?? ""}
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1 text-sm text-text-muted">
          Rating (0–10)
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            name="rating"
            defaultValue={movie?.rating ?? ""}
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-text-muted">
          Trailer URL (optional)
          <input
            type="url"
            name="trailer_url"
            defaultValue={movie?.trailer_url ?? ""}
            placeholder="https://youtube.com/..."
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-2 self-start rounded-full bg-marquee-gold px-5 py-2 font-medium text-bg hover:opacity-90"
      >
        {submitLabel}
      </button>
    </form>
  );
}
