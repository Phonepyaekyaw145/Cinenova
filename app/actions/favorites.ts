"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function toggleFavorite(movieId: string, isFavorited: boolean) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to log in to save favorites." };
  }

  if (isFavorited) {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("movie_id", movieId);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase
      .from("favorites")
      .insert({ user_id: user.id, movie_id: movieId });
    if (error) return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/favorites");
  revalidatePath(`/movies/${movieId}`);
  return { error: null };
}
