import Link from 'next/link'
import Image from 'next/image'
import { coches, articulos } from '@/lib/data'
import FaqSection from '@/components/FaqSection'
import BrandMarquee from '@/components/BrandMarquee'
import RevealSection from '@/components/RevealSection'

export default function Home() {
  const destacados = coches.slice(0, 3)
  const blogRecientes = articulos.slice(0, 3)

  return (
    <>
      {/* HERO — Cinematic Dark */}
      <section className="relative min-h-svh flex flex-col justify-end overflow-hidden bg-background grain-overlay">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="Vertex Motors — Concesionario Premium Madrid"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/40 to-transparent" />
          {/* Noise texture overlay */}
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 md:pb-24 w-full pt-32">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-3 mb-8 opacity-0 animate-fade-up">
              <div className="w-12 h-px bg-primary" />
              <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Madrid, desde 2002</span>
            </div>

            <h1 className="font-heading text-display text-foreground mb-8 opacity-0 animate-fade-up-1 text-balance">
              El arte de
              <br />
              <span className="text-primary text-glow-red">conducir</span>
            </h1>

            <p className="text-muted text-lg md:text-xl max-w-lg mb-12 leading-relaxed opacity-0 animate-fade-up-2">
              22 anos seleccionando los vehiculos mas extraordinarios del mundo para los conductores mas exigentes de Espana.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up-3">
              <Link
                href="/coches"
                className="bg-primary text-white font-heading font-semibold px-8 py-4 rounded-lg hover:bg-primaryHover hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 text-sm tracking-wide text-center"
              >
                Explorar catalogo
              </Link>
              <Link
                href="/contacto?interes=compra"
                className="border border-foreground/20 text-foreground font-heading font-semibold px-8 py-4 rounded-lg hover:border-primary hover:text-primary transition-all duration-300 text-sm tracking-wide text-center"
              >
                Consulta gratuita
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-3 z-10">
          <span className="text-muted text-[10px] tracking-[0.3em] uppercase" style={{ writingMode: 'vertical-rl' }}>
            Scroll
          </span>
          <div className="w-px h-16 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </section>

      {/* ESTADISTICAS — Red band with glass numbers */}
      <section className="relative py-12 md:py-16 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { num: '3.200+', label: 'Vehiculos entregados' },
              { num: '340M', label: 'En operaciones', suffix: '\u20AC' },
              { num: '22', label: 'Anos de experiencia' },
              { num: '98%', label: 'Clientes satisfechos' },
            ].map((stat, i) => (
              <RevealSection key={stat.label} delay={(i % 4) as 0 | 1 | 2 | 3 | 4} className="text-center md:text-left">
                <p className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-none mb-2">
                  {stat.num}
                  {stat.suffix && <span className="text-white/40">{stat.suffix}</span>}
                </p>
                <p className="text-white/40 text-sm font-medium">{stat.label}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND MARQUEE */}
      <BrandMarquee />

      {/* CATALOGO DESTACADO */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Seleccion</span>
              </div>
              <h2 className="font-heading text-display-sm text-foreground">
                Vehiculos <span className="text-primary">destacados</span>
              </h2>
            </div>
            <Link href="/coches" className="text-primary text-sm font-semibold hover:text-accent transition-colors whitespace-nowrap group flex items-center gap-2">
              Ver catalogo completo
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destacados.map((coche, i) => (
              <RevealSection key={coche.id} delay={(i + 1) as 0 | 1 | 2 | 3 | 4}>
                <Link href={`/coches/${coche.id}`} className="group block h-full">
                  <article className="glass-card glass-card-hover rounded-2xl overflow-hidden transition-all duration-500 h-full">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={coche.imagen}
                        alt={coche.nombre}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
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
                      <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-2">{coche.marca}</p>
                      <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                        {coche.modelo}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-2">{coche.descripcion}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-3 text-xs text-muted">
                          <span>{coche.potencia}</span>
                          <span className="w-1 h-1 bg-primary/40 rounded-full" />
                          <span>{coche.combustible}</span>
                        </div>
                        <span className="font-heading text-lg font-bold text-primary">{coche.precio}</span>
                      </div>
                    </div>
                  </article>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS — Grid with glass cards */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="max-w-2xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Servicios</span>
            </div>
            <h2 className="font-heading text-display-sm text-foreground mb-4">
              Todo lo que <span className="text-primary">necesitas</span>
            </h2>
            <p className="text-muted text-base leading-relaxed">
              Desde la primera consulta hasta la entrega de llaves. Un equipo, un proceso, una experiencia.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Compra y Venta',
                desc: 'Asesoramiento personalizado para encontrar el vehiculo perfecto o dar salida al tuyo al mejor precio del mercado.',
                num: '01',
              },
              {
                title: 'Financiacion a Medida',
                desc: 'Leasing, renting y financiacion bancaria con las condiciones mas competitivas del mercado premium espanol.',
                num: '02',
              },
              {
                title: 'Vehiculos Certificados',
                desc: 'Todos nuestros vehiculos de ocasion pasan un control de 217 puntos y se entregan con garantia de 12 meses.',
                num: '03',
              },
              {
                title: 'Tasacion Gratuita',
                desc: 'Valoramos tu vehiculo actual de forma gratuita y sin compromiso. Informe detallado en menos de 24 horas.',
                num: '04',
              },
              {
                title: 'Clientes Internacionales',
                desc: 'Servicio completo en ingles, frances y aleman. Matriculaciones de exportacion y transporte a toda Europa.',
                num: '05',
              },
              {
                title: 'Atencion VIP',
                desc: 'Asesor personal dedicado, pruebas de conduccion a domicilio y entrega en el lugar que elijas de Madrid.',
                num: '06',
              },
            ].map((s, i) => (
              <RevealSection key={s.num} delay={((i % 3) + 1) as 0 | 1 | 2 | 3 | 4}>
                <div className="group bg-background rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-500 relative overflow-hidden h-full">
                  <span className="font-heading text-6xl font-extrabold text-primary/10 group-hover:text-primary/25 transition-colors leading-none block mb-6">
                    {s.num}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{s.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500" />
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA — Steps on dark with red accents */}
      <section className="relative py-24 md:py-32 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="text-center mb-20">
            <div className="flex items-center gap-3 justify-center mb-4">
              <div className="w-8 h-px bg-primary" />
              <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">El proceso</span>
              <div className="w-8 h-px bg-primary" />
            </div>
            <h2 className="font-heading text-display-sm text-foreground">
              Tu nuevo coche en <span className="text-primary">4 pasos</span>
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Consulta gratuita', desc: 'Nos cuentas que buscas, tu perfil de uso y tu presupuesto. Sin presiones ni compromisos.' },
              { num: '02', title: 'Seleccion personalizada', desc: 'Preparamos una preseleccion de 2-3 vehiculos que encajan exactamente con tu perfil.' },
              { num: '03', title: 'Prueba de conduccion', desc: 'Conduces los vehiculos preseleccionados. A domicilio si lo prefieres, sin ningun coste.' },
              { num: '04', title: 'Entrega y disfrute', desc: 'Gestionamos todos los tramites y entregamos el vehiculo donde y cuando quieras.' },
            ].map((p, i) => (
              <RevealSection key={p.num} delay={(i + 1) as 0 | 1 | 2 | 3 | 4}>
                <div className="relative group">
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-primary/30 to-transparent -translate-x-1/2" />
                  )}
                  <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                    <span className="font-heading text-xl font-bold text-primary">{p.num}</span>
                  </div>
                  <h3 className="text-foreground font-heading font-bold text-lg mb-3">{p.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS / CEO — Split editorial */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <RevealSection direction="left" className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <Image
                  src="/images/directora.jpg"
                  alt="Elena Martin — CEO Vertex Motors"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-2xl p-6 hidden md:block red-glow">
                <p className="font-heading text-3xl font-extrabold leading-none">22</p>
                <p className="text-white/60 text-xs mt-1 font-medium">anos</p>
              </div>
            </RevealSection>

            <RevealSection direction="right">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Quienes somos</span>
              </div>
              <h2 className="font-heading text-display-sm text-foreground mb-6">
                22 anos eligiendo <span className="text-primary">lo mejor</span>
              </h2>
              <p className="text-muted text-base leading-relaxed mb-5">
                Vertex Motors nacio en 2002 con una idea simple: que comprar un coche de lujo deberia ser tan placentero como conducirlo. Funde la empresa tras 10 anos en la direccion comercial de marcas premium europeas, convencida de que el mercado necesitaba un especialista multimarca de verdad.
              </p>
              <p className="text-muted text-base leading-relaxed mb-8">
                Hoy somos 18 personas apasionadas por los vehiculos extraordinarios, con relaciones directas con las principales marcas premium del mundo y una red de clientes que crece principalmente por recomendacion.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { n: '67%', l: 'Ventas por recomendacion' },
                  { n: '94%', l: 'Satisfaccion post-venta' },
                ].map((s) => (
                  <div key={s.l} className="glass-card rounded-xl p-5">
                    <p className="font-heading text-2xl font-bold text-primary">{s.n}</p>
                    <p className="text-muted text-xs mt-1">{s.l}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/nosotros"
                className="inline-flex items-center gap-2 bg-primary text-white font-heading font-semibold px-8 py-3.5 rounded-lg hover:bg-primaryHover hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 text-sm group"
              >
                Conoce al equipo
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="text-center mb-16">
            <div className="flex items-center gap-3 justify-center mb-4">
              <div className="w-8 h-px bg-accent" />
              <span className="text-accent text-xs font-heading font-semibold tracking-[0.3em] uppercase">Testimonios</span>
              <div className="w-8 h-px bg-accent" />
            </div>
            <h2 className="font-heading text-display-sm text-foreground">
              Lo que dicen <span className="text-primary">nuestros clientes</span>
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Alejandro Ruiz Moreno',
                op: 'BMW Serie 7 730d',
                text: 'Llevaba seis meses buscando el Serie 7 con las especificaciones exactas que queria. El equipo de Vertex lo encontro en tres dias. El proceso de compra fue impecable.',
              },
              {
                name: 'Sophie van der Berg',
                op: 'Porsche Panamera 4S',
                text: 'As a Dutch resident buying in Spain, I was worried about the process. The Vertex team handled everything in English, from the paperwork to the export plate. Exceptional service.',
              },
              {
                name: 'Constructora Terramark',
                op: 'Flota 4 vehiculos',
                text: 'Gestionamos la renovacion de nuestra flota directiva con Vertex Motors. Cuatro vehiculos, cuatro modelos distintos, negociacion unica. Ahorramos tiempo y dinero.',
              },
            ].map((t, i) => (
              <RevealSection key={t.name} delay={(i + 1) as 0 | 1 | 2 | 3 | 4}>
                <div className="glass-card rounded-2xl p-8 flex flex-col h-full">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <svg key={idx} className="w-4 h-4 text-accent fill-accent" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-muted text-sm leading-relaxed mb-8 flex-1">&ldquo;{t.text}&rdquo;</p>
                  <div className="pt-6 border-t border-border">
                    <p className="text-foreground font-heading font-bold text-sm">{t.name}</p>
                    <p className="text-accent text-xs mt-1 font-medium">{t.op}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* CTA FINAL — Cinematic overlay */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/ciudad-madrid.jpg"
            alt="Madrid"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-background/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-background/90" />
          <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
        </div>
        <RevealSection className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center gap-3 justify-center mb-4">
            <div className="w-8 h-px bg-primary" />
            <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Madrid</span>
            <div className="w-8 h-px bg-primary" />
          </div>
          <h2 className="font-heading text-display-sm text-foreground mb-6 max-w-3xl mx-auto text-balance">
            Tu proximo coche de lujo esta a una consulta de distancia
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Paseo de la Castellana, 147. Madrid. Lunes a viernes 9:00-19:30. Sabados 10:00-15:00.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contacto?interes=compra"
              className="bg-primary text-white font-heading font-semibold px-10 py-4 rounded-lg hover:bg-primaryHover hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 text-sm"
            >
              Consulta gratuita
            </Link>
            <Link
              href="/coches"
              className="border border-foreground/20 text-foreground font-heading font-semibold px-10 py-4 rounded-lg hover:border-primary hover:text-primary transition-all duration-300 text-sm"
            >
              Ver catalogo
            </Link>
          </div>
        </RevealSection>
      </section>

      {/* BLOG */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <span className="text-primary text-xs font-heading font-semibold tracking-[0.3em] uppercase">Conocimiento</span>
              </div>
              <h2 className="font-heading text-display-sm text-foreground">
                Blog & <span className="text-primary">Guias</span>
              </h2>
            </div>
            <Link href="/blog" className="text-primary text-sm font-semibold hover:text-accent transition-colors whitespace-nowrap group flex items-center gap-2">
              Ver todos los articulos
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogRecientes.map((art, i) => (
              <RevealSection key={art.slug} delay={(i + 1) as 0 | 1 | 2 | 3 | 4}>
                <Link href={`/blog/${art.slug}`} className="group block h-full">
                  <article className="glass-card glass-card-hover rounded-2xl overflow-hidden transition-all duration-500 h-full">
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={art.imagen}
                        alt={art.titulo}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="bg-background/70 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1.5 rounded-lg border border-border">
                          {art.categoria}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-muted mb-3">
                        <span>{art.fecha}</span>
                        <span className="w-1 h-1 bg-primary/40 rounded-full" />
                        <span>{art.lectura} lectura</span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                        {art.titulo}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed line-clamp-2">{art.extracto}</p>
                    </div>
                  </article>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
