"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function movieFromForm(formData: FormData) {
  return {
    title: String(formData.get("title") || ""),
    description: String(formData.get("description") || ""),
    poster_url: String(formData.get("poster_url") || "") || null,
    category: String(formData.get("category") || ""),
    release_year: formData.get("release_year")
      ? Number(formData.get("release_year"))
      : null,
    rating: formData.get("rating") ? Number(formData.get("rating")) : null,
    trailer_url: String(formData.get("trailer_url") || "") || null,
  };
}

export async function createMovie(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.from("movies").insert(movieFromForm(formData));

  if (error) {
    redirect(`/admin/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateMovie(movieId: string, formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("movies")
    .update(movieFromForm(formData))
    .eq("id", movieId);

  if (error) {
    redirect(`/admin/${movieId}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/movies/${movieId}`);
  redirect("/admin");
}

export async function deleteMovie(movieId: string) {
  const supabase = await createClient();
  await supabase.from("movies").delete().eq("id", movieId);

  revalidatePath("/");
  revalidatePath("/admin");
}
