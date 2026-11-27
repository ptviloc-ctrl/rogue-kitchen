/**
 * Los 14 alérgenos de declaración obligatoria en la UE
 * (Reglamento (UE) 1169/2011, Anexo II · RD 126/2015 en España).
 * El orden y los códigos coinciden con el campo `allergens` de menu.json.
 * Los iconos son trazos SVG 24×24 (stroke = currentColor).
 */
export type AllergenCode =
  | 'gluten' | 'crustaceans' | 'eggs' | 'fish' | 'peanuts' | 'soy' | 'milk'
  | 'nuts' | 'celery' | 'mustard' | 'sesame' | 'sulphites' | 'lupin' | 'molluscs';

export interface Allergen {
  code: AllergenCode;
  en: string;
  es: string;
  icon: string; // contenido interno del <svg>
}

export const ALLERGENS: Allergen[] = [
  {
    code: 'gluten', en: 'Gluten (cereals)', es: 'Gluten (cereales)',
    icon: '<path d="M12 22V8"/><path d="M12 8c-2-1-3-3-3-5 2 0 3 2 3 5Z"/><path d="M12 8c2-1 3-3 3-5-2 0-3 2-3 5Z"/><path d="M12 13c-2.5-.5-4-2.5-4-4.5 2.5 0 4 2 4 4.5Z"/><path d="M12 13c2.5-.5 4-2.5 4-4.5-2.5 0-4 2-4 4.5Z"/><path d="M12 18c-2.5-.5-4-2.5-4-4.5 2.5 0 4 2 4 4.5Z"/><path d="M12 18c2.5-.5 4-2.5 4-4.5-2.5 0-4 2-4 4.5Z"/>',
  },
  {
    code: 'crustaceans', en: 'Crustaceans', es: 'Crustáceos',
    icon: '<path d="M18 6a7 7 0 1 0-1 11"/><path d="M17 17c-2 .5-4 0-5-1.5"/><path d="M18 6l3-2M18 6l3 1"/><path d="M9 9.5l-3-1M9 13l-3.5.5M10.5 16l-2 2.5"/>',
  },
  {
    code: 'eggs', en: 'Eggs', es: 'Huevos',
    icon: '<path d="M12 3c-3.5 0-6.5 5.5-6.5 10a6.5 6.5 0 0 0 13 0C18.5 8.5 15.5 3 12 3Z"/>',
  },
  {
    code: 'fish', en: 'Fish', es: 'Pescado',
    icon: '<path d="M3 12c3-5 9-6 13-2l5-3v10l-5-3c-4 4-10 3-13-2Z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>',
  },
  {
    code: 'peanuts', en: 'Peanuts', es: 'Cacahuetes',
    icon: '<path d="M9 3.5a4 4 0 0 1 4 6.2c-.8 1.2-.8 2.4 0 3.6A4.5 4.5 0 1 1 6 18c.6-1.6.4-3-.6-4.2A4 4 0 0 1 9 3.5Z"/><path d="M8 8h.01M10 6.5h.01M9 17h.01M11 19h.01"/>',
  },
  {
    code: 'soy', en: 'Soybeans', es: 'Soja',
    icon: '<path d="M5 19c-1.5-5 2-13 9-15 3.5-1 6 1.5 5 5-2 7-9 11.5-14 10Z"/><circle cx="14.5" cy="8" r="1.6"/><circle cx="11.5" cy="12" r="1.6"/><circle cx="8.5" cy="15.5" r="1.6"/>',
  },
  {
    code: 'milk', en: 'Milk (incl. lactose)', es: 'Leche (incl. lactosa)',
    icon: '<path d="M9 2h6v3l2 3v13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8l2-3Z"/><path d="M7 12h10"/>',
  },
  {
    code: 'nuts', en: 'Tree nuts', es: 'Frutos de cáscara',
    icon: '<path d="M5 10h14c0 6-3 11-7 11s-7-5-7-11Z"/><path d="M4 10c0-3.5 3.5-6 8-6s8 2.5 8 6"/><path d="M12 4V2"/>',
  },
  {
    code: 'celery', en: 'Celery', es: 'Apio',
    icon: '<path d="M8 22V11M12 22V9M16 22V11"/><path d="M8 11c-3-1-4-4-3-6 2 0 3.5 2 3 6Z"/><path d="M12 9c-1.5-2.5-1-5.5 0-7 1 1.5 1.5 4.5 0 7Z"/><path d="M16 11c3-1 4-4 3-6-2 0-3.5 2-3 6Z"/>',
  },
  {
    code: 'mustard', en: 'Mustard', es: 'Mostaza',
    icon: '<path d="M10 2h4v3h-4z"/><path d="M9 5h6l1 4v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9Z"/><path d="M8 13h8"/>',
  },
  {
    code: 'sesame', en: 'Sesame seeds', es: 'Granos de sésamo',
    icon: '<path d="M7 4c1.8 1.5 1.8 4.5 0 6-1.8-1.5-1.8-4.5 0-6Z"/><path d="M16 5c1.8 1.5 1.8 4.5 0 6-1.8-1.5-1.8-4.5 0-6Z"/><path d="M11.5 12c1.8 1.5 1.8 4.5 0 6-1.8-1.5-1.8-4.5 0-6Z"/><path d="M5 15c1.8 1.5 1.8 4.5 0 6-1.8-1.5-1.8-4.5 0-6Z"/><path d="M18 15c1.8 1.5 1.8 4.5 0 6-1.8-1.5-1.8-4.5 0-6Z"/>',
  },
  {
    code: 'sulphites', en: 'Sulphites (SO₂)', es: 'Sulfitos (SO₂)',
    icon: '<path d="M7 3h10l-1 6a4 4 0 0 1-8 0Z"/><path d="M12 13v8M8.5 21h7"/><path d="M8 7h8"/>',
  },
  {
    code: 'lupin', en: 'Lupin', es: 'Altramuces',
    icon: '<path d="M12 22V10"/><ellipse cx="12" cy="4" rx="1.6" ry="2"/><ellipse cx="9.5" cy="8" rx="1.6" ry="2"/><ellipse cx="14.5" cy="8" rx="1.6" ry="2"/><ellipse cx="9.5" cy="12.5" rx="1.6" ry="2"/><ellipse cx="14.5" cy="12.5" rx="1.6" ry="2"/><path d="M12 19c-3 0-5-1.5-6-3.5M12 19c3 0 5-1.5 6-3.5"/>',
  },
  {
    code: 'molluscs', en: 'Molluscs', es: 'Moluscos',
    icon: '<path d="M3 13a9 9 0 0 1 18 0l-3 6H6Z"/><path d="M12 19V5M8 19l-2.5-12M16 19l2.5-12"/><path d="M9.5 21h5"/>',
  },
];

export const ALLERGEN_MAP: Record<string, Allergen> = Object.fromEntries(
  ALLERGENS.map((a) => [a.code, a]),
);
