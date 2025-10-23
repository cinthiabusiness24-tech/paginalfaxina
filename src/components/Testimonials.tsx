import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Clara',
      text: 'A casa fica com cheiro de limpeza e tudo impecável. Super zelosa e caprichosa!',
    },
    {
      name: 'Marcos Leandro',
      text: 'A atenção aos detalhes faz toda a diferença. Minha casa nunca esteve tão limpa!',
    },
    {
      name: 'Ana Paula',
      text: 'Serviço impecável! Conseguiram transformar minha casa depois da reforma. Tiraram até a poeira impregnada.',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
            Quem já contratou, recomenda.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-gray-50 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold text-[#001F3F]">{testimonial.name}</h4>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 font-semibold">
            Avaliações reais de clientes satisfeitos.
          </p>
        </div>
      </div>
    </section>
  );
}
