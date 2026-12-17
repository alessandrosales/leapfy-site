import type { Metadata } from 'next'

import { ContactFaq, ContactForm } from '@/components/contact/ContactForm'
import { Icon } from '@/components/site/Icon'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { links } from '@/content/site'

import './contato.css'

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale com a equipe da Leapfy sobre a mentoria, os planos ou a plataforma. Resposta em até 1 dia útil pelo formulário, e-mail ou WhatsApp.',
}

/* Os dados entre colchetes ficam até a empresa definir o número e o e-mail de atendimento. */
const contact = {
  whatsapp: '[número do WhatsApp]',
  whatsappHref: '#whatsapp',
  email: '[e-mail de contato]',
  emailHref: '#email',
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader current="contact">
        <div className="contact-head">
          <span className="eb enter">Contato</span>
          <h1 className="h h1 enter d1">
            Fale com a equipe da <span className="lime">Leapfy</span>
          </h1>
          <p className="enter d2">
            Dúvidas sobre a mentoria, os planos ou a plataforma. Escreva pelo formulário ou chame no WhatsApp, e a
            equipe responde em até 1 dia útil.
          </p>
        </div>
      </SiteHeader>

      <main id="conteudo">
        <section style={{ padding: '72px 0 112px' }}>
          <div className="wrap g-contact">
            <div className="card-f">
              <ContactForm />
            </div>

            <div className="channels">
              <a className="chan chan-wa" href={contact.whatsappHref}>
                <span className="ico" aria-hidden="true">
                  <Icon name="whatsapp" size={22} />
                </span>
                <span className="chan-txt">
                  <span className="h">WhatsApp da equipe</span>
                  <span>{contact.whatsapp}</span>
                  <span>Seg a sex, das 9h às 18h</span>
                </span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrowUpRight" size={16} stroke={2.5} />
                </span>
              </a>
              <a className="chan" href={contact.emailHref}>
                <span className="ico" aria-hidden="true">
                  <Icon name="mail" size={22} />
                </span>
                <span className="chan-txt">
                  <span className="h">E-mail</span>
                  <span>{contact.email}</span>
                  <span>Resposta em até 1 dia útil</span>
                </span>
                <span className="go" aria-hidden="true">
                  <Icon name="arrowUpRight" size={16} stroke={2.5} />
                </span>
              </a>
              <div className="chan">
                <span className="ico" aria-hidden="true">
                  <Icon name="globe" size={22} />
                </span>
                <span className="chan-txt" style={{ gap: 10 }}>
                  <span className="h">Redes sociais</span>
                  <span className="socials">
                    <a className="soc" href={links.instagram} aria-label="Instagram">
                      <Icon name="instagram" />
                    </a>
                    <a className="soc" href={links.youtube} aria-label="YouTube">
                      <Icon name="youtube" />
                    </a>
                    <a className="soc" href={links.telegram} aria-label="Telegram">
                      <Icon name="telegram" />
                    </a>
                  </span>
                </span>
              </div>
              <div className="student">
                <span className="eb eb-sm">Já é aluno?</span>
                <p>
                  Dúvidas sobre aulas e operações ficam na plataforma, no menu Dúvidas, onde o seu mentor responde com o
                  histórico das suas operações.
                </p>
                <a className="btn btn-g" href={links.login}>
                  Entrar na plataforma
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="perguntas" style={{ padding: '0 0 120px' }}>
          <div className="wrap g-cfaq">
            <div className="stack" style={{ gap: 16 }}>
              <span className="eb">Antes de escrever</span>
              <h2 className="h">
                Perguntas que a equipe <span className="lime">mais recebe</span>
              </h2>
              <p className="muted" style={{ margin: 0, fontSize: 16, maxWidth: 380 }}>
                Se a sua dúvida estiver aqui, você já sai com a resposta.
              </p>
            </div>
            <ContactFaq />
          </div>
        </section>
      </main>

      <SiteFooter current="contact" />
    </>
  )
}
