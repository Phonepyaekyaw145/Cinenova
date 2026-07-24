import MovieForm from "@/components/MovieForm";
import { createMovie } from "../actions";

export default async function NewMoviePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
        Admin
      </p>
      <h1 className="mb-8 font-display text-4xl tracking-wide text-text">
        Add a movie
      </h1>

      {error && (
        <p className="mb-4 rounded-md border border-velvet/40 bg-velvet/10 p-3 text-sm text-velvet">
          {error}
        </p>
      )}

      <MovieForm action={createMovie} submitLabel="Add movie" />
    </div>
  );
}
