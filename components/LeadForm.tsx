import React, { useState } from 'react';
import { Lead } from '../types';
import { ArrowRight, CheckCircle, Lock } from 'lucide-react';

interface LeadFormProps {
  onSubmit: (lead: Lead) => void;
  isLoading?: boolean;
}

export const LeadForm: React.FC<LeadFormProps> = ({ onSubmit, isLoading = false }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [gdprConsent, setGdprConsent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (!gdprConsent) {
      setError('Please accept the privacy policy to continue.');
      return;
    }

    onSubmit({ name, email, gdprConsent });
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-zaytoon-100 max-w-md w-full mx-auto relative overflow-hidden">
      {/* Decorative top strip */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-zaytoon-400 to-zaytoon-600"></div>

      <div className="text-center mb-6">
        <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-700 text-xs font-bold tracking-wide uppercase mb-2">
          Free Download
        </span>
        <h3 className="text-2xl font-serif font-bold text-zaytoon-900">
          Get Your 2026 Travel Guide
        </h3>
        <p className="text-sm text-slate-500 mt-2">
          Unlock top 10 hidden gems and exclusive deals.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            First Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-zaytoon-500 focus:border-zaytoon-500 outline-none transition-all"
            placeholder="Jane Doe"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-zaytoon-500 focus:border-zaytoon-500 outline-none transition-all"
            placeholder="jane@example.com"
          />
        </div>

        <div className="flex items-start">
          <div className="flex items-center h-5">
            <input
              id="gdpr"
              type="checkbox"
              checked={gdprConsent}
              onChange={(e) => setGdprConsent(e.target.checked)}
              className="w-4 h-4 text-zaytoon-600 border-slate-300 rounded focus:ring-zaytoon-500"
            />
          </div>
          <div className="ml-3 text-xs">
            <label htmlFor="gdpr" className="font-medium text-slate-600">
              I agree to receive travel tips and offers. I can unsubscribe at any time.
            </label>
          </div>
        </div>

        {error && (
          <p className="text-red-500 text-xs italic">{error}</p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-zaytoon-600 hover:bg-zaytoon-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Processing...' : 'Send Me The Guide'}
          {!isLoading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mt-4">
          <Lock className="w-3 h-3" />
          <span>Your information is 100% secure.</span>
        </div>
      </form>
    </div>
  );
};