import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Nosotros — Vertex Motors',
  description: '22 anos seleccionando los mejores vehiculos premium del mundo. Conoce al equipo detras de Vertex Motors.',
}

const equipo = [
  {
    nombre: 'Elena Martin',
    rol: 'Fundadora & CEO',
    bio: '22 anos en el mercado premium. Anteriormente Directora Comercial para BMW Iberia. Especialista en vehiculos de ultra lujo y flotas corporativas.',
    img: '/images/directora.jpg',
  },
  {
    nombre: 'Carlos Vega',
    rol: 'Director de Ventas',
    bio: '15 anos asesorando a clientes de alto poder adquisitivo. Especialista en Porsche y vehiculos deportivos. Habla ingles y aleman.',
    img: '/images/carlos.jpg',
  },
  {
    nombre: 'Sophie Lefevre',
    rol: 'Asesora Internacional',
    bio: 'Ex directiva de Ferrari Financial Services Paris. Gestiona todas las operaciones con clientes no residentes y exportaciones europeas.',
    img: '/images/sophie.jpg',
  },
]

const hitos = [
  { año: '2002', hito: 'Fundacion de Vertex Motors en Madrid con 3 personas y 12 vehiculos en stock.' },
  { año: '2008', hito: 'Apertura del salon actual en Paseo de la Castellana. Incorporacion de las marcas Porsche y Range Rover.' },
  { año: '2014', hito: 'Primer ano superando los 100M en operaciones. Creacion del departamento de clientes internacionales.' },
  { año: '2018', hito: 'Incorporacion de Tesla al catalogo. Vertex Motors, primer multimarca premium en Espana en ofrecer vehiculos electricos de lujo.' },
  { año: '2022', hito: '3.000 vehiculos entregados. Premio al Mejor Concesionario Multimarca de la Comunidad de Madrid.' },
  { año: '2024', hito: '22 anos, 18 profesionales y 340M en operaciones acumuladas. Un equipo, una filosofia.' },
]

export default function NosotrosPage() {
  return (
    <div className="bg-background pt-20">
      {/* Hero */}
      <section className="relative h-80 md:h-[480px] overflow-hidden">
        <Image src="/images/nosotros-hero.jpg" alt="Vertex Motors showroom" fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
        <div className="absolute bottom-10 left-0 right-0 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Sobre nosotros</span>
          </div>
          <h1 className="font-heading text-display-sm md:text-display text-foreground">
            Una pasion, <span className="text-primary">22 anos</span>
          </h1>
        </div>
      </section>

      {/* Historia */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Nuestra historia</span>
            </div>
            <h2 className="font-heading text-title text-foreground mb-6">
              Nacimos para hacer el lujo accesible, no barato
            </h2>
            <p className="text-muted text-base leading-relaxed mb-5">
              Vertex Motors nacio en 2002 de una conviccion simple pero radical: que un comprador de un coche de lujo merece el mismo nivel de asesoramiento experto, honesto y sin presiones que un cliente de private banking.
            </p>
            <p className="text-muted text-base leading-relaxed mb-5">
              Creamos el primer modelo multimarca de verdad: con acceso directo a las seis grandes marcas, un equipo de especialistas por marca y un proceso de compra disenado para el cliente, no para el vendedor.
            </p>
            <p className="text-muted text-base leading-relaxed">
              Hoy, 22 anos despues, el 67% de nuestras ventas vienen de clientes anteriores o referidos. Ese es el unico indicador que realmente importa.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: '3.200+', l: 'Vehiculos entregados' },
              { n: '340M', l: 'En operaciones', suffix: '\u20AC' },
              { n: '18', l: 'Profesionales' },
              { n: '94%', l: 'Satisfaccion' },
            ].map((s) => (
              <div key={s.l} className="glass-card rounded-2xl p-7 text-center">
                <p className="font-heading text-3xl font-bold text-primary mb-2">
                  {s.n}{s.suffix && <span className="text-accent">{s.suffix}</span>}
                </p>
                <p className="text-muted text-sm">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">El equipo</span>
          </div>
          <h2 className="font-heading text-display-sm text-foreground mb-12">
            Especialistas, <span className="text-primary">no vendedores</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {equipo.map((p) => (
              <div key={p.nombre} className="glass-card rounded-2xl overflow-hidden group">
                <div className="relative h-72 overflow-hidden">
                  <Image src={p.img} alt={p.nombre} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                </div>
                <div className="p-7">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-1">{p.nombre}</h3>
                  <p className="text-primary text-xs font-semibold mb-4">{p.rol}</p>
                  <p className="text-muted text-sm leading-relaxed">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-primary" />
          <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Historia</span>
        </div>
        <h2 className="font-heading text-display-sm text-foreground mb-12">Hitos que nos definen</h2>
        <div className="relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" style={{ transform: 'translateX(-50%)' }} />
          <div className="space-y-12">
            {hitos.map((h, i) => (
              <div key={h.año} className={`flex flex-col md:flex-row items-start gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <span className="font-heading text-4xl font-extrabold text-primary/20">{h.año}</span>
                  <p className="text-muted text-sm leading-relaxed mt-2">{h.hito}</p>
                </div>
                <div className="hidden md:flex w-4 h-4 rounded-full bg-primary border-4 border-background shrink-0 mt-3 shadow-lg shadow-primary/20" />
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center gap-3 justify-center mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Trabajamos juntos?</span>
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="font-heading text-display-sm text-foreground mb-6">
            El primer paso es una conversacion sin compromiso
          </h2>
          <p className="text-muted text-base max-w-lg mx-auto mb-10">
            Sin formularios interminables, sin presiones de venta. Solo una conversacion entre personas que aman los buenos coches.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto?interes=compra" className="bg-primary text-white font-heading font-semibold px-10 py-4 rounded-lg hover:bg-primaryHover hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
              Hablar con Elena
            </Link>
            <Link href="/coches" className="border border-foreground/20 text-foreground font-heading font-semibold px-10 py-4 rounded-lg hover:border-primary hover:text-primary transition-all duration-300">
              Ver el catalogo
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
