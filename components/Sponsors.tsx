export default function Sponsors() {
    const sponsors = [
      {
        name: "Sponsor Główny",
        logo: "/images/giant_logo.jpg",
        url: "https://example.com",
      },
      {
        name: "Partner Techniczny",
        logo: "/images/prinzwear_logo.png",
        url: "https://example.com",
      },
      {
        name: "Partner",
        logo: "/images/giant_logo.jpg",
        url: "https://example.com",
      },
      {
        name: "Partner",
        logo: "/images/prinzwear_logo.png",
        url: "https://example.com",
      },
    ];
  
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
            Sponsorzy
          </h2>
  
          
  
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 items-center">
            {sponsors.map((sponsor, i) => (
              <a
                key={i}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="max-h-12 grayscale group-hover:grayscale-0 transition"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }