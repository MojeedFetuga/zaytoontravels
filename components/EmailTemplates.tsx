import React from 'react';
import { EmailTemplate } from '../types';
import { Copy } from 'lucide-react';

const templates: EmailTemplate[] = [
  {
    stage: 'Email 1: Welcome (Immediate)',
    subject: "Welcome to Zaytoon Travels! Here is your 2026 Guide 🌍",
    body: "Hi [Name],\n\nWelcome to the Zaytoon family! We are thrilled to have you on board.\n\nAs promised, here is your copy of the Top 10 Must-Visit Destinations in 2026: [Link to PDF].\n\nAt Zaytoon, we believe travel changes lives. Over the next few days, I'll be sharing some of our best-kept travel secrets.\n\nHappy Travels,\nThe Zaytoon Team"
  },
  {
    stage: 'Email 2: Value (Day 2)',
    subject: "3 Travel Hacks to Save Money on Your Next Trip ✈️",
    body: "Hi [Name],\n\nDid you know that booking flights on a Tuesday isn't always the cheapest option anymore?\n\nHere are 3 tested hacks to save big:\n1. Use incognito mode.\n2. Be flexible with dates (+/- 3 days).\n3. Book local experiences in advance.\n\nCheck out our blog for more tips: [Link].\n\nWarmly,\nZaytoon Travels"
  },
  {
    stage: 'Email 3: Offer (Day 4)',
    subject: "EXCLUSIVE: 20% Off Your Dream Vacation 🏝️",
    body: "Hi [Name],\n\nBecause you downloaded our guide, you are eligible for an exclusive perk.\n\nFor the next 48 hours, get 20% off our 'Summer Escape' packages to Bali or Santorini.\n\nUse code: ZAYTOON20 at checkout.\n\n[Book Now Button]\n\nDon't miss out!\nZaytoon Travels"
  },
  {
    stage: 'Email 4: Engagement (Day 7)',
    subject: "Question: Beach or Mountains? 🏔️🏖️",
    body: "Hi [Name],\n\nWe love hearing from our community. Are you team Beach Relaxation or team Mountain Adventure?\n\nReply to this email and let us know! We might tailor our next offer just for you.\n\nAlso, follow us on Instagram @ZaytoonTravels for daily inspiration.\n\nBest,\nThe Zaytoon Team"
  },
  {
    stage: 'Email 5: Conversion (Day 10)',
    subject: "Last Chance: Your Adventure Awaits ⏳",
    body: "Hi [Name],\n\nJust a friendly reminder that our exclusive slots for the Summer Escape tour are filling up fast.\n\nIf you've been dreaming of a getaway, now is the time to make it happen.\n\nSchedule a free 15-minute consultation with our travel experts to plan your perfect trip.\n\n[Book Call Link]\n\nSee you in the clouds,\nZaytoon Travels"
  }
];

export const EmailTemplates: React.FC<{onBack: () => void}> = ({onBack}) => {
  return (
    <div className="bg-slate-50 min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Email Sequence Assets</h1>
          <button onClick={onBack} className="text-zaytoon-600 font-medium hover:underline">
            &larr; Back to Funnel
          </button>
        </div>
        
        <div className="space-y-6">
          {templates.map((template, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{template.stage}</span>
                  <h3 className="text-lg font-bold text-slate-800 mt-1">Subject: {template.subject}</h3>
                </div>
                <button 
                  onClick={() => navigator.clipboard.writeText(template.body)}
                  className="p-2 text-slate-400 hover:text-zaytoon-600 transition-colors"
                  title="Copy Body"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 font-mono text-sm text-slate-600 whitespace-pre-wrap">
                {template.body}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};