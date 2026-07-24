import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { deleteMovie } from "./actions";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin")
    .eq("id", user?.id ?? "")
    .single();

  if (!profile?.is_admin) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-text-muted">
        This dashboard is for admins only. If you should have access, ask an
        existing admin to run:
        <pre className="mt-4 overflow-x-auto rounded-md bg-bg-card p-4 text-xs text-text">
          update profiles set is_admin = true where email = &apos;{user?.email}&apos;;
        </pre>
      </div>
    );
  }

  const { data: movies } = await supabase
    .from("movies")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
            Admin
          </p>
          <h1 className="font-display text-5xl tracking-wide text-text">
            Manage catalog
          </h1>
        </div>
        <Link
          href="/admin/new"
          className="rounded-full bg-marquee-gold px-5 py-2 font-medium text-bg hover:opacity-90"
        >
          + Add movie
        </Link>
      </div>

      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg-elevated text-text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Poster</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Year</th>
              <th className="px-4 py-3 font-medium">Rating</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {(movies ?? []).map((movie) => (
              <tr key={movie.id} className="border-t border-border">
                <td className="px-4 py-3">
                  <div className="relative h-16 w-11 overflow-hidden rounded bg-bg-elevated">
                    {movie.poster_url && (
                      <Image
                        src={movie.poster_url}
                        alt={movie.title}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-text">{movie.title}</td>
                <td className="px-4 py-3 text-text-muted">{movie.category}</td>
                <td className="px-4 py-3 text-text-muted">
                  {movie.release_year ?? "—"}
                </td>
                <td className="px-4 py-3 text-text-muted">
                  {movie.rating ?? "—"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/admin/${movie.id}`}
                      className="text-marquee-gold hover:underline"
                    >
                      Edit
                    </Link>
                    <form action={deleteMovie.bind(null, movie.id)}>
                      <button
                        type="submit"
                        className="text-velvet hover:underline"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {(movies ?? []).length === 0 && (
          <p className="p-6 text-center text-text-muted">
            No movies yet. Add your first one above.
          </p>
        )}
      </div>
    </div>
  );
}
