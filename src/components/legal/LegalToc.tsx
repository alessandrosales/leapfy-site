'use client'

import { useEffect, useState } from 'react'

type Item = { id: string; n: string; label: string }

/** Índice numerado dos documentos legais, que marca a seção em leitura. */
export function LegalToc({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState(items[0]?.id)

  useEffect(() => {
    const els = items.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => !!el)
    const onScroll = () => {
      let active = els[0]?.id
      for (const el of els) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.3) active = el.id
      }
      setCurrent(active)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [items])

  return (
    <nav className="legal-toc" aria-label="Seções">
      <span className="eb eb-sm">Neste documento</span>
      <div>
        {items.map((t) => (
          <a
            key={t.id}
            className="ltoc"
            href={`#${t.id}`}
            aria-current={current === t.id ? 'true' : undefined}
            onClick={() => setCurrent(t.id)}
          >
            <span aria-hidden="true">{t.n}</span>
            {t.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
