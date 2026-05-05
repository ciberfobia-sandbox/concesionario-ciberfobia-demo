'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const INTERESES = [
  { value: 'compra', label: 'Comprar un vehiculo' },
  { value: 'venta', label: 'Vender mi vehiculo' },
  { value: 'tasacion', label: 'Tasacion gratuita' },
  { value: 'financiacion', label: 'Informacion sobre financiacion' },
  { value: 'renting', label: 'Renting premium' },
  { value: 'mantenimiento', label: 'Mantenimiento oficial' },
  { value: 'portfolio', label: 'Acceso al portfolio privado' },
  { value: 'inversion', label: 'Inversion en vehiculos' },
  { value: 'otro', label: 'Otra consulta' },
]

function ContactoForm() {
  const params = useSearchParams()
  const cocheParam = params.get('coche') || ''
  const accionParam = params.get('accion') || ''
  const interesParam = params.get('interes') || 'compra'

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [telefono, setTelefono] = useState('')
  const [interes, setInteres] = useState(interesParam)
  const [mensaje, setMensaje] = useState('')
  const [enviado, setEnviado] = useState(false)
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (cocheParam) {
      const accion = accionParam === 'visita' ? 'prueba de conduccion' : 'informacion'
      setMensaje(`Hola, me interesa solicitar ${accion} del vehiculo: ${cocheParam}. Podrian contactarme para coordinar los detalles?`)
    }
    if (interesParam) setInteres(interesParam)
  }, [cocheParam, accionParam, interesParam])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEnviando(true)
    setTimeout(() => {
      setEnviando(false)
      setEnviado(true)
    }, 1200)
  }

  const btnLabel = accionParam === 'visita' ? 'Solicitar prueba de conduccion' : 'Enviar consulta'
  const isPortfolio = interes === 'portfolio'

  if (enviado) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/20">
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-heading text-2xl font-bold text-foreground mb-3">Consulta enviada</h3>
        <p className="text-muted text-base max-w-md mx-auto">
          Gracias, {nombre.split(' ')[0]}. Un asesor de Vertex Motors se pondra en contacto contigo en menos de 2 horas en horario de atencion.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {(cocheParam || isPortfolio) && (
        <div className={`rounded-xl p-4 border text-sm ${isPortfolio ? 'bg-accent/10 border-accent/30 text-accent font-medium' : 'glass-card text-muted'}`}>
          {isPortfolio
            ? 'Has solicitado acceso al portfolio privado. Te enviaremos la seleccion de vehiculos exclusivos no publicados.'
            : `Consulta sobre: ${cocheParam}`}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-foreground text-xs font-heading font-semibold uppercase tracking-wider mb-2">Nombre completo *</label>
          <input
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Alejandro Ruiz Moreno"
            className="w-full bg-surfaceLight border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
        <div>
          <label className="block text-foreground text-xs font-heading font-semibold uppercase tracking-wider mb-2">Email *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alejandro@empresa.com"
            className="w-full bg-surfaceLight border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-foreground text-xs font-heading font-semibold uppercase tracking-wider mb-2">Telefono</label>
          <input
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="+34 6XX XXX XXX"
            className="w-full bg-surfaceLight border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
        <div>
          <label className="block text-foreground text-xs font-heading font-semibold uppercase tracking-wider mb-2">Me interesa</label>
          <select
            value={interes}
            onChange={(e) => setInteres(e.target.value)}
            className="w-full bg-surfaceLight border border-border rounded-lg px-4 py-3.5 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
          >
            {INTERESES.map((i) => (
              <option key={i.value} value={i.value}>{i.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-foreground text-xs font-heading font-semibold uppercase tracking-wider mb-2">Mensaje</label>
        <textarea
          rows={5}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Cuentanos que buscas..."
          className="w-full bg-surfaceLight border border-border rounded-lg px-4 py-3.5 text-sm text-foreground placeholder:text-muted/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none"
        />
      </div>

      <p className="text-muted text-xs">
        Al enviar aceptas nuestra <a href="/privacidad" className="text-primary hover:text-accent transition-colors font-medium">Politica de Privacidad</a>. No compartimos tus datos con terceros.
      </p>

      <button
        type="submit"
        disabled={enviando}
        className="w-full bg-primary text-white font-heading font-semibold py-4 rounded-lg hover:bg-primaryHover hover:shadow-lg hover:shadow-primary/20 transition-all disabled:opacity-60 text-sm"
      >
        {enviando ? 'Enviando...' : btnLabel}
      </button>
    </form>
  )
}

export default function ContactoPage() {
  return (
    <div className="bg-background pt-20">
      <div className="pt-10 pb-12 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-primary" />
          <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Contacto</span>
        </div>
        <h1 className="font-heading text-display-sm text-foreground mb-4">
          Hablemos sin <span className="text-primary">compromisos</span>
        </h1>
        <p className="text-muted text-lg max-w-lg">
          Sin presiones, sin comisiones ocultas. Solo una conversacion honesta sobre el vehiculo que buscas.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 glass-card rounded-2xl p-8 md:p-10">
            <Suspense fallback={<div className="text-muted text-sm">Cargando formulario...</div>}>
              <ContactoForm />
            </Suspense>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-7">
              <h3 className="font-heading text-xl font-bold text-foreground mb-5">Informacion de contacto</h3>
              <ul className="space-y-5">
                {[
                  { label: 'Direccion', val: 'Paseo de la Castellana, 147\n28046 Madrid', icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z' },
                  { label: 'Telefono', val: '+34 912 345 678', icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' },
                  { label: 'Email', val: 'info@vertexmotors.es', icon: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75' },
                  { label: 'Horario', val: 'Lun-Vie: 9:00-19:30\nSab: 10:00-15:00', icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z' },
                ].map((item) => (
                  <li key={item.label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d={item.icon} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-muted text-xs uppercase tracking-wider mb-1 font-medium">{item.label}</p>
                      <p className="text-foreground text-sm whitespace-pre-line">{item.val}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card rounded-2xl p-7">
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">Tiempo de respuesta</h3>
              <p className="text-muted text-sm leading-relaxed mb-4">
                Respondemos en <span className="text-primary font-semibold">menos de 2 horas</span> en horario de atencion.
              </p>
              <div className="flex items-center gap-3 text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-foreground font-medium">Disponibles ahora</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-7 border border-primary/20">
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">Prefieres venir en persona?</h3>
              <p className="text-muted text-sm leading-relaxed mb-4">
                Nuestro salon en Castellana esta abierto sin cita previa. Ven a conocer los vehiculos.
              </p>
              <p className="text-primary text-sm font-semibold">Paseo de la Castellana, 147 · Madrid</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
