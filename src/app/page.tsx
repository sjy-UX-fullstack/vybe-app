import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Zap, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-obsidian text-white overflow-hidden relative">
      {/* Background Mesh Gradient */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyber-lime/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-electric-violet/10 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-hyper-pink/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-24 min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="flex items-center justify-between">
          <div className="text-3xl font-black italic tracking-tighter text-white">VYBE</div>
          <Link href="/onboarding" className="text-sm font-bold text-white/50 hover:text-white transition-colors">
            Member Login
          </Link>
        </nav>

        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center text-center mt-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-cyber-lime" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/80">Indore&apos;s Private Social Club</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
            Dating without <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-violet via-hyper-pink to-cyber-lime">
              the endless swipe
            </span>
          </h1>

          <p className="text-white/40 text-lg md:text-xl max-w-xl mx-auto mb-12">
            No endless scrolling. No ghosting. Just 5 premium profiles a day and real-world offline events to match your aura.
          </p>

          <Link href="/onboarding" className="group relative inline-flex items-center justify-center gap-2 bg-cyber-lime text-obsidian px-8 py-5 rounded-2xl font-black text-lg overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_rgba(191,255,0,0.2)] hover:shadow-[0_0_60px_rgba(191,255,0,0.4)]">
            <span className="relative z-10 flex items-center gap-2">
              Apply for Membership <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>

          <p className="text-white/30 text-xs mt-6 uppercase tracking-widest font-bold">
            Currently accepting waitlist applications
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-5xl mx-auto">
          <div className="bg-obsidian-800 border border-white/[0.04] rounded-[32px] p-8 text-left hover:border-cyber-lime/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-cyber-lime/10 flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-cyber-lime" />
            </div>
            <h3 className="text-xl font-black mb-3">Daily Drop Engine</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Unlock exactly 5 curated profiles every day at 8 PM. Quality over quantity. No more wasting hours swiping.
            </p>
          </div>

          <div className="bg-obsidian-800 border border-white/[0.04] rounded-[32px] p-8 text-left hover:border-electric-violet/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-electric-violet/10 flex items-center justify-center mb-6">
              <Users className="w-6 h-6 text-electric-violet" />
            </div>
            <h3 className="text-xl font-black mb-3">O2O Events</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Match online, meet offline. We partner with Indore&apos;s premium venues to host exclusive mixer events for verified members.
            </p>
          </div>

          <div className="bg-obsidian-800 border border-white/[0.04] rounded-[32px] p-8 text-left hover:border-hyper-pink/30 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-hyper-pink/10 flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-hyper-pink" />
            </div>
            <h3 className="text-xl font-black mb-3">Social Aura</h3>
            <p className="text-white/40 text-sm leading-relaxed">
              Fake profiles and flaking are penalized. Earning trust adds physical aura badges to your dynamic Bento Box profile.
            </p>
          </div>
        </div>

        {/* Sub-nav Links */}
        <div className="mt-32 pt-12 border-t border-white/[0.04] text-center flex flex-col md:flex-row items-center justify-center gap-8">
          <Link href="/admin" className="text-white/30 text-sm hover:text-white transition-colors">Admin Dashboard</Link>
          <Link href="/feed" className="text-white/30 text-sm hover:text-white transition-colors">Live Feed Demo</Link>
          <Link href="/inbox" className="text-white/30 text-sm hover:text-white transition-colors">Inbox & Chat</Link>
        </div>
      </div>
    </main>
  );
}
