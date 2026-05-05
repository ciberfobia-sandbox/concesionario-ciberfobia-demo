'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { coches } from '@/lib/data'

const TIPOS = ['Todos', 'Berlina', 'SUV', 'Deportivo', 'Familiar', 'Electrico']
const GAMAS = ['Todas', 'Premium', 'Lujo', 'Sport']

export default function CochesPage() {
  const [tipo, setTipo] = useState('Todos')
  const [gama, setGama] = useState('Todas')

  const filtrados = coches.filter((c) => {
    const okTipo = tipo === 'Todos' || c.tipoFiltro === tipo
    const okGama = gama === 'Todas' || c.gamaFiltro === gama
    return okTipo && okGama
  })

  const resetFiltros = () => {
    setTipo('Todos')
    setGama('Todas')
  }

  return (
    <>
      {/* Hero catalogo */}
      <div className="pt-28 pb-12 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Catalogo</span>
          </div>
          <h1 className="font-heading text-display-sm text-foreground mb-4">
            Vehiculos <span className="text-primary">premium</span>
          </h1>
          <p className="text-muted text-lg max-w-xl">
            Seleccion de los modelos mas extraordinarios disponibles en Madrid. Stock actualizado semanalmente.
          </p>
        </div>
      </div>

      {/* Filtros sticky */}
      <div className="bg-background/80 backdrop-blur-xl border-b border-border py-5 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="flex flex-wrap gap-2">
            <span className="text-muted text-xs uppercase tracking-wider self-center mr-1 font-medium">Tipo:</span>
            {TIPOS.map((t) => (
              <button
                key={t}
                onClick={() => setTipo(t)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  tipo === t
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'border border-border text-muted hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-muted text-xs uppercase tracking-wider self-center mr-1 font-medium">Gama:</span>
            {GAMAS.map((g) => (
              <button
                key={g}
                onClick={() => setGama(g)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  gama === g
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'border border-border text-muted hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <span className="text-muted text-xs ml-auto font-medium">
            {filtrados.length} vehiculo{filtrados.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Grid coches */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {filtrados.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted text-lg mb-4">No hay vehiculos con esos filtros.</p>
            <button
              onClick={resetFiltros}
              className="bg-primary text-white font-heading font-semibold px-8 py-3 rounded-lg hover:bg-primaryHover transition-colors"
            >
              Ver todos los vehiculos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtrados.map((coche) => (
              <Link key={coche.id} href={`/coches/${coche.id}`} className="group">
                <article className="glass-card glass-card-hover rounded-2xl overflow-hidden transition-all duration-500 h-full">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={coche.imagen}
                      alt={coche.nombre}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="bg-background/70 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1.5 rounded-lg border border-border">
                        {coche.tipo}
                      </span>
                      {coche.badge && (
                        <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                          {coche.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">{coche.marca}</p>
                      <p className="text-muted/50 text-xs">Ref. {coche.referencia}</p>
                    </div>
                    <h2 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                      {coche.modelo}
                    </h2>
                    <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-2">{coche.descripcion}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-3 text-xs text-muted">
                        <span>{coche.potencia}</span>
                        <span className="w-1 h-1 bg-primary/40 rounded-full" />
                        <span>{coche.combustible}</span>
                        <span className="w-1 h-1 bg-primary/40 rounded-full" />
                        <span>{coche.km === 0 ? 'Nuevo' : `${coche.km.toLocaleString()} km`}</span>
                      </div>
                      <span className="font-heading text-lg font-bold text-primary">{coche.precio}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* CTA portfolio privado */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent" />
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center gap-3 justify-center mb-4">
            <div className="w-8 h-px bg-accent" />
            <span className="text-accent text-xs font-heading font-semibold tracking-[0.3em] uppercase">Exclusivo</span>
            <div className="w-8 h-px bg-accent" />
          </div>
          <h2 className="font-heading text-title text-foreground mb-4">
            Accede a nuestro portfolio privado
          </h2>
          <p className="text-muted text-base max-w-lg mx-auto mb-8">
            Manejamos vehiculos de hasta 500.000 euros no publicados en catalogo. Contactanos para acceder a nuestra seleccion exclusiva.
          </p>
          <Link
            href="/contacto?interes=portfolio"
            className="bg-accent text-background font-heading font-semibold px-10 py-4 rounded-lg hover:bg-accentLight transition-all duration-300 inline-block gold-glow"
          >
            Solicitar portfolio privado
          </Link>
        </div>
      </div>
    </>
  )
}
