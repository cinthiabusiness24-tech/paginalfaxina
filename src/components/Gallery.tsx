import { useState } from 'react';
import { X } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      before: 'https://i.imgur.com/ppxRUB2.jpeg',
      after: 'https://i.imgur.com/lNQUlvM.jpeg',
    },
    {
      before: 'https://images.pexels.com/photos/4099238/pexels-photo-4099238.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/4099235/pexels-photo-4099235.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      before: 'https://images.pexels.com/photos/4099471/pexels-photo-4099471.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/4099240/pexels-photo-4099240.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      before: 'https://images.pexels.com/photos/6197121/pexels-photo-6197121.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/6195125/pexels-photo-6195125.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      before: 'https://images.pexels.com/photos/6197118/pexels-photo-6197118.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/6195272/pexels-photo-6195272.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      before: 'https://images.pexels.com/photos/4099116/pexels-photo-4099116.jpeg?auto=compress&cs=tinysrgb&w=600',
      after: 'https://images.pexels.com/photos/4099118/pexels-photo-4099118.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#001F3F] mb-4">
            Resultado que você vê na hora.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nada transmite mais confiança do que ver a transformação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(index)}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={image.before}
                      alt={`Antes ${index + 1}`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                      Antes
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={image.after}
                      alt={`Depois ${index + 1}`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute bottom-2 right-2 bg-[#001F3F] text-white px-3 py-1 rounded-full text-sm">
                      Depois
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <div className="max-w-5xl w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="bg-black/50 text-white px-4 py-2 rounded-t-lg text-center font-semibold">
                  Antes
                </div>
                <img
                  src={images[selectedImage].before}
                  alt="Antes"
                  className="w-full rounded-b-lg"
                />
              </div>
              <div>
                <div className="bg-[#001F3F] text-white px-4 py-2 rounded-t-lg text-center font-semibold">
                  Depois
                </div>
                <img
                  src={images[selectedImage].after}
                  alt="Depois"
                  className="w-full rounded-b-lg"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
