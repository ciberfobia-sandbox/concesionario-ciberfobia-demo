import type { Metadata } from 'next'
import { Sora, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sora',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://concesionario.sistemalg.com'),
  title: {
    default: 'Vertex Motors — Concesionario de Lujo en Madrid',
    template: '%s | Vertex Motors',
  },
  description:
    'Vertex Motors: concesionario premium en Madrid especializado en BMW, Mercedes-Benz, Porsche, Audi, Range Rover y Tesla. 22 anos de experiencia, 3.200+ vehiculos entregados.',
  keywords: ['concesionario lujo Madrid', 'coches premium Madrid', 'BMW Madrid', 'Porsche Madrid', 'Mercedes Madrid'],
  openGraph: {
    siteName: 'Vertex Motors',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/images/hero.jpg', width: 1920, height: 1080, alt: 'Vertex Motors — Concesionario Premium Madrid' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sora.variable} ${inter.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
