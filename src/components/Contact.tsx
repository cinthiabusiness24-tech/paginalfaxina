import { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Olá! Gostaria de agendar um serviço.\n\nNome: ${formData.name}\nTelefone: ${formData.phone}\nCidade/Bairro: ${formData.city}\nMensagem: ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/5511999999999?text=${encodedMessage}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
            Agende seu serviço agora
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Entre em contato e receba atendimento rápido. Informe sua necessidade e retornaremos com os detalhes e disponibilidade.
          </p>
          <div className="mt-6 inline-block bg-yellow-50 border-l-4 border-yellow-400 px-6 py-3 rounded-r-lg">
            <p className="text-yellow-800 font-semibold">
              ⚡ Vagas limitadas por semana — garanta o seu horário.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#001F3F] mb-2">
                  Nome completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#001F3F] focus:ring-2 focus:ring-[#001F3F]/20 outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-[#001F3F] mb-2">
                  WhatsApp
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#001F3F] focus:ring-2 focus:ring-[#001F3F]/20 outline-none transition-all"
                  placeholder="(11) 99999-9999"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-semibold text-[#001F3F] mb-2">
                  Cidade / Bairro
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#001F3F] focus:ring-2 focus:ring-[#001F3F]/20 outline-none transition-all"
                  placeholder="Cachoeira de Minas - MG"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#001F3F] mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#001F3F] focus:ring-2 focus:ring-[#001F3F]/20 outline-none transition-all resize-none"
                  placeholder="Conte-nos sobre o serviço que você precisa..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#001F3F] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#003366] transition-all transform hover:scale-105 shadow-lg flex items-center justify-center"
              >
                <Send className="mr-2" size={20} />
                Enviar mensagem
              </button>
            </form>

            <div className="mt-6">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block text-center bg-green-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Chamar direto no WhatsApp
              </a>
            </div>
          </div>

          <div>
            <div className="bg-gray-50 rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-bold text-[#001F3F] mb-6">
                Informações de contato
              </h3>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#001F3F] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#001F3F] mb-1">Localização</h4>
                    <p className="text-gray-600">
                      Cachoeira de Minas - MG <br />
                      Atendemos toda a região!
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#001F3F] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#001F3F] mb-1">Telefone</h4>
                    <p className="text-gray-600">
                      (35) 99999-9999<br />
                      Segunda a Sábado
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[#001F3F] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#001F3F] mb-1">E-mail</h4>
                    <p className="text-gray-600">
                      contato@brilhoeharmonia.com.br
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d769.9609642892498!2d-45.78095873048346!3d-22.35185675838565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb970f893ffe35%3A0xad193fec54724472!2sR.%20Silviano%20Brand%C3%A3o%2C%20294%20-%20a%20-%20Cachoeira%20de%20Minas%2C%20MG%2C%2037545-000!5e1!3m2!1spt-BR!2sbr!4v1761058012671!5m2!1spt-BR!2sbr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
