import React, { useState, useEffect } from 'react';
import { PageState, Lead } from './types';
import { LeadForm } from './components/LeadForm';
import { AIConcierge } from './components/AIConcierge';
import { EmailTemplates } from './components/EmailTemplates';
import { 
  CheckCircle2, 
  Map, 
  ShieldCheck, 
  Star, 
  Facebook, 
  Instagram, 
  Twitter, 
  Menu, 
  X,
  Plane,
  Download
} from 'lucide-react';

const App: React.FC = () => {
  const [pageState, setPageState] = useState<PageState>(PageState.LANDING);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [leadName, setLeadName] = useState('');

  // Handle scrolling when hash changes or state changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pageState]);

  const handleLeadSubmit = (lead: Lead) => {
    // Simulate API call to email marketing provider
    setTimeout(() => {
      setLeadName(lead.name);
      setPageState(PageState.THANK_YOU);
    }, 1000);
  };

  const TestimonialCard = ({ name, role, text, img }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-1 text-yellow-400 mb-3">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
      </div>
      <p className="text-slate-600 italic mb-4">"{text}"</p>
      <div className="flex items-center gap-3">
        <img src={img} alt={name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <h4 className="font-bold text-slate-900 text-sm">{name}</h4>
          <p className="text-slate-400 text-xs uppercase tracking-wide">{role}</p>
        </div>
      </div>
    </div>
  );

  const PackageCard = ({ title, price, img, tags }: any) => (
    <div className="group bg-white rounded-xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-xl transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-zaytoon-800">
          {price}
        </div>
      </div>
      <div className="p-5">
        <div className="flex gap-2 mb-3">
          {tags.map((tag: string, i: number) => (
            <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-zaytoon-600 bg-zaytoon-50 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-serif font-bold text-xl text-slate-900 mb-2">{title}</h3>
        <button className="text-zaytoon-600 text-sm font-semibold hover:text-zaytoon-800 flex items-center gap-1 mt-3">
          View Itinerary &rarr;
        </button>
      </div>
    </div>
  );

  // --- RENDER ADMIN ---
  if (pageState === PageState.ADMIN_EMAILS) {
    return <EmailTemplates onBack={() => setPageState(PageState.LANDING)} />;
  }

  // --- RENDER LANDING PAGE ---
  if (pageState === PageState.LANDING) {
    return (
      <div className="min-h-screen flex flex-col font-sans">
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
                <div className="w-8 h-8 bg-zaytoon-600 rounded-lg flex items-center justify-center text-white">
                  <Plane className="w-5 h-5" />
                </div>
                <span className="font-serif text-xl font-bold text-zaytoon-900">Zaytoon Travels</span>
              </div>
              
              <div className="hidden md:flex items-center gap-8">
                <a href="#features" className="text-slate-600 hover:text-zaytoon-600 text-sm font-medium transition-colors">Destinations</a>
                <a href="#reviews" className="text-slate-600 hover:text-zaytoon-600 text-sm font-medium transition-colors">Reviews</a>
                <a href="#ai-concierge" className="text-slate-600 hover:text-zaytoon-600 text-sm font-medium transition-colors">AI Planner</a>
                <button 
                  onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-zaytoon-600 hover:bg-zaytoon-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  Get Free Guide
                </button>
              </div>

              <div className="md:hidden">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-800">
                  {mobileMenuOpen ? <X /> : <Menu />}
                </button>
              </div>
            </div>
          </div>
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden bg-white border-b border-slate-100 p-4 space-y-4">
              <a href="#features" className="block text-slate-600" onClick={() => setMobileMenuOpen(false)}>Destinations</a>
              <a href="#reviews" className="block text-slate-600" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-zaytoon-600 text-white py-2 rounded-lg"
              >
                Get Free Guide
              </button>
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <header className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[85vh]">
          <div className="absolute top-0 w-full h-full bg-center bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')" }}>
            <span id="blackOverlay" className="w-full h-full absolute opacity-40 bg-black"></span>
          </div>
          <div className="container relative mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="w-full lg:w-6/12 text-left">
                <div className="text-white">
                  <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6 leading-tight">
                    Discover the World with <span className="text-zaytoon-200">Zaytoon</span>
                  </h1>
                  <p className="mt-4 text-lg md:text-xl text-slate-200 mb-8 max-w-lg leading-relaxed">
                    Exclusive travel deals, unforgettable experiences, and personalized tours designed for the modern explorer.
                  </p>
                  
                  <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-zaytoon-400" /> Curated Packages
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-zaytoon-400" /> 24/7 Support
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-zaytoon-400" /> Best Price Guarantee
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-5/12 lg:ml-auto" id="lead-form">
                <LeadForm onSubmit={handleLeadSubmit} />
              </div>
            </div>
          </div>
        </header>

        {/* AI Concierge Section */}
        <div id="ai-concierge">
          <AIConcierge />
        </div>

        {/* Features / Destinations */}
        <section id="features" className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-zaytoon-900">Trending Destinations</h2>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">From the beaches of Bali to the mountains of Switzerland, explore our most popular packages for 2026.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <PackageCard 
                title="Santorini Sunset Escape" 
                price="$1,299" 
                img="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                tags={['Couple', 'Relaxation']}
              />
              <PackageCard 
                title="Swiss Alps Adventure" 
                price="$2,450" 
                img="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                tags={['Hiking', 'Nature']}
              />
              <PackageCard 
                title="Kyoto Cultural Tour" 
                price="$1,899" 
                img="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                tags={['Culture', 'Food']}
              />
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section id="reviews" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-center text-zaytoon-900 mb-12">What Our Travelers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard 
                name="Sarah Jenkins" 
                role="Marketing Director" 
                text="Zaytoon Travels handled everything. The itinerary was perfect, and the hotel choices were exquisite. Highly recommend!" 
                img="https://randomuser.me/api/portraits/women/44.jpg" 
              />
              <TestimonialCard 
                name="Michael Okafor" 
                role="Entrepreneur" 
                text="The best family vacation we've ever had. Affordable yet luxurious. The 2026 guide really helped us decide where to go." 
                img="https://randomuser.me/api/portraits/men/32.jpg" 
              />
              <TestimonialCard 
                name="Elena Rodriguez" 
                role="Photographer" 
                text="I got amazing shots in Iceland thanks to their local guides. Professional service from start to finish." 
                img="https://randomuser.me/api/portraits/women/65.jpg" 
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-zaytoon-900 text-white pt-16 pb-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center">
                     <Plane className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-serif text-xl font-bold">Zaytoon</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Crafting unforgettable journeys for the modern traveler. Licensed and bonded.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Destinations</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">Africa</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Europe</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Asia</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">South America</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Connect</h4>
                <div className="flex gap-4 mb-4">
                  <Facebook className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
                  <Instagram className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
                  <Twitter className="w-5 h-5 text-slate-400 hover:text-white cursor-pointer" />
                </div>
                {/* Admin Link */}
                <button 
                  onClick={() => setPageState(PageState.ADMIN_EMAILS)}
                  className="text-xs text-zaytoon-700 hover:text-zaytoon-500 transition-colors"
                >
                  Admin: View Email Sequence
                </button>
              </div>
            </div>
            <div className="border-t border-white/10 pt-8 text-center text-xs text-slate-500">
              &copy; {new Date().getFullYear()} Zaytoon Travels and Tours. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // --- RENDER THANK YOU PAGE ---
  return (
    <div className="min-h-screen bg-sand-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-zaytoon-900 rounded-b-[30%] -z-10 scale-x-125"></div>
      
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-2xl w-full text-center relative animate-fade-in-up">
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 rounded-full p-4 shadow-lg">
          <CheckCircle2 className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-zaytoon-900 mt-6 mb-4">
          You're In, {leadName}!
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Welcome to the Zaytoon Travels family. Your <span className="font-bold text-zaytoon-700">2026 Travel Guide</span> is on its way to your inbox.
        </p>

        <div className="bg-sand-50 border-2 border-dashed border-zaytoon-200 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-16 w-12 bg-white border border-slate-200 shadow-sm flex items-center justify-center">
              <span className="text-[8px] text-slate-400">PDF</span>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-slate-800">Top 10 Must-Visit Destinations 2026</h3>
              <p className="text-sm text-slate-500">2.4 MB • PDF Document</p>
            </div>
          </div>
          <button className="bg-zaytoon-600 hover:bg-zaytoon-700 text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center gap-2 mx-auto transition-colors">
            <Download className="w-5 h-5" />
            Download Now
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-wide">
            While you wait, why not explore?
          </p>
          <button 
            onClick={() => setPageState(PageState.LANDING)}
            className="text-zaytoon-600 font-bold hover:text-zaytoon-800 underline underline-offset-4"
          >
            Return to Homepage & Explore Packages
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100">
           <p className="text-sm text-slate-500 mb-4">Curious about what's next? Check the emails we've prepared for you.</p>
           <button 
             onClick={() => setPageState(PageState.ADMIN_EMAILS)}
             className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 py-2 px-4 rounded transition-colors"
           >
             View Email Sequence (Admin Demo)
           </button>
        </div>
      </div>
    </div>
  );
};

export default App;