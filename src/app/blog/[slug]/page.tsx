import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { articulos } from '@/lib/data'
import type { Metadata } from 'next'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const art = articulos.find((a) => a.slug === params.slug)
  if (!art) return {}
  return {
    title: art.titulo,
    description: art.extracto,
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const art = articulos.find((a) => a.slug === params.slug)
  if (!art) notFound()

  const otros = articulos.filter((a) => a.slug !== art.slug).slice(0, 3)

  return (
    <div className="bg-background pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
          <span className="text-border">/</span>
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <span className="text-border">/</span>
          <span className="text-foreground font-medium line-clamp-2">{art.titulo}</span>
        </nav>
      </div>

      <article className="max-w-3xl mx-auto px-6 lg:px-8 pb-20">
        <div className="mb-8">
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">{art.categoria}</span>
          <h1 className="font-heading text-title md:text-display-sm text-foreground mt-3 mb-4">{art.titulo}</h1>
          <div className="flex items-center gap-3 text-sm text-muted">
            <span>{art.fecha}</span>
            <span className="w-1 h-1 bg-border rounded-full" />
            <span>{art.lectura} lectura</span>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden h-64 md:h-96 mb-10 border border-border">
          <Image src={art.imagen} alt={art.titulo} fill className="object-cover" sizes="(max-width: 768px) 100vw, 700px" priority />
        </div>

        <div className="prose-custom">
          {art.contenido.split('\n\n').map((p, i) => {
            if (p.startsWith('## ')) {
              return <h2 key={i} className="font-heading text-title text-foreground mt-10 mb-4">{p.replace('## ', '')}</h2>
            }
            if (p.startsWith('### ')) {
              return <h3 key={i} className="font-heading text-xl font-bold text-foreground mt-8 mb-3">{p.replace('### ', '')}</h3>
            }
            return <p key={i} className="text-muted text-base leading-relaxed mb-4">{p}</p>
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:text-accent transition-colors group">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Volver al blog
          </Link>
        </div>
      </article>

      {otros.length > 0 && (
        <section className="py-16 bg-surface border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="font-heading text-title text-foreground mb-8">Mas articulos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otros.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="group">
                  <article className="bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 h-full">
                    <div className="relative h-44 overflow-hidden">
                      <Image src={a.imagen} alt={a.titulo} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
                    </div>
                    <div className="p-5">
                      <p className="text-muted text-xs mb-2">{a.fecha} · {a.lectura}</p>
                      <h3 className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">{a.titulo}</h3>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
