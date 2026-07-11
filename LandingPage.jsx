import React from 'react';
import { ArrowRight, BarChart3, BrainCircuit, GitCommit, CheckCircle2, TrendingUp } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-emerald-500 selection:text-zinc-950">
      
      {/* HERO SECTION */}
      <header className="relative pt-24 pb-32 px-6 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-sm font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Stop Guessing Your ROI
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-tight">
            Map the Funnel. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-600">
              Predict the Profit.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            The Funnel Architect is the first visual pipeline builder that uses AI and real-time simulations to forecast your exact Cost Per Acquisition (CPA) and Return on Ad Spend (ROAS) before you spend a single dollar.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-lg font-bold rounded-xl transition-all shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2">
              Start Free Simulation <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-zinc-500 sm:hidden">No credit card required for 7 days.</p>
          </div>
        </div>
      </header>

      {/* PAIN POINTS SECTION */}
      <section className="py-24 bg-zinc-900/50 border-y border-zinc-800/50 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-16">
          <h2 className="text-3xl md:text-4xl font-bold">You're Flying Blind With Your Ad Spend.</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-left space-y-4">
              <div className="w-12 h-12 bg-red-500/10 text-red-400 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">The "Hope" Strategy</h3>
              <p className="text-zinc-400 leading-relaxed">Building landing pages and running ads without a mathematical baseline means you are just hoping for profit instead of engineering it.</p>
            </div>
            
            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-left space-y-4">
              <div className="w-12 h-12 bg-amber-500/10 text-amber-400 rounded-xl flex items-center justify-center mb-6">
                <GitCommit className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Messy Whiteboards</h3>
              <p className="text-zinc-400 leading-relaxed">Mapping funnels on standard drawing tools looks pretty, but those shapes don't tell you where your traffic bottlenecks will actually happen.</p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 text-left space-y-4">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Ignored Actuals</h3>
              <p className="text-zinc-400 leading-relaxed">Even when you do launch, there is no easy way to compare your live performance data directly against your original financial projections side-by-side.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES / BENEFITS SECTION */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto space-y-32">
          
          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg text-sm font-bold tracking-wide uppercase">
                Interactive Canvas
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Drag, Drop, and Discover Your Bottlenecks.</h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Visually map out your traffic sources, opt-in pages, and sales stages. Add alternative pathways to instantly compare strategies (e.g., Meta Forms vs. SEO).
              </p>
              <ul className="space-y-3 pt-4">
                {['Support for up to 10 consecutive stages', 'Toggle between organic and paid traffic bases', 'Custom conversion rate assumptions'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full bg-zinc-900 border border-zinc-800 rounded-2xl aspect-video shadow-2xl flex items-center justify-center text-zinc-700">
              [Application UI Image/GIF Placeholder]
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex px-3 py-1 bg-blue-500/10 text-blue-400 rounded-lg text-sm font-bold tracking-wide uppercase">
                Real-Time ROI Simulator
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Stress-Test Your Funnel Before Launching.</h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Adjust budgets, traffic volumes, and conversion rates on the fly. Watch as the simulator instantly calculates your Gross Revenue, Net Profit, and overall ROAS.
              </p>
              <ul className="space-y-3 pt-4">
                {['Dynamic CPC and CPA calculations', 'Pessimistic, Realistic, and Optimistic presets', 'Minimum viable conversion rate calculator'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full bg-zinc-900 border border-zinc-800 rounded-2xl aspect-video shadow-2xl flex items-center justify-center text-zinc-700">
              [Simulator Sliders Image Placeholder]
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex px-3 py-1 bg-amber-500/10 text-amber-400 rounded-lg text-sm font-bold tracking-wide uppercase">
                AI Optimization Panel
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Let AI Find the Most Profitable Path.</h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Stuck on where to optimize? Feed our AI your business profile and let it rank the top 5 most profitable marketing pathways based on historical performance.
              </p>
            </div>
            <div className="flex-1 w-full bg-zinc-900 border border-zinc-800 rounded-2xl aspect-video shadow-2xl flex items-center justify-center text-zinc-700">
              [AI Forecast Panel Image Placeholder]
            </div>
          </div>

        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-24 bg-zinc-900/50 border-t border-zinc-800/50 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Simple, Scalable Pricing</h2>
            <p className="text-zinc-400 text-lg">Stop wasting thousands on broken funnels. Invest in predictability.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Starter Plan */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 text-left flex flex-col">
              <h3 className="text-2xl font-bold mb-2">Starter</h3>
              <p className="text-zinc-400 mb-6">Perfect for solo founders mapping their first offer.</p>
              <div className="mb-8">
                <span className="text-4xl font-black">$39</span>
                <span className="text-zinc-500">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> 2 Pipeline Canvases</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Real-time ROI Simulator</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Performance Ledger</li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 transition-colors">
                Start 7-Day Trial
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-zinc-900 border-2 border-emerald-500 rounded-3xl p-8 text-left flex flex-col relative transform md:-translate-y-4 shadow-2xl shadow-emerald-500/10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-zinc-950 px-4 py-1 rounded-full text-sm font-bold">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <p className="text-zinc-400 mb-6">For agencies and media buyers managing multiple client funnels.</p>
              <div className="mb-8">
                <span className="text-4xl font-black">$97</span>
                <span className="text-zinc-500">/month</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> 10 Pipeline Canvases</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> AI Scenario Panel</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> 250,000 AI Tokens/mo</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-emerald-500" /> Snapshot Comparisons</li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-colors">
                Start 7-Day Trial
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-zinc-900 text-center text-zinc-600 text-sm">
        <p>© 2026 The Funnel Architect. All rights reserved.</p>
      </footer>
    </div>
  );
}
