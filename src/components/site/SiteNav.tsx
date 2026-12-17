'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { links, navItems, type NavKey } from '@/content/site'

import { Icon } from './Icon'

export function SiteNav({ current }: { current: NavKey }) {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    // O espaço guarda a altura do menu, que fica fixo no topo da janela ao rolar.
    <div className="nav-slot">
      <nav aria-label="Principal" className={stuck ? 'nav glass is-stuck' : 'nav glass'}>
        <Link href={links.home} className="nav-logo" aria-label="Leapfy, início">
          <Image src="/images/leapfy-logo.png" alt="Leapfy" width={101} height={26} priority />
        </Link>

        <div className="navlinks">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className="navl"
              href={item.href}
              aria-current={item.key && item.key === current ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a className="navl nav-enter" href={links.login}>
            Entrar
          </a>
          <Link className="btn btn-p nav-cta" href={links.plans}>
            Quero ser aluno
          </Link>
          <button
            type="button"
            className="menu"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>

        {open && (
          <div id="menu-panel" className="menu-panel glass">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className="navl"
                href={item.href}
                aria-current={item.key && item.key === current ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a className="navl" href={links.login}>
              Entrar
            </a>
            <Link className="btn btn-p" href={links.plans} onClick={() => setOpen(false)}>
              Quero ser aluno
            </Link>
          </div>
        )}
      </nav>
    </div>
  )
}
