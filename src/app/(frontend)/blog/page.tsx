import type { Metadata } from 'next'

import { BlogIndex } from '@/components/blog/BlogIndex'
import { Newsletter } from '@/components/site/Newsletter'
import { SiteFooter } from '@/components/site/SiteFooter'

import './blog.css'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Artigos dos mentores da Leapfy sobre gestão de risco, mini-índice, mini-dólar, ações e cripto, escritos a partir das operações que eles revisam.',
}

export default function BlogPage() {
  return (
    <>
      <BlogIndex />
      <Newsletter />
      <SiteFooter current="blog" />
    </>
  )
}
