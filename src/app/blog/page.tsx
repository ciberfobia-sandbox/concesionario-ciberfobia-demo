import Link from 'next/link'
import Image from 'next/image'
import { articulos } from '@/lib/data'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog & Guias',
  description: 'Guias y articulos sobre el mundo del vehiculo premium. Consejos de compra, tendencias y analisis de mercado.',
}

export default function BlogPage() {
  return (
    <div className="bg-background pt-20">
      <div className="pt-10 pb-12 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-accent" />
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Blog</span>
        </div>
        <h1 className="font-heading text-display-sm text-foreground mb-4">
          Blog & <span className="text-primary">Guias</span>
        </h1>
        <p className="text-muted text-lg max-w-xl">
          Analisis, tendencias y guias del mundo del vehiculo premium. Escrito por nuestro equipo de especialistas.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articulos.map((art) => (
            <Link key={art.slug} href={`/blog/${art.slug}`} className="group">
              <article className="bg-surface rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 h-full">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={art.imagen}
                    alt={art.titulo}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-surface/90 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1.5 rounded-lg">
                      {art.categoria}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted mb-3">
                    <span>{art.fecha}</span>
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <span>{art.lectura} lectura</span>
                  </div>
                  <h2 className="font-heading text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                    {art.titulo}
                  </h2>
                  <p className="text-muted text-sm leading-relaxed line-clamp-2">{art.extracto}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
