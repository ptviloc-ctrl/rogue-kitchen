export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** Rutas equivalentes entre idiomas (clave interna → ruta por idioma). */
export const routes = {
  home: { en: '/', es: '/es/' },
  legal: { en: '/legal-notice/', es: '/es/aviso-legal/' },
  privacy: { en: '/privacy-policy/', es: '/es/politica-privacidad/' },
  cookies: { en: '/cookies-policy/', es: '/es/politica-cookies/' },
} as const;
export type RouteKey = keyof typeof routes;

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'Rogue Kitchen',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'lang.label': 'Language',

    'cta.reserve': 'Reserve a Table',
    'cta.menu': 'See the Menu',
    'bar.menu': 'Menu',
    'bar.reserve': 'Reserve',
    'bar.call': 'Call',
    'bar.directions': 'Directions',

    'about.eyebrow': 'Our philosophy',
    'about.reviews.title': 'Your Rating is Important',
    'about.reviews.text': 'Enjoyed your evening? A Google review helps other guests find us and helps our team keep improving.',
    'about.reviews.cta': 'Leave a Google review',
    'about.youtube.title': 'The Rogue Kitchen experience is now also on YouTube!',
    'about.youtube.text': 'Behind the scenes, signature dishes and cocktails from our kitchen in Cabo Roig.',
    'about.youtube.cta': 'Watch on YouTube',

    'menu.eyebrow': 'Digital menu',
    'menu.title': 'Our Menu',
    'menu.intro': 'Filter by allergen to adapt the menu to your needs. Prices include VAT.',
    'menu.all': 'All',
    'menu.filter.title': 'Allergens',
    'menu.filter.help': 'Tap the allergens you need to avoid.',
    'menu.filter.hide': 'Hide dishes',
    'menu.filter.mark': 'Only mark them',
    'menu.filter.clear': 'Clear',
    'menu.filter.active': 'avoiding',
    'menu.legend': 'Allergen legend (14 EU allergens)',
    'menu.contains': 'Contains',
    'menu.noAllergens': 'No declared allergens',
    'menu.from': 'From',
    'menu.extras': 'Extras',
    'menu.warning': 'Contains selected allergen',
    'menu.empty': 'No dishes match your filters. Please ask our team — we are happy to adapt dishes where possible.',
    'menu.disclaimer': 'Allergen information according to Regulation (EU) 1169/2011. Our kitchen handles all 14 allergens, so cross-contamination traces cannot be fully ruled out. If you have a severe allergy or intolerance, please tell our team before ordering.',
    'menu.count': 'dishes',

    'gallery.eyebrow': 'Gallery',
    'gallery.title': 'Flavour, atmosphere & style',
    'gallery.close': 'Close',

    'contact.eyebrow': 'Contact & Location',
    'contact.title': 'Find us in Cabo Roig',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.hours': 'Opening hours',
    'contact.directions': 'Get directions',
    'contact.map.placeholder': 'The map is provided by Google Maps, which may set third-party cookies.',
    'contact.map.load': 'Load map',

    'reserve.title': 'Reserve a Table',
    'reserve.text': 'Send us your booking request by WhatsApp and we will confirm it as soon as possible.',
    'reserve.name': 'Name',
    'reserve.date': 'Date',
    'reserve.time': 'Time',
    'reserve.people': 'Guests',
    'reserve.notes': 'Notes (allergies, celebration…)',
    'reserve.whatsapp': 'Send via WhatsApp',
    'reserve.call': 'Call',
    'reserve.privacy': 'Your request is sent through WhatsApp (Meta). We only use it to manage your booking.',
    'reserve.message': 'Hello Rogue Kitchen! I would like to reserve a table.',
    'reserve.close': 'Close',

    'footer.legal': 'Legal notice',
    'footer.privacy': 'Privacy policy',
    'footer.cookies': 'Cookies policy',
    'footer.cookieSettings': 'Cookie settings',
    'footer.rights': 'All rights reserved.',

    'cookies.title': 'We value your privacy',
    'cookies.text': 'We use only technical storage necessary for the site to work. With your consent we will also load third-party content (Google Maps), which may set cookies. You can change your choice at any time.',
    'cookies.accept': 'Accept all',
    'cookies.reject': 'Reject',
    'cookies.configure': 'Configure',
    'cookies.save': 'Save choice',
    'cookies.necessary': 'Necessary (always active)',
    'cookies.necessary.desc': 'Stores your cookie choice. No personal data is shared.',
    'cookies.external': 'External content (Google Maps)',
    'cookies.external.desc': 'Shows the embedded map. Google may set its own cookies.',
    'cookies.more': 'More information',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Rogue Kitchen',
    'nav.menu': 'Carta',
    'nav.gallery': 'Galería',
    'nav.contact': 'Contacto',
    'nav.open': 'Abrir menú',
    'nav.close': 'Cerrar menú',
    'lang.label': 'Idioma',

    'cta.reserve': 'Reservar Mesa',
    'cta.menu': 'Ver la Carta',
    'bar.menu': 'Carta',
    'bar.reserve': 'Reservar',
    'bar.call': 'Llamar',
    'bar.directions': 'Cómo llegar',

    'about.eyebrow': 'Nuestra filosofía',
    'about.reviews.title': 'Tu valoración es importante',
    'about.reviews.text': '¿Disfrutaste de la velada? Una reseña en Google ayuda a otros clientes a encontrarnos y a nuestro equipo a seguir mejorando.',
    'about.reviews.cta': 'Dejar una reseña en Google',
    'about.youtube.title': '¡La experiencia Rogue Kitchen ahora también en YouTube!',
    'about.youtube.text': 'Entre bastidores, platos estrella y cócteles desde nuestra cocina en Cabo Roig.',
    'about.youtube.cta': 'Ver en YouTube',

    'menu.eyebrow': 'Carta digital',
    'menu.title': 'Nuestra Carta',
    'menu.intro': 'Filtra por alérgenos para adaptar la carta a tus necesidades. Precios con IVA incluido.',
    'menu.all': 'Todo',
    'menu.filter.title': 'Alérgenos',
    'menu.filter.help': 'Marca los alérgenos que necesitas evitar.',
    'menu.filter.hide': 'Ocultar platos',
    'menu.filter.mark': 'Solo marcarlos',
    'menu.filter.clear': 'Limpiar',
    'menu.filter.active': 'evitando',
    'menu.legend': 'Leyenda de alérgenos (14 alérgenos UE)',
    'menu.contains': 'Contiene',
    'menu.noAllergens': 'Sin alérgenos declarados',
    'menu.from': 'Desde',
    'menu.extras': 'Extras',
    'menu.warning': 'Contiene un alérgeno seleccionado',
    'menu.empty': 'Ningún plato coincide con tus filtros. Consulta a nuestro equipo: adaptamos los platos siempre que es posible.',
    'menu.disclaimer': 'Información sobre alérgenos conforme al Reglamento (UE) 1169/2011. En nuestra cocina se manipulan los 14 alérgenos, por lo que no se pueden descartar por completo trazas por contaminación cruzada. Si tienes una alergia o intolerancia grave, comunícalo a nuestro equipo antes de pedir.',
    'menu.count': 'platos',

    'gallery.eyebrow': 'Galería',
    'gallery.title': 'Sabor, ambiente y estilo',
    'gallery.close': 'Cerrar',

    'contact.eyebrow': 'Contacto y ubicación',
    'contact.title': 'Encuéntranos en Cabo Roig',
    'contact.address': 'Dirección',
    'contact.phone': 'Teléfono',
    'contact.email': 'Email',
    'contact.hours': 'Horario',
    'contact.directions': 'Cómo llegar',
    'contact.map.placeholder': 'El mapa lo proporciona Google Maps, que puede instalar cookies de terceros.',
    'contact.map.load': 'Cargar mapa',

    'reserve.title': 'Reservar Mesa',
    'reserve.text': 'Envíanos tu solicitud de reserva por WhatsApp y te la confirmaremos lo antes posible.',
    'reserve.name': 'Nombre',
    'reserve.date': 'Fecha',
    'reserve.time': 'Hora',
    'reserve.people': 'Personas',
    'reserve.notes': 'Notas (alergias, celebración…)',
    'reserve.whatsapp': 'Enviar por WhatsApp',
    'reserve.call': 'Llamar',
    'reserve.privacy': 'Tu solicitud se envía a través de WhatsApp (Meta). Solo la usamos para gestionar tu reserva.',
    'reserve.message': '¡Hola Rogue Kitchen! Me gustaría reservar una mesa.',
    'reserve.close': 'Cerrar',

    'footer.legal': 'Aviso legal',
    'footer.privacy': 'Política de privacidad',
    'footer.cookies': 'Política de cookies',
    'footer.cookieSettings': 'Configurar cookies',
    'footer.rights': 'Todos los derechos reservados.',

    'cookies.title': 'Respetamos tu privacidad',
    'cookies.text': 'Solo usamos almacenamiento técnico necesario para que la web funcione. Con tu consentimiento cargaremos también contenido de terceros (Google Maps), que puede instalar cookies. Puedes cambiar tu elección en cualquier momento.',
    'cookies.accept': 'Aceptar todo',
    'cookies.reject': 'Rechazar',
    'cookies.configure': 'Configurar',
    'cookies.save': 'Guardar elección',
    'cookies.necessary': 'Necesarias (siempre activas)',
    'cookies.necessary.desc': 'Guardan tu elección de cookies. No se comparte ningún dato personal.',
    'cookies.external': 'Contenido externo (Google Maps)',
    'cookies.external.desc': 'Muestra el mapa integrado. Google puede instalar sus propias cookies.',
    'cookies.more': 'Más información',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'es' ? 'es' : 'en';
}

/** Ruta del idioma indicado para una clave de ruta. */
export function localizedPath(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/** Ruta hacia la home + ancla de sección, en el idioma indicado. */
export function sectionHref(lang: Lang, hash: string): string {
  return `${routes.home[lang]}#${hash}`;
}

export function formatPrice(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(value);
}
