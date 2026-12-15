export type ServiceCategory = 'cortes' | 'barba' | 'combos' | 'tratamientos';

export interface BarberService {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  price: number;
  category: ServiceCategory;
}

export interface Barber {
  id: string;
  name: string;
  shortName: string;
  role: string;
  image: string;
}

export const STUDIO_INFO = {
  name: 'French Barber Studio',
  district: 'San Juan de Miraflores · Lima, Perú',
  address: 'Av. Los Héroes 642',
  addressReference: 'Zona céntrica, San Juan de Miraflores, Lima, Perú',
  whatsappNumber: '51987654321',
  instagramHandle: '@frenchbarber.pe',
  googleRating: '4.9',
  googleReviewsCount: 342,
  mapsUrl:
    'https://maps.google.com/?q=Av.+Los+Heroes+642,+San+Juan+de+Miraflores,+Lima,+Peru',
};

export const SERVICES: BarberService[] = [
  {
    id: 'corte-editorial',
    name: 'Corte Editorial French',
    description:
      'Diagnóstico capilar, corte a tijera y máquina, perfilado a navaja y lavado.',
    durationMin: 45,
    price: 35,
    category: 'cortes',
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade & Textura',
    description:
      'Degradado limpio a cero con transición gradual y estilizado mate natural.',
    durationMin: 45,
    price: 40,
    category: 'cortes',
  },
  {
    id: 'ritual-barba',
    name: 'Ritual Barba & Toalla',
    description:
      'Alineación geométrica con navaja japonesa, vapor aromático y bálsamo.',
    durationMin: 30,
    price: 30,
    category: 'barba',
  },
  {
    id: 'afeitado-clasico',
    name: 'Afeitado Clásico Francés',
    description:
      'Doble pasada a navaja libre con toallas calientes, piedra de alumbre y loción.',
    durationMin: 35,
    price: 35,
    category: 'barba',
  },
  {
    id: 'signature-combo',
    name: 'Signature French Combo',
    description:
      'Corte Editorial completo más ritual de barba con toalla caliente y masaje capilar.',
    durationMin: 75,
    price: 60,
    category: 'combos',
  },
  {
    id: 'detox-facial',
    name: 'Detox Facial & Carbón',
    description:
      'Exfoliación suave, mascarilla purificante de carbón activado y tónico frío.',
    durationMin: 30,
    price: 45,
    category: 'tratamientos',
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'hernan',
    name: 'Hernan',
    shortName: 'Hernan',
    role: 'Director · Corte clásico & navaja',
    image: '/images/barber-marc.jpg',
  },
  {
    id: 'julien-moreau',
    name: 'Julien Moreau',
    shortName: 'Julien',
    role: 'Especialista en Fade & Tijera',
    image: '/images/barber-julien.jpg',
  },
  {
    id: 'lucas-bernard',
    name: 'Lucas Bernard',
    shortName: 'Lucas',
    role: 'Maestro en Barba & Toalla Caliente',
    image: '/images/barber-lucas.jpg',
  },
];

export const TIME_SLOTS = [
  { time: '09:00', available: true },
  { time: '09:45', available: true },
  { time: '10:30', available: true },
  { time: '11:15', available: true },
  { time: '12:00', available: false },
  { time: '13:00', available: true },
  { time: '14:30', available: true },
  { time: '16:00', available: true },
  { time: '17:30', available: true },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Diego Quispe',
    rating: '5.0',
    comment:
      'Puntualidad absoluta y el mejor corte a tijera en San Juan de Miraflores. El ritual de toalla caliente es otro nivel.',
  },
  {
    id: 'rev-2',
    author: 'Renato Paredes',
    rating: '5.0',
    comment:
      'Reservar en línea toma menos de un minuto. Julien entiende exactamente cómo trabajar el fade sin exagerar.',
  },
  {
    id: 'rev-3',
    author: 'Mateo Chávez',
    rating: '4.9',
    comment:
      'Espacio impecable, buena música y atención personalizada. Lucas deja la barba perfecta en cada visita.',
  },
];
