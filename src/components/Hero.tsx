
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://th-i.thgim.com/public/todays-paper/dww130/article67056330.ece/alternates/FREE_1200/Nearby1_Jul070_G1GBESM2E.3.jpg.jpg",
    title: "VTU Belagavi Campus"
  },
  {
    image: "https://vtu.ac.in/wp-content/uploads/2019/08/vtu-banner-1a-1516x552.jpg",
    title: "VRIF Innovation Lab"
  },
  {
    image: "https://vtu.ac.in/wp-content/uploads/2021/03/Research.jpg",
    title: "Research Facilities at VRIF"
  }
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 my-8 relative">
      <div className="relative h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-2xl">
        <div
          className="flex transition-transform duration-500 h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="min-w-full h-full relative">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                <h3 className="text-white text-2xl font-bold">{slide.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="absolute top-1/2 -translate-y-1/2 flex justify-between w-full px-4">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            className="bg-white/50 hover:bg-white text-dark p-2 rounded-full transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
            className="bg-white/50 hover:bg-white text-dark p-2 rounded-full transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
