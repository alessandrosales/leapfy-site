'use client'

import { useState, type FormEvent } from 'react'

import { ArrowBadge, Icon } from './Icon'

/** Inscrição na newsletter. Nesta etapa estática, a inscrição só é confirmada na tela. */
export function Newsletter() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity()
      return
    }
    setSent(true)
  }

  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="news">
          <div className="skew-bar news-bar" aria-hidden="true" />
          <div className="news-copy">
            <h2 className="h">
              Receba um artigo novo <span className="lime">toda semana</span>
            </h2>
            <p>Um e-mail por semana com o artigo mais lido e uma operação comentada por um mentor.</p>
          </div>
          <form className="news-form" onSubmit={onSubmit} noValidate>
            {sent ? (
              <p role="status" className="ok-msg">
                Inscrição feita. O próximo artigo chega no seu e-mail.
              </p>
            ) : (
              <>
                <div className="news-row">
                  <label className="inp-wrap">
                    <span className="sr-only">Seu e-mail</span>
                    <Icon name="mail" />
                    <input
                      className="inp"
                      type="email"
                      name="email"
                      required
                      placeholder="voce@email.com"
                      autoComplete="email"
                    />
                  </label>
                  <button type="submit" className="btn btn-p" style={{ flex: 'none' }}>
                    Quero receber
                    <ArrowBadge />
                  </button>
                </div>
                <span className="news-note">Sem spam. Cancele quando quiser.</span>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
