import type { Lang } from "@/i18n";

const servicesEs = [
  {
    title: "Mantenimiento de jardines",
    slug: "/mantenimiento-de-jardines",
    image1: "/mantenimiento-de-jardines-1.jpg",
    image2: "/mantenimiento-de-jardines-2.jpg",
    description: "Nos encargamos de que tu jardín luzca impecable en cada temporada, gracias a nuestro servicio de mantenimiento de jardines completo. Ofrecemos una atención personalizada que incluye poda, riego, fertilización y control de plagas, adaptados a las necesidades específicas de tu jardín. Con nuestra atención al detalle y profesionalidad, tu jardín siempre estará en las mejores manos."
  },
  {
    title: "Puesta a punto de jardines",
    slug: "/puesta-a-punto-de-jardines",
    image1: "/puesta-a-punto-de-jardines-1.jpg",
    image2: "/puesta-a-punto-de-jardines-2.jpg",
    description: "¿Se te ha ido el jardín de las manos? Nosotros realizamos la puesta a punto rápidamente. Nos encargamos de la limpieza, poda y todo lo necesario para realizar la puesta a punto de tu jardín, dejándolo impecable y listo para disfrutar. Con nuestro servicio profesional, tu espacio exterior recuperará su esplendor en poco tiempo, para que puedas aprovecharlo al máximo."
  },
  {
    title: "Instalación de cesped y riegos",
    slug: "/instalacion-de-cesped-y-riegos",
    image1: "/instalacion-de-cesped-y-riegos-1.jpg",
    image2: "/instalacion-de-cesped-y-riegos-2.jpg",
    description: "En Jardinería La Mediterrània, nos especializamos en la instalación de césped de alta calidad, tanto artificial como natural, para transformar tu jardín en un espacio verde y atractivo. También ofrecemos sistemas de riego automáticos que optimizan el uso del agua y facilitan el mantenimiento. Nuestro equipo se encarga de todo el proceso, creando un jardín funcional y siempre fresco."
  },
  {
    title: "Poda y limpieza",
    slug: "/poda-y-limpieza-de-jardines",
    image1: "/poda-y-limpieza-de-jardines-1.jpg",
    image2: "/poda-y-limpieza-de-jardines-2.jpg",
    description: "Nos encargamos de la limpieza y desbroce de parcelas, preparando tu terreno para nuevos proyectos. Ya sea que necesites eliminar vegetación invasiva o realizar una tala, nuestro equipo especializado se asegura de que tu terreno quede limpio, seguro y listo para cualquier uso. Además, ofrecemos servicios de poda, garantizando que tus árboles y arbustos crezcan sanos, fuertes y con una forma perfecta. Utilizamos herramientas profesionales y técnicas avanzadas para cuidar cada detalle, siempre respetando la naturaleza de tus plantas."
  }
];

const servicesEn = [
  {
    title: "Garden maintenance",
    slug: "/en/mantenimiento-de-jardines",
    image1: "/mantenimiento-de-jardines-1.jpg",
    image2: "/mantenimiento-de-jardines-2.jpg",
    description: "We make sure your garden looks immaculate all year round with our complete garden maintenance service. We offer personalised care that includes pruning, watering, fertilising and pest control, tailored to the specific needs of your garden. With our attention to detail and professionalism, your garden will always be in the best hands."
  },
  {
    title: "Garden makeover",
    slug: "/en/puesta-a-punto-de-jardines",
    image1: "/puesta-a-punto-de-jardines-1.jpg",
    image2: "/puesta-a-punto-de-jardines-2.jpg",
    description: "Has your garden got out of hand? We'll get it back into shape quickly. We take care of the clean-up, the pruning and everything else your garden needs, leaving it immaculate and ready to enjoy. With our professional service, your outdoor space will regain its splendour in no time, so you can make the most of it."
  },
  {
    title: "Lawn and irrigation installation",
    slug: "/en/instalacion-de-cesped-y-riegos",
    image1: "/instalacion-de-cesped-y-riegos-1.jpg",
    image2: "/instalacion-de-cesped-y-riegos-2.jpg",
    description: "At Jardinería La Mediterrània, we specialise in installing high-quality lawns, both artificial and natural, to turn your garden into an attractive green space. We also offer automatic irrigation systems that make the most of every drop of water and make maintenance easier. Our team takes care of the whole process, creating a garden that is practical and always fresh."
  },
  {
    title: "Pruning and clearing",
    slug: "/en/poda-y-limpieza-de-jardines",
    image1: "/poda-y-limpieza-de-jardines-1.jpg",
    image2: "/poda-y-limpieza-de-jardines-2.jpg",
    description: "We clear and brush-cut plots of land, preparing your ground for new projects. Whether you need to remove invasive vegetation or have a tree felled, our specialist team makes sure your land is left clean, safe and ready for any use. We also offer pruning services, so that your trees and shrubs grow healthy, strong and perfectly shaped. We use professional tools and advanced techniques to take care of every detail, always respecting the natural growth of your plants."
  }
];

export const services: Record<Lang, typeof servicesEs> = {
  es: servicesEs,
  en: servicesEn,
};
