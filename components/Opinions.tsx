"use client";

import { useState } from "react";

export default function Opinions() {
  const opinions = [
    {
      name: "Michał K.",
      sport: "Triathlon",
      text: "Dzięki treningom poprawiłem wynik o ponad 30 minut w 1 sezonie. Pełen profesjonalizm i świetny kontakt z trenerem.",
    },
    {
      name: "Anna W.",
      sport: "Bieganie",
      text: "Zaczynałam od 5 km, a teraz przygotowuję się do maratonu. Plan idealnie dopasowany do mojego poziomu.",
    },
    {
      name: "Tomasz P.",
      sport: "Triathlon PRO",
      text: "Najlepsza decyzja treningowa. Stała analiza i strategia startowa dają ogromną przewagę na zawodach.",
    },
  ];

  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent((prev) => (prev === 0 ? opinions.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrent((prev) => (prev === opinions.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="opinions" className="py-20 bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        
        <h2 className="text-4xl font-bold mb-12">
          Opinie zawodników
        </h2>

        <div className="relative">
          
          {/* Card */}
          <div className="border border-gray-800 rounded-xl p-8 bg-gray-900/60 backdrop-blur transition">
            
            <p className="text-gray-300 text-lg mb-6 italic">
              “{opinions[current].text}”
            </p>

            <h3 className="text-xl font-bold text-orange-400">
              {opinions[current].name}
            </h3>

            <p className="text-gray-500 text-sm">
              {opinions[current].sport}
            </p>
          </div>

          {/* Arrows */}
          <button
  onClick={prev}
  className="
    absolute top-1/2 -translate-y-1/2
    left-2 md:-left-6
    bg-gray-800/80 hover:bg-orange-500
    transition p-3 rounded-full backdrop-blur
  "
>
  ←
</button>

<button
  onClick={next}
  className="
    absolute top-1/2 -translate-y-1/2
    right-2 md:-right-6
    bg-gray-800/80 hover:bg-orange-500
    transition p-3 rounded-full backdrop-blur
  "
>
  →
</button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-6">
          {opinions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-3 w-3 rounded-full transition ${
                i === current ? "bg-orange-500" : "bg-gray-600"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}