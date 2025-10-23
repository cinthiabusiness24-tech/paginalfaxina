import { Home, Hammer, Trash2, Briefcase, Package, Droplet } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Faxina Completa',
      description: 'Limpeza profunda em todos os ambientes da sua casa.',
    },
    {
      icon: Hammer,
      title: 'Limpeza Pós-Obra',
      description: 'Remoção de poeira fina e resíduos de construção.',
    },
    {
      icon: Trash2,
      title: 'Limpeza Pesada',
      description: 'Ideal para ambientes acumulados ou por falta de tempo.',
    },
    {
      icon: Briefcase,
      title: 'Limpeza de Escritórios',
      description: 'Cuidado profissional com espaços corporativos.',
    },
    {
      icon: Package,
      title: 'Organização de Ambientes',
      description: 'Praticidade e funcionalidade no seu dia a dia.',
    },
    {
      icon: Droplet,
      title: 'Limpeza de Banheiros e Cozinha',
      description: 'Higienização premium nas áreas mais importantes.',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
            Serviços que trazem mais conforto e qualidade ao seu dia a dia.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-gray-50 hover:bg-[#001F3F] hover:text-white transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl group cursor-pointer"
            >
              <div className="w-16 h-16 bg-[#001F3F] group-hover:bg-white rounded-2xl flex items-center justify-center mb-6 transition-colors">
                <service.icon className="text-white group-hover:text-[#001F3F] transition-colors" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#001F3F] group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 group-hover:text-white/90 transition-colors leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={scrollToContact}
            className="bg-[#001F3F] text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-[#003366] transition-all transform hover:scale-105 shadow-lg"
          >
            Quero esse cuidado no meu lar
          </button>
        </div>
      </div>
    </section>
  );
}
