import React, { useState, useEffect } from 'react';
import { PageState, ZAYTECH_PACKAGES, FOODS_PACKAGES } from './types';
import { AIChatbot } from './components/AIChatbot';
import { 
  Shield, 
  ShoppingBag, 
  Plane, 
  Briefcase, 
  ChevronRight, 
  CheckCircle, 
  Menu, 
  X, 
  Globe, 
  Lock, 
  Utensils, 
  Info,
  ExternalLink,
  Users
} from 'lucide-react';

const App: React.FC = () => {
  const [page, setPage] = useState<PageState>(PageState.HOME);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const SectionTitle = ({ subtitle, title, centered = true }: any) => (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <span className="text-gold-500 font-bold tracking-widest uppercase text-xs block mb-2">{subtitle}</span>
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-zaytoon-900">{title}</h2>
    </div>
  );

  const PackageCard = ({ pkg, type }: any) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:border-gold-400 transition-all group">
      <h3 className="text-xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
      <div className="text-3xl font-bold text-zaytoon-500 mb-4">{pkg.price}</div>
      <p className="text-slate-600 text-sm mb-6">{pkg.description}</p>
      <ul className="space-y-3 mb-8">
        {pkg.features.map((f: string, i: number) => (
          <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
            <CheckCircle className="w-4 h-4 text-green-500" />
            {f}
          </li>
        ))}
      </ul>
      <button className="w-full py-3 bg-zaytoon-500 text-white rounded-lg font-bold group-hover:bg-gold-500 transition-colors">
        {type === 'IT' ? 'Get Compliance' : 'Subscribe Now'}
      </button>
    </div>
  );

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-24 overflow-hidden bg-zaytoon-900">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Corporate Hub"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zaytoon-900 via-zaytoon-900/80 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="inline-block py-1 px-4 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-wider mb-6 border border-gold-500/30">
              One Brand. Multiple Solutions.
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-8">
              A Trusted Bridge for the <span className="text-gold-500">Diaspora Community</span>.
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              From Cyber Security and Halal Logistics to Hajj & Umrah travels. We provide professional, reliable, and ethical services tailored to your needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => setPage(PageState.CORPORATE)} className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white rounded-xl font-bold transition-all transform hover:-translate-y-1">
                Learn About Us
              </button>
              <button onClick={() => setPage(PageState.ZAYTECH)} className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-xl font-bold transition-all backdrop-blur-sm">
                View Subsidiaries
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Subsidiary Grid */}
      <section className="py-24 bg-sand-50">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle="Our Verticals" title="Four Pillars of Excellence" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div 
              onClick={() => setPage(PageState.ZAYTECH)}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">Zaytech Solutions</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">IT compliance, GDPR consulting, and cyber security for growing businesses.</p>
              <div className="flex items-center gap-2 text-zaytoon-500 font-bold text-sm">
                Explore IT <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            <div 
              onClick={() => setPage(PageState.FOODS)}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 mb-6 group-hover:scale-110 transition-transform">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">Zaytoon Foods</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">Premium halal meat delivery, subscriptions, and festive food boxes.</p>
              <div className="flex items-center gap-2 text-zaytoon-500 font-bold text-sm">
                Order Food <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            <div 
              onClick={() => setPage(PageState.TRAVELS)}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-zaytoon-50 rounded-2xl flex items-center justify-center text-zaytoon-500 mb-6 group-hover:scale-110 transition-transform">
                <Plane className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">Zaytoon Travels</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">Flight bookings, visa support, and bespoke Umrah/Hajj packages.</p>
              <div className="flex items-center gap-2 text-zaytoon-500 font-bold text-sm">
                Book Journey <ChevronRight className="w-4 h-4" />
              </div>
            </div>

            <div 
              onClick={() => setPage(PageState.CORPORATE)}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-gold-50 rounded-2xl flex items-center justify-center text-gold-600 mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">Central Admin</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">Corporate governance, franchising, and investment opportunities.</p>
              <div className="flex items-center gap-2 text-zaytoon-500 font-bold text-sm">
                Partner Us <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-Synergy Promo */}
      <section className="py-20 bg-zaytoon-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-zaytoon-800 to-zaytoon-900 p-12 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl">
            <div className="max-w-xl">
              <h2 className="text-4xl font-serif font-bold text-white mb-6">Experience the Zaytoon Synergy</h2>
              <p className="text-slate-300 mb-8">Subscribe to any <span className="text-gold-400 font-bold">Zaytoon Foods</span> monthly box and receive <span className="text-white font-bold">5% OFF</span> your next <span className="text-gold-400 font-bold">Travel Booking</span> or IT Compliance service.</p>
              <div className="flex gap-4">
                <button onClick={() => setPage(PageState.FOODS)} className="px-6 py-3 bg-white text-zaytoon-900 rounded-lg font-bold hover:bg-slate-100 transition-colors">Start Subscription</button>
              </div>
            </div>
            <div className="relative group">
               <div className="w-64 h-64 bg-gold-500 rounded-3xl rotate-6 group-hover:rotate-12 transition-transform duration-500"></div>
               <div className="absolute inset-0 w-64 h-64 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/20">
                  <Utensils className="w-16 h-16 text-white" />
                  <div className="absolute -bottom-4 -right-4 bg-gold-500 p-4 rounded-2xl shadow-xl">
                    <Plane className="w-8 h-8 text-white" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  const renderZaytech = () => (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
          <div className="lg:w-1/2">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-xs block mb-4">Zaytech Solutions</span>
            <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">Expert IT Compliance for the Modern Business.</h1>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">We specialize in Cyber Essentials certification and GDPR compliance. Our mission is to protect diaspora entrepreneurs from digital threats while ensuring professional reliability.</p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-blue-50 rounded-xl">
                <Lock className="w-6 h-6 text-blue-600 mb-2" />
                <h4 className="font-bold text-sm">Secure-First</h4>
              </div>
              <div className="p-4 bg-green-50 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-600 mb-2" />
                <h4 className="font-bold text-sm">GDPR Ready</h4>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" className="rounded-3xl shadow-2xl border-4 border-slate-50" alt="Cyber Security" />
          </div>
        </div>
        
        <SectionTitle subtitle="Pricing" title="Select Your Compliance Tier" />
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-8">
          {ZAYTECH_PACKAGES.map(pkg => <PackageCard key={pkg.id} pkg={pkg} type="IT" />)}
        </div>
      </div>
    </div>
  );

  const renderFoods = () => (
    <div className="pt-32 pb-24 bg-sand-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-zaytoon-900 mb-4">Farm-to-Table Halal.</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Ethically sourced, 100% halal certified meat and groceries delivered to your door.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {FOODS_PACKAGES.map(pkg => <PackageCard key={pkg.id} pkg={pkg} type="FOOD" />)}
        </div>

        <div className="mt-20 bg-white p-12 rounded-[3rem] shadow-xl text-center">
          <h3 className="text-2xl font-serif font-bold text-zaytoon-900 mb-6">Custom Event Catering?</h3>
          <p className="text-slate-600 mb-8">Planning a community gathering or a Nikah? Our festive packs are customizable.</p>
          <button className="px-10 py-4 bg-gold-500 text-white rounded-xl font-bold shadow-lg shadow-gold-500/20">Inquire About Bulk Orders</button>
        </div>
      </div>
    </div>
  );

  const renderTravels = () => (
    <div className="pt-32 pb-24 bg-white min-h-screen">
       <div className="container mx-auto px-6">
        <div className="relative h-[400px] rounded-[3rem] overflow-hidden mb-16 shadow-2xl">
          <img src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="Hajj/Umrah" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center px-6">
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">Spiritual & Leisure Journeys</h1>
              <p className="text-white/80 max-w-xl mx-auto">Licensed Umrah agents providing worry-free pilgrimage and holiday experiences for the whole family.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <SectionTitle subtitle="Our Specialty" title="Hajj & Umrah 2026" centered={false} />
            <div className="space-y-4">
              <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <CheckCircle className="w-6 h-6 text-zaytoon-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Direct Flight Connections</h4>
                  <p className="text-slate-500 text-sm">Optimized routes from UK major hubs (LHR, MAN, BHX).</p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <CheckCircle className="w-6 h-6 text-zaytoon-500 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Visa Processing Support</h4>
                  <p className="text-slate-500 text-sm">Full handling of KSA visa and travel documentation.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-sand-50 p-8 md:p-12 rounded-[2rem] border border-sand-100">
             <h3 className="text-2xl font-serif font-bold text-zaytoon-900 mb-6">Request a Custom Itinerary</h3>
             <form className="space-y-4">
                <input type="text" placeholder="Full Name" className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-zaytoon-500" />
                <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-zaytoon-500" />
                <select className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-zaytoon-500 bg-white">
                  <option>Umrah Packages</option>
                  <option>Hajj Inquiry</option>
                  <option>Leisure Holiday</option>
                  <option>Flight Booking Only</option>
                </select>
                <textarea placeholder="Tell us about your group and dates..." rows={4} className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-zaytoon-500"></textarea>
                <button className="w-full py-4 bg-zaytoon-500 text-white rounded-xl font-bold shadow-lg hover:bg-zaytoon-600 transition-colors">Submit Inquiry</button>
             </form>
          </div>
        </div>
       </div>
    </div>
  );

  const renderCorporate = () => (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl font-serif font-bold text-zaytoon-900 mb-8">Unified Digital Governance</h1>
          <p className="text-slate-600 text-lg leading-relaxed mb-12">Zaytoon Global Services is more than a holding company; we are a community-driven ecosystem. We leverage cross-company synergies to deliver value that a single business unit cannot match.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-6 border border-slate-100 rounded-2xl">
              <Users className="w-10 h-10 text-gold-500 mb-4" />
              <h4 className="font-bold mb-2">Franchising</h4>
              <p className="text-slate-500 text-sm">Expand with us. We offer licensing modules for Zaytoon Foods and Travels.</p>
            </div>
            <div className="p-6 border border-slate-100 rounded-2xl">
              <Globe className="w-10 h-10 text-zaytoon-500 mb-4" />
              <h4 className="font-bold mb-2">Ethics</h4>
              <p className="text-slate-500 text-sm">100% Shariah-compliant business practices and transparent governance.</p>
            </div>
            <div className="p-6 border border-slate-100 rounded-2xl">
              <Briefcase className="w-10 h-10 text-blue-500 mb-4" />
              <h4 className="font-bold mb-2">Investment</h4>
              <p className="text-slate-500 text-sm">Join our journey as we scale our logistics and tech platforms across the UK.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-gold-100 selection:text-gold-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-[80] transition-all bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div 
            onClick={() => setPage(PageState.HOME)}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-zaytoon-500 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-zaytoon-500/20">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold text-zaytoon-900 block leading-none">Zaytoon</span>
              <span className="text-[10px] tracking-[0.2em] font-bold text-gold-500 uppercase">Global Services</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-10">
            <button onClick={() => setPage(PageState.ZAYTECH)} className={`text-sm font-bold transition-colors ${page === PageState.ZAYTECH ? 'text-zaytoon-500' : 'text-slate-600 hover:text-zaytoon-500'}`}>IT Solutions</button>
            <button onClick={() => setPage(PageState.FOODS)} className={`text-sm font-bold transition-colors ${page === PageState.FOODS ? 'text-zaytoon-500' : 'text-slate-600 hover:text-zaytoon-500'}`}>Halal Food</button>
            <button onClick={() => setPage(PageState.TRAVELS)} className={`text-sm font-bold transition-colors ${page === PageState.TRAVELS ? 'text-zaytoon-500' : 'text-slate-600 hover:text-zaytoon-500'}`}>Travels</button>
            <button onClick={() => setPage(PageState.CORPORATE)} className={`text-sm font-bold transition-colors ${page === PageState.CORPORATE ? 'text-zaytoon-500' : 'text-slate-600 hover:text-zaytoon-500'}`}>Governance</button>
            <button className="bg-zaytoon-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-zaytoon-800 transition-all text-sm shadow-xl">Contact Us</button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-slate-900">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 p-6 space-y-4 animate-fade-in-up shadow-2xl">
            <button onClick={() => { setPage(PageState.ZAYTECH); setIsMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">IT Solutions</button>
            <button onClick={() => { setPage(PageState.FOODS); setIsMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Halal Food</button>
            <button onClick={() => { setPage(PageState.TRAVELS); setIsMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Travels</button>
            <button onClick={() => { setPage(PageState.CORPORATE); setIsMenuOpen(false); }} className="block w-full text-left font-bold text-slate-700">Governance</button>
            <button className="w-full bg-zaytoon-500 text-white py-4 rounded-xl font-bold">Get In Touch</button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {page === PageState.HOME && renderHome()}
        {page === PageState.ZAYTECH && renderZaytech()}
        {page === PageState.FOODS && renderFoods()}
        {page === PageState.TRAVELS && renderTravels()}
        {page === PageState.CORPORATE && renderCorporate()}
      </main>

      {/* Footer */}
      <footer className="bg-zaytoon-900 text-white pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-8 h-8 text-gold-500" />
                <span className="font-serif text-2xl font-bold">Zaytoon</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
                Professional, reliable, and ethical services for the global diaspora community.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors cursor-pointer"><ExternalLink className="w-4 h-4" /></div>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors cursor-pointer"><Info className="w-4 h-4" /></div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-gold-500 mb-6 uppercase tracking-widest text-xs">Solutions</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><button onClick={() => setPage(PageState.ZAYTECH)} className="hover:text-white transition-colors">IT & Compliance</button></li>
                <li><button onClick={() => setPage(PageState.FOODS)} className="hover:text-white transition-colors">Halal Food Logistics</button></li>
                <li><button onClick={() => setPage(PageState.TRAVELS)} className="hover:text-white transition-colors">Bespoke Travel</button></li>
                <li><button onClick={() => setPage(PageState.CORPORATE)} className="hover:text-white transition-colors">Corporate Strategy</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gold-500 mb-6 uppercase tracking-widest text-xs">Compliance</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Cyber Essentials</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> GDPR Certified</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Halal Food Authority</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> ATOL Protected (Travel)</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gold-500 mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
              <p className="text-slate-400 text-xs mb-4">Join 5,000+ members receiving seasonal diaspora updates.</p>
              <div className="flex gap-2">
                <input type="text" placeholder="Your Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 outline-none focus:border-gold-500" />
                <button className="bg-gold-500 text-white px-4 py-2 rounded-lg text-sm font-bold">Join</button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-xs">
            <p>&copy; {new Date().getFullYear()} Zaytoon Global Services Ltd. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Hub */}
      <AIChatbot />
    </div>
  );
};

export default App;