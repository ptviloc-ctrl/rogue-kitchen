/**
 * Gestión mínima del consentimiento (Guía de cookies AEPD, 2023).
 * - Se guarda en localStorage (almacenamiento técnico, exento de consentimiento).
 * - Caduca a los 12 meses (la AEPD recomienda renovar como máximo cada 24 meses).
 * - Categorías: "external" = contenido de terceros (Google Maps).
 *   Añade aquí "analytics" si en el futuro se instala analítica.
 */
export interface Consent {
  external: boolean;
  date: string;
  version: number;
}

const KEY = 'rk-consent';
const VERSION = 1;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const EVENT = 'rk:consent';

export function getConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as Consent;
    if (c.version !== VERSION || Date.now() - new Date(c.date).getTime() > MAX_AGE_MS) return null;
    return c;
  } catch {
    return null;
  }
}

export function setConsent(partial: Partial<Omit<Consent, 'date' | 'version'>>): Consent {
  const c: Consent = {
    external: partial.external ?? getConsent()?.external ?? false,
    date: new Date().toISOString(),
    version: VERSION,
  };
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
  window.dispatchEvent(new CustomEvent<Consent>(EVENT, { detail: c }));
  return c;
}

export function onConsentChange(cb: (c: Consent) => void) {
  window.addEventListener(EVENT, (e) => cb((e as CustomEvent<Consent>).detail));
}
