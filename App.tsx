
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AICoach from './components/AICoach';
import { SERVICES, PRICING, TESTIMONIALS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#A3FF00] selection:text-black">
      <Navbar />
      <Hero />

      {/* Stats Section */}
      <section className="py-20 bg-[#111]">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-oswald font-bold text-[#A3FF00] mb-2">500+</div>
            <div className="text-gray-400 uppercase text-sm tracking-widest">Happy Members</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-oswald font-bold text-[#A3FF00] mb-2">20+</div>
            <div className="text-gray-400 uppercase text-sm tracking-widest">Expert Trainers</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-oswald font-bold text-[#A3FF00] mb-2">50+</div>
            <div className="text-gray-400 uppercase text-sm tracking-widest">Equipments</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-oswald font-bold text-[#A3FF00] mb-2">10k+</div>
            <div className="text-gray-400 uppercase text-sm tracking-widest">Calories Burnt</div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[#A3FF00] font-bold tracking-widest uppercase mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-oswald font-bold">PUSH YOUR LIMITS</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="group p-8 bg-[#111] border border-white/5 rounded-2xl hover:border-[#A3FF00]/50 transition-all transform hover:-translate-y-2">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform block">{s.icon}</div>
                <h4 className="text-xl font-bold mb-4">{s.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
                <div className="mt-6 w-10 h-1 bg-white/10 group-hover:bg-[#A3FF00] transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-30" 
            alt="Promotion" 
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-oswald font-bold mb-8">READY TO CHANGE YOUR LIFE?</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Get a free consultation from our expert trainers and a 3-day trial pass. 
            No strings attached.
          </p>
          <button className="bg-[#A3FF00] text-black font-bold px-12 py-5 rounded-md hover:bg-white transition-all text-lg">
            GET 3 DAYS FREE TRIAL
          </button>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-[#050505]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[#A3FF00] font-bold tracking-widest uppercase mb-4">Pricing Plans</h2>
            <h3 className="text-4xl md:text-5xl font-oswald font-bold">CHOOSE YOUR PACK</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING.map((p) => (
              <div key={p.id} className={`p-10 rounded-3xl border ${p.isPopular ? 'border-[#A3FF00] bg-[#111] scale-105' : 'border-white/5 bg-[#0a0a0a]'} flex flex-col`}>
                {p.isPopular && <span className="bg-[#A3FF00] text-black text-xs font-bold px-3 py-1 rounded-full w-fit mb-6">MOST POPULAR</span>}
                <h4 className="text-2xl font-bold mb-2">{p.name}</h4>
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-oswald font-bold text-[#A3FF00]">{p.price}</span>
                  <span className="text-gray-500 ml-2">/ month</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#A3FF00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-xl font-bold transition-all ${p.isPopular ? 'bg-[#A3FF00] text-black hover:bg-white' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                  SELECT PLAN
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-[#A3FF00] font-bold tracking-widest uppercase mb-4">Testimonials</h2>
              <h3 className="text-4xl md:text-5xl font-oswald font-bold uppercase">What Our Members Say</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-[#111] p-10 rounded-2xl border border-white/5 italic text-gray-300 relative">
                <div className="text-[#A3FF00] text-6xl absolute top-6 right-8 opacity-20">"</div>
                <p className="mb-8 text-lg relative z-10 leading-relaxed">
                  "{t.comment}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold text-[#A3FF00]">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-bold not-italic">{t.name}</div>
                    <div className="text-sm text-gray-500 not-italic">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
               <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#A3FF00] rounded-full flex items-center justify-center font-bold text-black text-sm">KD</div>
                <span className="text-xl font-oswald tracking-tighter font-bold">
                  <span className="text-white">KD</span>
                  <span className="text-[#A3FF00]">FITNESS</span>
                </span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                We are dedicated to helping you achieve your physical goals through elite training and a results-driven environment.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter', 'youtube'].map(s => (
                   <a key={s} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#A3FF00] hover:text-black transition-all">
                     <span className="sr-only">{s}</span>
                     <div className="w-5 h-5 bg-current mask-size-contain"></div>
                   </a>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="font-bold mb-6 text-lg">Quick Links</h5>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-[#A3FF00] transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-[#A3FF00] transition-colors">About Us</a></li>
                <li><a href="#pricing" className="hover:text-[#A3FF00] transition-colors">Membership</a></li>
                <li><a href="#pricing" className="hover:text-[#A3FF00] transition-colors">Trainers</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold mb-6 text-lg">Our Location</h5>
              <p className="text-gray-500 text-sm mb-4">
                123 Fitness Street, Gym Zone,<br />
                Ahmedabad, Gujarat 380001
              </p>
              <p className="text-gray-500 text-sm mb-2">Phone: +91 98765 43210</p>
              <p className="text-gray-500 text-sm">Email: contact@kdfitness.com</p>
            </div>

            <div>
              <h5 className="font-bold mb-6 text-lg">Newsletter</h5>
              <p className="text-gray-500 text-sm mb-4">Subscribe to get latest workout tips.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-md px-4 py-2 text-sm w-full focus:outline-none focus:border-[#A3FF00]" />
                <button className="bg-[#A3FF00] text-black px-4 py-2 rounded-md font-bold text-sm">JOIN</button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-12 text-center text-gray-600 text-xs">
            <p>© 2024 KD FITNESS. ALL RIGHTS RESERVED. DESIGNED FOR PERFORMANCE.</p>
          </div>
        </div>
      </footer>

      <AICoach />
    </div>
  );
};

export default App;
