
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.2) 100%), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000')` 
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-[#A3FF00] font-bold tracking-[0.2em] mb-4 text-sm md:text-base uppercase">Push your limits today</h2>
          <h1 className="text-6xl md:text-8xl font-oswald font-bold leading-none mb-6">
            WORK HARDER<br />
            GET <span className="text-[#A3FF00]">STRONGER</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl">
            Experience the ultimate fitness transformation at KD Fitness. Elite coaching, world-class equipment, and a community that pushes you to be your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#A3FF00] text-black font-bold px-10 py-4 rounded-md hover:bg-white transition-all transform hover:-translate-y-1">
              GET STARTED
            </button>
            <button className="border-2 border-white/20 text-white font-bold px-10 py-4 rounded-md hover:border-[#A3FF00] hover:text-[#A3FF00] transition-all">
              LEARN MORE
            </button>
          </div>
        </div>
      </div>

      {/* Decorative vertical text */}
      <div className="absolute right-10 bottom-20 hidden lg:block">
        <span className="text-white/10 text-9xl font-oswald font-bold select-none rotate-90 transform origin-right">
          PERFORMANCE
        </span>
      </div>
    </section>
  );
};

export default Hero;
