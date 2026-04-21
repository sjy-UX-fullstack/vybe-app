import { TrendingUp, Users, ShieldCheck, Zap, Sparkles, Building2, MapPin, ArrowRight, BarChart3, LineChart } from "lucide-react";
import Link from "next/link";

export default function InvestorPitchPage() {
  return (
    <main className="min-h-screen bg-obsidian text-white overflow-y-auto">
      {/* Mesh Background */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] left-[10%] w-[40%] h-[40%] rounded-full bg-cyber-lime/20 blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-electric-violet/20 blur-[150px]" />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-hyper-pink/20 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 pb-32">
        {/* Header */}
        <header className="flex justify-between items-center mb-24">
          <Link href="/" className="text-3xl font-black italic tracking-tighter">VYBE</Link>
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
             <span className="w-2 h-2 rounded-full bg-cyber-lime animate-pulse" />
             <span className="text-xs font-bold uppercase tracking-widest text-white/70">Series Seed Deck</span>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="mb-32">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-6">
            The Offline <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet via-hyper-pink to-cyber-lime">
              Social Revolution.
            </span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl font-light mb-10 leading-relaxed">
            Dating apps are broken. Gen Z is experiencing extreme swipe fatigue. VYBE is an ultra-premium, invite-only Online-to-Offline (O2O) club that monetizes real-world human connection.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel rounded-3xl p-6 border-cyber-lime/30">
              <div className="text-4xl font-black text-cyber-lime mb-2">₹12Cr+</div>
              <div className="text-sm text-white/50 uppercase tracking-widest font-bold">Projected Y2 ARR</div>
            </div>
            <div className="glass-panel rounded-3xl p-6 border-electric-violet/30">
              <div className="text-4xl font-black text-electric-violet mb-2">50k</div>
              <div className="text-sm text-white/50 uppercase tracking-widest font-bold">Indore Y1 Target TAM</div>
            </div>
            <div className="glass-panel rounded-3xl p-6 border-hyper-pink/30">
              <div className="text-4xl font-black text-hyper-pink mb-2">80%</div>
              <div className="text-sm text-white/50 uppercase tracking-widest font-bold">Gross Margins</div>
            </div>
          </div>
        </section>

        {/* THE UNIQUE SELLING PROPOSITION (USP) */}
        <section className="mb-32">
          <h2 className="text-3xl font-black mb-12">Unfair Advantages (Our USPs)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-[32px] p-8">
              <ShieldCheck className="w-8 h-8 text-hyper-pink mb-6" />
              <h3 className="text-xl font-bold mb-3">1. The Velvet Rope (Exclusivity)</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Unlike Tinder or Bumble where anyone joins instantly, VYBE relies on a strict Waitlist queue, Social Aura (Trust Scores), and Liveness verification. Exclusivity drives viral FOMO.
              </p>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-[32px] p-8">
              <Zap className="w-8 h-8 text-cyber-lime mb-6" />
              <h3 className="text-xl font-bold mb-3">2. Artificial Scarcity (The 8 PM Drop)</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Infinite swiping destroys value. We give users exactly 5 highly-curated profiles at 8 PM daily. It creates a powerful daily return habit that drastically lowers Customer Acquisition Cost (CAC).
              </p>
            </div>
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-[32px] p-8 md:col-span-2">
              <Building2 className="w-8 h-8 text-electric-violet mb-6" />
              <h3 className="text-xl font-bold mb-3">3. The O2O Pipeline (Online-to-Offline)</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                We aren't just selling digital pixels. A match on VYBE requires an invitation to a real-world partnered venue (Cafes, Lounges, Neon Bowling). We provide holographic digital tickets and Bouncer Scanner Tech. We bridge the gap from screen to reality.
              </p>
            </div>
          </div>
        </section>

        {/* INDORE AS THE LAUNCHPAD */}
        <section className="mb-32">
          <div className="glass-panel bg-white/[0.02] rounded-[40px] p-10 md:p-16 relative overflow-hidden">
            <div className="absolute right-[-10%] top-[-20%] w-[300px] h-[300px] bg-hyper-pink/20 rounded-full blur-[100px] opacity-50" />
            
            <MapPin className="w-12 h-12 text-hyper-pink mb-6" />
            <h2 className="text-3xl font-black mb-6">Why Indore? (The Perfect Testbed)</h2>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="text-cyber-lime font-black text-xl">01</span>
                <div>
                  <h4 className="font-bold text-lg">Untapped Tier-1 Transition</h4>
                  <p className="text-white/50 text-sm">Indore is the cleanest city with a booming IT and student sector (IIM + IIT). Massive disposable income among Gen-Z without the saturation of Bangalore or Mumbai.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-cyber-lime font-black text-xl">02</span>
                <div>
                  <h4 className="font-bold text-lg">High Density Premium Venues</h4>
                  <p className="text-white/50 text-sm">Hubs like Phoenix Citadel, Super Corridor, and AB Road possess premium venues desperate for high-quality, verified foot traffic on weekdays, which we can supply via O2O matching.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-cyber-lime font-black text-xl">03</span>
                <div>
                  <h4 className="font-bold text-lg">Hyper-Local Virality</h4>
                  <p className="text-white/50 text-sm">Word of mouth in a tightly-knit student/tech ecosystem spreads 4x faster than sprawling metros. High network effect potential.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* BUSINESS MODEL / PRICING */}
        <section className="mb-32">
          <h2 className="text-3xl font-black mb-12">Dual Revenue Engine</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="glass-panel border-white/[0.08] p-8 rounded-3xl relative">
              <div className="absolute top-0 right-0 p-4">
                 <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full">B2C Subscription</span>
              </div>
              <h3 className="text-2xl font-black mb-2 flex items-center gap-2">VYBE <span className="p-1 px-3 bg-white text-black text-xs uppercase tracking-widest rounded-md rounded-tl-none">Black</span></h3>
              <p className="text-4xl font-black mb-6 mt-4">₹999<span className="text-lg text-white/40 font-normal">/mo</span></p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-sm text-white/70"><Sparkles className="w-4 h-4 text-cyber-lime"/> Skip the Velvet Rope waitlist</li>
                <li className="flex items-center gap-3 text-sm text-white/70"><Sparkles className="w-4 h-4 text-cyber-lime"/> +2 Extra drops at 8 PM</li>
                <li className="flex items-center gap-3 text-sm text-white/70"><Sparkles className="w-4 h-4 text-cyber-lime"/> Read receipts in chat</li>
                <li className="flex items-center gap-3 text-sm text-white/70"><Sparkles className="w-4 h-4 text-cyber-lime"/> Profile boost algorithm priority</li>
              </ul>
            </div>

            <div className="glass-panel border-white/[0.08] p-8 rounded-3xl relative">
              <div className="absolute top-0 right-0 p-4">
                 <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full">B2B O2O Commision</span>
              </div>
              <h3 className="text-2xl font-black mb-2 flex items-center gap-2">Venue <span className="p-1 px-3 bg-cyber-lime text-obsidian text-xs uppercase tracking-widest rounded-md rounded-tl-none">Partners</span></h3>
              <p className="text-4xl font-black mb-6 mt-4">15-20% <span className="text-lg text-white/40 font-normal">cut</span></p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-sm text-white/70"><LineChart className="w-4 h-4 text-electric-violet"/> Ticket sales commission</li>
                <li className="flex items-center gap-3 text-sm text-white/70"><LineChart className="w-4 h-4 text-electric-violet"/> Premium placement on Daily Drop</li>
                <li className="flex items-center gap-3 text-sm text-white/70"><LineChart className="w-4 h-4 text-electric-violet"/> Mid-week foot traffic guarantees</li>
                <li className="flex items-center gap-3 text-sm text-white/70"><LineChart className="w-4 h-4 text-electric-violet"/> Bouncer Scanner analytics data</li>
              </ul>
            </div>

          </div>
        </section>

        {/* DETAILED PROJECT REPORT Projections */}
        <section className="mb-32">
          <h2 className="text-3xl font-black mb-8">DPR & Financial Projections (3 Year Goal)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.05]">
                  <th className="py-4 px-2 text-white/40 font-bold uppercase tracking-widest text-[10px]">Metric</th>
                  <th className="py-4 px-2 text-white/40 font-bold uppercase tracking-widest text-[10px]">Year 1 (Indore Concept)</th>
                  <th className="py-4 px-2 text-white/40 font-bold uppercase tracking-widest text-[10px]">Year 2 (MP & Gujarat Scaling)</th>
                  <th className="py-4 px-2 text-white/40 font-bold uppercase tracking-widest text-[10px]">Year 3 (Pan-India Metro)</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-white/[0.05]">
                  <td className="py-4 px-2 font-bold">Active User Base</td>
                  <td className="py-4 px-2">50,000</td>
                  <td className="py-4 px-2">350,000</td>
                  <td className="py-4 px-2">1.5 Million</td>
                </tr>
                <tr className="border-b border-white/[0.05]">
                  <td className="py-4 px-2 font-bold">VYBE Black Subs (10% conv.)</td>
                  <td className="py-4 px-2">5,000</td>
                  <td className="py-4 px-2">35,000</td>
                  <td className="py-4 px-2">150,000</td>
                </tr>
                <tr className="border-b border-white/[0.05]">
                  <td className="py-4 px-2 font-bold text-cyber-lime">Total Sub Revenue</td>
                  <td className="py-4 px-2 text-cyber-lime">~ ₹6 Cr</td>
                  <td className="py-4 px-2 text-cyber-lime">~ ₹42 Cr</td>
                  <td className="py-4 px-2 text-cyber-lime">~ ₹180 Cr</td>
                </tr>
                <tr className="border-b border-white/[0.05]">
                  <td className="py-4 px-2 font-bold text-electric-violet">O2O Venue Revenue</td>
                  <td className="py-4 px-2 text-electric-violet">~ ₹2 Cr</td>
                  <td className="py-4 px-2 text-electric-violet">~ ₹14 Cr</td>
                  <td className="py-4 px-2 text-electric-violet">~ ₹65 Cr</td>
                </tr>
                <tr className="bg-white/[0.02]">
                  <td className="py-4 px-2 font-black text-white">Projected Valuation (10x Rev)</td>
                  <td className="py-4 px-2 font-black text-white">₹80 Cr ($10M)</td>
                  <td className="py-4 px-2 font-black text-white">₹560 Cr ($67M)</td>
                  <td className="py-4 px-2 font-black text-white">₹2,450 Cr ($300M)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* PROTOTYPE DEMO LINKS */}
        <section className="mb-32">
          <h2 className="text-3xl font-black mb-8">Live Prototype Tour</h2>
          <p className="text-white/50 mb-8 max-w-2xl">Use these links during the pitch to instantly jump into our high-fidelity modules.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-cyber-lime/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">1. The Hook</span>
                <span className="text-lg font-bold text-white group-hover:text-cyber-lime transition-colors">Premium Landing Page</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-cyber-lime group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/onboarding" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-hyper-pink/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">2. The Velvet Rope</span>
                <span className="text-lg font-bold text-white group-hover:text-hyper-pink transition-colors">Friction Onboarding & Waitlist</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-hyper-pink group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/admin" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-electric-violet/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">3. The Engine</span>
                <span className="text-lg font-bold text-white group-hover:text-electric-violet transition-colors">Admin Dashboard & Analytics</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-electric-violet group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/feed" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-cyber-lime/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">4. The Core Loop</span>
                <span className="text-lg font-bold text-white group-hover:text-cyber-lime transition-colors">8 PM Drop Scarcity Feed</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-cyber-lime group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/profile/edit" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-hyper-pink/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">5. The Secret Sauce</span>
                <span className="text-lg font-bold text-white group-hover:text-hyper-pink transition-colors">Bento Box Drag-n-Drop</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-hyper-pink group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/inbox" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-electric-violet/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">6. The Action Center</span>
                <span className="text-lg font-bold text-white group-hover:text-electric-violet transition-colors">Inbox, Invites & Messages</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-electric-violet group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/events/ticket" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-cyber-lime/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">7. The O2O Bridge</span>
                <span className="text-lg font-bold text-white group-hover:text-cyber-lime transition-colors">Holographic Offline Ticket Pass</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-cyber-lime group-hover:translate-x-1 transition-all" />
            </Link>

            <Link href="/events/scanner" className="group flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-5 rounded-2xl hover:border-hyper-pink/50 transition-colors">
              <div>
                <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">8. The Trust Engine</span>
                <span className="text-lg font-bold text-white group-hover:text-hyper-pink transition-colors">Partner Venue QR Scanner</span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-hyper-pink group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-white/[0.02] border border-white/[0.05] rounded-[40px] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-cyber-lime/10 to-transparent pointer-events-none" />
          <h2 className="text-4xl md:text-5xl font-black mb-6 relative z-10">Own the next era of <br/> Social Connection.</h2>
          <p className="text-white/50 mb-10 max-w-lg mx-auto relative z-10">
             We have built the entire high-fidelity app architecture. We've mapped the Indore venue landscape. Now we are raising an angel seed round to fuel user acquisition and deploy the backend.
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            <Link href="mailto:invest@vybe.com" className="bg-white text-obsidian px-8 py-4 rounded-xl font-black hover:scale-105 transition-transform">
              Request Full Deck
            </Link>
            <Link href="/onboarding" className="bg-white/[0.05] border border-white/[0.1] text-white px-8 py-4 rounded-xl font-bold hover:bg-white/[0.1] transition-colors">
              Try the App Demo
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}
