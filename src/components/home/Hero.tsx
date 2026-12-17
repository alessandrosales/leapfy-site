import Image from 'next/image'
import Link from 'next/link'

import { ArrowBadge, Icon } from '@/components/site/Icon'
import { SiteHeader } from '@/components/site/SiteHeader'
import { links } from '@/content/site'

const markets = ['Mini-índice', 'Mini-dólar', 'Ações B3', 'Cripto']

export function Hero() {
  return (
    <SiteHeader current="home" hero>
      <div className="head-inner g-hero">
        <div className="hero-copy">
          <span className="eb enter">Mentoria de trading · B3 e cripto</span>
          <h1 className="h h1 enter d1">
            Opere com método, plano e <span className="lime">gestão de risco</span>
          </h1>
          <p className="enter d2">
            Aulas em módulos, diário de operações e um mentor que revisa cada trade que você registra.
          </p>
          <div className="hero-actions enter d3">
            <Link className="btn btn-p" href={links.plans}>
              Quero ser aluno
              <ArrowBadge />
            </Link>
            <Link className="btn btn-g" href="/#como-funciona">
              Ver como funciona
            </Link>
          </div>
          <p className="hero-risk enter d3">Conteúdo educacional. Operar no mercado envolve risco de perda.</p>
          <div className="hero-markets enter d4">
            <span>Opere e registre:</span>
            {markets.map((m, i) => (
              <span key={m} style={{ display: 'contents' }}>
                <strong>{m}</strong>
                {i < markets.length - 1 && <i aria-hidden="true">/</i>}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-visual enter d2">
          <div className="hero-photo">
            <Image
              src="/images/mentor-hero.webp"
              alt="Mentor da Leapfy sorrindo em frente a monitores com gráficos de candles"
              fill
              priority
              sizes="(max-width: 1080px) 100vw, 520px"
            />
          </div>

          <div className="review-card glass">
            <div className="review-top">
              <span>
                <Icon name="checkSm" size={14} stroke={2.5} />
                Revisado pelo mentor
              </span>
              <span>hoje, 11:42</span>
            </div>
            <div className="review-row">
              <span className="dot" />
              <span className="review-sym">
                <strong>WINZ26</strong>
                <span>Compra · 2 contratos</span>
              </span>
              <span className="badge-ok">Execução aprovada</span>
            </div>
            <blockquote>
              “Boa leitura do rompimento. Na próxima, o stop pode ficar abaixo da mínima anterior.”
            </blockquote>
          </div>

          <div className="ai-chip glass">
            <span>
              <Icon name="sun" size={16} stroke={2.25} />
            </span>
            Agente de IA da mentoria
          </div>
        </div>
      </div>

      <div className="head-inner hero-foot">
        <p>Aulas, diário de operações, revisão do mentor e agente de IA na mesma plataforma.</p>
        <span className="app-chip">
          <Icon name="phone" size={16} />
          Instala no celular como app
        </span>
      </div>
    </SiteHeader>
  )
}
