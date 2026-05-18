export const BUSINESS = {
  name: "Harlem Maestros Barberos",
  shortName: "Harlem",
  tagline: "Maestros Barberos",
  description:
    "Barbería de autor en Madrid. Cortes de precisión, barba a navaja y tratamiento de caballero en un entorno que respira tradición y cultura urbana.",
  owner: "Mohamed Abid",
  founded: 2019,
  phone: {
    display: "+34 653 27 12 76",
    href: "tel:+34653271276",
    secondary: "+34 641 48 52 53",
    secondaryHref: "tel:+34641485253",
  },
  email: "info@harlembarberos.com",
  booking: "https://booksy.com/es-es/31524_harlem-maestros-barberos_barberia_53009_madrid",
  whatsapp: "https://wa.me/34653271276",
  instagram: "https://www.instagram.com/harlem_maestrosbarberos/",
  tiktok: "https://www.tiktok.com/@harlem_maestros_barberos",
  google:
    "https://www.google.com/maps/place/Harlem+Maestros+Barberos/@40.4575002,-3.6937743,17z",
  rating: {
    google: 4.9,
    googleReviews: 360,
    booksy: 4.9,
    booksyReviews: 560,
  },
  locations: [
    {
      id: "brasil",
      name: "Harlem · Cuzco",
      neighborhood: "Tetuán",
      street: "Av. de Brasil, 19",
      city: "Madrid",
      zip: "28020",
      country: "ES",
      lat: 40.45750,
      lng: -3.69377,
      metro: "Cuzco (L10)",
      isPrimary: true,
    },
    {
      id: "narvaez",
      name: "Harlem · Goya",
      neighborhood: "Salamanca",
      street: "C. de Narváez, 23",
      city: "Madrid",
      zip: "28009",
      country: "ES",
      lat: 40.42107,
      lng: -3.67645,
      metro: "Goya (L2 · L4)",
      isPrimary: false,
    },
  ],
  hours: {
    weekday: { open: "09:30", close: "20:30" },
    saturday: { open: "09:30", close: "16:00" },
    sunday: null,
  },
  hoursText: [
    { day: "Lunes a Viernes", value: "09:30 – 20:30" },
    { day: "Sábado", value: "09:30 – 16:00" },
    { day: "Domingo", value: "Cerrado" },
  ],
};

export const SERVICES = [
  {
    code: "01",
    title: "Corte de Caballero",
    description:
      "Lectura del cabello, técnica de tijera y máquina. Acabado con producto y aroma de la casa.",
    price: 18,
    duration: 30,
    featured: true,
  },
  {
    code: "02",
    title: "Corte + Barba",
    description:
      "Corte ejecutivo combinado con arreglo y perfilado de barba. La firma de Harlem.",
    price: 34,
    duration: 45,
    featured: true,
    badge: "Top",
  },
  {
    code: "03",
    title: "Arreglo de Barba",
    description:
      "Perfilado milimétrico, vaporización caliente y acabado a navaja. La barba como obra.",
    price: 16,
    duration: 30,
    featured: true,
  },
  {
    code: "04",
    title: "Corte a Navaja",
    description:
      "Desvanecido a navaja para una transición perfecta y un acabado de piel limpia.",
    price: 20,
    duration: 30,
  },
  {
    code: "05",
    title: "Cobertura de Canas",
    description:
      "Tinte natural sin amoníaco que devuelve uniformidad sin perder carácter.",
    price: 20,
    duration: 45,
  },
  {
    code: "06",
    title: "Patillas y Cuello",
    description:
      "Mantenimiento exprés entre cortes. Definición de patilla y limpieza de cuello.",
    price: 10,
    duration: 15,
  },
  {
    code: "07",
    title: "Corte Niño",
    description:
      "Hasta 12 años. Mismo mimo, tiempos adaptados y producto suave.",
    price: 15,
    duration: 30,
  },
  {
    code: "08",
    title: "Rapado + Barba",
    description:
      "Cabeza al cero combinado con perfilado de barba completo. El reset definitivo.",
    price: 27,
    duration: 45,
  },
];

export const TEAM = [
  {
    name: "Bishoy",
    role: "Maestro Barbero",
    img: "/images/team/bishoy.jpg",
    specialty: "Cortes ejecutivos · Texturas",
    instagram: "https://www.instagram.com/harlem_maestrosbarberos/",
  },
  {
    name: "Rida",
    role: "Maestro Barbero",
    img: "/images/team/rida.jpg",
    specialty: "Fade · Diseño de barba",
    instagram: "https://www.instagram.com/harlem_maestrosbarberos/",
  },
  {
    name: "Fabri",
    role: "Maestro Barbero",
    img: "/images/team/fabri.jpg",
    specialty: "Rizo · Cabello afro",
    instagram: "https://www.instagram.com/harlem_maestrosbarberos/",
  },
  {
    name: "Ismael",
    role: "Maestro Barbero",
    img: "/images/team/ismael.jpg",
    specialty: "Navaja · Clásicos",
    instagram: "https://www.instagram.com/harlem_maestrosbarberos/",
  },
];

export const REVIEWS = [
  {
    name: "David",
    date: "May 2026",
    service: "Corte de caballero · Fabri",
    text: "Encontrar a alguien que sepa cortar bien el cabello rizado no es fácil. Requiere técnica y experiencia. Fabri lo entiende perfectamente.",
    rating: 5,
  },
  {
    name: "Gabriel",
    date: "May 2026",
    service: "Cobertura de canas + Barba · Rida",
    text: "Excelente servicio. Cuidan hasta el último detalle de tu barba. Estoy encantado.",
    rating: 5,
  },
  {
    name: "Karel",
    date: "May 2026",
    service: "Corte de caballero · Rida",
    text: "Todo perfecto como siempre. Vuelvo cada mes y nunca me falla.",
    rating: 5,
  },
  {
    name: "Luis",
    date: "May 2026",
    service: "Corte de caballero · Fabri",
    text: "Muy contento con el corte y con las recomendaciones que me ha dado Fabri.",
    rating: 5,
  },
  {
    name: "Diego",
    date: "May 2026",
    service: "Corte de caballero · Bishoy",
    text: "Bishoy el mejor. Profesional de los pies a la cabeza.",
    rating: 5,
  },
  {
    name: "Alberto",
    date: "Abril 2026",
    service: "Corte de caballero · Fabri",
    text: "Experiencia top, Fabri super top. Repetiré seguro.",
    rating: 5,
  },
  {
    name: "Carlos",
    date: "Mayo 2026",
    service: "Corte de caballero · Ismael",
    text: "Grandes profesionales. Salí del local como nuevo.",
    rating: 5,
  },
];

export const PRINCIPLES = [
  {
    n: "01",
    title: "El detalle es el oficio",
    body: "No cortamos pelo. Esculpimos la cabeza milímetro a milímetro hasta que la silueta canta sola.",
  },
  {
    n: "02",
    title: "Tiempo justo, tiempo nuestro",
    body: "Cada cita tiene su espacio. No hay turnos a la carrera ni dos clientes a la vez en la misma silla.",
  },
  {
    n: "03",
    title: "Producto de gama alta",
    body: "Aceites de barba, lociones y fijadores con fórmulas profesionales que la calle no encuentra fácil.",
  },
  {
    n: "04",
    title: "Cultura urbana",
    body: "Música, deporte y arte se entrelazan en el local. Vienes a cortar, te quedas por la vibra.",
  },
];
