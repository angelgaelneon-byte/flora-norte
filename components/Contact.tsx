import { MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="section bg-[#F8F6F1]"
    >
      <div className="container">

        {/* Encabezado */}
        <div className="text-center mb-16">

          <span className="text-[#4B6337] uppercase tracking-[0.25em] font-semibold">
            Contacto
          </span>

          <h2 className="section-title mt-4">
            ¡Hablemos!
          </h2>

          <p className="section-description mx-auto mt-6">
            Estamos listos para ayudarte a encontrar la planta ideal para tu hogar.
            Contáctanos por WhatsApp o síguenos en Facebook para conocer nuestras
            novedades, promociones y consejos de jardinería.
          </p>

        </div>

        {/* Tarjetas */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* WhatsApp */}
          <a
            href="https://wa.me/526144541194?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20las%20plantas%20de%20FloraNorte."
            target="_blank"
            rel="noopener noreferrer"
            className="card p-10 text-center hover:scale-105 transition-all duration-300"
          >

            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">

              <MessageCircle
                size={42}
                className="text-green-700"
              />

            </div>

            <h3 className="text-3xl font-bold mt-8 text-[#2E2E2E]">
              WhatsApp
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              Escríbenos para conocer disponibilidad de plantas,
              recibir asesoría personalizada o resolver cualquier duda.
            </p>

            <div className="mt-8">

              <span className="btn-primary">
                Enviar mensaje
              </span>

            </div>

          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/profile.php?id=61591774109117"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-10 text-center hover:scale-105 transition-all duration-300"
          >

            <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center">

              <div className="text-5xl font-bold text-blue-700">
  f
</div>

            </div>

            <h3 className="text-3xl font-bold mt-8 text-[#2E2E2E]">
              Facebook
            </h3>

            <p className="mt-4 text-gray-600 leading-7">
              Visita nuestra página para descubrir nuevas plantas,
              promociones, consejos y mucho más sobre FloraNorte.
            </p>

            <div className="mt-8">

              <span className="btn-secondary">
                Visitar Facebook
              </span>

            </div>

          </a>

        </div>

      </div>
    </section>
  );
}