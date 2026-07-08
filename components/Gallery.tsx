import Image from "next/image";

const gallery = [
  {
    image: "/inspiration/living-room.jpg",
    title: "Sala",
  },
  {
    image: "/inspiration/office.jpg",
    title: "Oficina",
  },
  {
    image: "/inspiration/terrace.jpg",
    title: "Terraza",
  },
  {
    image: "/inspiration/bedroom.jpg",
    title: "Recámara",
  },
];

export default function Gallery() {
  return (
    <section className="bg-[#F5F3EF] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-green-700 font-semibold">
            Inspiración
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Dale vida a cada espacio
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
            Descubre cómo una planta puede transformar salas, oficinas,
            terrazas y recámaras en lugares más frescos y llenos de armonía.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {gallery.map((item) => (

            <div
              key={item.title}
              className="relative overflow-hidden rounded-3xl group h-[380px]"
            >

              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition"></div>

              <div className="absolute bottom-8 left-8">

                <h3 className="text-white text-3xl font-bold">
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}