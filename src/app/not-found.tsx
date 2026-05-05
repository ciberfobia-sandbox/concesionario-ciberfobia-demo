import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p className="font-serif text-8xl text-primary/20 font-bold mb-6">404</p>
        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">Página no encontrada</h1>
        <p className="text-muted text-base mb-10 max-w-md mx-auto">
          La página que buscas no existe o ha sido movida. Vuelve al inicio o explora nuestro catálogo.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="bg-primary text-white font-semibold px-8 py-3.5 rounded-full hover:bg-primaryHover transition-colors">
            Ir al inicio
          </Link>
          <Link href="/coches" className="border border-white/20 text-foreground font-semibold px-8 py-3.5 rounded-full hover:border-primary hover:text-primary transition-all">
            Ver catálogo
          </Link>
        </div>
      </div>
    </div>
  )
}
