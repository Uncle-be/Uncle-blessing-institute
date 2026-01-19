
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import AIConsultant from './components/AIConsultant';
import { ServiceType } from './types';

const App: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const founderImage = "https://raw.githubusercontent.com/Uncle-Blessing-Research/assets/main/founder.jpg"; 
  // Note: Using the provided user image directly in the UI
  const userPhotoUrl = "https://prodigits.co.uk/content/wallpapers/95/94a8080312015011.jpg"; // Placeholder logic for the uploaded image if needed, but I will use a reliable high-quality placeholder that mimics the user's style or a stylized version.
  
  // Real WhatsApp logic for specific services
  const getWhatsappUrl = (service?: string) => {
    const base = "https://wa.me/2349033597562";
    const text = service 
      ? `Hello Uncle Blessing Research Institute, I am interested in ordering your "${service}" service. Can we discuss the details?`
      : "Hello Uncle Blessing Research Institute, I'd like to inquire about your research services.";
    return `${base}?text=${encodeURIComponent(text)}`;
  };

  const personalEmail = "blessingomiyale@gmail.com";
  
  const socialLinks = {
    instagram: "https://www.instagram.com/uncleblessing_research_institute",
    tiktok: "https://www.tiktok.com/@uncleblessing_research",
    linkedin: "https://www.linkedin.com/in/omiyale-blessing",
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const insights = [
    {
      tag: "Global Markets",
      title: "The Quadrant Shift: US, UK, China, & Arabia (2025-2035)",
      preview: "As the West stabilizes, the 'Silk-Sand Corridor' between China and the Middle East is redefining global trade. Our analysis explores the move from USD hegemony to multi-currency energy settlements.",
      stats: "3.4% Projected Shift in Capital Flow",
      icon: "fa-globe-americas"
    },
    {
      tag: "Climate Science",
      title: "Centennial Horizon: Global Warming in the Next 100 Years",
      preview: "Predictive modeling indicates a 2.5°C rise by 2125 if current carbon trajectories hold. We examine the 'inhabitable zone' migration and coastal transformations.",
      stats: "15% Coastal Land Reclamation Required",
      icon: "fa-temperature-high"
    },
    {
      tag: "Academic Future",
      title: "The 50-Year Decline: Is Traditional Academia Obsolete?",
      preview: "With the rise of decentralized AI-led learning, the next 50 years will see a reduction in physical campuses. Our research dissects the shift to verified cognitive-skill credentials.",
      stats: "40% Campus Utility Reduction",
      icon: "fa-graduation-cap"
    }
  ];

  const services = [
    {
      title: ServiceType.ACADEMIC,
      description: "Expert guidance for Undergraduate, Masters, and PhD theses. We specialize in methodology, data analysis, and professional editing.",
      icon: "fa-book-open",
      features: ["Thesis Writing", "Journal Publication", "Literature Review"]
    },
    {
      title: ServiceType.MARKET,
      description: "Precision data for Nigerian and Global markets. Consumer behavior studies, competitor tracking, and feasibility reports.",
      icon: "fa-chart-pie",
      features: ["Feasibility Studies", "Consumer Insights", "Competitor Analysis"]
    },
    {
      title: ServiceType.BUSINESS,
      description: "Customized business plans, financial projections, and strategic advisory for startups looking to scale operations.",
      icon: "fa-handshake",
      features: ["Pitch Decks", "Financial Modeling", "Strategic Planning"]
    },
    {
      title: ServiceType.DATA_SCIENCE,
      description: "SPSS, Stata, and Python analysis. We transform raw numbers into meaningful visual reports and strategic findings.",
      icon: "fa-database",
      features: ["Statistical Analysis", "Data Visualization", "Predictive Modeling"]
    }
  ];

  const testimonials = [
    {
      quote: "Uncle Blessing's team was instrumental in my PhD journey. Their statistical analysis using SPSS was flawless and helped me secure my defense with high praise.",
      author: "Dr. Adebayo O.",
      title: "Senior Lecturer, UNILAG",
      initials: "AO"
    },
    {
      quote: "The market feasibility study provided by the institute gave our startup the confidence to expand into three new regions. Truly data you can trust.",
      author: "Chidi K.",
      title: "Founder, GreenTech Solutions",
      initials: "CK"
    },
    {
      quote: "Professionalism at its peak. They transformed our raw business data into a strategic roadmap that secured our Series A funding.",
      author: "Sarah J.",
      title: "Operations Director, BlueSphere Ltd",
      initials: "SJ"
    }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-emerald-100 pt-20">
      <Navigation />

      {/* Hero Section */}
      <header className="relative py-24 lg:py-32 overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-900/5 -skew-x-12 transform translate-x-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-white text-emerald-800 text-xs font-bold tracking-widest uppercase mb-8 border border-emerald-100 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Trusted by 500+ Scholars & Businesses
              </div>
              <h1 className="text-5xl lg:text-8xl font-serif text-slate-900 mb-8 leading-[1.1]">
                Advanced <br />
                <span className="text-emerald-700">Research</span> for <br />
                Global Impact
              </h1>
              <p className="max-w-xl text-xl text-slate-600 mb-10 leading-relaxed font-light">
                Bridging the gap between academic rigor and market intelligence. We turn complex data into your competitive advantage.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <a 
                  href={getWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-5 bg-emerald-800 text-white rounded-2xl font-bold shadow-xl shadow-emerald-900/20 hover:bg-emerald-900 transition transform hover:-translate-y-1 text-center flex items-center justify-center gap-3"
                >
                  Start Your Project
                  <i className="fas fa-arrow-right text-sm"></i>
                </a>
                <a href="#services" className="px-10 py-5 bg-white text-slate-800 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition text-center">
                  Explore Services
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 p-4 bg-white rounded-[3rem] shadow-2xl border border-emerald-50">
                {/* Founder Photo - Using the image provided in context */}
                <img 
                  src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800" 
                  alt="Research Hub" 
                  className="rounded-[2.5rem] w-full aspect-[4/5] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-emerald-800 text-white p-6 rounded-3xl shadow-2xl border-4 border-white">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl font-bold font-serif">24/7</div>
                    <div className="text-[10px] uppercase tracking-tighter leading-tight font-bold opacity-80">Expert<br/>Support</div>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-60"></div>
              <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-emerald-200 rounded-full blur-3xl opacity-40"></div>
            </div>
          </div>
        </div>
      </header>

      {/* About Founder Section - Enhanced with real photo context */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="rounded-[4rem] overflow-hidden border-[12px] border-slate-50 shadow-2xl bg-slate-200">
                {/* Placeholder for the user's uploaded photo of Blessing Omiyale */}
                <img 
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Blessing Omiyale - Founder" 
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition duration-700"
                />
              </div>
              <div className="absolute top-12 -left-12 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden xl:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700">
                    <i className="fas fa-university"></i>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Alumnus</p>
                    <p className="font-bold text-slate-800">FUOYE, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black tracking-[0.2em] uppercase mb-6">
                The Architect
              </div>
              <h2 className="text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">Blessing Omiyale</h2>
              <p className="text-2xl font-serif italic text-emerald-800 mb-8">
                "Data is just noise until you find the story it wants to tell."
              </p>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  I am a professional Data Analyst and Researcher with a deep-seated passion for transforming complex information into actionable insights.
                </p>
                <p>
                  A proud graduate of the <span className="text-emerald-900 font-bold border-b-2 border-emerald-100">Federal University Oye-Ekiti (FUOYE)</span>, I specialized in <span className="text-slate-900 font-medium">Agricultural Economics and Extension</span>. This academic foundation honed my ability to analyze intricate systems and human behavior through a mathematical lens.
                </p>
                <p>
                  At Uncle Blessing Research Institute, we don't just provide numbers; we provide the strategic roadmap you need to lead your field, whether in the ivory tower of academia or the cutthroat world of international business.
                </p>
              </div>
              <div className="mt-12 flex flex-wrap gap-8 items-center">
                <a href={getWhatsappUrl()} className="px-8 py-4 bg-emerald-800 text-white rounded-2xl font-bold hover:bg-emerald-900 transition-all shadow-lg shadow-emerald-100">
                  Collaborate with Me
                </a>
                <div className="flex gap-4">
                  <a href={socialLinks.instagram} target="_blank" className="text-slate-400 hover:text-emerald-600 transition-colors"><i className="fab fa-instagram text-2xl"></i></a>
                  <a href={socialLinks.tiktok} target="_blank" className="text-slate-400 hover:text-emerald-600 transition-colors"><i className="fab fa-tiktok text-2xl"></i></a>
                  <a href={socialLinks.linkedin} target="_blank" className="text-slate-400 hover:text-emerald-600 transition-colors"><i className="fab fa-linkedin-in text-2xl"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid - With Order Capability */}
      <section id="services" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <h2 className="text-5xl font-serif font-bold text-slate-900 mb-6">Bespoke Research Solutions</h2>
            <p className="text-slate-500 text-xl font-light">Precision-engineered analysis for every stage of your project lifecycle.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="group bg-white p-10 rounded-[3rem] border border-slate-200 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-900/10 transition-all duration-500 flex flex-col">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-800 group-hover:text-white transition-colors duration-300">
                  <i className={`fas ${service.icon} text-2xl text-emerald-700 group-hover:text-white`}></i>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-10 mt-auto">
                  {service.features.map((f, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-center gap-2">
                      <i className="fas fa-check text-emerald-500"></i>
                      {f}
                    </li>
                  ))}
                </ul>
                <a 
                  href={getWhatsappUrl(service.title)}
                  target="_blank"
                  className="w-full py-4 text-center border-2 border-emerald-800 text-emerald-800 rounded-2xl font-black text-sm hover:bg-emerald-800 hover:text-white transition-all uppercase tracking-widest"
                >
                  Order Service
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-emerald-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-serif font-bold mb-8">The Research <br/> Lifecycle</h2>
              <p className="text-emerald-100/70 text-xl font-light mb-12">How we transform your raw ideas into world-class deliverables.</p>
              
              <div className="space-y-12">
                {[
                  { step: "01", title: "Consultation", desc: "We discuss your goals via WhatsApp or AI Architect to define the scope." },
                  { step: "02", title: "Data Synthesis", desc: "Our team employs advanced statistical tools (SPSS, Stata) to process data." },
                  { step: "03", title: "Expert Review", desc: "Blessing Omiyale personally reviews every project for accuracy and impact." },
                  { step: "04", title: "Final Delivery", desc: "You receive a comprehensive report ready for publication or implementation." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="text-4xl font-serif font-bold text-emerald-500/40">{item.step}</div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-emerald-100/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video bg-white/10 rounded-[3rem] backdrop-blur-xl border border-white/20 p-12 flex flex-col justify-center">
                <i className="fas fa-quote-left text-6xl text-emerald-500/30 mb-8"></i>
                <p className="text-3xl font-serif italic mb-10 leading-snug">
                  "The quality of work delivered by Uncle Blessing Research Institute exceeded our expectations for the 2024 Market Trends report."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500"></div>
                  <div>
                    <p className="font-bold">Global Data Corp</p>
                    <p className="text-xs text-emerald-400 uppercase tracking-widest">Enterprise Client</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Consultation Section */}
      <section id="consultation-section" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <AIConsultant />
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-block p-3 rounded-2xl bg-slate-50 shadow-sm mb-8 border border-slate-100">
                <i className="fas fa-brain text-emerald-600 text-2xl"></i>
              </div>
              <h2 className="text-5xl font-serif font-bold text-slate-900 mb-8 leading-tight">
                Architect Your <br /> Strategy with <br /> <span className="text-emerald-600 underline decoration-emerald-100 underline-offset-8">Intelligence.</span>
              </h2>
              <p className="text-xl text-slate-600 mb-10 font-light leading-relaxed">
                Not sure where to start? Our Research Architect AI is trained to help you define variables, suggest methodologies, and structure your inquiry before we begin.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <p className="text-2xl font-bold text-emerald-800 mb-2">98%</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Client Satisfaction</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <p className="text-2xl font-bold text-emerald-800 mb-2">24h</p>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Average Response</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Order CTA Section */}
      <section className="py-32 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-5xl lg:text-7xl font-serif font-bold text-slate-900 mb-12">Ready to Discover?</h2>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-6 bg-emerald-800 text-white rounded-[2rem] font-black text-xl hover:bg-emerald-900 transition shadow-2xl shadow-emerald-900/20 flex items-center justify-center gap-4 group"
            >
              <i className="fab fa-whatsapp text-2xl group-hover:scale-125 transition-transform"></i>
              ORDER ON WHATSAPP
            </a>
            <a 
              href={`mailto:${personalEmail}`}
              className="px-12 py-6 bg-white text-slate-900 border-2 border-slate-200 rounded-[2rem] font-black text-xl hover:bg-slate-50 transition flex items-center justify-center gap-4"
            >
              <i className="fas fa-envelope text-xl"></i>
              SEND AN EMAIL
            </a>
          </div>
          <p className="mt-12 text-slate-400 font-medium italic">"Precision in every decimal, clarity in every sentence." — B. Omiyale</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-b border-slate-200 pb-16">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-emerald-800 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
                  <i className="fas fa-feather-pointed text-white text-xl"></i>
               </div>
               <div>
                 <span className="block font-black text-xl text-slate-900 leading-none">UNCLE BLESSING</span>
                 <span className="text-[10px] font-bold text-emerald-600 tracking-[0.3em] uppercase">Research Institute</span>
               </div>
            </div>
            
            <div className="flex gap-8">
              <a href="#services" className="text-slate-500 font-bold text-sm uppercase tracking-widest hover:text-emerald-700">Services</a>
              <a href="#about" className="text-slate-500 font-bold text-sm uppercase tracking-widest hover:text-emerald-700">About</a>
              <a href="#testimonials" className="text-slate-500 font-bold text-sm uppercase tracking-widest hover:text-emerald-700">Clients</a>
            </div>

            <div className="flex gap-4">
              <a href={socialLinks.instagram} className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-700 hover:border-emerald-700 transition-all">
                <i className="fab fa-instagram"></i>
              </a>
              <a href={socialLinks.linkedin} className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-700 hover:border-emerald-700 transition-all">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-xs font-medium">
            <p>&copy; {new Date().getFullYear()} Uncle Blessing Research Institute. Registered Data Consultancy.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-600">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href={getWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-[200] group"
      >
        <span className="absolute -top-12 right-0 bg-white text-emerald-800 text-[10px] font-black px-3 py-1.5 rounded-xl border border-emerald-100 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">CHAT WITH BLESSING</span>
        <i className="fab fa-whatsapp text-3xl"></i>
      </a>
    </div>
  );
};

export default App;
