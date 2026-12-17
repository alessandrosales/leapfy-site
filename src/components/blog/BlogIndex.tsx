'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

import { Icon } from '@/components/site/Icon'
import { PostCover } from '@/components/site/PostCover'
import { SiteHeader } from '@/components/site/SiteHeader'
import { blogFilters, featuredPost, postHref, posts } from '@/content/blog'

const PAGE = 6
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

export function BlogIndex() {
  const [cat, setCat] = useState<(typeof blogFilters)[number]>('Todos')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE)

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    return posts
      .filter((p) => !p.featured)
      .filter((p) => cat === 'Todos' || p.category === cat)
      .filter((p) => !q || normalize(`${p.title} ${p.excerpt} ${p.category}`).includes(q))
  }, [cat, query])

  const visible = filtered.slice(0, limit)

  return (
    <>
      <SiteHeader current="blog">
        <div className="head-inner g-head">
          <div className="head-copy">
            <span className="eb enter">Blog da Leapfy</span>
            <h1 className="h h1 enter d1">
              Estudos sobre método, risco e <span className="lime">execução</span>
            </h1>
            <p className="enter d2">
              Artigos dos mentores sobre mini-índice, mini-dólar, ações e cripto, escritos a partir das operações que
              eles revisam todo dia.
            </p>
          </div>
          <label className="inp-wrap enter d2">
            <span className="sr-only">Buscar artigos</span>
            <Icon name="search" />
            <input
              className="inp"
              type="search"
              placeholder="Buscar por stop, rompimento, plano…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setLimit(PAGE)
              }}
            />
          </label>
        </div>
      </SiteHeader>

      <main id="conteudo">
        <section style={{ padding: '72px 0 40px' }}>
          <div className="wrap">
            <Link className="post feat-post" href={postHref(featuredPost)}>
              <div className="cov">
                <PostCover post={featuredPost} priority sizes="(max-width: 1080px) 100vw, 680px" />
              </div>
              <div className="feat-copy">
                <div className="post-meta" style={{ gap: 12 }}>
                  <span className="chip">{featuredPost.category}</span>
                  <span>Em destaque · {featuredPost.minutes} min de leitura</span>
                </div>
                <h2 className="h tt">{featuredPost.title}</h2>
                <p>{featuredPost.excerpt}</p>
                <div className="byline">
                  <span className="avatar">EL</span>
                  <span>
                    <strong>{featuredPost.author}</strong>
                    <small>{featuredPost.date}</small>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        <section id="artigos" style={{ padding: '40px 0 120px' }}>
          <div className="wrap stack" style={{ gap: 32 }}>
            <div className="list-head">
              <h2 className="h">Artigos recentes</h2>
              <div role="tablist" aria-label="Filtrar por tema" className="filters">
                {blogFilters.map((name) => (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    className="fil"
                    aria-selected={cat === name}
                    onClick={() => {
                      setCat(name)
                      setLimit(PAGE)
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div className="g-posts">
              {visible.map((p, i) => (
                <Link key={p.slug} className="post post-col" href={postHref(p)}>
                  <div className="cov">
                    <PostCover post={p} glowX={i % 2 ? '20%' : '85%'} glowAlpha={i % 3 === 0 ? 0.22 : 0.14} />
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

            {filtered.length === 0 && (
              <p className="empty">{query ? 'Nenhum artigo encontrado para essa busca.' : 'Ainda não há artigos neste tema.'}</p>
            )}

            {filtered.length > limit && (
              <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
                <button type="button" className="btn btn-g" onClick={() => setLimit((n) => n + PAGE)}>
                  Carregar mais artigos
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  )
}
