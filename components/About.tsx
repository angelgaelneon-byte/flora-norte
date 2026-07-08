import { Leaf, Home, HeartHandshake } from "lucide-react";

export default function About() {
  return (
    <section
      id="nosotros"
      className="bg-[#F9F8F5] py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-green-700 font-semibold uppercase tracking-widest">
            Nuestra esencia
          </p>

          <h2 className="text-5xl font-bold mt-4 text-gray-900">
            Más que un vivero
          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-600 leading-8">

            FloraNorte es un vivero dedicado a ofrecer plantas,
            flores y productos de jardinería que ayudan a transformar
            cualquier espacio en un lugar más natural y lleno de vida.

            Nuestro propósito es acercar la naturaleza a los hogares,
            brindando plantas de calidad, asesoría personalizada y todo
            lo necesario para crear un rincón verde lleno de bienestar.

          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-xl transition">

            <Leaf
              className="text-green-700"
              size={45}
            />

            <h3 className="text-2xl font-semibold mt-6">
              Calidad
            </h3>

            <p className="mt-4 text-gray-600 leading-7">

              Seleccionamos cuidadosamente cada planta para garantizar
              frescura, salud y belleza en cada compra.

            </p>

          </div>

          <div className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-xl transition">

            <Home
              className="text-green-700"
              size={45}
            />

            <h3 className="text-2xl font-semibold mt-6">
              Bienestar
            </h3>

            <p className="mt-4 text-gray-600 leading-7">

              Creemos que las plantas aportan armonía,
              tranquilidad y un ambiente más agradable para vivir.

            </p>

          </div>

          <div className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-xl transition">

            <HeartHandshake
              className="text-green-700"
              size={45}
            />

            <h3 className="text-2xl font-semibold mt-6">
              Asesoría
            </h3>

            <p className="mt-4 text-gray-600 leading-7">

              Nuestro equipo te ayuda a elegir la planta ideal
              según tu espacio y experiencia.

            </p>

          </div>

        </div>

      </div>
    </section>
  );
}