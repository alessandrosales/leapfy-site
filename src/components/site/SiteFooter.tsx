import Image from 'next/image'
import Link from 'next/link'

import { links, riskNotice } from '@/content/site'

import { CookiePrefsButton } from './CookieBanner'
import { Icon } from './Icon'

type Current = 'blog' | 'contact' | 'terms' | 'privacy' | undefined

export function SiteFooter({ current }: { current?: Current }) {
  const cur = (key: Current) => (key === current ? ('page' as const) : undefined)
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="g-foot">
          <div className="foot-brand">
            <Image src="/images/leapfy-logo.png" alt="Leapfy" width={108} height={28} />
            <p>Mentoria e acompanhamento para quem leva o mercado a sério.</p>
            <div className="socials">
              <a className="soc" href={links.instagram} aria-label="Instagram">
                <Icon name="instagram" />
              </a>
              <a className="soc" href={links.youtube} aria-label="YouTube">
                <Icon name="youtube" />
              </a>
              <a className="soc" href={links.telegram} aria-label="Telegram">
                <Icon name="telegram" />
              </a>
            </div>
          </div>
          <nav aria-label="Plataforma" className="foot-col">
            <span>Plataforma</span>
            <Link className="ftl" href="/#como-funciona">
              Como funciona
            </Link>
            <Link className="ftl" href="/#recursos">
              Recursos
            </Link>
            <Link className="ftl" href={links.plans}>
              Planos
            </Link>
            <a className="ftl" href={links.login}>
              Entrar
            </a>
          </nav>
          <nav aria-label="Conteúdo" className="foot-col">
            <span>Conteúdo</span>
            <Link className="ftl" href={links.blog} aria-current={cur('blog')}>
              Blog
            </Link>
            <Link className="ftl" href="/#mercados">
              Mercados
            </Link>
            <Link className="ftl" href="/#perguntas">
              Perguntas frequentes
            </Link>
          </nav>
          <nav aria-label="Empresa" className="foot-col">
            <span>Empresa</span>
            <Link className="ftl" href={links.contact} aria-current={cur('contact')}>
              Contato
            </Link>
            <Link className="ftl" href={links.terms} aria-current={cur('terms')}>
              Termos de uso
            </Link>
            <Link className="ftl" href={links.privacy} aria-current={cur('privacy')}>
              Política de privacidade
            </Link>
            <CookiePrefsButton />
          </nav>
        </div>
        <div className="foot-legal">
          <p>{riskNotice}</p>
          <div>
            <span>© 2026 Leapfy. Todos os direitos reservados.</span>
            <span>Feito para traders em evolução.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
