import type { APIRoute } from "astro";
import { getPosts } from "../../lib/blog";

/**
 * Lista de artículos publicados (la usa el aviso de Telegram de cada lunes).
 * «dia» va en hora de Madrid, en formato AAAA-MM-DD.
 */
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const dia = (d: Date) => d.toLocaleDateString("sv-SE", { timeZone: "Europe/Madrid" });
  const data = posts.map((post) => ({
    titulo: post.data.title,
    url: new URL(`/blog/${post.slug}`, site).href,
    dia: dia(post.data.date),
  }));
  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
