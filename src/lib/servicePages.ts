import type { Lang } from "@/i18n";

export type ServiceId = "mantenimiento" | "puesta" | "cesped" | "poda" | "paisajismo";

type Item = { title: string; text: string };
type Page = {
  slug: string;
  title: string;
  meta: string;
  intro: string;
  images: [string, string];
  includes: Item[];
};

/** Artículos del blog relacionados (solo salen los ya publicados). */
export const relatedPosts: Record<ServiceId, string[]> = {
  mantenimiento: ["cuanto-cuesta-un-jardinero-al-mes", "cada-cuanto-cortar-cesped", "cuando-abonar-cesped", "jardin-en-vacaciones", "plagas-plantas-jardin"],
  puesta: ["cesped-amarillo-en-invierno", "malas-hierbas-jardin", "cuando-podar-un-olivo", "cesped-amarillo-en-verano"],
  cesped: ["cesped-amarillo-en-invierno", "cesped-natural-o-artificial", "cuando-plantar-cesped", "riego-automatico-errores", "riego-por-goteo", "instalar-riego-automatico"],
  poda: ["cuando-podar-un-olivo", "procesionaria-del-pino", "podar-rosales", "seto-de-cipreses", "permiso-para-talar-un-arbol"],
  paisajismo: ["plantas-mediterraneas-poca-agua", "jardin-mediterraneo-poca-agua", "jardin-pequeno-mediterraneo", "jardin-con-piscina-plantas", "cuando-podar-un-olivo"],
};

export const order: ServiceId[] = ["mantenimiento", "puesta", "cesped", "poda", "paisajismo"];

const es: Record<ServiceId, Page> = {
  mantenimiento: {
    slug: "/mantenimiento-de-jardines",
    title: "Mantenimiento de jardines",
    meta: "Mantenimiento de jardines en Sitges, Vilafranca, Ribes y Cunit: poda, riego, abonado y control de plagas con Jardinería La Mediterrània.",
    intro: "Nos encargamos de que tu jardín luzca impecable en cada temporada, gracias a nuestro servicio de mantenimiento de jardines completo. Ofrecemos una atención personalizada, adaptada a las necesidades específicas de tu jardín. Con nuestra atención al detalle y profesionalidad, tu jardín siempre estará en las mejores manos.",
    images: ["/mantenimiento-de-jardines-1.jpg", "/mantenimiento-de-jardines-2.jpg"],
    includes: [
      { title: "Poda", text: "Setos, arbustos y árboles con la forma y el tamaño que necesitan en cada época." },
      { title: "Césped", text: "Corte a la altura adecuada para que se mantenga denso y verde." },
      { title: "Riego", text: "Revisión y ajuste del riego según la estación." },
      { title: "Abonado", text: "Fertilización en el momento justo para plantas y césped." },
      { title: "Control de plagas", text: "Revisamos tus plantas y actuamos antes de que la plaga se extienda." },
      { title: "Atención personalizada", text: "Un plan adaptado a tu jardín y a lo que esperas de él." },
    ],
  },
  puesta: {
    slug: "/puesta-a-punto-de-jardines",
    title: "Puesta a punto de jardines",
    meta: "Puesta a punto de jardines en Sitges, Vilafranca, Ribes y Cunit: limpieza, poda y todo lo necesario para recuperar tu jardín.",
    intro: "¿Se te ha ido el jardín de las manos? Nosotros realizamos la puesta a punto rápidamente. Nos encargamos de la limpieza, poda y todo lo necesario para realizar la puesta a punto de tu jardín, dejándolo impecable y listo para disfrutar. Con nuestro servicio profesional, tu espacio exterior recuperará su esplendor en poco tiempo, para que puedas aprovecharlo al máximo.",
    images: ["/puesta-a-punto-de-jardines-1.jpg", "/puesta-a-punto-de-jardines-2.jpg"],
    includes: [
      { title: "Limpieza", text: "Dejamos el jardín limpio y despejado." },
      { title: "Poda", text: "Recuperamos la forma de setos, arbustos y árboles." },
      { title: "Todo lo necesario", text: "Hacemos lo que tu jardín necesite para quedar impecable." },
      { title: "Rapidez", text: "Tu espacio exterior, listo para disfrutar en poco tiempo." },
    ],
  },
  cesped: {
    slug: "/instalacion-de-cesped-y-riegos",
    title: "Instalación de césped y riegos",
    meta: "Instalación de césped natural y artificial y riego automático en Sitges, Vilafranca, Ribes y Cunit con Jardinería La Mediterrània.",
    intro: "En Jardinería La Mediterrània nos especializamos en la instalación de césped de alta calidad, tanto artificial como natural, para transformar tu jardín en un espacio verde y atractivo. También ofrecemos sistemas de riego automáticos que optimizan el uso del agua y facilitan el mantenimiento. Nuestro equipo se encarga de todo el proceso, creando un jardín funcional y siempre fresco.",
    images: ["/instalacion-de-cesped-y-riegos-1.jpg", "/instalacion-de-cesped-y-riegos-2.jpg"],
    includes: [
      { title: "Césped natural", text: "Un césped verde y fresco para disfrutar del jardín." },
      { title: "Césped artificial", text: "Verde todo el año, ideal para zonas difíciles." },
      { title: "Riego automático", text: "Sistemas que optimizan el agua y facilitan el mantenimiento." },
      { title: "Todo el proceso", text: "Nos encargamos de principio a fin." },
    ],
  },
  poda: {
    slug: "/poda-y-limpieza-de-jardines",
    title: "Poda y limpieza",
    meta: "Poda, tala, limpieza y desbroce de parcelas en Sitges, Vilafranca, Ribes y Cunit con Jardinería La Mediterrània.",
    intro: "Nos encargamos de la limpieza y desbroce de parcelas, preparando tu terreno para nuevos proyectos. Ya sea que necesites eliminar vegetación invasiva o realizar una tala, nuestro equipo especializado se asegura de que tu terreno quede limpio, seguro y listo para cualquier uso. Además, ofrecemos servicios de poda, garantizando que tus árboles y arbustos crezcan sanos, fuertes y con una forma perfecta. Utilizamos herramientas profesionales y técnicas avanzadas para cuidar cada detalle, siempre respetando la naturaleza de tus plantas.",
    images: ["/poda-y-limpieza-de-jardines-1.jpg", "/poda-y-limpieza-de-jardines-2.jpg"],
    includes: [
      { title: "Limpieza y desbroce de parcelas", text: "Tu terreno limpio, seguro y listo para cualquier uso." },
      { title: "Vegetación invasiva", text: "La eliminamos para recuperar el espacio." },
      { title: "Tala", text: "Con nuestro equipo especializado y herramientas profesionales." },
      { title: "Poda de árboles y arbustos", text: "Para que crezcan sanos, fuertes y con una forma perfecta." },
    ],
  },
  paisajismo: {
    slug: "/paisajismo-y-construccion-de-jardines",
    title: "Paisajismo y construcción de jardines",
    meta: "Paisajismo y construcción de jardines a medida en Sitges, Vilafranca, Ribes y Cunit: diseño, planificación y ejecución.",
    intro: "Ofrecemos servicios de paisajismo y construcción de jardines a medida, diseñados para reflejar tus gustos y sacar el máximo provecho de tu espacio exterior. Nos encargamos de todo el proceso, desde la planificación y el diseño hasta la ejecución, asegurando un resultado impecable, funcional y en armonía con el entorno.",
    images: ["/paisajismo.jpg", "/puesta-a-punto-de-jardines-2.jpg"],
    includes: [
      { title: "Planificación", text: "Escuchamos lo que quieres y estudiamos tu espacio." },
      { title: "Diseño a medida", text: "Un jardín que refleja tus gustos." },
      { title: "Ejecución", text: "Construimos el jardín de principio a fin." },
      { title: "En armonía con el entorno", text: "Un resultado impecable y funcional." },
    ],
  },
};

const en: Record<ServiceId, Page> = {
  mantenimiento: {
    slug: "/en/mantenimiento-de-jardines",
    title: "Garden maintenance",
    meta: "Garden maintenance in Sitges, Vilafranca, Ribes and Cunit: pruning, watering, fertilising and pest control by Jardinería La Mediterrània.",
    intro: "We make sure your garden looks immaculate all year round with our complete garden maintenance service. We offer personalised care, tailored to the specific needs of your garden. With our attention to detail and professionalism, your garden will always be in the best hands.",
    images: es.mantenimiento.images,
    includes: [
      { title: "Pruning", text: "Hedges, shrubs and trees kept at the shape and size they need in each season." },
      { title: "Lawn", text: "Mowing at the right height so it stays thick and green." },
      { title: "Watering", text: "Checking and adjusting the irrigation for each season." },
      { title: "Fertilising", text: "Feeding plants and lawn at the right time." },
      { title: "Pest control", text: "We check your plants and act before a pest spreads." },
      { title: "Personalised care", text: "A plan tailored to your garden and what you expect from it." },
    ],
  },
  puesta: {
    slug: "/en/puesta-a-punto-de-jardines",
    title: "Garden makeover",
    meta: "Garden makeovers in Sitges, Vilafranca, Ribes and Cunit: clean-up, pruning and everything your garden needs.",
    intro: "Has your garden got out of hand? We'll get it back into shape quickly. We take care of the clean-up, the pruning and everything else your garden needs, leaving it immaculate and ready to enjoy. With our professional service, your outdoor space will regain its splendour in no time, so you can make the most of it.",
    images: es.puesta.images,
    includes: [
      { title: "Clean-up", text: "We leave your garden clean and clear." },
      { title: "Pruning", text: "We bring hedges, shrubs and trees back into shape." },
      { title: "Everything it needs", text: "Whatever your garden needs to look immaculate." },
      { title: "Fast", text: "Your outdoor space, ready to enjoy in no time." },
    ],
  },
  cesped: {
    slug: "/en/instalacion-de-cesped-y-riegos",
    title: "Lawn and irrigation installation",
    meta: "Natural and artificial lawn and automatic irrigation installation in Sitges, Vilafranca, Ribes and Cunit by Jardinería La Mediterrània.",
    intro: "At Jardinería La Mediterrània, we specialise in installing high-quality lawns, both artificial and natural, to turn your garden into an attractive green space. We also offer automatic irrigation systems that make the most of every drop of water and make maintenance easier. Our team takes care of the whole process, creating a garden that is practical and always fresh.",
    images: es.cesped.images,
    includes: [
      { title: "Natural lawn", text: "A fresh green lawn to enjoy your garden." },
      { title: "Artificial lawn", text: "Green all year round, ideal for difficult areas." },
      { title: "Automatic irrigation", text: "Systems that save water and make maintenance easier." },
      { title: "The whole process", text: "We take care of it from start to finish." },
    ],
  },
  poda: {
    slug: "/en/poda-y-limpieza-de-jardines",
    title: "Pruning and clearing",
    meta: "Pruning, tree felling and land clearing in Sitges, Vilafranca, Ribes and Cunit by Jardinería La Mediterrània.",
    intro: "We clear and brush-cut plots of land, preparing your ground for new projects. Whether you need to remove invasive vegetation or have a tree felled, our specialist team makes sure your land is left clean, safe and ready for any use. We also offer pruning services, so that your trees and shrubs grow healthy, strong and perfectly shaped. We use professional tools and advanced techniques to take care of every detail, always respecting the natural growth of your plants.",
    images: es.poda.images,
    includes: [
      { title: "Land clearing", text: "Your land left clean, safe and ready for any use." },
      { title: "Invasive vegetation", text: "We remove it so you get your space back." },
      { title: "Tree felling", text: "With our specialist team and professional tools." },
      { title: "Tree and shrub pruning", text: "So they grow healthy, strong and perfectly shaped." },
    ],
  },
  paisajismo: {
    slug: "/en/paisajismo-y-construccion-de-jardines",
    title: "Landscaping and garden construction",
    meta: "Bespoke landscaping and garden construction in Sitges, Vilafranca, Ribes and Cunit: planning, design and build.",
    intro: "We offer bespoke landscaping and garden construction, designed to reflect your taste and make the most of your outdoor space. We take care of the whole process, from planning and design to construction, ensuring a result that is impeccable, practical and in harmony with its surroundings.",
    images: es.paisajismo.images,
    includes: [
      { title: "Planning", text: "We listen to what you want and study your space." },
      { title: "Bespoke design", text: "A garden that reflects your taste." },
      { title: "Construction", text: "We build your garden from start to finish." },
      { title: "In harmony with its surroundings", text: "An impeccable, practical result." },
    ],
  },
};

export const servicePages: Record<Lang, Record<ServiceId, Page>> = { es, en };
