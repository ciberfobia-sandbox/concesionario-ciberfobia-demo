'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const links = [
  { href: '/', label: 'Inicio' },
  { href: '/coches', label: 'Catalogo' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/blog', label: 'Blog' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
      setScrolled(scrollTop > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <div
        className="fixed top-0 left-0 h-0.5 bg-primary z-[100] transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-2xl border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/20 transition-all duration-300">
                <span className="text-white font-heading font-bold text-sm tracking-tight">VM</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold text-foreground tracking-tight leading-none">Vertex</span>
              <span className="text-[10px] text-muted uppercase tracking-[0.3em] leading-none mt-0.5">Motors Madrid</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                  isActive(link.href)
                    ? 'text-primary'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+34912345678" className="text-sm text-muted hover:text-foreground transition-colors font-medium">
              +34 912 345 678
            </a>
            <Link
              href="/contacto?interes=compra"
              className="bg-primary text-white text-sm font-heading font-semibold px-6 py-2.5 rounded-lg hover:bg-primaryHover hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              Reservar cita
            </Link>
          </div>

          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>

        {open && (
          <nav className="lg:hidden bg-surface/95 backdrop-blur-2xl border-t border-border px-6 py-8 flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-base py-3 px-4 rounded-lg transition-colors font-medium ${
                  isActive(link.href) ? 'text-primary bg-primary/5' : 'text-muted hover:text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
              <a href="tel:+34912345678" className="text-sm text-muted text-center py-2">
                +34 912 345 678
              </a>
              <Link
                href="/contacto?interes=compra"
                onClick={() => setOpen(false)}
                className="bg-primary text-white text-sm font-heading font-semibold py-3.5 rounded-lg text-center hover:bg-primaryHover transition-colors"
              >
                Reservar cita
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
