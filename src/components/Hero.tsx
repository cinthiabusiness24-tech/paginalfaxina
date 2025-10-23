export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://i.imgur.com/2S4zYka.png')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F] via-[#001F3F]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Sua casa merece o cuidado de uma profissional.
        </h1>
        <p className="text-lg md:text-2xl mb-10 text-white/90 leading-relaxed">
          Limpeza detalhada, organizada e feita com carinho para transformar o seu ambiente em conforto e bem-estar.
        </p>
        <button
          onClick={scrollToContact}
          className="bg-[#001F3F] text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#003366] transition-all transform hover:scale-105 shadow-2xl"
        >
          Quero agendar minha faxina
        </button>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
