import type { Lang } from "@/i18n";

const reviewsEs = [
  {
    user: "Laura G.",
    review: "¡Increíble trabajo! La Mediterrània Jardinería convirtió nuestro patio trasero en un paraíso. Desde el diseño inicial hasta la instalación del césped, todo el proceso fue impecable. El equipo fue profesional, amable y muy eficiente. ¡Recomendaría sus servicios a cualquiera que quiera transformar su espacio exterior!"
  },
  {
    user: "Pablo S.",
    review: "Estoy muy contento con el trabajo realizado por La Mediterrània Jardinería en mi jardín. Han hecho un excelente trabajo de mantenimiento y siempre llegan a tiempo. ¡Mis plantas nunca han lucido tan bien!"
  },
  {
    user: "María R.",
    review: "Estamos muy impresionados con el trabajo realizado por La Mediterrània Jardinería en nuestras instalaciones. Contratamos sus servicios para el mantenimiento de nuestros jardines y no podríamos estar más satisfechos. Su equipo siempre llega a tiempo y realiza un trabajo excelente. ¡Definitivamente seguiremos confiando en ellos para mantener nuestros espacios verdes en perfectas condiciones!"
  },
  {
    user: "Carlos M.",
    review: "La Mediterrània Jardinería ha superado nuestras expectativas. Su atención al detalle y profesionalismo son excepcionales. Han transformado completamente el entorno de nuestra empresa y han creado un ambiente más acogedor para nuestros empleados y clientes. ¡Recomendamos encarecidamente sus servicios!"
  },
  {
    user: "Andrés P.",
    review: "La Mediterrània Jardinería ha sido un socio invaluable para nuestro ayuntamiento. Han llevado a cabo proyectos de diseño y mantenimiento de jardines en varias áreas públicas de nuestra ciudad y los resultados han sido excepcionales. Su atención al detalle y su compromiso con la calidad son evidentes en cada proyecto que realizan. ¡Recomendamos encarecidamente sus servicios a otras instituciones públicas!"
  },
  {
    user: "Elena G.",
    review: "Estamos muy contentos con el trabajo realizado por La Mediterrània Jardinería en nuestro municipio. Han demostrado profesionalismo y dedicación en cada proyecto que han llevado a cabo. Su equipo siempre ha respondido rápidamente a nuestras necesidades y ha logrado mantener nuestros espacios verdes en excelente estado. ¡Gracias por su excelente trabajo!"
  }
];

const reviewsEn = [
  {
    user: "Laura G.",
    review: "Amazing work! La Mediterrània Jardinería turned our back garden into a paradise. From the initial design to laying the lawn, the whole process was flawless. The team was professional, friendly and very efficient. I would recommend their services to anyone who wants to transform their outdoor space!"
  },
  {
    user: "Pablo S.",
    review: "I'm very happy with the work La Mediterrània Jardinería has done in my garden. They have done an excellent maintenance job and they are always on time. My plants have never looked so good!"
  },
  {
    user: "María R.",
    review: "We are very impressed with the work La Mediterrània Jardinería has done at our premises. We hired them to look after our gardens and we couldn't be happier. Their team is always on time and does an excellent job. We will definitely keep trusting them to keep our green spaces in perfect condition!"
  },
  {
    user: "Carlos M.",
    review: "La Mediterrània Jardinería has exceeded our expectations. Their attention to detail and professionalism are exceptional. They have completely transformed the grounds of our company and created a more welcoming environment for our staff and customers. We highly recommend their services!"
  },
  {
    user: "Andrés P.",
    review: "La Mediterrània Jardinería has been an invaluable partner for our town council. They have carried out garden design and maintenance projects in several public areas of our town, and the results have been exceptional. Their attention to detail and commitment to quality show in every project they take on. We highly recommend their services to other public institutions!"
  },
  {
    user: "Elena G.",
    review: "We are very pleased with the work La Mediterrània Jardinería has done in our town. They have shown professionalism and dedication in every project they have carried out. Their team has always responded quickly to our needs and has kept our green spaces in excellent condition. Thank you for your excellent work!"
  }
];

export const reviews: Record<Lang, typeof reviewsEs> = {
  es: reviewsEs,
  en: reviewsEn,
};
