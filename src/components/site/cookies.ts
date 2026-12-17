export type CookieConsent = { analytics: boolean; marketing: boolean; decidedAt: string }

export const CONSENT_KEY = 'leapfy-cookie-consent'
export const OPEN_PREFS_EVENT = 'leapfy:open-cookie-prefs'
const CHANGE_EVENT = 'leapfy:consent-change'

export function readConsent(): CookieConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY)
    return raw ? (JSON.parse(raw) as CookieConsent) : null
  } catch {
    return null
  }
}

export function saveConsent(analytics: boolean, marketing: boolean) {
  const value: CookieConsent = { analytics, marketing, decidedAt: new Date().toISOString() }
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value))
  } catch {
    // Sem armazenamento disponível: a escolha vale só nesta visita.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
  return value
}

/** Assinatura para useSyncExternalStore: avisa quando a escolha muda nesta aba ou em outra. */
export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export function hasDecided() {
  try {
    return window.localStorage.getItem(CONSENT_KEY) !== null
  } catch {
    return false
  }
}
