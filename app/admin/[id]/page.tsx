import { notFound } from "next/navigation";
import MovieForm from "@/components/MovieForm";
import { createClient } from "@/lib/supabase/server";
import { updateMovie } from "../actions";

export default async function EditMoviePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const supabase = await createClient();

  const { data: movie } = await supabase
    .from("movies")
    .select("*")
    .eq("id", id)
    .single();

  if (!movie) notFound();

  const updateMovieWithId = updateMovie.bind(null, id);

  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
        Admin
      </p>
      <h1 className="mb-8 font-display text-4xl tracking-wide text-text">
        Edit movie
      </h1>

      {error && (
        <p className="mb-4 rounded-md border border-velvet/40 bg-velvet/10 p-3 text-sm text-velvet">
          {error}
        </p>
      )}

      <MovieForm
        movie={movie}
        action={updateMovieWithId}
        submitLabel="Save changes"
      />
    </div>
  );
}
