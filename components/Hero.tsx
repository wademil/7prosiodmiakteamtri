export default function Hero() {
    return (
      <section className="h-screen bg-black text-white relative overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0 z-0 slideshow">
          <div className="slide" style={{ backgroundImage: "url('/images/tt.jpeg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/images/duathlon.jpeg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/images/zawody.jpeg')" }}></div>
          <div className="slide" style={{ backgroundImage: "url('/images/igor.jpeg')" }}></div>
        </div>
  
        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center bg-black/50 p-4 sm:p-10">
          <h1 className="text-3xl sm:text-6xl font-bold mb-3 sm:mb-6 leading-tight">
            7 PRO SIÓDMIAK TEAM
          </h1>
  
          <p className="text-base sm:text-xl mb-4 sm:mb-8">
            Triathlon / Bieganie
          </p>
  
          
        </div>
      </section>
    );
  }