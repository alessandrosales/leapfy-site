'use client'

import { useEffect, useState } from 'react'

import { Icon } from '@/components/site/Icon'

const checklist = [
  'Motivo da entrada escrito',
  'Stop marcado além de uma região do gráfico',
  'Tamanho da posição calculado pela distância do stop',
  'Alvo marcado e relação risco e retorno conferida',
  'Operação registrada no diário',
]

/** Checklist antes da ordem, com barra de progresso. */
export function OrderChecklist() {
  const [done, setDone] = useState<boolean[]>([true, true, false, false, false])
  const n = done.filter(Boolean).length
  const all = n === checklist.length

  return (
    <div className="box">
      <div className="check-head">
        <span className="h">Checklist antes da ordem</span>
        <span role="status" className={all ? 'is-done' : undefined}>
          {all ? 'Pronto para enviar' : `${n} de ${checklist.length}`}
        </span>
      </div>
      <div className="progress" aria-hidden="true">
        <div style={{ width: `${Math.round((n / checklist.length) * 100)}%` }} />
      </div>
      <div className="stack" style={{ gap: 8 }}>
        {checklist.map((label, i) => (
          <button
            key={label}
            type="button"
            className="chk"
            role="checkbox"
            aria-checked={done[i]}
            onClick={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))}
          >
            <span aria-hidden="true">
              <Icon name="check" size={14} stroke={3} />
            </span>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

export type TocItem = { id: string; label: string }

/** Índice lateral que marca a seção em leitura. */
export function PostToc({ items }: { items: TocItem[] }) {
  const [current, setCurrent] = useState(items[0]?.id)

  useEffect(() => {
    const els = items.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el)
    const onScroll = () => {
      let active = els[0]?.id
      for (const el of els) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.35) active = el.id
      }
      setCurrent(active)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [items])

  return (
    <nav className="toc-box" aria-label="Neste artigo">
      <span className="eb eb-sm">Neste artigo</span>
      <div>
        {items.map((t) => (
          <a
            key={t.id}
            className="toc"
            href={`#${t.id}`}
            aria-current={current === t.id ? 'true' : undefined}
            onClick={() => setCurrent(t.id)}
          >
            <span aria-hidden="true" />
            {t.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

/** Copiar link e compartilhar. */
export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href })
      } catch {
        // A pessoa fechou a janela de compartilhamento.
      }
    } else {
      void copy()
    }
  }

  return (
    <div>
      <button type="button" className="share" onClick={copy}>
        <Icon name="link" size={16} />
        <span role="status">{copied ? 'Link copiado' : 'Copiar link'}</span>
      </button>
      <button type="button" className="share" onClick={share}>
        <Icon name="share" size={16} />
        Compartilhar
      </button>
    </div>
  )
}
