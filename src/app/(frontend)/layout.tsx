import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import type { ReactNode } from 'react'

import { CookieBanner } from '@/components/site/CookieBanner'

import './site.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Leapfy · Mentoria de trading com método e gestão de risco',
    template: '%s · Leapfy',
  },
  description:
    'Aulas em módulos, diário de operações e um mentor que revisa cada trade que você registra. Mini-índice, mini-dólar, ações da B3 e cripto.',
}

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <div className="site">{children}</div>
        <CookieBanner />
      </body>
    </html>
  )
}
