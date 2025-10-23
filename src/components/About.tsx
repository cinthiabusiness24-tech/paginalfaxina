export default function About() {
  const scrollToBenefits = () => {
    const element = document.getElementById('benefits');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#001F3F] mb-6">
              Cuidar do seu lar é a nossa missão.
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Trabalhamos com atenção aos detalhes, organização, produtos de qualidade e um atendimento humanizado para entregar um resultado impecável em cada ambiente.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Cada espaço é único, e nossa equipe entende isso. Por isso, personalizamos nosso serviço para atender exatamente o que você precisa, sempre com o compromisso de superar suas expectativas.
            </p>
            <button
              onClick={scrollToBenefits}
              className="text-[#001F3F] font-semibold hover:text-[#003366] transition-colors inline-flex items-center"
            >
              Conheça nossos diferenciais →
            </button>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://i.imgur.com/HbLAxAR.png"
                alt="Profissional limpando ambiente"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#001F3F] rounded-2xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
