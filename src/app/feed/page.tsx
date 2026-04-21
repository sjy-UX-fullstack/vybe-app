"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, Clock, MapPin, CheckCircle, Navigation, Heart,
  X, Music, Mic, Sparkles, Shield, Lock, Star,
  Play, Pause, ChevronRight, Eye, Send, Bell
} from "lucide-react";

// ─── TRUST SCORE / SOCIAL AURA VISUAL ─────────────────
function SocialAura({ score, size = 48 }: { score: number; size?: number }) {
  const r = (size / 2) - 4;
  const circumference = 2 * Math.PI * r;
  const progress = (score / 100) * circumference;

  // Color based on score
  const getColor = (s: number) => {
    if (s >= 90) return { primary: "#BFFF00", glow: "rgba(191,255,0,0.3)", label: "Stellar" };
    if (s >= 70) return { primary: "#8B5CF6", glow: "rgba(139,92,246,0.3)", label: "High" };
    if (s >= 50) return { primary: "#FFD700", glow: "rgba(255,215,0,0.3)", label: "Rising" };
    return { primary: "#FF2D8A", glow: "rgba(255,45,138,0.3)", label: "Low" };
  };

  const colors = getColor(score);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full blur-md"
        style={{ backgroundColor: colors.glow, transform: "scale(1.2)" }}
      />

      <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full relative z-10">
        {/* Background ring */}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
        {/* Progress ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={colors.primary}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          className="-rotate-90"
          style={{ transformOrigin: "center" }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
        <span className="font-black text-white" style={{ fontSize: size * 0.3 }}>{score}</span>
      </div>
    </div>
  );
}

// ─── TRUST SCORE BREAKDOWN ────────────────────────────
function TrustScoreBreakdown({ score }: { score: number }) {
  const factors = [
    { label: "Events Attended", value: 12, max: 15, impact: "+24", color: "#BFFF00" },
    { label: "RSVP Reliability", value: 92, max: 100, impact: "+18", color: "#8B5CF6" },
    { label: "Response Rate", value: 85, max: 100, impact: "+15", color: "#FFD700" },
    { label: "Profile Completeness", value: 100, max: 100, impact: "+12", color: "#FF2D8A" },
    { label: "Community Standing", value: 95, max: 100, impact: "+10", color: "#00D4FF" },
  ];

  const penalties = [
    { label: "Flaked Events", count: 1, impact: "-5" },
    { label: "Expired Invites", count: 2, impact: "-3" },
  ];

  return (
    <div className="bg-white/[0.03] border border-white/[0.06] rounded-3xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <SocialAura score={score} size={48} />
          <div>
            <h3 className="text-white font-bold text-sm">Social Aura</h3>
            <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">
              {score >= 90 ? "Stellar ✨" : score >= 70 ? "High Vibe" : score >= 50 ? "Rising" : "Needs Work"}
            </span>
          </div>
        </div>
        <Sparkles className="w-5 h-5 text-electric-violet/40" />
      </div>

      {/* Positive Factors */}
      <div className="space-y-2.5">
        {factors.map((f, i) => (
          <div key={i} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-white/60 text-xs">{f.label}</span>
              <span className="text-xs font-bold" style={{ color: f.color }}>{f.impact}</span>
            </div>
            <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: f.color }}
                initial={{ width: 0 }}
                animate={{ width: `${(f.value / f.max) * 100}%` }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Penalties */}
      {penalties.length > 0 && (
        <div className="pt-3 border-t border-white/[0.04]">
          <span className="text-[10px] text-hyper-pink/60 uppercase tracking-widest font-bold">Penalties</span>
          <div className="space-y-1.5 mt-2">
            {penalties.map((p, i) => (
              <div key={i} className="flex justify-between items-center text-xs">
                <span className="text-white/40">{p.label} ({p.count}x)</span>
                <span className="text-hyper-pink font-bold">{p.impact}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}


// ─── COUNTDOWN TIMER COMPONENT ────────────────────────
function DropCountdown({ onDrop }: { onDrop: () => void }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isDropTime, setIsDropTime] = useState(false);

  useEffect(() => {
    const calcTimeLeft = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(20, 0, 0, 0);
      if (now >= target) {
        // If past 8 PM, show today's drop
        setIsDropTime(true);
        return { hours: 0, minutes: 0, seconds: 0 };
      }
      const diff = target.getTime() - now.getTime();
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      };
    };

    const time = calcTimeLeft();
    setTimeLeft(time);
    if (time.hours === 0 && time.minutes === 0 && time.seconds === 0) {
      setIsDropTime(true);
    }

    const interval = setInterval(() => {
      const t = calcTimeLeft();
      setTimeLeft(t);
      if (t.hours === 0 && t.minutes === 0 && t.seconds <= 0) {
        setIsDropTime(true);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  if (isDropTime) {
    return null; // Don't show countdown when drops are available
  }

  return (
    <motion.div
      className="w-full max-w-md mx-auto text-center py-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Lock icon with pulse */}
      <motion.div
        className="w-20 h-20 rounded-3xl bg-electric-violet/10 border border-electric-violet/20 flex items-center justify-center mx-auto mb-8"
        animate={{ boxShadow: ["0 0 20px rgba(139,92,246,0.05)", "0 0 40px rgba(139,92,246,0.2)", "0 0 20px rgba(139,92,246,0.05)"] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Lock className="w-9 h-9 text-electric-violet" />
      </motion.div>

      <h2 className="text-2xl font-black text-white mb-2">Your daily drop is brewing</h2>
      <p className="text-white/40 text-sm mb-10 max-w-xs mx-auto">5 handpicked profiles just for you, delivered every night at 8 PM</p>

      {/* Flip clock countdown */}
      <div className="flex gap-4 justify-center mb-10">
        {[
          { value: pad(timeLeft.hours), label: "HOURS" },
          { value: pad(timeLeft.minutes), label: "MINUTES" },
          { value: pad(timeLeft.seconds), label: "SECONDS" },
        ].map((unit, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="relative">
              <motion.div
                className="bg-obsidian-800 border border-white/[0.08] rounded-2xl w-20 h-24 flex items-center justify-center overflow-hidden relative"
                key={unit.value}
              >
                {/* Top half gradient */}
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/[0.02]" />
                {/* Divider line */}
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/[0.06]" />
                <motion.span
                  className="text-4xl font-black text-white font-mono"
                  key={unit.value}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {unit.value}
                </motion.span>
              </motion.div>
            </div>
            <span className="text-[9px] text-white/25 font-bold mt-2 tracking-widest">{unit.label}</span>
          </div>
        ))}
      </div>

      {/* Hints */}
      <div className="flex flex-col gap-2 items-center">
        <div className="flex items-center gap-2 text-white/30 text-xs">
          <Bell className="w-3 h-3" />
          <span>We&apos;ll notify you when it drops</span>
        </div>
      </div>
    </motion.div>
  );
}


// ─── PROFILE DROP CARD ────────────────────────────────
function DropProfileCard({ profile, index, onInvite }: {
  profile: typeof mockDropProfiles[0];
  index: number;
  onInvite: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.15, duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative rounded-[28px] overflow-hidden group">
        {/* Photo */}
        <div className="relative h-[380px]">
          <img src={profile.photo} alt={profile.name} className="w-full h-full object-cover" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
            <div className="bg-obsidian/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-white/60" />
              <span className="text-white/80 text-xs font-medium">{profile.distance}</span>
            </div>
            <SocialAura score={profile.trustScore} size={40} />
          </div>

          {/* Bottom gradient info */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent p-5 pt-20">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-black text-white">{profile.name}, {profile.age}</h3>
                <p className="text-white/50 text-sm mt-0.5">{profile.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick widgets */}
        <div className="bg-obsidian-800 p-4 space-y-3">
          {/* Spotify */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
            <div className="w-8 h-8 rounded-lg bg-cyber-lime/10 flex items-center justify-center">
              <Music className="w-4 h-4 text-cyber-lime" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-bold truncate">{profile.spotify.track}</p>
              <p className="text-white/30 text-[10px] truncate">{profile.spotify.artist}</p>
            </div>
            <span className="text-[9px] text-white/20 uppercase tracking-wider font-bold">On Repeat</span>
          </div>

          {/* Hot take */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
            <span className="text-[9px] text-hyper-pink uppercase tracking-widest font-bold">🔥 Hot Take</span>
            <p className="text-white/80 text-sm font-bold mt-1">&ldquo;{profile.hotTake}&rdquo;</p>
          </div>

          {/* CTA Row */}
          <div className="flex gap-3 pt-1">
            <motion.button
              className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.08] transition-all"
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5" />
            </motion.button>
            <motion.button
              className="flex-1 bg-cyber-lime text-obsidian font-black text-sm py-3 rounded-xl flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(191,255,0,0.2)] hover:shadow-[0_0_35px_rgba(191,255,0,0.3)] transition-all"
              whileTap={{ scale: 0.97 }}
              onClick={onInvite}
            >
              <Navigation className="w-4 h-4" /> Send Invite
            </motion.button>
            <motion.button
              className="w-12 h-12 rounded-xl bg-hyper-pink/10 border border-hyper-pink/20 flex items-center justify-center text-hyper-pink hover:bg-hyper-pink/20 transition-all"
              whileTap={{ scale: 0.9 }}
            >
              <Heart className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


// ─── MOCK DROP PROFILES ───────────────────────────────
const mockDropProfiles = [
  {
    id: "d1", name: "Priya", age: 25, bio: "Architect, poet, art gallery hoarder",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop",
    distance: "1.2 km", trustScore: 95,
    spotify: { track: "Midnight City", artist: "M83" },
    hotTake: "Poha is Indore's love language and I won't apologize.",
  },
  {
    id: "d2", name: "Kavya", age: 24, bio: "Stand-up comic in the making",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop",
    distance: "3.4 km", trustScore: 88,
    spotify: { track: "Levitating", artist: "Dua Lipa" },
    hotTake: "If your Spotify Wrapped isn't interesting, we won't work.",
  },
  {
    id: "d3", name: "Meera", age: 24, bio: "Yoga instructor & chai supremacist",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    distance: "0.8 km", trustScore: 91,
    spotify: { track: "Electric Feel", artist: "MGMT" },
    hotTake: "Morning people are just people who go to bed at 9.",
  },
  {
    id: "d4", name: "Isha", age: 25, bio: "Travel blogger manifesting Bali",
    photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=800&auto=format&fit=crop",
    distance: "2.1 km", trustScore: 93,
    spotify: { track: "Blinding Lights", artist: "The Weeknd" },
    hotTake: "Sarafa Bazaar at 11 PM > any fine dining.",
  },
  {
    id: "d5", name: "Ananya", age: 23, bio: "Film nerd, currently rewatching Before Sunrise",
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop",
    distance: "4.0 km", trustScore: 100,
    spotify: { track: "French Exit", artist: "TV Girl" },
    hotTake: "Letterboxd compatibility > zodiac compatibility.",
  },
];


// ─── MAIN FEED PAGE ───────────────────────────────────
export default function FeedPage() {
  const [dropsRevealed, setDropsRevealed] = useState(true); // Set true for demo; in prod, controlled by time
  const [viewedCount, setViewedCount] = useState(0);
  const [showTrustBreakdown, setShowTrustBreakdown] = useState(false);

  return (
    <main className="min-h-screen bg-obsidian">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-obsidian/80 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <span className="text-hyper-pink text-[9px] uppercase tracking-widest font-bold">Daily Drop</span>
            <h1 className="text-white text-xl font-black italic tracking-tighter">VYBE</h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Your Aura */}
            <motion.button
              onClick={() => setShowTrustBreakdown(!showTrustBreakdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]"
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles className="w-3.5 h-3.5 text-electric-violet" />
              <span className="text-white text-xs font-bold">98</span>
            </motion.button>
            {/* Drop counter */}
            {dropsRevealed && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyber-lime/10 border border-cyber-lime/20">
                <Zap className="w-3.5 h-3.5 text-cyber-lime" />
                <span className="text-cyber-lime text-xs font-bold">{5 - viewedCount} left</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6">
        {/* Trust Score Breakdown (toggle) */}
        <AnimatePresence>
          {showTrustBreakdown && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-6"
            >
              <TrustScoreBreakdown score={98} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Countdown OR Profiles */}
        {!dropsRevealed ? (
          <DropCountdown onDrop={() => setDropsRevealed(true)} />
        ) : (
          <>
            {/* Drop Header */}
            <motion.div
              className="text-center mb-8"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyber-lime/10 border border-cyber-lime/20 mb-4"
                animate={{ boxShadow: ["0 0 10px rgba(191,255,0,0)", "0 0 20px rgba(191,255,0,0.15)", "0 0 10px rgba(191,255,0,0)"] }}
                transition={{ duration: 2, repeat: 3 }}
              >
                <Zap className="w-4 h-4 text-cyber-lime" />
                <span className="text-cyber-lime text-sm font-bold">Tonight&apos;s Drop is Live</span>
              </motion.div>
              <p className="text-white/30 text-xs">5 profiles handpicked for you · resets tomorrow at 8 PM</p>
            </motion.div>

            {/* Profile Cards */}
            <div className="space-y-6">
              {mockDropProfiles.map((profile, i) => (
                <DropProfileCard
                  key={profile.id}
                  profile={profile}
                  index={i}
                  onInvite={() => setViewedCount(prev => Math.min(prev + 1, 5))}
                />
              ))}
            </div>

            {/* End of drop */}
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-white/20" />
              </div>
              <p className="text-white/30 text-sm font-medium">That&apos;s your drop for tonight</p>
              <p className="text-white/20 text-xs mt-1">New profiles arrive tomorrow at 8 PM</p>
            </motion.div>
          </>
        )}
      </div>
    </main>
  );
}
