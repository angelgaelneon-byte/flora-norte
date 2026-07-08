export default function CallToAction() {
  return (
    <section className="py-24 bg-green-800">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold text-white">
          Dale vida a tu hogar
        </h2>

        <p className="text-green-100 text-lg mt-8 leading-8 max-w-3xl mx-auto">
          En FloraNorte creemos que cada planta puede transformar un
          espacio. Descubre nuestra selección de plantas, flores y
          productos de jardinería para crear un ambiente lleno de
          armonía y bienestar.
        </p>

        <div className="mt-12 flex flex-col md:flex-row justify-center gap-6">

          <a
            href="#productos"
            className="bg-white text-green-800 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition"
          >
            Ver catálogo
          </a>

          <a
            href="https://wa.me/526141234567"
            className="border border-white text-white px-8 py-4 rounded-full hover:bg-white hover:text-green-800 transition"
          >
            Contactar por WhatsApp
          </a>

        </div>

      </div>

    </section>
  );
}
