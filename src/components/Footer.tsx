import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative bg-dark text-foreground/80 pt-24 pb-8 overflow-hidden">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-sm tracking-tight">VM</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold text-foreground tracking-tight leading-none">Vertex</span>
                <span className="text-[10px] text-muted uppercase tracking-[0.3em] leading-none mt-0.5">Motors Madrid</span>
              </div>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-8 max-w-xs">
              Concesionario premium en Madrid. Especialistas en BMW, Mercedes-Benz, Porsche, Audi, Range Rover y Tesla desde 2002.
            </p>
            <div className="flex gap-3">
              {[
                { label: 'IG', href: '#' },
                { label: 'LI', href: '#' },
                { label: 'YT', href: '#' },
              ].map((s) => (
                <a key={s.label} href={s.href} className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted text-xs font-medium hover:border-primary hover:text-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-foreground font-heading font-semibold text-xs mb-6 uppercase tracking-[0.2em]">Marcas</h4>
            <ul className="space-y-3">
              {['BMW', 'Mercedes-Benz', 'Porsche', 'Audi', 'Range Rover', 'Tesla'].map((m) => (
                <li key={m}>
                  <Link href="/coches" className="text-muted text-sm hover:text-primary transition-colors duration-200">{m}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-foreground font-heading font-semibold text-xs mb-6 uppercase tracking-[0.2em]">Servicios</h4>
            <ul className="space-y-3">
              {[
                ['Compra de vehiculos', '/coches'],
                ['Tasacion gratuita', '/contacto?interes=tasacion'],
                ['Financiacion', '/contacto?interes=financiacion'],
                ['Renting premium', '/contacto?interes=renting'],
                ['Nosotros', '/nosotros'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-muted text-sm hover:text-primary transition-colors duration-200">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-foreground font-heading font-semibold text-xs mb-6 uppercase tracking-[0.2em]">Visitanos</h4>
            <ul className="space-y-3 text-muted text-sm">
              <li>Paseo de la Castellana, 147</li>
              <li>28046 Madrid</li>
              <li className="pt-1">
                <a href="tel:+34912345678" className="text-primary hover:text-primaryHover transition-colors font-medium">
                  +34 912 345 678
                </a>
              </li>
              <li>
                <a href="mailto:info@vertexmotors.es" className="hover:text-primary transition-colors">
                  info@vertexmotors.es
                </a>
              </li>
              <li className="pt-2">
                <span className="text-foreground/60 font-medium">Horario</span>
                <br />Lun-Vie: 9:00-19:30
                <br />Sab: 10:00-15:00
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-muted text-xs">
          <p>&copy; 2024 Vertex Motors S.L. Todos los derechos reservados</p>
          <div className="flex gap-6">
            <Link href="/privacidad" className="hover:text-primary transition-colors">Privacidad</Link>
            <Link href="/privacidad" className="hover:text-primary transition-colors">Aviso Legal</Link>
            <Link href="/privacidad" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
