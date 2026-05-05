'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { coches } from '@/lib/data'

export default function DetalleCoche({ params }: { params: { id: string } }) {
  const coche = coches.find((c) => c.id === params.id)
  if (!coche) notFound()

  const [fotoActiva, setFotoActiva] = useState(0)
  const similares = coches.filter((c) => c.id !== coche.id && c.tipoFiltro === coche.tipoFiltro).slice(0, 3)
  const fallback = similares.length === 0 ? coches.filter((c) => c.id !== coche.id).slice(0, 3) : similares

  return (
    <>
      <div className="pt-20 bg-background">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
            <span className="text-border">/</span>
            <Link href="/coches" className="hover:text-primary transition-colors">Catalogo</Link>
            <span className="text-border">/</span>
            <span className="text-foreground font-medium">{coche.modelo}</span>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-4">
            {/* GALERIA */}
            <div className="lg:col-span-2">
              <div className="relative rounded-2xl overflow-hidden bg-surface h-80 md:h-[520px] mb-4 border border-border">
                <Image
                  src={coche.galeria[fotoActiva]}
                  alt={`${coche.nombre} - foto ${fotoActiva + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
                {coche.badge && (
                  <div className="absolute top-5 left-5">
                    <span className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-lg shadow-lg shadow-primary/20">{coche.badge}</span>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {coche.galeria.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setFotoActiva(i)}
                    className={`rounded-xl overflow-hidden h-20 border-2 transition-all duration-200 ${
                      fotoActiva === i ? 'border-primary shadow-lg shadow-primary/10' : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <Image src={img} alt={`miniatura ${i + 1}`} width={200} height={80} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* DESCRIPCION */}
              <div className="mt-12">
                <h2 className="font-heading text-title text-foreground mb-6">Descripcion</h2>
                {coche.descripcionLarga.split('\n\n').map((p, i) => (
                  <p key={i} className="text-muted text-sm leading-relaxed mb-4">{p}</p>
                ))}
              </div>

              {/* CARACTERISTICAS */}
              <div className="mt-12">
                <h2 className="font-heading text-title text-foreground mb-6">Equipamiento destacado</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {coche.caracteristicas.map((c) => (
                    <div key={c} className="flex items-start gap-3 glass-card rounded-xl p-4">
                      <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span className="text-muted text-sm">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* SIDEBAR CTA STICKY */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 glass-card rounded-2xl p-7">
                <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-1">{coche.marca}</p>
                <h1 className="font-heading text-2xl font-bold text-foreground mb-2 leading-snug">{coche.modelo}</h1>
                <p className="font-heading text-4xl font-bold text-primary mb-6">{coche.precio}</p>

                <div className="space-y-0 mb-7">
                  {[
                    ['Potencia', coche.potencia],
                    ['Combustible', coche.combustible],
                    ['Transmision', coche.transmision],
                    ['Color', coche.color],
                    ['Ano', String(coche.año)],
                    ['Kilometros', coche.km === 0 ? 'Nuevo' : `${coche.km.toLocaleString()} km`],
                    ['Referencia', coche.referencia],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between text-sm py-3 border-b border-border last:border-0">
                      <span className="text-muted">{label}</span>
                      <span className="text-foreground font-medium">{val}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-3">
                  <Link
                    href={`/contacto?coche=${encodeURIComponent(coche.nombre)}&interes=compra`}
                    className="w-full bg-primary text-white font-heading font-semibold py-3.5 rounded-lg text-center hover:bg-primaryHover hover:shadow-lg hover:shadow-primary/20 transition-all text-sm"
                  >
                    Solicitar informacion
                  </Link>
                  <Link
                    href={`/contacto?coche=${encodeURIComponent(coche.nombre)}&accion=visita`}
                    className="w-full border border-primary text-primary font-heading font-semibold py-3.5 rounded-lg text-center hover:bg-primary hover:text-white transition-all text-sm"
                  >
                    Agendar prueba de conduccion
                  </Link>
                  <a
                    href="tel:+34912345678"
                    className="w-full border border-border text-muted font-medium py-3.5 rounded-lg text-center hover:border-primary hover:text-primary transition-all text-sm"
                  >
                    +34 912 345 678
                  </a>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-xs text-muted leading-relaxed">
                    Financiacion disponible desde <span className="text-accent font-semibold">890 euros/mes</span>. Tasacion de tu vehiculo actual incluida sin compromiso.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* VEHICULOS SIMILARES */}
          {fallback.length > 0 && (
            <div className="mt-20 pt-12 border-t border-border">
              <h2 className="font-heading text-title text-foreground mb-8">Vehiculos similares</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {fallback.map((c) => (
                  <Link key={c.id} href={`/coches/${c.id}`} className="group">
                    <article className="glass-card glass-card-hover rounded-2xl overflow-hidden transition-all duration-500">
                      <div className="relative h-48 overflow-hidden">
                        <Image src={c.imagen} alt={c.nombre} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                      </div>
                      <div className="p-5">
                        <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-1">{c.marca}</p>
                        <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors">{c.modelo}</h3>
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                          <p className="text-muted text-xs">{c.potencia} · {c.combustible} · {c.año}</p>
                          <span className="font-heading font-bold text-primary">{c.precio}</span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
