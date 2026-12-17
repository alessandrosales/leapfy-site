import Link from 'next/link'

import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import type { LegalDoc } from '@/content/legal'
import { links } from '@/content/site'

import { LegalToc } from './LegalToc'

type Props = { doc: LegalDoc; kind: 'privacy' | 'terms' }

const UPDATED = '17 de dezembro de 2026'

export function LegalPage({ doc, kind }: Props) {
  const toc = doc.sections.map((s, i) => ({ id: s.id, n: String(i + 1).padStart(2, '0'), label: s.title }))

  return (
    <>
      <SiteHeader current="none">
        <div className="legal-head">
          <span className="eb enter">Documentos legais</span>
          <h1 className="h h1 enter d1">
            {doc.titleStart}
            <span className="lime">{doc.titleLime}</span>
          </h1>
          <p className="enter d2">{doc.lead}</p>
          <div className="legal-bar enter d2">
            <nav aria-label="Documentos" className="tabs glass">
              <Link className="tab" href={links.privacy} aria-current={kind === 'privacy' ? 'page' : undefined}>
                Política de privacidade
              </Link>
              <Link className="tab" href={links.terms} aria-current={kind === 'terms' ? 'page' : undefined}>
                Termos de uso
              </Link>
            </nav>
            <span>Última atualização: {UPDATED}</span>
          </div>
        </div>
      </SiteHeader>

      <main id="conteudo">
        <section style={{ padding: '64px 0 112px' }}>
          <div className="wrap g-legal">
            <aside className="legal-aside">
              <LegalToc items={toc} />
              <Link className="btn btn-g" href={links.contact}>
                Falar com a equipe
              </Link>
            </aside>

            <article className="legal">
              <div className="legal-summary">
                <span className="eb eb-sm">Em resumo</span>
                <ul>
                  {doc.summary.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              {doc.sections.map((s, i) => (
                <section key={s.id} id={s.id} className="sec-l" aria-labelledby={`${s.id}-t`}>
                  <h2 id={`${s.id}-t`}>
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </h2>
                  {/* Texto fixo escrito pela equipe, sem conteúdo vindo de usuários. */}
                  <div dangerouslySetInnerHTML={{ __html: s.html }} />
                </section>
              ))}
            </article>
          </div>
        </section>
      </main>

      <SiteFooter current={kind} />
    </>
  )
}
