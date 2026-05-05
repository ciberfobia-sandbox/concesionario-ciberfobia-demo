export default function BrandMarquee() {
  const brands = ['BMW', 'PORSCHE', 'FERRARI', 'BENTLEY', 'MCLAREN', 'MERCEDES-BENZ', 'LAMBORGHINI', 'ASTON MARTIN', 'ROLLS-ROYCE', 'BUGATTI']
  const doubled = [...brands, ...brands]

  return (
    <section className="py-10 bg-surface border-y border-border overflow-hidden marquee-pause">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((brand, i) => (
          <span key={i} className="inline-flex items-center gap-8 px-8">
            <span className="font-heading text-sm font-bold tracking-[0.3em] text-muted uppercase">
              {brand}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
          </span>
        ))}
      </div>
    </section>
  )
}
