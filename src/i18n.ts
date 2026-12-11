export type Lang = "es" | "en";

export const SITE_URL = "https://www.jardinerialamediterrania.com";

/** Idioma de la página según la URL: todo lo que cuelga de /en es inglés. */
export function getLang(url: URL): Lang {
  const { pathname } = url;
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/** Convierte una ruta en español ("/blog", "/#servicios") a la del idioma pedido. */
export function localePath(lang: Lang, path: string): string {
  if (lang === "es") return path;
  const [route, hash] = path.split("#");
  const base = route === "/" || route === "" ? "/en" : `/en${route}`;
  return hash ? `${base}#${hash}` : base;
}

/** Ruta de la misma página en el otro idioma (para el botón ES/EN). */
export function alternatePath(url: URL, target: Lang): string {
  let path = url.pathname.replace(/\/+$/, "") || "/";
  if (path === "/en") path = "/";
  else if (path.startsWith("/en/")) path = path.slice(3);
  // Los artículos solo existen en español: en inglés se va a la lista del blog.
  if (target === "en" && path.startsWith("/blog/")) path = "/blog";
  return localePath(target, path);
}

export const ui = {
  es: {
    "meta.title": "Jardineria La Mediterrània | Servicios de jardinería",
    "meta.description":
      "Jardinería La Mediterrània, tus jardineros en Sitges, Vilafranca, Ribes, Cunit y alrededores. Confía en nosotros para cuidar tu jardín con el mismo cariño y dedicación que hemos heredado generación tras generación.",

    "nav.home": "Inicio",
    "nav.services": "Servicios",
    "nav.blog": "Blog",
    "nav.contact": "Contacto",

    "welcome.kicker": "Jardineros en Sitges",
    "welcome.title": "Tu solución profesional para el cuidado de tu jardín",
    "welcome.alt1": "Jardinería La Mediterrània - Olivera",
    "welcome.alt2": "Jardinería La Mediterrània - Cesped",
    "welcome.p1":
      "Jardinería La Mediterrània, tus jardineros en Sitges, Vilafranca, Ribes, Cunit y alrededores. Confía en nosotros para cuidar tu jardín con el mismo cariño y dedicación que hemos heredado generación tras generación.",
    "welcome.p2":
      "Nuestro legado comenzó en los campos de Valencia, donde nuestro abuelo cultivaba con dedicación y respeto por la tierra. Hoy, combinamos su sabiduría y las técnicas tradicionales con innovaciones para ofrecer un servicio integral y adaptado a cada cliente en Garraf, Penedès y Barcelona.",
    "welcome.cta": "Servicios de jardinería",

    "services.title": "Servicios de jardinería",
    "services.tab.maintenance": "Mantenimiento",
    "services.tab.tuneup": "Puesta a punto",
    "services.tab.lawn": "Instalación de cesped",
    "services.tab.pruning": "Poda y limpieza",

    "design.title.before": "También ofrecemos servicios de",
    "design.title.strong": "paisajismo",
    "design.title.after": "y construcción de jardines.",
    "design.text":
      "Ofrecemos servicios de paisajismo y construcción de jardines a medida, diseñados para reflejar tus gustos y sacar el máximo provecho de tu espacio exterior. Nos encargamos de todo el proceso, desde la planificación y el diseño hasta la ejecución, asegurando un resultado impecable, funcional y en armonía con el entorno.",

    "gallery.title": "Últimos proyectos realizados",
    "gallery.cta": "Más proyectos en Instagram",

    "reviews.title": "Lo que opinan nuestros clientes",
    "reviews.cta": "Ver todas las reseñas",

    "contact.title": "Contacta con nosotros",
    "footer.rights": "Todos los derechos reservados.",

    "wip.meta": "Contacto",
    "wip.title": "En construcción",
    "wip.text":
      "Página en construcción, disculpe las molestias. Para más información contacta con nosotros.",
    "wip.contact": "Contacto",
    "wip.home": "Inicio",
  },
  en: {
    "meta.title": "Jardineria La Mediterrània | Gardening services",
    "meta.description":
      "Jardinería La Mediterrània, your gardeners in Sitges, Vilafranca, Ribes, Cunit and the surrounding area. Trust us to care for your garden with the same love and dedication we have inherited from generation to generation.",

    "nav.home": "Home",
    "nav.services": "Services",
    "nav.blog": "Blog",
    "nav.contact": "Contact",

    "welcome.kicker": "Gardeners in Sitges",
    "welcome.title": "Your professional solution for looking after your garden",
    "welcome.alt1": "Jardinería La Mediterrània - Olive tree",
    "welcome.alt2": "Jardinería La Mediterrània - Lawn",
    "welcome.p1":
      "Jardinería La Mediterrània, your gardeners in Sitges, Vilafranca, Ribes, Cunit and the surrounding area. Trust us to care for your garden with the same love and dedication we have inherited from generation to generation.",
    "welcome.p2":
      "Our legacy began in the fields of Valencia, where our grandfather worked the land with dedication and respect. Today, we combine his wisdom and traditional techniques with innovation to offer a complete service tailored to each client in Garraf, Penedès and Barcelona.",
    "welcome.cta": "Gardening services",

    "services.title": "Gardening services",
    "services.tab.maintenance": "Maintenance",
    "services.tab.tuneup": "Garden makeover",
    "services.tab.lawn": "Lawn installation",
    "services.tab.pruning": "Pruning and clearing",

    "design.title.before": "We also offer",
    "design.title.strong": "landscaping",
    "design.title.after": "and garden construction services.",
    "design.text":
      "We offer bespoke landscaping and garden construction services, designed to reflect your taste and make the most of your outdoor space. We take care of the whole process, from planning and design to execution, ensuring a flawless, functional result in harmony with its surroundings.",

    "gallery.title": "Our latest projects",
    "gallery.cta": "More projects on Instagram",

    "reviews.title": "What our clients say",
    "reviews.cta": "See all reviews",

    "contact.title": "Get in touch",
    "footer.rights": "All rights reserved.",

    "wip.meta": "Contact",
    "wip.title": "Under construction",
    "wip.text":
      "This page is under construction. We apologise for any inconvenience. For more information, please get in touch.",
    "wip.contact": "Contact",
    "wip.home": "Home",
  },
} as const;

export type UiKey = keyof (typeof ui)["es"];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}
