import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de Privacidad',
  description: 'Politica de privacidad y proteccion de datos de Vertex Motors.',
}

export default function PrivacidadPage() {
  return (
    <div className="bg-background pt-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-accent" />
          <span className="text-accent text-xs font-semibold tracking-[0.3em] uppercase">Legal</span>
        </div>
        <h1 className="font-heading text-display-sm text-foreground mb-8">Politica de Privacidad</h1>

        <div className="space-y-6 text-muted text-sm leading-relaxed">
          <p>Ultima actualizacion: enero 2024</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">1. Responsable del tratamiento</h2>
          <p>[NOMBRE Y APELLIDOS / RAZON SOCIAL], con NIF/CIF [NIF/CIF], domicilio en [DIRECCION FISCAL], email de contacto [EMAIL]. En adelante, &quot;Vertex Motors&quot;.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">2. Datos que recopilamos</h2>
          <p>A traves del formulario de contacto de esta web recopilamos: nombre, email, telefono (opcional), tipo de interes y mensaje libre. Estos datos se utilizan exclusivamente para responder a tu consulta.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">3. Finalidad</h2>
          <p>Gestionar las consultas comerciales recibidas a traves de la web. No se realizan perfiles automatizados ni se toman decisiones automaticas.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">4. Legitimacion</h2>
          <p>El consentimiento del usuario al enviar el formulario de contacto, conforme al articulo 6.1.a del RGPD.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">5. Conservacion</h2>
          <p>Los datos se conservan durante el tiempo necesario para atender la consulta y, en su caso, durante el plazo de prescripcion de las obligaciones legales aplicables.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">6. Derechos</h2>
          <p>Puedes ejercer tus derechos de acceso, rectificacion, supresion, limitacion, portabilidad y oposicion enviando un email a [EMAIL] con copia de tu DNI.</p>

          <h2 className="font-heading text-xl font-bold text-foreground mt-8">7. Cookies</h2>
          <p>Esta web utiliza unicamente cookies tecnicas necesarias para el funcionamiento del sitio. No utiliza cookies de terceros ni de seguimiento publicitario.</p>
        </div>
      </div>
    </div>
  )
}
