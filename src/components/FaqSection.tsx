'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Como funciona el proceso de compra en Vertex Motors?',
    a: 'El proceso comienza con una reunion personalizada con uno de nuestros asesores especializados, ya sea presencial en nuestro salon de Madrid o por videollamada. Analizamos tu perfil de uso, preferencias y presupuesto para seleccionar los 2-3 vehiculos mas adecuados para ti. A continuacion organizamos una prueba de conduccion, te presentamos las opciones de financiacion disponibles y gestionamos toda la documentacion hasta la entrega.',
  },
  {
    q: 'Cuales son los honorarios y comisiones?',
    a: 'En Vertex Motors trabajamos sin comisiones ocultas. El precio del vehiculo que ves en nuestro catalogo incluye la preparacion y entrega. Los tramites de matriculacion se calculan de forma transparente y se detallan en el presupuesto antes de cualquier compromiso.',
  },
  {
    q: 'Cuanto tiempo tarda la entrega de un vehiculo nuevo?',
    a: 'Los vehiculos de nuestro stock disponible se entregan en un plazo de 3 a 5 dias habiles tras la firma del contrato. Para vehiculos de pedido de fabrica con especificaciones personalizadas, los plazos varian entre 4 y 16 semanas segun la marca y el nivel de opcionalidad.',
  },
  {
    q: 'Trabajais con clientes internacionales?',
    a: 'Si, contamos con un departamento especializado en clientes internacionales con servicio en ingles, frances y aleman. Gestionamos matriculaciones temporales de exportacion, certificados de conformidad europeos y coordinamos el transporte del vehiculo a cualquier punto de Europa.',
  },
  {
    q: 'Como garantizais el estado de los vehiculos de ocasion?',
    a: 'Cada vehiculo de ocasion pasa por un proceso de certificacion de 217 puntos realizado por nuestro equipo tecnico homologado. Verificamos el historial de la DGT, realizamos una inspeccion de carroceria con equipo de medicion de espesores, y comprobamos el historial de mantenimiento. Garantia de 12 meses incluida.',
  },
  {
    q: 'Que diferencia a Vertex Motors de un concesionario oficial?',
    a: 'Tenemos acceso a las seis marcas premium mas demandadas del mercado, lo que permite comparativas honestas. Al operar con volumenes de compra consolidados, accedemos a condiciones de precio que trasladamos a nuestros clientes. El 67% de nuestras ventas provienen de clientes anteriores o referidos.',
  },
]

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">FAQ</span>
            </div>
            <h2 className="font-heading text-display-sm text-foreground mb-6">
              Preguntas <span className="text-primary">frecuentes</span>
            </h2>
            <p className="text-muted text-base leading-relaxed mb-8">
              22 anos respondiendo las mismas preguntas nos han ensenado que la transparencia es la mejor forma de generar confianza.
            </p>
            <a
              href="/contacto?interes=otro"
              className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:text-accent transition-colors group"
            >
              Tienes mas preguntas? Escribenos
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="flex flex-col">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-border">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start justify-between gap-4 text-left py-6 group"
                >
                  <span className={`font-heading font-medium text-base transition-colors ${open === i ? 'text-primary' : 'text-foreground group-hover:text-primary'}`}>
                    {faq.q}
                  </span>
                  <span className={`mt-1 shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${open === i ? 'bg-primary text-white rotate-45' : 'bg-surfaceLight border border-border text-muted group-hover:border-primary/30 group-hover:text-primary'}`}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                  <p className="text-muted text-sm leading-relaxed pr-12">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
