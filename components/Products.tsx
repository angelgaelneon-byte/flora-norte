import Image from "next/image";

const products = [
  {
    name: "Fitonios",
    image: "/products/fitonios.jpg",
    description: "Ideales para interiores con luz indirecta.",
  },
  {
    name: "Suculentas",
    image: "/products/suculentas.jpg",
    description: "Fáciles de cuidar y perfectas para cualquier espacio.",
  },
  {
    name: "Moisés",
    image: "/products/moises.jpg",
    description: "Una planta elegante para salas y oficinas.",
  },
  {
    name: "Anturios",
    image: "/products/anturios.jpg",
    description: "Color y elegancia durante gran parte del año.",
  },
  {
    name: "Lengua de Suegra",
    image: "/products/lengua.jpg",
    description: "Muy resistente y perfecta para principiantes.",
  },
  {
    name: "Julieta",
    image: "/products/julieta.jpg",
    description: "Ideal para dar un toque natural a cualquier rincón.",
  },
  {
    name: "Malamadre",
    image: "/products/malamadre.jpg",
    description: "Fácil de cuidar y excelente para interiores.",
  },
];

export default function Products() {
  return (
    <section
      id="productos"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-green-700 uppercase tracking-widest font-semibold">
            Catálogo
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Nuestros favoritos
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-lg">
            Descubre algunas de las plantas favoritas de nuestros clientes
            para llenar cualquier espacio de naturaleza y bienestar.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {products.map((item) => (

            <div
              key={item.name}
              className="rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 bg-[#F9F8F5]"
            >

              <div className="relative h-72">

                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover hover:scale-105 transition duration-500"
                />

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-semibold">
                  {item.name}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {item.description}
                </p>

                <a
                  href="https://wa.me/526141234567"
                  className="inline-block mt-8 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full transition"
                >
                  Solicitar información
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}