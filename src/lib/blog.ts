import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/**
 * Artículos visibles: en la web publicada solo los que ya han llegado a su
 * fecha; en la vista previa local (npm run dev) se ven todos para revisarlos.
 */
export async function getPosts(): Promise<Post[]> {
  const now = new Date();
  const posts = await getCollection(
    "blog",
    ({ data }) => import.meta.env.DEV || data.date <= now,
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const isScheduled = (post: Post) => post.data.date > new Date();

export function formatDate(date: Date) {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Madrid",
  });
}
