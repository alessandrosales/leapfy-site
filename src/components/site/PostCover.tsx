import Image from 'next/image'

import type { BlogPost } from '@/content/blog'

type Props = {
  post: BlogPost
  /** Posição do brilho verde: alterna entre os cartões para a grade não ficar repetida. */
  glowX?: string
  glowAlpha?: number
  sizes?: string
  priority?: boolean
  compact?: boolean
}

/** Capa do post: a foto, quando existe, ou a capa desenhada com barras e rótulo. */
export function PostCover({ post, glowX = '85%', glowAlpha = 0.18, sizes, priority, compact }: Props) {
  if (post.cover) {
    return (
      <div>
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          sizes={sizes ?? '(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 600px'}
          priority={priority}
          style={{ objectPosition: post.cover.position }}
        />
      </div>
    )
  }

  const last = post.bars.length - 1
  return (
    <div
      style={{
        background: `radial-gradient(70% 90% at ${glowX} 100%, rgba(166,255,0,${glowAlpha}), transparent 70%), linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px) 0 0 / 100% ${compact ? 24 : 28}px, #101210`,
      }}
    >
      <div className="cov-bars" aria-hidden="true" style={compact ? { left: '10%', right: '10%', top: '30%', gap: '7%' } : undefined}>
        {post.bars.map((h, i) => (
          <span
            key={i}
            style={{
              height: `${h}%`,
              background:
                i === last ? 'var(--lime)' : i === last - 1 ? 'rgba(166,255,0,.4)' : 'rgba(255,255,255,.12)',
            }}
          />
        ))}
      </div>
      <span className="h cov-tag" aria-hidden="true" style={compact ? { left: 14, top: 12, fontSize: 12 } : undefined}>
        {post.tag}
      </span>
    </div>
  )
}
