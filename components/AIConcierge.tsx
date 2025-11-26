import React, { useState } from 'react';
import { getTravelRecommendation } from '../services/geminiService';
import { Sparkles, MapPin, Send } from 'lucide-react';

export const AIConcierge: React.FC = () => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await getTravelRecommendation(input);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
         <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
         </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
          <Sparkles className="w-4 h-4" />
          <span>AI Powered Travel Assistant</span>
        </div>
        
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-zaytoon-900 mb-4">
          Not sure where to go next?
        </h2>
        <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
          Tell us what you're in the mood for (e.g., "Relaxing beach with good food" or "Mountain hiking adventure"), and our AI will suggest a perfect spot instantly.
        </p>

        <div className="max-w-xl mx-auto">
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="E.g., Historic cities in Europe..."
              className="flex-1 px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-zaytoon-500 outline-none"
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            />
            <button
              onClick={handleAsk}
              disabled={loading || !input}
              className="bg-zaytoon-600 hover:bg-zaytoon-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>

          {recommendation && (
            <div className="bg-zaytoon-50 border border-zaytoon-200 rounded-xl p-6 text-left animate-fade-in shadow-sm">
              <div className="flex items-start gap-3">
                <div className="bg-zaytoon-100 p-2 rounded-full text-zaytoon-600 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-zaytoon-900 mb-1">Our Recommendation</h4>
                  <p className="text-slate-700 leading-relaxed">{recommendation}</p>
                  <p className="text-xs text-slate-500 mt-3 italic">
                    Want a full itinerary for this destination? Grab our free guide above!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};