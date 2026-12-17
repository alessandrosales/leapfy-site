'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'

import { ArrowBadge, Icon } from '@/components/site/Icon'
import { links } from '@/content/site'

const subjects = {
  'Quero ser aluno': 'Conte em que mercado você opera e há quanto tempo.',
  'Planos e pagamento': 'Diga qual plano te interessa ou o que aconteceu no pagamento.',
  'Suporte da plataforma': 'Descreva o que aconteceu e em qual tela.',
  Parcerias: 'Conte quem você é e a parceria que imagina.',
  'Outro assunto': 'Escreva sua mensagem.',
} as const

type Subject = keyof typeof subjects
type Errors = Partial<Record<'nome' | 'email' | 'msg' | 'agree', string>>

/**
 * Formulário de contato. Nesta etapa estática ele só valida e mostra a confirmação na tela;
 * o envio de verdade entra na integração com o backend.
 */
export function ContactForm() {
  const [subject, setSubject] = useState<Subject>('Quero ser aluno')
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<{ name: string; email: string } | null>(null)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const val = (k: string) => String(data.get(k) ?? '').trim()
    const nome = val('nome')
    const email = val('email')
    const msg = val('msg')

    const err: Errors = {}
    if (!nome) err.nome = 'Informe seu nome.'
    if (!email) err.email = 'Informe seu e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.email = 'Confira o e-mail. Ele precisa ter @ e domínio.'
    if (msg.length < 10) err.msg = 'Escreva pelo menos 10 caracteres.'
    if (!agree) err.agree = 'Marque o aceite para enviarmos a resposta.'

    setErrors(err)
    if (Object.keys(err).length) {
      const firstKey = (['nome', 'email', 'msg'] as const).find((k) => err[k])
      const first = firstKey
        ? e.currentTarget.querySelector<HTMLElement>(`[name="${firstKey}"]`)
        : e.currentTarget.querySelector<HTMLElement>('.agree')
      first?.focus()
      return
    }
    setSent({ name: nome, email })
  }

  if (sent) {
    return (
      <div role="status" className="sent">
        <span className="sent-ico" aria-hidden="true">
          <Icon name="check" size={28} stroke={2.5} />
        </span>
        <h2 className="h">Mensagem enviada, {sent.name.split(' ')[0] || 'obrigado'}</h2>
        <p>
          A equipe responde no e-mail <strong>{sent.email}</strong> em até 1 dia útil. Se for urgente, chame no
          WhatsApp.
        </p>
        <button
          type="button"
          className="btn btn-g"
          style={{ marginTop: 8 }}
          onClick={() => {
            setSent(null)
            setAgree(false)
            setErrors({})
          }}
        >
          Enviar outra mensagem
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-title">
        <h2 className="h">Envie uma mensagem</h2>
        <p>Campos com * são obrigatórios.</p>
      </div>

      <fieldset>
        <legend className="lbl">Sobre o que você quer falar?</legend>
        <div className="subjects">
          {(Object.keys(subjects) as Subject[]).map((s) => (
            <button key={s} type="button" className="fil" aria-pressed={subject === s} onClick={() => setSubject(s)}>
              {s}
            </button>
          ))}
        </div>
        <input type="hidden" name="assunto" value={subject} />
      </fieldset>

      <div className="g-2">
        <label className="fld">
          <span className="lbl">Nome *</span>
          <input
            className="txt"
            name="nome"
            type="text"
            autoComplete="name"
            placeholder="Seu nome"
            aria-invalid={!!errors.nome}
            aria-describedby={errors.nome ? 'err-nome' : undefined}
          />
          {errors.nome && (
            <span id="err-nome" className="err">
              {errors.nome}
            </span>
          )}
        </label>
        <label className="fld">
          <span className="lbl">E-mail *</span>
          <input
            className="txt"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="voce@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'err-email' : undefined}
          />
          {errors.email && (
            <span id="err-email" className="err">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <label className="fld">
        <span className="lbl">
          WhatsApp <small>(opcional)</small>
        </span>
        <input className="txt" name="whats" type="tel" autoComplete="tel" placeholder="(DDD) número" />
      </label>

      <label className="fld">
        <span className="lbl">Mensagem *</span>
        <textarea
          className="txt"
          name="msg"
          rows={5}
          placeholder={subjects[subject]}
          aria-invalid={!!errors.msg}
          aria-describedby={errors.msg ? 'err-msg' : undefined}
        />
        {errors.msg && (
          <span id="err-msg" className="err">
            {errors.msg}
          </span>
        )}
      </label>

      <div className="stack" style={{ gap: 6 }}>
        <button
          type="button"
          role="checkbox"
          className="agree"
          aria-checked={agree}
          aria-describedby={errors.agree ? 'err-agree' : undefined}
          onClick={() => {
            setAgree((v) => !v)
            setErrors((prev) => ({ ...prev, agree: undefined }))
          }}
        >
          <span aria-hidden="true">
            <Icon name="check" size={14} stroke={3} />
          </span>
          <span>
            Concordo com a <Link href={links.privacy}>Política de privacidade</Link> e aceito receber a resposta por
            e-mail ou WhatsApp.
          </span>
        </button>
        {errors.agree && (
          <span id="err-agree" className="err" style={{ paddingLeft: 34 }}>
            {errors.agree}
          </span>
        )}
      </div>

      <div className="form-foot">
        <span>Resposta em até 1 dia útil.</span>
        <button type="submit" className="btn btn-p">
          Enviar mensagem
          <ArrowBadge />
        </button>
      </div>
    </form>
  )
}

const faqs = [
  {
    q: 'A equipe recomenda operações ou envia sinais?',
    a: 'Não. A Leapfy é uma mentoria educacional. Os mentores ensinam o método e revisam as operações que você mesmo decidiu fazer e registrou no diário.',
  },
  {
    q: 'Como funciona a escolha do mentor?',
    a: 'Depois da assinatura, a equipe designa um mentor para você. Ele passa a acompanhar suas operações registradas e responde suas dúvidas dentro da plataforma.',
  },
  {
    q: 'Posso cancelar a assinatura?',
    a: 'Sim. O cancelamento é feito na própria plataforma, na tela Assinatura, e o acesso continua até o fim do período já pago.',
  },
  {
    q: 'Quanto tempo a equipe leva para responder?',
    a: 'Mensagens pelo formulário e por e-mail são respondidas em até 1 dia útil. No WhatsApp, o atendimento é de segunda a sexta, das 9h às 18h.',
  },
]

export function ContactFaq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="cfaq-list">
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className={isOpen ? 'cfaq is-open' : 'cfaq'}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`cfaq-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              {f.q}
              <span className="cfaq-ico" aria-hidden="true">
                <Icon name="plus" size={14} stroke={3} />
              </span>
            </button>
            <p id={`cfaq-${i}`} hidden={!isOpen}>
              {f.a}
            </p>
          </div>
        )
      })}
    </div>
  )
}
