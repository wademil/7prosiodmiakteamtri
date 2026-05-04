export default function Offer() {
    const offers = [
      {
        title: "Trening Triathlonowy",
        description:
          "Kompleksowe przygotowanie do startów w triathlonie — pływanie, rower, bieganie.",
        features: [
          "Indywidualny plan treningowy",
          "Analiza postępów",
          "Wsparcie trenera",
        ],
      },
      {
        title: "Trening Biegowy",
        description:
          "Plany dla początkujących i zaawansowanych biegaczy — od 5 km do maratonu.",
        features: [
          "Plan dopasowany do poziomu",
          "Poprawa techniki biegu",
          "Przygotowanie do zawodów",
        ],
      },
      {
        title: "Opieka Trenerska PRO",
        description:
          "Stały kontakt z trenerem + pełna personalizacja treningu i strategii startowej.",
        features: [
          "Cotygodniowa analiza",
          "Konsultacje 1:1",
          "Strategia startowa",
        ],
      },
    ];
  
    return (
      <section id="offer" className="py-20 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4">
          
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Oferta treningowa
          </h2>
  
          <div className="grid gap-8 md:grid-cols-3">
            {offers.map((offer, i) => (
              <div
                key={i}
                className={`
                  group border border-gray-800 rounded-xl p-6 
                  bg-gray-900/60 backdrop-blur
                  hover:border-orange-500 
                  hover:shadow-[0_0_25px_rgba(249,115,22,0.2)]
                  hover:-translate-y-2 transition
                  ${i === 2 ? "border-orange-500" : ""}
                `}
              >
                <h3 className="text-xl font-bold mb-4 group-hover:text-orange-400 transition">
                  {offer.title}
                </h3>
  
                <p className="text-gray-400 mb-4">
                  {offer.description}
                </p>
  
                <ul className="mb-6 space-y-2">
                  {offer.features.map((f, idx) => (
                    <li key={idx} className="text-sm text-gray-300 flex items-center gap-2">
                      <span className="text-orange-500">✔</span> {f}
                    </li>
                  ))}
                </ul>
  
                
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }