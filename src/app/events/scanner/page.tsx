"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ScanLine, CheckCircle, XCircle, User, Sparkles, X, Flashlight } from "lucide-react";

export default function ScannerPage() {
  const [scanState, setScanState] = useState<"scanning" | "success" | "error">("scanning");
  const [flashlight, setFlashlight] = useState(false);

  // Simulate scanning a code after 3 seconds
  useEffect(() => {
    if (scanState === "scanning") {
      const timer = setTimeout(() => {
        setScanState("success");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [scanState]);

  const resetScanner = () => setScanState("scanning");

  return (
    <main className="fixed inset-0 bg-black flex flex-col">
      {/* Camera Viewfinder (Simulated) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop" 
          alt="Camera background" 
          className="w-full h-full object-cover blur-sm brightness-50"
        />
        {/* Overlay dimming */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div>
          <h1 className="text-white text-xl font-black tracking-tight">VYBE Host</h1>
          <p className="text-white/40 text-xs">Neon Nights Mixer</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setFlashlight(!flashlight)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${flashlight ? "bg-white text-black" : "bg-white/10 text-white backdrop-blur-md"}`}
          >
            <Flashlight className="w-4 h-4" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/10 text-white backdrop-blur-md flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scanner Target Area */}
      <div className="flex-1 relative z-10 flex items-center justify-center p-6">
        <AnimatePresence mode="wait">
          {scanState === "scanning" && (
            <motion.div 
              key="scanner"
              className="relative w-full max-w-[280px] aspect-square"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
            >
              {/* Corner markers */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-cyber-lime rounded-tl-3xl shadow-[0_0_15px_rgba(191,255,0,0.3)]" />
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-cyber-lime rounded-tr-3xl shadow-[0_0_15px_rgba(191,255,0,0.3)]" />
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-cyber-lime rounded-bl-3xl shadow-[0_0_15px_rgba(191,255,0,0.3)]" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-cyber-lime rounded-br-3xl shadow-[0_0_15px_rgba(191,255,0,0.3)]" />
              
              {/* Animated scan line */}
              <motion.div 
                className="absolute left-4 right-4 h-0.5 bg-cyber-lime shadow-[0_0_20px_rgba(191,255,0,1)]"
                animate={{ top: ["10%", "90%", "10%"] }}
                transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
              />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <ScanLine className="w-12 h-12 text-white/20" strokeWidth={1} />
              </div>
            </motion.div>
          )}

          {scanState === "success" && (
            <motion.div 
              key="success"
              className="bg-obsidian-800 border border-cyber-lime/30 rounded-3xl p-6 w-full max-w-sm text-center shadow-[0_0_50px_rgba(191,255,0,0.15)] relative overflow-hidden"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-cyber-lime" />
              
              <div className="w-16 h-16 rounded-2xl bg-cyber-lime/10 flex items-center justify-center mx-auto mb-4 border border-cyber-lime/20">
                <CheckCircle className="w-8 h-8 text-cyber-lime" />
              </div>
              
              <h2 className="text-2xl font-black text-white mb-1">Valid Pass</h2>
              <p className="text-cyber-lime text-sm font-bold mb-6">+5 Aura Granted</p>
              
              <div className="bg-white/[0.03] rounded-xl p-4 flex items-center gap-4 text-left border border-white/[0.04] mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop" 
                  alt="Aarav"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-bold">Aarav Verma</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Sparkles className="w-3 h-3 text-electric-violet" />
                    <span className="text-white/60 text-xs font-mono">Aura: 94 → <span className="text-cyber-lime font-bold">99</span></span>
                  </div>
                </div>
              </div>

              <motion.button 
                onClick={resetScanner}
                className="w-full bg-white/[0.06] text-white font-bold text-sm py-4 rounded-xl hover:bg-white/[0.1] transition-colors"
                whileTap={{ scale: 0.97 }}
              >
                Scan Next Guest
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Text */}
      <div className="relative z-10 p-8 text-center bg-gradient-to-t from-black via-black/80 to-transparent">
        {scanState === "scanning" && (
          <p className="text-white/50 text-sm animate-pulse">Align QR code within the frame</p>
        )}
      </div>
    </main>
  );
}
