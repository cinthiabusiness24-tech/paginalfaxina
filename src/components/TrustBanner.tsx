import { Users, Sparkles, Shield } from 'lucide-react';

export default function TrustBanner() {
  const indicators = [
    {
      icon: Users,
      text: '+50 clientes satisfeitos',
    },
    {
      icon: Sparkles,
      text: 'Produtos e técnicas profissionais',
    },
    {
      icon: Shield,
      text: 'Serviço confiável e cuidadoso',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {indicators.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-8 rounded-2xl bg-gray-50 hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-[#001F3F] rounded-full flex items-center justify-center mb-4">
                <item.icon className="text-white" size={32} />
              </div>
              <p className="text-lg font-semibold text-[#001F3F]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
