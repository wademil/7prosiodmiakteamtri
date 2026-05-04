export default function Coach() {
  const coaches = [
    {
      name: "Igor Siódmiak",
      role: "PRO Triathlonista",
      image: "/images/coach.jpeg",
      description:
        "Profesjonalny zawodnik i trener z kilkunastoletnim doświadczeniem. Regularnie zajmuje topowe miejsca w zawodach triathlonowych.",
    },
    {
      name: "Kamila",
      role: "Trenerka Biegania",
      image: "/images/_DSC2213.jpg",
      description:
        "Specjalistka od przygotowania biegowego — od 5 km po maraton. Pomaga poprawić technikę i wyniki.",
    },
  ];

  return (
    <section id="coach" className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4">
        
        <h2 className="text-4xl font-bold text-center mb-16">
          Nasi trenerzy
        </h2>

        <div className="grid gap-12 md:grid-cols-2">
          {coaches.map((coach, i) => (
            <div
              key={i}
              className="group text-center md:text-left"
            >
              <img
                src={coach.image}
                alt={coach.name}
                className="rounded-xl w-full mb-6 
                  group-hover:scale-105 transition duration-300"
              />

              <h3 className="text-2xl font-bold mb-2 group-hover:text-orange-400 transition">
                {coach.name}
              </h3>

              <p className="text-orange-500 mb-4">
                {coach.role}
              </p>

              <p className="text-gray-400 mb-6">
                {coach.description}
              </p>

              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}