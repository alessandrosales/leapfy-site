import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { OrderChecklist, PostToc, ShareButtons, type TocItem } from '@/components/blog/PostWidgets'
import { StopChart } from '@/components/blog/StopChart'
import { ArrowBadge } from '@/components/site/Icon'
import { Newsletter } from '@/components/site/Newsletter'
import { PostCover } from '@/components/site/PostCover'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { getPost, postHref, type BlogPost } from '@/content/blog'
import { links } from '@/content/site'

import '../blog.css'

/* Nesta etapa estática só o artigo sobre stop tem texto. Os outros posts entram com o CMS. */
const WRITTEN = ['como-definir-o-stop-antes-de-entrar-no-trade']

export const dynamicParams = false

export function generateStaticParams() {
  return WRITTEN.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: post.cover ? [post.cover.src] : undefined },
  }
}

const toc: TocItem[] = [
  { id: 'primeiro', label: 'Por que o stop vem primeiro' },
  { id: 'invalida', label: '1. O ponto que invalida a ideia' },
  { id: 'tamanho', label: '2. Tamanho da posição' },
  { id: 'alvo', label: '3. Alvo e risco e retorno' },
  { id: 'diario', label: '4. Registro antes da ordem' },
  { id: 'erros', label: 'Erros comuns' },
]

/* Os cartões de "Continue lendo" usam as barras do artboard do post. */
const related: { slug: string; bars?: number[]; glowX: string }[] = [
  { slug: 'tamanho-de-posicao-quanto-arriscar-por-operacao', glowX: '85%' },
  { slug: 'stop-no-grafico-ou-stop-financeiro', bars: [90, 72, 80, 56, 64, 40, 30], glowX: '20%' },
  { slug: 'diario-de-trades-o-que-registrar', bars: [56, 56, 60, 52, 58, 54, 62], glowX: '85%' },
]

export default async function PostPage({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post || !post.cover) notFound()

  const relatedPosts = related
    .map((r) => {
      const p = getPost(r.slug)
      return p ? { post: { ...p, bars: r.bars ?? p.bars } as BlogPost, glowX: r.glowX } : null
    })
    .filter((r): r is { post: BlogPost; glowX: string } => r !== null)

  return (
    <>
      <SiteHeader current="blog" boxClass="post-head-box">
        <div className="post-head">
          <nav aria-label="Trilha" className="crumbs enter">
            <Link className="crumb" href={links.blog}>
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <Link className="chip" href={`${links.blog}#artigos`}>
              {post.category}
            </Link>
          </nav>
          <h1 className="h h1 enter d1">
            Como definir o stop <span className="lime">antes de entrar</span> no trade
          </h1>
          <p className="enter d2">
            O stop que você decide depois da entrada costuma ser o stop que você move. O roteiro que os mentores usam
            para marcar stop e alvo no gráfico antes de enviar a ordem, com um exemplo no mini-índice.
          </p>
          <div className="post-info enter d3">
            <span>
              <span className="avatar">EL</span>
              <strong>{post.author}</strong>
            </span>
            <span className="sep" aria-hidden="true" />
            <span>{post.date}</span>
            <span className="sep" aria-hidden="true" />
            <span>{post.minutes} min de leitura</span>
          </div>
        </div>
      </SiteHeader>

      <main id="conteudo">
        <div className="wrap" style={{ paddingTop: 40 }}>
          <div className="cover enter d3">
            <Image src={post.cover.src} alt={post.cover.alt} fill priority sizes="(max-width: 1280px) 100vw, 1200px" />
          </div>
        </div>

        <section style={{ padding: '72px 0 96px' }}>
          <div className="wrap g-body">
            <article className="art">
              <p className="art-lead">
                Com a posição aberta, cada tick contra você pesa mais do que pesaria cinco minutos antes. É aí que
                aparece a vontade de dar &quot;só mais um pouco de espaço&quot; ao trade. Quem anota o stop antes de
                entrar toma essa decisão com a cabeça fria, olhando só para o gráfico.
              </p>

              <h2 id="primeiro">Por que o stop vem primeiro</h2>
              <p>
                Nas revisões dos mentores, o padrão aparece com frequência. As operações com stop anotado antes da
                entrada são as que o aluno mais respeita até o fim. Quando o stop foi decidido no meio do trade, é
                comum encontrar ele movido uma ou duas vezes, sempre para longe do preço.
              </p>
              <p>
                Decidir o stop antes também muda a pergunta que você faz ao gráfico. Em vez de &quot;quanto posso
                ganhar aqui?&quot;, você começa por <strong>onde essa ideia deixa de fazer sentido</strong>. O resto do
                plano sai dessa resposta.
              </p>

              <h2 id="invalida">
                <span className="n">1.</span> Marque o ponto que invalida a ideia
              </h2>
              <p>
                O stop fica no preço em que o motivo da entrada deixa de valer. Se você comprou o rompimento de uma
                máxima, a pergunta é: em que preço esse rompimento falhou?
              </p>
              <p>
                A resposta costuma estar numa região que o gráfico já mostrou: o fundo do último pullback, a mínima do
                candle de rompimento ou o outro lado de uma região de preço. Coloque o stop um pouco além dela, para
                não ser tirado por um pavio.
              </p>

              <StopChart />

              <h2 id="tamanho">
                <span className="n">2.</span> Meça a distância e ajuste o tamanho da posição
              </h2>
              <p>
                Com o stop marcado, conte a distância até a entrada. É essa distância que diz quantos contratos ou
                ações cabem no risco que você aceita por trade. Quem escolhe o tamanho primeiro acaba ajustando o stop
                para caber nele.
              </p>
              <div className="box box-formula">
                <span className="eb eb-sm">A conta</span>
                <p className="h">
                  Contratos = risco aceito por trade ÷ (distância do stop em pontos × valor do ponto)
                </p>
              </div>
              <p>
                No exemplo do gráfico, a compra no WIN foi em 125.000 pontos com stop em 124.850, uma distância de 150
                pontos. Se o stop precisasse ficar em 124.700, a distância dobraria e o número de contratos teria que
                cair pela metade para manter o mesmo risco.
              </p>
              <div className="g-tbl">
                <div className="size-card">
                  <span>Stop a 100 pts</span>
                  <strong>3 contratos</strong>
                </div>
                <div className="size-card is-on">
                  <span>Stop a 150 pts · exemplo</span>
                  <strong>2 contratos</strong>
                </div>
                <div className="size-card">
                  <span>Stop a 300 pts</span>
                  <strong>1 contrato</strong>
                </div>
              </div>

              <h2 id="alvo">
                <span className="n">3.</span> Defina o alvo e confira a relação risco e retorno
              </h2>
              <p>
                O alvo também sai do gráfico, por exemplo a próxima região onde o preço já encontrou vendedores. Com
                stop e alvo marcados, divida a distância do alvo pela distância do stop. No exemplo, 300 pontos de alvo
                contra 150 de stop dão uma relação de 2 para 1.
              </p>
              <p>
                Se a conta der menos de 1 para 1, o mentor costuma perguntar se a entrada vale a pena. Muitas vezes a
                melhor decisão é esperar a próxima oportunidade.
              </p>
              <div className="box">
                <span className="eb eb-sm">O que o mentor confere na revisão</span>
                <ul>
                  <li>O stop estava anotado antes da entrada?</li>
                  <li>Ele ficou além de uma região que o gráfico mostrava?</li>
                  <li>O tamanho da posição respeitou o risco do seu plano?</li>
                  <li>O stop foi mantido até o fim da operação?</li>
                </ul>
              </div>

              <h2 id="diario">
                <span className="n">4.</span> Registre tudo antes de enviar a ordem
              </h2>
              <p>
                Escreva entrada, stop, alvo e o motivo no diário de operações antes de clicar em comprar ou vender.
                Leva menos de um minuto e deixa um registro que você não consegue reescrever depois. Na Leapfy, é esse
                registro que o mentor abre quando revisa o seu trade.
              </p>
              <OrderChecklist />

              <h2 id="erros">Erros comuns</h2>
              <ul>
                <li>
                  <strong>Mover o stop para longe</strong> quando o preço se aproxima dele. Se for mexer, só a favor da
                  posição.
                </li>
                <li>
                  <strong>Usar sempre o mesmo número de pontos</strong>, sem olhar onde o gráfico do dia invalida a
                  ideia.
                </li>
                <li>
                  <strong>Stop curto demais em dia volátil</strong>, que sai em qualquer oscilação normal do mercado.
                </li>
                <li>
                  <strong>Aumentar a posição para compensar um stop curto</strong>, o que devolve o risco que você
                  tentou reduzir.
                </li>
              </ul>

              <p className="disclaimer">
                Conteúdo educacional, sem recomendação de compra ou venda. Os preços do exemplo são ilustrativos.
                Operar no mercado envolve risco de perda.
              </p>

              <div className="art-foot">
                <div>
                  <span className="chip">Stop</span>
                  <span className="chip">Plano de trade</span>
                  <span className="chip">Mini-índice</span>
                </div>
                <ShareButtons title={post.title} />
              </div>

              <div className="author">
                <span className="avatar">EL</span>
                <div>
                  <span className="h">{post.author}</span>
                  <p>Artigos escritos pelos mentores da Leapfy a partir das operações que eles revisam com os alunos.</p>
                </div>
              </div>
            </article>

            <aside className="aside">
              <PostToc items={toc} />
              <div className="aside-cta">
                <div className="skew-bar" aria-hidden="true" />
                <span className="h">Seu stop revisado por um mentor</span>
                <p>
                  No diário da Leapfy, cada operação fica registrada com entrada, stop, alvo e motivo, pronta para a
                  revisão do seu mentor.
                </p>
                <Link className="btn btn-p btn-sm" href={links.plans}>
                  Conhecer a mentoria
                  <ArrowBadge size={32} />
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <section style={{ padding: '0 0 112px' }}>
          <div className="wrap stack" style={{ gap: 32 }}>
            <div className="list-head" style={{ alignItems: 'flex-end', gap: 16 }}>
              <h2 className="h">Continue lendo</h2>
              <Link className="btn btn-g btn-sm" href={links.blog}>
                Ver todos os artigos
              </Link>
            </div>
            <div className="g-posts">
              {relatedPosts.map(({ post: p, glowX }) => (
                <Link key={p.slug} className="post post-col" href={postHref(p)}>
                  <div className="cov">
                    <PostCover post={p} glowX={glowX} />
                  </div>
                  <div className="post-body">
                    <div className="post-meta">
                      <span className="chip">{p.category}</span>
                      <span>{p.minutes} min</span>
                    </div>
                    <h3 className="h tt">{p.title}</h3>
                    <p>{p.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Newsletter />
      <SiteFooter current="blog" />
    </>
  )
}
