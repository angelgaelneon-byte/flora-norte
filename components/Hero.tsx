import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center">
      {/* Imagen de fondo */}
      <Image
        src="/hero.jpg"
        alt="Sala con plantas"
        fill
        priority
        className="object-cover"
      />

      {/* Capa oscura para mejorar la lectura */}
      <div className="absolute inset-0 bg-black/35"></div>

      {/* Contenido */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
        <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
          🌿 Vivero • Decoración • Bienestar
        </span>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Dale vida <br /> a tu hogar
        </h1>

        <p className="mt-6 max-w-xl text-lg text-gray-100">
          En FloraNorte creemos que una planta no solo decora, también aporta
          bienestar, armonía y un ambiente más agradable para disfrutar cada día.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="#productos"
            className="bg-green-700 hover:bg-green-800 px-8 py-4 rounded-full font-semibold transition"
          >
            Explorar catálogo
          </a>

          <a
            href="#contacto"
            className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
          >
            Contactar
          </a>
        </div>
      </div>
    </section>
  );
}