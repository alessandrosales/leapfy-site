const appUrl = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Endereços usados nas páginas do site. Os da plataforma vêm de NEXT_PUBLIC_APP_URL. */
export const links = {
  home: '/',
  blog: '/blog',
  contact: '/contato',
  privacy: '/privacidade',
  terms: '/termos',
  login: `${appUrl}/entrar`,
  checkout: `${appUrl}/checkout`,
  plans: '/#planos',
  instagram: '#instagram',
  youtube: '#youtube',
  telegram: '#telegram',
} as const

export type NavKey = 'home' | 'blog' | 'contact' | 'none'

export const navItems: { label: string; href: string; key?: NavKey }[] = [
  { label: 'Início', href: '/', key: 'home' },
  { label: 'Como funciona', href: '/#como-funciona' },
  { label: 'Recursos', href: '/#recursos' },
  { label: 'Mercados', href: '/#mercados' },
  { label: 'Perguntas', href: '/#perguntas' },
  { label: 'Blog', href: '/blog', key: 'blog' },
  { label: 'Contato', href: '/contato', key: 'contact' },
]

export const riskNotice =
  'Conteúdo educacional. Operar no mercado financeiro envolve risco de perda e resultados passados não garantem resultados futuros.'
