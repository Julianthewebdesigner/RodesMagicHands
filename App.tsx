
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  CheckCircle, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowRight,
  Plus,
  Minus,
  Instagram,
  Facebook,
  Linkedin,
  User,
  ChevronUp
} from 'lucide-react';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  price?: string;
  includes: string[];
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

// --- Components ---

const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-[60] bg-indigo-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:-translate-y-2 active:scale-95 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
      aria-label="Scroll to top"
    >
      <ChevronUp size={24} strokeWidth={3} />
    </button>
  );
};

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Rode's Magic Hands
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:6024197873" className="flex items-center gap-2 rounded-full px-4 py-2 shadow-sm border border-slate-200 bg-white/70 backdrop-blur-sm group transition-all hover:shadow-md">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Phone size={14} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Call Now</span>
                <span className="text-sm font-bold text-slate-900 leading-none">602-419-7873</span>
              </div>
            </a>
            <a href="mailto:rode.soto@gmail.com?subject=Quote%20Request" className="bg-slate-900 hover:bg-indigo-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-indigo-100">
              Get a Quote
            </a>
          </div>

          <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="px-4 py-6 flex flex-col space-y-4 text-center">
          <a href="tel:6024197873" className="flex items-center justify-center gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl text-slate-900 font-bold" onClick={() => setIsMobileMenuOpen(false)}>
            <Phone size={18} className="text-indigo-600" />
            602-419-7873
          </a>
          <a href="mailto:rode.soto@gmail.com?subject=Quote%20Request" className="w-full bg-slate-900 text-white py-3 rounded-xl text-center font-bold" onClick={() => setIsMobileMenuOpen(false)}>
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Container - Bright airy home interior */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2400" 
          alt="Clean modern home interior" 
          className="w-full h-full object-cover"
        />
        {/* Strong white overlay with backdrop blur to ensure text readability */}
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]"></div>
        {/* Subtle radial gradient to further highlight the center text area */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_white_0%,_transparent_70%)] opacity-30"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pt-24 pb-16 md:pt-0 md:pb-0">
        <div className="animate-fade-in-up">
          <p className="text-indigo-600 font-bold tracking-[0.2em] uppercase text-xs sm:text-sm mb-4 sm:mb-6">
            Professional Cleaning Services
          </p>
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-slate-900 mb-1 sm:mb-2 leading-tight sm:leading-none tracking-tighter drop-shadow-sm">
            So Fresh & So Clean
          </h1>
          <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-indigo-600 mb-8 sm:mb-10 tracking-tighter drop-shadow-sm">
            We Promise!
          </h2>
          
          <p className="text-lg sm:text-xl md:text-2xl text-slate-700 mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed font-semibold px-4 sm:px-0">
            Discover the <span className="text-indigo-600 italic">"Magic Hands"</span> difference. Meticulous, owner-operated house cleaning for a home that sparkles like new.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 px-6 sm:px-0">
            <a href="mailto:rode.soto@gmail.com?subject=Quote%20Request" className="w-full sm:w-auto bg-slate-900 text-white px-10 sm:px-12 py-5 sm:py-6 rounded-full font-bold text-lg sm:text-xl hover:bg-indigo-600 hover:shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3 group">
              Get Your Free Quote
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
            </a>
            <a href="tel:6024197873" className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-100 px-10 sm:px-12 py-5 sm:py-6 rounded-full font-bold text-lg sm:text-xl hover:bg-slate-50 hover:shadow-xl transition-all flex items-center justify-center gap-3 shadow-sm">
              <Phone size={24} className="text-indigo-600" />
              602-419-7873
            </a>
          </div>

          <div className="mt-16 sm:mt-24 flex items-center justify-center gap-6 sm:gap-10 flex-wrap px-4">
            <div className="flex items-center gap-2 sm:gap-3 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-sm border border-slate-100 transition-transform hover:scale-105">
              <Star className="text-yellow-400 fill-yellow-400" size={18} />
              <span className="text-[10px] sm:text-sm font-black text-slate-800 uppercase tracking-widest">5-Star Rated</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-sm border border-slate-100 transition-transform hover:scale-105">
              <CheckCircle className="text-green-500" size={18} />
              <span className="text-[10px] sm:text-sm font-black text-slate-800 uppercase tracking-widest">Detail-First</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

const TrustSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { 
              icon: <Clock className="text-indigo-600" />, 
              title: "Flexible Scheduling", 
              desc: "Weekly, biweekly, or one-time cleanings. We work around your busy lifestyle with precision." 
            },
            { 
              icon: <Sparkles className="text-indigo-600" />, 
              title: "Professional Staff", 
              desc: "Owner-operated and highly trained. We treat your property with absolute respect and care." 
            },
            { 
              icon: <CheckCircle className="text-indigo-600" />, 
              title: "Quality Guaranteed", 
              desc: "If you aren't thrilled with the clean, we'll return and make it right immediately. No questions asked." 
            }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-8 bg-slate-50 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block px-6 py-2 bg-white text-indigo-600 border border-slate-200 rounded-full text-xs font-black uppercase tracking-widest mb-8 shadow-sm">Our Story &rarr;</div>
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">Where Quality Cleaning Meets True Care</h2>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          Hello! I'm <span className="text-indigo-600 font-bold">Rode Soto</span>. I founded <span className="font-semibold italic">Rode's Magic Hands</span> because I believe every home should be a sanctuary of freshness and peace.
        </p>
        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
          When I clean, I treat your home like my own. "Magic Hands" represents the transformation that happens when someone cares enough to look behind the curtains and in every corner.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           {[
            "Expert detail-first care.",
            "Safe cleaning solutions.",
            "Local team you can trust."
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-center gap-3 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
                <CheckCircle size={14} />
              </div>
              <span className="font-bold text-slate-700 text-sm uppercase tracking-tight">{item}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <a href="tel:6024197873" className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-full font-bold shadow-xl hover:-translate-y-1 transition-all group">
            Speak With Rode Directly
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    {
      id: "recurring",
      title: "Recurring Cleaning",
      description: "Dusting, mopping, and organized care for those who want a consistently tidy home.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
      includes: ["Dusting & Vacuuming", "Kitchen Surfaces", "Floors & Baseboards"]
    },
    {
      id: "deep",
      title: "Deep Cleaning",
      description: "A comprehensive restoration. We tackle every hidden spot and stubborn stain.",
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800",
      includes: ["Inside Appliances", "Wall Washing", "Baseboard Detail"]
    },
    {
      id: "move",
      title: "Move-In / Out",
      description: "A fresh start for your new home or a perfect exit for your old one.",
      image: "", // Image removed per user request
      includes: ["Full Cabinet Cleaning", "Interior Windows", "Closet Organization"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-white overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 uppercase tracking-tight text-center">Premium Service Options</h2>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto text-center">From regular upkeep to total restoration, our magic hands bring the sparkle.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((service) => (
            <div key={service.id} className="bg-slate-50 rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 flex flex-col group hover:shadow-2xl transition-all duration-500">
              {service.image && (
                <div className="relative h-72 overflow-hidden bg-slate-100 flex items-center justify-center">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 left-6">
                    <div className="bg-indigo-600 text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">Premium</div>
                  </div>
                </div>
              )}
              <div className={`p-10 flex-1 flex flex-col ${!service.image ? 'pt-16' : ''}`}>
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight text-center">{service.title}</h3>
                <p className="text-slate-500 mb-8 flex-1 leading-relaxed text-center">{service.description}</p>
                <div className="space-y-3 mb-8">
                  {service.includes.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full shrink-0"></div>
                      {item}
                    </div>
                  ))}
                </div>
                <a href="mailto:rode.soto@gmail.com?subject=Quote%20Request" className="w-full py-5 rounded-2xl bg-white border border-slate-200 text-indigo-600 font-black uppercase tracking-widest text-xs hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all text-center flex items-center justify-center gap-2 group/btn shadow-sm">
                  Get a Quote
                  <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      id: 1,
      name: "Alex Buckmaster",
      role: "Apartment Resident",
      content: "Absolutely amazing service! My home has never looked this clear. The team was always on time and super professional.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=alex"
    },
    {
      id: 2,
      name: "Rodger Struck",
      role: "Office Manager",
      content: "Fast, friendly, and thorough. They removed stains I thought were permanent. I'll definitely use them again.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=rodger"
    },
    {
      id: 3,
      name: "Stephanie Nicol",
      role: "Family Home",
      content: "Excellent service from start to finish. Professional, punctual, and incredibly thorough. Our home feels healthier.",
      rating: 5,
      avatar: "https://i.pravatar.cc/150?u=steph"
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20 relative z-10">
        <div className="inline-flex items-center gap-2 text-indigo-400 uppercase tracking-widest font-black text-xs mb-6 text-center mx-auto bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
          <Sparkles size={14} />
          Testimonials
        </div>
        <h2 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight text-center">What Our Clients Say</h2>
        <p className="text-indigo-200/60 max-w-2xl mx-auto text-lg text-center">Don't just take our word for it—hear it from our happy homeowners.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((item) => (
            <div key={item.id} className="bg-slate-800/40 backdrop-blur-xl p-10 rounded-[3rem] border border-slate-700/50 hover:border-indigo-500/50 transition-all hover:-translate-y-2 group text-left">
              <div className="flex gap-1.5 mb-8">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-xl text-slate-200 italic mb-10 leading-relaxed font-light">"{item.content}"</p>
              <div className="flex items-center gap-5">
                <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-full border-2 border-indigo-500/30 p-1" />
                <div>
                  <h4 className="font-bold text-white text-lg tracking-tight">{item.name}</h4>
                  <p className="text-xs text-indigo-400 font-black uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQ[] = [
    { id: 1, question: "How much time will it take to clean my home?", answer: "It varies based on home size. A standard recurring clean for a 3-bedroom home usually takes 3-4 hours." },
    { id: 2, question: "Do I need to be home during the cleaning?", answer: "Not at all! Many of our clients provide us with a key or access code. We are fully insured and bonded." },
    { id: 3, question: "What should I do before the cleaners arrive?", answer: "We ask that you pick up toys, clothes, and clutter so we can focus on deep cleaning the surfaces." },
    { id: 4, question: "Do you bring your own cleaning supplies?", answer: "Yes, we bring all professional-grade equipment and eco-friendly solutions." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 text-center">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight text-center">Common Questions</h2>
          <a href="mailto:rode.soto@gmail.com?subject=Quote%20Request" className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-sm shadow-lg hover:bg-slate-900 transition-all flex items-center gap-2 group mx-auto md:mx-0">
            Ask Us Anything
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, idx) => (
            <div key={faq.id} className="bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm transition-all hover:border-slate-200">
              <button 
                className="w-full p-8 text-left flex justify-between items-center group"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="text-xl font-bold text-slate-800 flex items-center gap-5">
                  <span className="text-indigo-400 text-sm font-black opacity-50">0{faq.id}</span>
                  {faq.question}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${openIndex === idx ? 'bg-slate-900 text-white rotate-180' : 'bg-white text-slate-400 shadow-sm'}`}>
                  {openIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              <div className={`transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="p-8 pt-0 text-slate-600 leading-relaxed pl-20 font-medium text-left">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AreasSection: React.FC = () => {
  const areas = ["Seattle", "Kent", "Renton", "Auburn", "Federal Way", "Tukwila", "Burien", "SeaTac", "Bellevue", "Mercer Island"];
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-6 uppercase tracking-tight text-center">Areas We Serve</h2>
        <p className="text-slate-500 mb-16 text-lg text-center">Proudly bringing magic hands to homes across the Greater Seattle Area.</p>
        <div className="flex flex-wrap justify-center gap-4">
          {areas.map(area => (
            <div key={area} className="px-8 py-4 bg-white text-slate-700 rounded-full font-bold border border-slate-200 flex items-center gap-3 hover:border-indigo-400 hover:text-indigo-600 transition-all cursor-default text-center shadow-sm">
              <MapPin size={18} className="text-indigo-400" />
              {area}
            </div>
          ))}
          <div className="px-8 py-4 bg-slate-900 text-white rounded-full font-black uppercase tracking-widest text-xs shadow-xl flex items-center gap-3">
            & Many More!
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-24 pb-12 scroll-mt-20 relative text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-24 text-center">
          <div className="col-span-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-10">
              <span className="text-3xl font-black text-white tracking-tighter uppercase">Rode's Magic Hands</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-10 max-w-md text-lg font-light mx-auto md:mx-0">
              Detail-first cleaning that makes a home feel refreshed, reset, and peaceful. A local service built on pride, trust, and consistency.
            </p>
            <div className="flex justify-center md:justify-start gap-5">
              <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-lg"><Instagram size={24} /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-lg"><Facebook size={24} /></a>
              <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-lg"><Linkedin size={24} /></a>
            </div>
          </div>

          <div className="bg-slate-800/50 p-10 rounded-[3rem] border border-slate-700 text-left">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-10 text-center">Get In Touch</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/20">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Direct Call</p>
                  <a href="tel:6024197873" className="text-xl text-white font-black hover:text-indigo-400 transition-colors tracking-tight">602-419-7873</a>
                </div>
              </li>
              <li className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/20">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Email Us</p>
                  <a href="mailto:rode.soto@gmail.com" className="text-xl text-white font-black hover:text-indigo-400 transition-colors tracking-tight">rode.soto@gmail.com</a>
                </div>
              </li>
              <li className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-700 flex items-center justify-center text-indigo-400 shrink-0 shadow-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Business Hours</p>
                  <p className="text-lg text-white font-bold">Mon–Sat: 8am–6pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-800 mb-12 opacity-50" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm font-medium tracking-wide">
          <p>© {new Date().getFullYear()} Rode's Magic Hands. All rights reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <p className="text-xs text-slate-600 italic uppercase tracking-widest text-center">Seattle's Premium Cleaning</p>
        </div>
      </div>
    </footer>
  );
};

// --- App Root ---

const App: React.FC = () => {
  return (
    <div className="relative font-sans selection:bg-indigo-100 selection:text-indigo-900 text-center">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <AreasSection />
      <FAQSection />
      
      {/* Final CTA Section */}
      <section className="py-32 bg-indigo-600 relative overflow-hidden text-center">
        <div className="absolute inset-0 light-beam opacity-40"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black/10 rounded-full blur-[100px]"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 tracking-tighter leading-tight drop-shadow-md text-center">
            Ready for a <br className="hidden md:block" /> Spotless Home?
          </h2>
          <p className="text-2xl text-indigo-50 mb-16 leading-relaxed font-medium text-center">
            Let Rode bring her "Magic Hands" to your space. Limited spots available for new recurring clients this month!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="mailto:rode.soto@gmail.com?subject=Quote%20Request" className="bg-slate-900 hover:bg-black text-white px-12 py-6 rounded-full font-black uppercase tracking-widest text-sm shadow-2xl transition-all transform hover:-translate-y-2 active:scale-95 text-center">
              Get Your Free Quote
            </a>
            <a href="tel:6024197873" className="bg-white text-indigo-600 px-12 py-6 rounded-full font-black uppercase tracking-widest text-sm shadow-2xl transition-all flex items-center justify-center gap-3 transform hover:-translate-y-2 text-center">
              <Phone size={24} />
              Call Now
            </a>
          </div>
        </div>
      </section>

      <ScrollToTop />
      <Footer />
    </div>
  );
};

const ProcessSection: React.FC = () => {
  const steps = [
    { title: "Request Quote", desc: "Send us an email or give Rode a call to discuss your home's unique needs." },
    { title: "Schedule", desc: "We'll confirm the details and lock in a date that fits your life perfectly." },
    { title: "Cleaning Day", desc: "Our owner-operated team arrives and delivers our signature 'Magic Hands' sparkle." },
    { title: "Enjoy Peace", desc: "Relax and breathe easy in your meticulously cleaned sanctuary." }
  ];

  return (
    <section className="py-24 bg-white relative text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <div className="text-center mb-24">
          <div className="inline-block px-4 py-1 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-center mx-auto">How it works</div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight text-center">Our Simple Process</h2>
          <p className="text-slate-500 font-medium text-center">Four steps to a perfectly cleaned home.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative text-center">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-24 right-24 h-0.5 bg-slate-100 -z-0"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-24 h-24 bg-white border-2 border-slate-100 rounded-full flex items-center justify-center text-3xl font-black text-indigo-600 shadow-xl mb-10 group-hover:scale-110 transition-transform duration-500 ring-8 ring-indigo-50/50">
                {idx + 1}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors uppercase tracking-tighter text-center">{step.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm font-medium text-center">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default App;
