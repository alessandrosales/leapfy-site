import Image from 'next/image'
import Link from 'next/link'

import { ArrowBadge } from '@/components/site/Icon'
import { PostCover } from '@/components/site/PostCover'
import { featuredPost, postHref, posts } from '@/content/blog'
import { links } from '@/content/site'

/* Os textos entre colchetes ficam até chegarem os depoimentos reais dos alunos. */
const quotes = [
  { text: '[Depoimento curto de outro aluno sobre a revisão das operações.]' },
  { text: '[Depoimento curto sobre as aulas ou o agente de IA.]' },
]

export function Testimonials() {
  return (
    <section className="sec">
      <div className="wrap stack" style={{ gap: 48 }}>
        <div className="sec-center">
          <span className="eb">Depoimentos</span>
          <h2 className="h h2">
            O que dizem <span className="lime">os alunos</span>
          </h2>
          <p className="lead">Relatos de quem estuda e opera com acompanhamento.</p>
        </div>
        <div className="g-test">
          <figure className="card quote quote-big">
            <div className="stack" style={{ gap: 20 }}>
              <span className="h quote-mark" aria-hidden="true">
                “
              </span>
              <blockquote>
                [Depoimento real de um aluno: o que mudou na forma de operar depois da mentoria.]
              </blockquote>
            </div>
            <figcaption>
              <span className="quote-photo">Foto</span>
              <span>
                <strong style={{ fontSize: 16 }}>[Nome do aluno]</strong>
                <span style={{ fontSize: 14 }}>[Mercado que opera]</span>
              </span>
            </figcaption>
          </figure>
          <div className="stack" style={{ gap: 20 }}>
            {quotes.map((q) => (
              <figure key={q.text} className="card quote">
                <span className="h quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{q.text}</blockquote>
                <figcaption>
                  <span className="quote-photo">Foto</span>
                  <span>
                    <strong>[Nome do aluno]</strong>
                    <span>[Mercado que opera]</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function BlogTeaser() {
  const side = posts.filter((p) => !p.featured).slice(0, 2)
  return (
    <section id="blog" className="sec">
      <div className="wrap stack" style={{ gap: 48 }}>
        <div className="sec-head">
          <div className="sec-title">
            <span className="eb">Blog</span>
            <h2 className="h h2">
              Artigos recentes <span className="lime">dos mentores</span>
            </h2>
            <p className="lead" style={{ maxWidth: 520 }}>
              Gestão de risco, leitura de gráfico e rotina de estudo, a partir das operações que os mentores revisam.
            </p>
          </div>
          <Link className="btn btn-g" href={links.blog}>
            Ver todos os artigos
          </Link>
        </div>
        <div className="g-blog">
          <Link className="post post-feat" href={postHref(featuredPost)}>
            <div className="cov">
              <PostCover post={featuredPost} sizes="(max-width: 1080px) 100vw, 640px" />
            </div>
            <div className="post-body">
              <div className="post-meta">
                <span className="chip">{featuredPost.category}</span>
                <span>{featuredPost.minutes} min de leitura</span>
              </div>
              <h3 className="h tt">{featuredPost.title}</h3>
              <p>
                O roteiro que os mentores usam para marcar stop e alvo no gráfico antes de enviar a ordem, com um
                exemplo no mini-índice.
              </p>
              <span className="post-date">
                {featuredPost.author} · {featuredPost.date}
              </span>
            </div>
          </Link>
          <div className="post-side">
            {side.map((p, i) => (
              <Link key={p.slug} className="post post-s" href={postHref(p)}>
                <div className="cov">
                  <PostCover post={p} glowX={i % 2 ? '20%' : '85%'} glowAlpha={0.2} compact />
                </div>
                <div className="post-body">
                  <div className="post-meta">
                    <span className="chip">{p.category}</span>
                    <span>{p.minutes} min</span>
                  </div>
                  <h3 className="h tt">{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="post-date">{p.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section id="planos" className="sec">
      <div className="wrap">
        <div className="cta">
          <div className="skew-bar cta-bar" aria-hidden="true" />
          <div className="cta-copy">
            <h2 className="h h2">
              Comece a operar com método e <span className="lime">acompanhamento individual</span>
            </h2>
            <p>Escolha um plano, faça o checkout e receba seu acesso por e-mail. O mentor é designado logo depois.</p>
            <div className="hero-actions">
              <a className="btn btn-p" href={links.checkout}>
                Quero ser aluno
                <ArrowBadge />
              </a>
              <Link className="btn btn-g" href={links.contact}>
                Tirar dúvidas
              </Link>
            </div>
          </div>
          <div className="cta-photo">
            <Image src="/images/mentor-cta.webp" alt="Mentor da Leapfy sorrindo" fill sizes="(max-width: 1080px) 100vw, 480px" />
          </div>
        </div>
      </div>
    </section>
  )
}
