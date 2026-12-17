import type { ReactNode } from 'react'

import type { NavKey } from '@/content/site'

import { SiteNav } from './SiteNav'

type Props = {
  current: NavKey
  children: ReactNode
  /** A versão do hero da home tem fundo e grade um pouco diferentes. */
  hero?: boolean
  /** Classe extra da caixa, para variações de espaçamento por página. */
  boxClass?: string
}

/** Caixa verde do topo, com a grade, a barra inclinada e a navegação. */
export function SiteHeader({ current, children, hero, boxClass }: Props) {
  const Tag = hero ? 'section' : 'header'
  return (
    <Tag className="head-wrap">
      <div className={['head-box', hero && 'is-hero', boxClass].filter(Boolean).join(' ')}>
        <div className="head-grid" aria-hidden="true" />
        <div className="skew-bar head-bar" aria-hidden="true" />
        <SiteNav current={current} />
        {children}
      </div>
    </Tag>
  )
}
