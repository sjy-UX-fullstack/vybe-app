"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, QrCode, Sparkles, Navigation, Ticket } from "lucide-react";

export default function TicketPage() {
  const [timeLine, setTimeLine] = useState(0);

  // Animate a scanning line to make the QR feel "live" and prevent screenshots
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLine(prev => (prev >= 100 ? 0 : prev + 2));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-obsidian flex flex-col items-center p-6">
      <header className="w-full max-w-sm flex items-center justify-between mb-8">
        <h1 className="text-white text-xl font-black italic tracking-tighter">VYBE</h1>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
          <Ticket className="w-3.5 h-3.5 text-white/40" />
          <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Pass</span>
        </div>
      </header>

      <motion.div 
        className="w-full max-w-sm bg-obsidian-800 border border-white/[0.08] rounded-[32px] overflow-hidden relative"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {/* Holographic header effect */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-hyper-pink/20 via-electric-violet/20 to-cyber-lime/20 blur-xl opacity-50 pointer-events-none" />

        {/* Event Cover */}
        <div className="relative h-48 m-2 rounded-[24px] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800&auto=format&fit=crop" 
            alt="Neon Nights" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-800 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-cyber-lime text-[10px] font-bold uppercase tracking-widest mb-1 block">Tonight</span>
            <h2 className="text-2xl font-black text-white">Neon Nights Mixer</h2>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 pt-2 space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4 text-white/40" />
            </div>
            <div>
              <p className="text-white font-semibold">Friday, October 24</p>
              <p className="text-white/40 text-xs">9:00 PM onwards</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-white/40" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold">Piano Project</p>
              <p className="text-white/40 text-xs">Apollo Premier, Vijay Nagar</p>
            </div>
            <button className="w-8 h-8 rounded-full bg-cyber-lime/10 flex items-center justify-center">
              <Navigation className="w-3 h-3 text-cyber-lime" />
            </button>
          </div>
        </div>

        {/* Divider cutouts */}
        <div className="relative flex items-center px-6">
          <div className="absolute left-[-16px] w-8 h-8 rounded-full bg-obsidian border-r border-white/[0.08]" />
          <div className="w-full border-t-2 border-dashed border-white/[0.1]" />
          <div className="absolute right-[-16px] w-8 h-8 rounded-full bg-obsidian border-l border-white/[0.08]" />
        </div>

        {/* QR Code Section */}
        <div className="p-8 flex flex-col items-center">
          <div className="relative p-3 bg-white rounded-2xl mb-4">
            {/* The QR Code - using a placeholder image but structured for real QR */}
            <QrCode className="w-48 h-48 text-black" strokeWidth={1} />
            
            {/* Anti-screenshot scanner line */}
            <motion.div 
              className="absolute left-0 right-0 h-1 bg-electric-violet/50 shadow-[0_0_15px_rgba(139,92,246,0.8)]"
              style={{ top: `${timeLine}%` }}
            />
          </div>

          <p className="text-white/30 text-xs text-center max-w-[200px] mb-4">
            Present this code to the VYBE host at the venue entrance.
          </p>

          <div className="flex items-center gap-2 bg-cyber-lime/10 border border-cyber-lime/20 px-4 py-2 rounded-xl">
            <Sparkles className="w-4 h-4 text-cyber-lime" />
            <span className="text-cyber-lime text-xs font-bold">+5 Aura on check-in</span>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
