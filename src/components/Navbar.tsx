import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-[#001F3F]">Brilho & Harmonia</h1>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-[#001F3F] hover:text-[#003366] transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('services')} className="text-[#001F3F] hover:text-[#003366] transition-colors">
              Serviços
            </button>
            <button onClick={() => scrollToSection('benefits')} className="text-[#001F3F] hover:text-[#003366] transition-colors">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-[#001F3F] hover:text-[#003366] transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[#001F3F] hover:text-[#003366] transition-colors">
              Contato
            </button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#001F3F] text-white px-6 py-2 rounded-full hover:bg-[#003366] transition-colors"
            >
              Fale no WhatsApp
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-[#001F3F]">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button onClick={() => scrollToSection('hero')} className="block w-full text-left px-3 py-2 text-[#001F3F] hover:bg-gray-50">
              Início
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-[#001F3F] hover:bg-gray-50">
              Serviços
            </button>
            <button onClick={() => scrollToSection('benefits')} className="block w-full text-left px-3 py-2 text-[#001F3F] hover:bg-gray-50">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left px-3 py-2 text-[#001F3F] hover:bg-gray-50">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-[#001F3F] hover:bg-gray-50">
              Contato
            </button>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-[#001F3F] text-white px-3 py-2 rounded-full hover:bg-[#003366] transition-colors mx-3 my-2"
            >
              Fale no WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
