'use client'

import Link from 'next/link'
import { useId, useState } from 'react'

import { Icon } from '@/components/site/Icon'
import { links } from '@/content/site'

const faqs = [
  {
    q: 'Como funciona o acompanhamento do mentor?',
    a: 'Cada aluno recebe um mentor designado pela equipe. Ele vê as operações que você registra ou importa, comenta cada uma e responde às suas dúvidas dentro da plataforma.',
  },
  {
    q: 'Quais mercados posso registrar?',
    a: 'Mini-índice, mini-dólar e ações da B3, além de criptomoedas cotadas em USDT.',
  },
  {
    q: 'Preciso digitar cada operação?',
    a: 'Não. Você pode lançar uma operação por vez ou importar várias, conferir a prévia e salvar só as que estiverem certas.',
  },
  {
    q: 'O que o agente de IA responde?',
    a: 'Dúvidas sobre o conteúdo da mentoria, a qualquer hora. Ele usa a base de conhecimento montada pela equipe com as aulas e os materiais.',
  },
  {
    q: 'A Leapfy garante resultado?',
    a: 'Não. É conteúdo educacional com acompanhamento. Operar envolve risco de perda, e resultados passados não garantem resultados futuros.',
  },
]

export function Faq() {
  const [open, setOpen] = useState(0)
  const id = useId()

  return (
    <section id="perguntas" className="sec sec-alt">
      <div className="wrap g-faq">
        <div className="stack" style={{ gap: 20 }}>
          <span className="eb">Perguntas frequentes</span>
          <h2 className="h h2">
            Antes de <span className="lime">começar</span>
          </h2>
          <p className="lead">
            Não achou sua dúvida?{' '}
            <Link href={links.contact} style={{ fontWeight: 600 }}>
              Fale com a equipe
            </Link>
            .
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={isOpen ? 'faq is-open' : 'faq'}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {f.q}
                  <span className="faq-ico">
                    <Icon name="chevron" size={14} stroke={2.5} />
                  </span>
                </button>
                <p id={`${id}-${i}`} hidden={!isOpen}>
                  {f.a}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
