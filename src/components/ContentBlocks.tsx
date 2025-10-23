import { ArrowRight } from 'lucide-react';

export default function ContentBlocks() {
  const tips = [
    {
      title: 'Como manter o ambiente cheiroso por mais tempo',
      description: 'Ventile a casa todos os dias e evite acúmulo de lixo, roupas sujas e restos de comida. Limpeza e ventilação frequentes ajudam o ambiente a cheirar bem por mais tempo.',
      image: 'https://i.imgur.com/wMFdAkE.png',
      reversed: false,
    },
    {
      title: 'Quando é melhor decidir fazer uma faxina ',
      description: 'O melhor momento é quando a sujeira começa a acumular: faxina rápida semanalmente e faxina completa a cada 1–2 meses para manter a casa limpa e saudável, saiba o momento ideal para investir em uma faxina completa que transforma seu lar.',
      image: 'https://i.imgur.com/FNFB2In.jpeg',
      reversed: true,
    },
    {
      title: 'Organização inteligente para rotina mais prática',
      description: 'Aprenda estratégias de organização que facilitam seu dia a dia e mantêm sua casa sempre em ordem, economizando tempo e trazendo mais tranquilidade.',
      image: 'https://i.imgur.com/7AMeopy.png',
      reversed: false,
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
            Dicas de cuidado para o seu lar
          </h2>
        </div>

        <div className="space-y-20">
          {tips.map((tip, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${tip.reversed ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={tip.reversed ? 'lg:order-2' : ''}>
                <h3 className="text-3xl font-bold text-[#001F3F] mb-4">
                  {tip.title}
                </h3>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {tip.description}
                </p>
              </div>

              <div className={tip.reversed ? 'lg:order-1' : ''}>
                <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                  <img
                    src={tip.image}
                    alt={tip.title}
                    className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
