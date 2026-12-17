'use client'

import Link from 'next/link'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { links } from '@/content/site'

import { hasDecided, OPEN_PREFS_EVENT, readConsent, saveConsent, subscribeConsent } from './cookies'
import { Icon } from './Icon'


const categories = [
  {
    key: 'necessary',
    label: 'Necessários',
    description:
      'Mantêm o site funcionando, lembram sua escolha de cookies e protegem o acesso. Sempre ativos.',
  },
  { key: 'analytics', label: 'Análise', description: 'Medem visitas e uso do site de forma agregada.' },
  {
    key: 'marketing',
    label: 'Marketing',
    description: 'Medem o resultado de anúncios e mostram anúncios da Leapfy em outros sites.',
  },
] as const

export function CookieBanner() {
  // No servidor a escolha conta como feita, para o aviso só aparecer depois de ler o navegador.
  const decided = useSyncExternalStore(subscribeConsent, hasDecided, () => true)
  const [custom, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    const open = () => {
      const current = readConsent()
      setAnalytics(current?.analytics ?? false)
      setMarketing(current?.marketing ?? false)
      setCustom(true)
    }
    window.addEventListener(OPEN_PREFS_EVENT, open)
    return () => window.removeEventListener(OPEN_PREFS_EVENT, open)
  }, [])

  if (!custom && decided) return null

  const decide = (a: boolean, m: boolean) => {
    setAnalytics(a)
    setMarketing(m)
    setCustom(false)
    saveConsent(a, m)
  }

  const values = { necessary: true, analytics, marketing }
  const setters = { analytics: setAnalytics, marketing: setMarketing }

  return (
    <div className="ck glass" role="dialog" aria-labelledby="ck-title" aria-describedby="ck-desc">
      {!custom ? (
        <div className="ck-in">
          <div className="ck-title">
            <span className="ck-ico" aria-hidden="true">
              <Icon name="cookie" />
            </span>
            <span id="ck-title" className="h">
              Cookies na Leapfy
            </span>
          </div>
          <p id="ck-desc">
            Usamos cookies necessários para o site funcionar. Com a sua permissão, também usamos cookies de
            análise e de marketing para medir visitas e anúncios. Saiba mais na{' '}
            <Link href={links.privacy}>Política de privacidade</Link>.
          </p>
          <div className="ck-row">
            <button type="button" className="ck-b ck-p" onClick={() => decide(true, true)}>
              Aceitar todos
            </button>
            <button type="button" className="ck-b ck-g" onClick={() => decide(false, false)}>
              Rejeitar opcionais
            </button>
            <button type="button" className="ck-b ck-l" onClick={() => setCustom(true)}>
              Personalizar
            </button>
          </div>
        </div>
      ) : (
        <div className="ck-in" style={{ gap: 16 }}>
          <span id="ck-title" className="h" style={{ fontSize: 17 }}>
            Preferências de cookies
          </span>
          <p id="ck-desc" className="sr-only">
            Escolha quais cookies opcionais a Leapfy pode usar.
          </p>
          <div className="stack" style={{ gap: 8 }}>
            {categories.map((c) => {
              const locked = c.key === 'necessary'
              const on = values[c.key]
              return (
                <div key={c.key} className="ck-cat">
                  <div>
                    <strong>{c.label}</strong>
                    <span>{c.description}</span>
                  </div>
                  <button
                    type="button"
                    className="sw"
                    role="switch"
                    aria-checked={on}
                    aria-label={c.label}
                    disabled={locked}
                    onClick={() => !locked && setters[c.key](!on)}
                  >
                    <span />
                  </button>
                </div>
              )
            })}
          </div>
          <div className="ck-row">
            <button type="button" className="ck-b ck-p" onClick={() => decide(analytics, marketing)}>
              Salvar preferências
            </button>
            <button type="button" className="ck-b ck-g" onClick={() => decide(true, true)}>
              Aceitar todos
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/** Link do rodapé que reabre as preferências. */
export function CookiePrefsButton() {
  return (
    <button type="button" className="ftl" onClick={() => window.dispatchEvent(new Event(OPEN_PREFS_EVENT))}>
      Preferências de cookies
    </button>
  )
}
