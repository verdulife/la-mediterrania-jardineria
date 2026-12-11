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

export const order: ServiceId[] = ["mantenimiento", "puesta", "cesped", "poda", "paisajismo"];

const es: Record<ServiceId, Page> = {
  mantenimiento: {
    slug: "/mantenimiento-de-jardines",
    title: "Mantenimiento de jardines",
    meta: "Mantenimiento de jardines en Sitges, Vilafranca, Ribes y Cunit: poda, riego, abonado y control de plagas con Jardinería La Mediterrània.",
    intro: "Un jardín bonito no se mantiene solo: necesita cuidados a lo largo de todo el año. Con nuestro mantenimiento, tú solo tienes que disfrutarlo. Venimos de forma periódica y nos ocupamos de la poda, el césped, el riego, el abonado y el control de plagas, siguiendo un plan pensado para tu jardín y para lo que esperas de él.",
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
    intro: "A veces el jardín se queda un tiempo sin atender y, cuando te das cuenta, la vegetación ha crecido sin control. No pasa nada: para eso está la puesta a punto. Venimos, limpiamos, podamos y hacemos todo lo que haga falta para que vuelva a estar en orden. En poco tiempo tendrás otra vez un espacio exterior cuidado y listo para usar.",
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
    intro: "¿Quieres un jardín verde sin complicarte? Te ayudamos a elegir entre césped natural y artificial según tu espacio y el uso que le vas a dar, y lo instalamos. Si además quieres olvidarte de regar a mano, montamos un sistema de riego automático que aprovecha mejor el agua. Nos ocupamos de todo, de principio a fin.",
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
    intro: "Una buena poda ayuda a que árboles y arbustos crezcan sanos y con buena forma. Y cuando una parcela se llena de maleza o de vegetación invasiva, hay que limpiarla para poder volver a usarla. Nos encargamos de las dos cosas: podamos, desbrozamos, talamos cuando hace falta y dejamos el terreno limpio y seguro, con herramientas profesionales y respetando tus plantas.",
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
    intro: "¿Tienes un espacio exterior y quieres convertirlo en el jardín que imaginas? Empezamos escuchando lo que te gusta y cómo quieres usarlo. A partir de ahí lo planificamos, lo diseñamos contigo y lo construimos. El resultado es un jardín hecho a tu medida, práctico y que encaja con su entorno.",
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
    intro: "A beautiful garden doesn't look after itself: it needs care all year round. With our maintenance service, all you have to do is enjoy it. We visit regularly and take care of pruning, the lawn, watering, fertilising and pest control, following a plan designed for your garden and what you expect from it.",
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
    intro: "Sometimes a garden is left unattended for a while and, before you know it, everything has grown out of control. Don't worry: that's what a makeover is for. We come, clean up, prune and do whatever it takes to put it back in order. In no time you'll have a tidy outdoor space ready to use again.",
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
    intro: "Want a green garden without the hassle? We help you choose between natural and artificial lawn depending on your space and how you'll use it, and we install it. And if you'd rather stop watering by hand, we set up an automatic irrigation system that makes better use of water. We take care of everything, from start to finish.",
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
    intro: "Good pruning helps trees and shrubs grow healthy and well shaped. And when a plot fills up with weeds or invasive vegetation, it needs clearing before it can be used again. We do both: we prune, brush-cut, fell trees when needed and leave your land clean and safe, using professional tools and respecting your plants.",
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
    intro: "Do you have an outdoor space you'd like to turn into the garden you imagine? We start by listening to what you like and how you want to use it. From there, we plan it, design it with you and build it. The result is a garden made to measure, practical and in keeping with its surroundings.",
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
