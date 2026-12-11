import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Fecha y hora de publicación (lunes a las 9:12, hora de España).
    date: z.coerce.date(),
    keyword: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    imageCredit: z.string().optional(),
    // Fotos verticales propias: se muestran sin recortar ni estirar.
    imageVertical: z.boolean().optional(),
  }),
});

export const collections = { blog };
