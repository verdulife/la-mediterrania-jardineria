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
    "welcome.title": "Tu solución profesional para",
    "welcome.title2": "el cuidado de tu jardín",
    "welcome.alt1": "Jardinería La Mediterrània - Olivera",
    "welcome.alt2": "Jardinería La Mediterrània - Cesped",
    "welcome.p1":
      "Jardinería La Mediterrània, tus jardineros en Sitges, Vilafranca, Ribes, Cunit y alrededores. Confía en nosotros para cuidar tu jardín con el mismo cariño y dedicación que hemos heredado generación tras generación.",
    "welcome.p2":
      "Nuestro legado comenzó en los campos de Valencia, donde nuestro abuelo cultivaba con dedicación y respeto por la tierra. Hoy, combinamos su sabiduría y las técnicas tradicionales con innovaciones para ofrecer un servicio integral y adaptado a cada cliente en Garraf, Penedès y Barcelona.",
    "welcome.cta": "Servicios de jardinería",

    "services.title": "Servicios de jardinería",
    "services.more": "Ver más",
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

    "cf.meta": "Contacto | Jardineria La Mediterrània",
    "cf.eyebrow": "Contacto",
    "cf.title": "¿Hablamos de",
    "cf.text": "Escríbenos y te preparamos un presupuesto sin compromiso.",
    "cf.title.accent": "tu jardín?",
    "cf.label.wa": "WhatsApp",
    "cf.label.mail": "Correo electrónico",
    "cf.name": "Nombre de contacto",
    "cf.name.ph": "Marta Puig",
    "cf.contact": "Correo electrónico o teléfono",
    "cf.contact.ph": "marta@gmail.com / 600 600 600",
    "cf.town": "Población",
    "cf.town.ph": "Sitges",
    "cf.service": "Servicio",
    "cf.service.pick": "Elige un servicio",
    "cf.s1": "Mantenimiento de jardines",
    "cf.s2": "Puesta a punto de jardines",
    "cf.s3": "Instalación de césped y riego",
    "cf.s4": "Poda y limpieza",
    "cf.s5": "Paisajismo y construcción de jardines",
    "cf.s6": "Otro",
    "cf.message": "Tu mensaje",
    "cf.message.ph": "Tenemos un jardín de unos 200 m² con césped y setos…",
    "cf.via": "Enviar a través de",
    "cf.wa": "WhatsApp",
    "cf.mail": "Email",
    "cf.err": "Rellena tu nombre, cómo contactarte y el mensaje.",
    "cf.mailnote": "Se abre tu programa de correo con el mensaje escrito. Si no se abre, escríbenos a jardineria.lamediterrania@gmail.com.",
    "cf.hello": "¡Hola! Soy",
    "cf.from": "de",
    "cf.about": "Me interesa:",
    "cf.reach": "Me podéis contactar aquí:",
    "cf.thanks": "¡Gracias!",
    "cf.subject": "Consulta desde la web",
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
    "welcome.title": "Your professional solution for",
    "welcome.title2": "looking after your garden",
    "welcome.alt1": "Jardinería La Mediterrània - Olive tree",
    "welcome.alt2": "Jardinería La Mediterrània - Lawn",
    "welcome.p1":
      "Jardinería La Mediterrània, your gardeners in Sitges, Vilafranca, Ribes, Cunit and the surrounding area. Trust us to care for your garden with the same love and dedication we have inherited from generation to generation.",
    "welcome.p2":
      "Our legacy began in the fields of Valencia, where our grandfather worked the land with dedication and respect. Today, we combine his wisdom and traditional techniques with innovation to offer a complete service tailored to each client in Garraf, Penedès and Barcelona.",
    "welcome.cta": "Gardening services",

    "services.title": "Gardening services",
    "services.more": "See more",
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

    "cf.meta": "Contact | Jardineria La Mediterrània",
    "cf.eyebrow": "Contact",
    "cf.title": "Shall we talk about",
    "cf.text": "Write to us and we will prepare a free, no-obligation quote.",
    "cf.title.accent": "your garden?",
    "cf.label.wa": "WhatsApp",
    "cf.label.mail": "Email",
    "cf.name": "Contact name",
    "cf.name.ph": "Anna Smith",
    "cf.contact": "Email or phone",
    "cf.contact.ph": "anna@gmail.com / +44 7700 900000",
    "cf.town": "Town",
    "cf.town.ph": "Sitges",
    "cf.service": "Service",
    "cf.service.pick": "Choose a service",
    "cf.s1": "Garden maintenance",
    "cf.s2": "Garden makeover",
    "cf.s3": "Lawn and irrigation installation",
    "cf.s4": "Pruning and clearing",
    "cf.s5": "Landscaping and garden construction",
    "cf.s6": "Other",
    "cf.message": "Your message",
    "cf.message.ph": "We have a garden of about 200 m² with lawn and hedges…",
    "cf.via": "Send via",
    "cf.wa": "WhatsApp",
    "cf.mail": "Email",
    "cf.err": "Please fill in your name, how to reach you and your message.",
    "cf.mailnote": "Your email app opens with the message written. If it does not open, write to jardineria.lamediterrania@gmail.com.",
    "cf.hello": "Hello! I'm",
    "cf.from": "from",
    "cf.about": "I'm interested in:",
    "cf.reach": "You can reach me here:",
    "cf.thanks": "Thank you!",
    "cf.subject": "Enquiry from the website",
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
