import Image from 'next/image'
import Link from 'next/link'

import { ArrowBadge, Icon, type IconName } from '@/components/site/Icon'
import { links } from '@/content/site'

const features: { t: string; d: string; icon: IconName; highlight?: boolean }[] = [
  { t: 'Aulas em módulos', d: 'Trilhas organizadas, materiais para baixar e progresso salvo em cada aula.', icon: 'play' },
  {
    t: 'Diário de operações',
    d: 'Cada trade com instrumento, lado, contratos e resultado, filtrado por dia e por mercado.',
    icon: 'book',
    highlight: true,
  },
  {
    t: 'Importação de operações',
    d: 'Traga várias operações de uma vez, confira a prévia e salve só o que estiver certo.',
    icon: 'upload',
  },
  { t: 'Revisão do mentor', d: 'Seu mentor vê suas operações, comenta e marca o que foi revisado.', icon: 'eye' },
  { t: 'Agente de IA', d: 'Responde a qualquer hora com base nas aulas e materiais da mentoria.', icon: 'spark' },
  { t: 'Dúvidas com o mentor', d: 'Abra uma dúvida e acompanhe a resposta sem sair da plataforma.', icon: 'chat' },
]

const whys: { t: string; d: string; icon: IconName }[] = [
  { t: 'Mentor designado', d: 'Um mentor acompanha você, não uma turma inteira.', icon: 'user' },
  { t: 'Seus indicadores', d: 'Calculados a partir das operações que você registra.', icon: 'chart' },
  { t: 'Método antes do resultado', d: 'Você estuda primeiro e aplica com critério.', icon: 'target' },
  { t: 'Gestão de risco', d: 'Stop, tamanho de posição e plano definidos antes de cada entrada.', icon: 'shield' },
]

const markets = [
  { code: 'WIN', t: 'Mini-índice' },
  { code: 'WDO', t: 'Mini-dólar' },
  { code: 'B3', t: 'Ações da B3' },
  { code: 'BTC', t: 'Cripto em USDT' },
]

export function Features() {
  return (
    <section id="recursos" className="sec sec-alt">
      <div className="wrap stack" style={{ gap: 48 }}>
        <div className="sec-head">
          <div className="sec-title" style={{ maxWidth: 620 }}>
            <span className="eb">Recursos</span>
            <h2 className="h h2">
              O que o aluno tem <span className="lime">na Leapfy</span>
            </h2>
          </div>
          <p className="lead" style={{ maxWidth: 420 }}>
            Ferramentas para estudar o método, registrar suas operações e conversar com o seu mentor.
          </p>
        </div>
        <div className="g-feat">
          {features.map((f) => (
            <article key={f.t} className={f.highlight ? 'card feat feat-on' : 'card feat'}>
              <div className="feat-top">
                <span className="ico">
                  <Icon name={f.icon} size={22} stroke={1.9} />
                </span>
                {f.highlight && (
                  <Link className="feat-link" href={links.plans}>
                    Ver planos
                    <span>
                      <Icon name="arrow" size={12} stroke={3} />
                    </span>
                  </Link>
                )}
              </div>
              <div>
                <h3 className="h">{f.t}</h3>
                <p>{f.d}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Why() {
  return (
    <section className="sec">
      <div className="wrap g-two">
        <div className="why-photo">
          <Image
            src="/images/mentor-aluno.webp"
            alt="Mentor apontando um gráfico no notebook enquanto o aluno faz anotações"
            fill
            sizes="(max-width: 1080px) 100vw, 580px"
          />
        </div>
        <div className="how-copy">
          <span className="eb">Por que a Leapfy</span>
          <h2 className="h h2">
            Um mentor que conhece <span className="lime">o seu histórico de operações</span>
          </h2>
          <p className="lead">
            A equipe designa um mentor para cada aluno. Ele acompanha suas operações e cobra o plano que vocês
            combinaram.
          </p>
          <div className="g-why">
            {whys.map((w) => (
              <div key={w.t} className="card why">
                <span className="ico">
                  <Icon name={w.icon} />
                </span>
                <strong>{w.t}</strong>
                <p>{w.d}</p>
              </div>
            ))}
          </div>
          <div>
            <Link className="btn btn-p" href={links.contact}>
              Falar com a equipe
              <ArrowBadge />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Markets() {
  return (
    <section id="mercados" className="sec-markets sec-alt">
      <div className="wrap sec-center" style={{ gap: 36 }}>
        <div className="sec-center">
          <span className="eb">Mercados</span>
          <h2 className="h h2 h2-md">
            Os mercados que você registra na plataforma
          </h2>
        </div>
        <div className="pills">
          {markets.map((m) => (
            <span key={m.code} className="pill">
              <span className="num">{m.code}</span>
              {m.t}
            </span>
          ))}
        </div>
        <p className="muted" style={{ margin: 0, fontSize: 15, maxWidth: 560 }}>
          Cada operação guarda o instrumento, o lado, os contratos e o resultado em pontos e em reais ou USDT.
        </p>
      </div>
    </section>
  )
}
