"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Square, Play, Sparkles, X, Send, Music, Check } from "lucide-react";

export default function VoiceNotePage() {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [state, setState] = useState<"idle" | "recording" | "review">("idle");
  const [waveforms, setWaveforms] = useState<number[]>(Array(40).fill(10));

  // Timer loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (state === "recording") {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
        // Simulate waveform generation
        setWaveforms(prev => {
          const newWave = [...prev.slice(1), 10 + Math.random() * 40];
          return newWave;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [state]);

  const handlePointerDown = () => {
    // Simulate haptic feedback if browser supports it
    if (typeof window !== "undefined" && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }
    setState("recording");
    setDuration(0);
    setWaveforms(Array(40).fill(10));
  };

  const handlePointerUp = () => {
    if (state === "recording") {
      if (typeof window !== "undefined" && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([30, 50, 30]);
      }
      setState("review");
    }
  };

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 10);
    const m = Math.floor(totalSeconds / 60);
    const s = Math.floor(totalSeconds % 60);
    const mills = ms % 10;
    return `${m}:${s.toString().padStart(2, '0')}.${mills}`;
  };

  return (
    <main className="min-h-screen bg-obsidian flex flex-col justify-center max-w-md mx-auto border-x border-white/[0.04]">
      
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        
        {/* Context Hint */}
        <motion.div 
          className="bg-white/[0.04] border border-white/[0.08] px-4 py-2 rounded-full flex items-center gap-2 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles className="w-4 h-4 text-electric-violet" />
          <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Adding to Bento Profile</span>
        </motion.div>

        {/* Title */}
        <h2 className="text-3xl font-black text-white mb-2">Record a VYBE</h2>
        <p className="text-white/40 text-sm mb-16 text-center max-w-[250px]">
          {state === "idle" ? "Hold the mic to record a voice note for your profile prompt." : 
           state === "recording" ? "Speak now..." : "Review your voice note before saving."}
        </p>

        {/* Dynamic Waveform Display */}
        <div className="h-24 w-full flex items-center justify-center gap-1 mb-16">
          <AnimatePresence>
            {waveforms.map((h, i) => (
              <motion.div
                key={i}
                className="w-1.5 rounded-full"
                style={{ 
                  height: state === "idle" ? 4 : h,
                  backgroundColor: state === "recording" ? "#BFFF00" : state === "review" ? "#8B5CF6" : "rgba(255,255,255,0.1)"
                }}
                layout
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Timer */}
        <div className="mb-16">
          <span className="text-4xl font-mono text-white tracking-widest opacity-80 font-light">
            {formatTime(duration)}
          </span>
        </div>

        {/* Controls Container */}
        <div className="h-32 flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            {state === "idle" || state === "recording" ? (
              <motion.button
                key="record_btn"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp} // safety
                className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all ${state === "recording" ? "bg-cyber-lime scale-110 shadow-[0_0_50px_rgba(191,255,0,0.4)]" : "bg-white/[0.04] border border-white/[0.08]"}`}
                whileTap={{ scale: 0.95 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                {state === "recording" ? (
                  <Mic className="w-10 h-10 text-obsidian animate-pulse" />
                ) : (
                  <Mic className="w-8 h-8 text-white/50" />
                )}
              </motion.button>
            ) : (
              <motion.div 
                key="review_controls"
                className="flex items-center gap-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <motion.button 
                  onClick={() => setState("idle")}
                  className="w-14 h-14 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.08]"
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-5 h-5 text-white/50" />
                </motion.button>

                <motion.button 
                  className="w-20 h-20 rounded-full bg-electric-violet flex flex-col items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                  whileTap={{ scale: 0.95 }}
                >
                  <Play className="w-8 h-8 text-white ml-2" />
                </motion.button>

                <motion.button 
                  className="w-14 h-14 rounded-full bg-cyber-lime flex items-center justify-center shadow-[0_0_20px_rgba(191,255,0,0.2)]"
                  whileTap={{ scale: 0.9 }}
                >
                  <Check className="w-6 h-6 text-obsidian" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Small hint text */}
        {state === "idle" && (
          <motion.p 
            className="text-white/20 text-[10px] uppercase font-bold tracking-widest mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Hold to speak
          </motion.p>
        )}

      </div>
    </main>
  );
}
