"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import {
  Play, Pause, Music, Mic, Flame, MapPin, CheckCircle, Navigation,
  Heart, ThumbsUp, ThumbsDown, Star, MessageCircle, Clock, Zap,
  Coffee, Moon, Sun, Sunset, X, ChevronRight, ChevronLeft,
  Quote, Users, Award, Eye, EyeOff, Sparkles, Flag, Shield
} from "lucide-react";

// ─── TYPES ─────────────────────────────────────
interface MoodEntry {
  day: string;
  emoji: string;
  mood: string;
  color: string;
}

interface FriendVouch {
  initials: string;
  color: string;
  text: string;
  relationship: string;
}

interface DateReceipt {
  event: string;
  venue: string;
  rating: number;
  attendees: number;
  date: string;
}

interface TruthLieItem {
  text: string;
  isLie: boolean;
}

// ─── VIBE RADAR CHART (SVG) ───────────────────
function VibeRadarChart({ data }: { data: { label: string; value: number }[] }) {
  const cx = 80, cy = 80, r = 60;
  const sides = data.length;
  const angleStep = (2 * Math.PI) / sides;

  const getPoint = (index: number, value: number) => {
    const angle = angleStep * index - Math.PI / 2;
    const dist = (value / 100) * r;
    return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
  };

  // Grid rings
  const rings = [0.25, 0.5, 0.75, 1];
  // Data polygon
  const dataPoints = data.map((d, i) => getPoint(i, d.value));
  const dataPath = dataPoints.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";

  return (
    <svg viewBox="0 0 160 160" className="w-full h-full">
      {/* Grid */}
      {rings.map((scale, ri) => {
        const pts = data.map((_, i) => getPoint(i, scale * 100));
        const path = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ") + " Z";
        return <path key={ri} d={path} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />;
      })}
      {/* Axis lines */}
      {data.map((_, i) => {
        const p = getPoint(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />;
      })}
      {/* Data fill */}
      <motion.path
        d={dataPath}
        fill="rgba(191,255,0,0.15)"
        stroke="#BFFF00"
        strokeWidth="1.5"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        style={{ transformOrigin: "center" }}
      />
      {/* Data points */}
      {dataPoints.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3"
          fill="#BFFF00"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4 + i * 0.1 }}
        />
      ))}
      {/* Labels */}
      {data.map((d, i) => {
        const p = getPoint(i, 120);
        return (
          <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.6)" fontSize="6.5" fontWeight="600">
            {d.label}
          </text>
        );
      })}
    </svg>
  );
}


// ─── TWO TRUTHS & A LIE WIDGET ────────────────
function TwoTruthsWidget({ items }: { items: TruthLieItem[] }) {
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setTimeout(() => setRevealed(true), 600);
  };

  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item, i) => {
        const isSelected = selected === i;
        const correct = revealed && item.isLie && isSelected;
        const wrong = revealed && !item.isLie && isSelected;
        const showLie = revealed && item.isLie;

        return (
          <motion.button
            key={i}
            onClick={() => handleSelect(i)}
            className={`
              relative text-left px-4 py-3 rounded-2xl border transition-all duration-300 text-sm font-medium
              ${!revealed && !isSelected ? "border-white/10 bg-white/5 text-white/80 hover:border-white/25 hover:bg-white/10" : ""}
              ${isSelected && !revealed ? "border-electric-violet bg-electric-violet/15 text-white ring-1 ring-electric-violet/40" : ""}
              ${correct ? "border-cyber-lime bg-cyber-lime/15 text-cyber-lime" : ""}
              ${wrong ? "border-hyper-pink bg-hyper-pink/15 text-hyper-pink" : ""}
              ${revealed && !isSelected && !showLie ? "border-white/5 bg-white/3 text-white/40" : ""}
              ${showLie && !isSelected ? "border-cyber-lime/40 bg-cyber-lime/10 text-cyber-lime/80" : ""}
            `}
            whileTap={!revealed ? { scale: 0.97 } : {}}
          >
            <span className="flex items-center gap-2">
              {revealed && showLie && <Flag className="w-3.5 h-3.5 shrink-0" />}
              {item.text}
            </span>
            {revealed && showLie && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[10px] uppercase tracking-wider text-cyber-lime/60 mt-1 block"
              >
                ← This was the lie
              </motion.span>
            )}
          </motion.button>
        );
      })}
      {revealed && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => { setRevealed(false); setSelected(null); }}
          className="text-xs text-white/40 hover:text-white/60 mt-1 text-center"
        >
          Play again
        </motion.button>
      )}
    </div>
  );
}


// ─── DATE RECEIPT CARD ─────────────────────────
function DateReceiptCard({ receipt }: { receipt: DateReceipt }) {
  return (
    <div className="bg-white/[0.04] rounded-2xl p-4 border border-white/[0.06] flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="text-white font-bold text-sm">{receipt.event}</h4>
          <p className="text-white/40 text-xs flex items-center gap-1 mt-0.5">
            <MapPin className="w-3 h-3" /> {receipt.venue}
          </p>
        </div>
        <span className="text-[10px] text-white/30 font-mono">{receipt.date}</span>
      </div>
      <div className="flex items-center justify-between mt-1">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map(s => (
            <Star
              key={s}
              className={`w-3.5 h-3.5 ${s <= receipt.rating ? "text-cyber-lime fill-cyber-lime" : "text-white/15"}`}
            />
          ))}
        </div>
        <span className="text-xs text-white/40 flex items-center gap-1">
          <Users className="w-3 h-3" /> {receipt.attendees} showed up
        </span>
      </div>
    </div>
  );
}


// ─── MAIN BENTO PROFILE ───────────────────────
export function BentoProfile() {
  const [isPlayingVoiceNote, setIsPlayingVoiceNote] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [showRedFlags, setShowRedFlags] = useState(true);

  // ─── Profile Data ───
  const profile = {
    name: "Aarav",
    age: 24,
    pronouns: "he/him",
    distance: "2km away • Old Palasia",
    trustScore: 98,
    verified: true,
    bio: "Coffee snob by day, neon bowler by night. Building a startup nobody asked for. Will 100% judge your oat milk brand.",
    looking: "someone who won't send 'wyd' at 2am",
    
    photos: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2662&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2662&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2662&auto=format&fit=crop",
    ],

    hotTake: { q: "My Indore Hot Take", a: "56 Dukan > Sarafa. Not sorry." },
    spotify: { track: "Diet Mountain Dew", artist: "Lana Del Rey", cover: "🎵" },

    // ─── NEW: Vibe Radar ───
    vibeRadar: [
      { label: "Humor", value: 92 },
      { label: "Adventure", value: 78 },
      { label: "Intellect", value: 85 },
      { label: "Chill", value: 60 },
      { label: "Romance", value: 72 },
      { label: "Ambition", value: 88 },
    ],

    // ─── NEW: Two Truths & a Lie ───
    twoTruths: [
      { text: "I've been skydiving 3 times", isLie: false },
      { text: "I once ate 47 momos in one sitting", isLie: true },
      { text: "I have a pet chameleon named Steve", isLie: false },
    ] as TruthLieItem[],

    // ─── NEW: Friend Vouches ───
    friendVouches: [
      { initials: "RK", color: "#FF2D8A", text: "Will hype you up more than your own mom. Genuinely the most reliable human I know.", relationship: "Childhood bestie" },
      { initials: "PS", color: "#8B5CF6", text: "10/10 road trip partner. Terrible at picking restaurants tho.", relationship: "College roommate" },
      { initials: "AJ", color: "#BFFF00", text: "Makes everyone feel included. Also he makes killer pasta.", relationship: "Work friend" },
    ] as FriendVouch[],

    // ─── NEW: Red Flags / Green Flags ───
    greenFlags: ["Always texts back within the hour", "Remembers small details", "Can sit in comfortable silence", "Splits the bill without drama"],
    redFlags: ["Chronically 10 min late (working on it)", "Will steal your fries"],

    // ─── NEW: Texting DNA ───
    textingDNA: {
      type: "The Paragraph Texter",
      icon: "📝",
      traits: ["Sends voice notes at 1am", "Uses '—' unironically", "Reaction emoji: 🫠"],
      replySpeed: "Fast (usually <10 min)",
    },

    // ─── NEW: My Week in Moods ───
    weekMoods: [
      { day: "Mon", emoji: "😤", mood: "Grind", color: "#FF2D8A" },
      { day: "Tue", emoji: "🧘", mood: "Chill", color: "#8B5CF6" },
      { day: "Wed", emoji: "🔥", mood: "Chaos", color: "#FF6B35" },
      { day: "Thu", emoji: "💡", mood: "Ideas", color: "#BFFF00" },
      { day: "Fri", emoji: "🎉", mood: "Party", color: "#FF2D8A" },
      { day: "Sat", emoji: "☀️", mood: "Explore", color: "#FFD700" },
      { day: "Sun", emoji: "😴", mood: "Recharge", color: "#8B5CF6" },
    ] as MoodEntry[],

    // ─── NEW: Date Receipts ───
    dateReceipts: [
      { event: "Neon Bowling Night", venue: "Phoenix Citadel", rating: 5, attendees: 4, date: "Mar 15" },
      { event: "Sunset Chai Crawl", venue: "Rajwada to Chhappan", rating: 4, attendees: 2, date: "Feb 28" },
    ] as DateReceipt[],

    // ─── NEW: Lifestyle Quick Facts ───
    lifestyle: {
      sleep: { label: "Night Owl", icon: "🦉", detail: "Peak creativity at 2am" },
      diet: { label: "Flexitarian", icon: "🥑", detail: "Will try anything once" },
      fitness: { label: "Gym + Basketball", icon: "🏀", detail: "5 days a week" },
      socialBattery: { label: "80% Extrovert", icon: "⚡", detail: "Recharges with solo walks" },
    },

    // ─── NEW: Conversation Starters ───
    conversationStarters: [
      "What's the most unhinged thing on your bucket list?",
      "Hot take: pineapple on pizza is elite",
      "If we could teleport anywhere rn, where?",
    ],
  };

  const [activeVouchIndex, setActiveVouchIndex] = useState(0);

  // ─── ANIMATION VARIANTS ───
  const stagger: any = {
    hidden: { opacity: 0 },
    show: { transition: { staggerChildren: 0.08 } },
  };
  const fadeUp: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.div
      className="w-full max-w-md mx-auto p-4 flex flex-col gap-4 pb-32"
      variants={stagger}
      initial="hidden"
      animate="show"
    >

      {/* ═══════════════════════════════════════════
          1. HERO PHOTO CAROUSEL + INFO
      ═══════════════════════════════════════════ */}
      <motion.div
        className="relative h-[480px] w-full rounded-[32px] overflow-hidden group shadow-2xl"
        variants={fadeUp}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activePhotoIndex}
            src={profile.photos[activePhotoIndex]}
            alt="Profile"
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>

        {/* Photo indicators */}
        <div className="absolute top-4 left-0 right-0 flex justify-center gap-1.5 z-20">
          {profile.photos.map((_, i) => (
            <button key={i} onClick={() => setActivePhotoIndex(i)} className={`h-1 rounded-full transition-all duration-300 ${i === activePhotoIndex ? "w-8 bg-white" : "w-4 bg-white/30"}`} />
          ))}
        </div>

        {/* Left/Right tap zones */}
        <button className="absolute left-0 top-0 w-1/3 h-full z-10" onClick={() => setActivePhotoIndex(Math.max(0, activePhotoIndex - 1))} />
        <button className="absolute right-0 top-0 w-1/3 h-full z-10" onClick={() => setActivePhotoIndex(Math.min(profile.photos.length - 1, activePhotoIndex + 1))} />

        {/* Hero Info Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent p-6 flex flex-col justify-end z-10 pointer-events-none">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-4xl font-black tracking-tight text-white">
              {profile.name}, {profile.age}
            </h1>
            {profile.verified && (
              <div className="bg-cyber-lime/20 border border-cyber-lime/40 rounded-full p-1">
                <Shield className="w-4 h-4 text-cyber-lime" />
              </div>
            )}
          </div>
          <span className="text-white/50 text-xs font-medium mb-2">{profile.pronouns}</span>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-white/70">
              <MapPin className="w-3.5 h-3.5" />
              <span className="text-sm font-medium">{profile.distance}</span>
            </div>
            {/* Social Aura / Trust Score */}
            <div className="flex items-center gap-1.5 bg-obsidian-800/80 backdrop-blur-md px-3 py-1 rounded-full border border-electric-violet/30 shadow-[0_0_20px_rgba(139,92,246,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-electric-violet" />
              <span className="text-xs font-bold text-white">{profile.trustScore} Aura</span>
            </div>
          </div>
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          2. BIO + LOOKING FOR
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <p className="text-white/90 text-[15px] leading-relaxed font-medium">{profile.bio}</p>
        <div className="mt-3 pt-3 border-t border-white/[0.06]">
          <span className="text-hyper-pink text-[10px] uppercase tracking-widest font-bold">Looking for</span>
          <p className="text-white/60 text-sm mt-1">{profile.looking}</p>
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          3. BENTO GRID — Row 1 (Voice + Spotify)
      ═══════════════════════════════════════════ */}
      <div className="grid grid-cols-2 gap-4">

        {/* Voice Note Widget */}
        <motion.div
          className="glass-panel rounded-3xl p-5 flex flex-col justify-between aspect-square cursor-pointer"
          variants={fadeUp}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsPlayingVoiceNote(!isPlayingVoiceNote)}
        >
          <div className="flex justify-between items-start">
            <div className="bg-hyper-pink/15 w-10 h-10 rounded-full flex items-center justify-center border border-hyper-pink/20">
              <Mic className="w-5 h-5 text-hyper-pink" />
            </div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Icebreaker</span>
          </div>

          <div>
            <p className="text-white/50 text-xs mb-3 font-medium">10s voice intro</p>
            <div className="flex items-center gap-3">
              <button className="bg-hyper-pink text-white w-11 h-11 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,45,138,0.35)] shrink-0">
                {isPlayingVoiceNote ? <Pause className="w-4 h-4" fill="currentColor" /> : <Play className="w-4 h-4 ml-0.5" fill="currentColor" />}
              </button>
              <div className="flex gap-[3px] h-8 items-end flex-1">
                {[3, 5, 2, 7, 4, 8, 3, 6, 2, 5, 7, 4, 2, 6, 3].map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-hyper-pink/60 rounded-full min-w-[2px]"
                    animate={{
                      height: isPlayingVoiceNote ? `${h * 4}px` : `${(h * 2)}px`,
                      opacity: isPlayingVoiceNote ? 1 : 0.4,
                    }}
                    transition={{
                      repeat: isPlayingVoiceNote ? Infinity : 0,
                      duration: 0.4 + Math.random() * 0.3,
                      ease: "easeInOut",
                      repeatType: "mirror",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Spotify Widget */}
        <motion.div
          className="glass-panel rounded-3xl p-5 flex flex-col justify-between aspect-square relative overflow-hidden"
          variants={fadeUp}
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-cyber-lime/8 blur-3xl rounded-full" />

          <div className="flex justify-between items-start relative z-10">
            <div className="bg-cyber-lime/15 w-10 h-10 rounded-full flex items-center justify-center border border-cyber-lime/20">
              <Music className="w-5 h-5 text-cyber-lime" />
            </div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-wider">On Repeat</span>
          </div>

          <div className="relative z-10">
            <h3 className="font-bold text-white text-base truncate">{profile.spotify.track}</h3>
            <p className="text-white/50 text-sm truncate">{profile.spotify.artist}</p>
            {/* Mini progress bar */}
            <div className="mt-2 h-0.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-cyber-lime/60 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "65%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      </div>


      {/* ═══════════════════════════════════════════
          4. HOT TAKE (Full Width)
      ═══════════════════════════════════════════ */}
      <motion.div
        className="glass-panel rounded-3xl p-6 relative overflow-hidden"
        variants={fadeUp}
      >
        <div className="absolute -top-6 -right-6 opacity-[0.08]">
          <Flame className="w-36 h-36 text-hyper-pink" />
        </div>
        <span className="text-[10px] font-bold text-hyper-pink uppercase tracking-widest mb-2 block">
          🔥 {profile.hotTake.q}
        </span>
        <h2 className="text-2xl font-black text-white leading-tight">
          &ldquo;{profile.hotTake.a}&rdquo;
        </h2>
      </motion.div>


      {/* ═══════════════════════════════════════════
          5. VIBE RADAR CHART (NEW — No app has this)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <div className="flex justify-between items-center mb-3">
          <div>
            <span className="text-[10px] font-bold text-cyber-lime uppercase tracking-widest">Vibe Radar</span>
            <p className="text-white/40 text-xs mt-0.5">Personality at a glance</p>
          </div>
          <Zap className="w-5 h-5 text-cyber-lime/50" />
        </div>
        <div className="w-full aspect-square max-w-[240px] mx-auto">
          <VibeRadarChart data={profile.vibeRadar} />
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          6. TWO TRUTHS & A LIE (NEW — Interactive game)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-[10px] font-bold text-electric-violet uppercase tracking-widest">Two Truths & a Lie</span>
            <p className="text-white/40 text-xs mt-0.5">Tap the one you think is the lie</p>
          </div>
          <Eye className="w-5 h-5 text-electric-violet/50" />
        </div>
        <TwoTruthsWidget items={profile.twoTruths} />
      </motion.div>


      {/* ═══════════════════════════════════════════
          7. FRIEND VOUCHES (NEW — Social proof from real friends)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-[10px] font-bold text-hyper-pink uppercase tracking-widest">Friend Vouches</span>
            <p className="text-white/40 text-xs mt-0.5">What the homies say</p>
          </div>
          <div className="flex items-center gap-1 text-white/30">
            <Users className="w-4 h-4" />
            <span className="text-xs font-bold">{profile.friendVouches.length}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeVouchIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white/[0.04] rounded-2xl p-4 border border-white/[0.06]"
          >
            <div className="flex items-start gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 border border-white/10"
                style={{ backgroundColor: `${profile.friendVouches[activeVouchIndex].color}20`, color: profile.friendVouches[activeVouchIndex].color }}
              >
                {profile.friendVouches[activeVouchIndex].initials}
              </div>
              <div className="flex-1">
                <p className="text-white/80 text-sm leading-relaxed italic">
                  &ldquo;{profile.friendVouches[activeVouchIndex].text}&rdquo;
                </p>
                <p className="text-white/30 text-xs mt-2 font-medium">
                  — {profile.friendVouches[activeVouchIndex].relationship}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Vouch navigation dots */}
        <div className="flex justify-center gap-2 mt-3">
          {profile.friendVouches.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveVouchIndex(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all ${i === activeVouchIndex ? "bg-hyper-pink w-4" : "bg-white/20"}`}
            />
          ))}
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          8. RED FLAGS / GREEN FLAGS (NEW — Self-aware honesty)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setShowRedFlags(false)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${!showRedFlags ? "bg-cyber-lime/20 text-cyber-lime border border-cyber-lime/30" : "text-white/40 border border-white/10"}`}
          >
            🟢 Green Flags
          </button>
          <button
            onClick={() => setShowRedFlags(true)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${showRedFlags ? "bg-hyper-pink/20 text-hyper-pink border border-hyper-pink/30" : "text-white/40 border border-white/10"}`}
          >
            🚩 Red Flags
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={showRedFlags ? "red" : "green"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col gap-2"
          >
            {(showRedFlags ? profile.redFlags : profile.greenFlags).map((flag, i) => (
              <div
                key={i}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium ${showRedFlags ? "bg-hyper-pink/8 text-hyper-pink/80 border border-hyper-pink/10" : "bg-cyber-lime/8 text-cyber-lime/80 border border-cyber-lime/10"}`}
              >
                <span className="text-base">{showRedFlags ? "🚩" : "✅"}</span>
                {flag}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>


      {/* ═══════════════════════════════════════════
          9. TEXTING DNA (NEW — Chat personality type)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-[10px] font-bold text-electric-violet uppercase tracking-widest">Texting DNA</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-2xl">{profile.textingDNA.icon}</span>
              <h3 className="text-white font-bold text-lg">{profile.textingDNA.type}</h3>
            </div>
          </div>
          <MessageCircle className="w-5 h-5 text-electric-violet/50" />
        </div>

        <div className="flex flex-col gap-2 mt-3">
          {profile.textingDNA.traits.map((trait, i) => (
            <div key={i} className="text-white/60 text-sm flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-electric-violet" />
              {trait}
            </div>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-white/30" />
          <span className="text-xs text-white/40">Reply speed: </span>
          <span className="text-xs text-cyber-lime font-semibold">{profile.textingDNA.replySpeed}</span>
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          10. MY WEEK IN MOODS (NEW — Mood calendar)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <span className="text-[10px] font-bold text-cyber-lime uppercase tracking-widest mb-4 block">My Week in Moods</span>
        <div className="grid grid-cols-7 gap-2">
          {profile.weekMoods.map((mood, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center gap-1.5"
              whileHover={{ scale: 1.1, y: -4 }}
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg border border-white/[0.06]"
                style={{ backgroundColor: `${mood.color}15` }}
              >
                {mood.emoji}
              </div>
              <span className="text-[9px] text-white/40 font-bold uppercase">{mood.day}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          11. LIFESTYLE QUICK FACTS (NEW)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-3 block">Lifestyle</span>
        <div className="grid grid-cols-2 gap-3">
          {Object.values(profile.lifestyle).map((item, i) => (
            <div key={i} className="bg-white/[0.04] rounded-2xl p-3 border border-white/[0.06]">
              <div className="text-xl mb-1">{item.icon}</div>
              <h4 className="text-white font-bold text-sm">{item.label}</h4>
              <p className="text-white/40 text-xs mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          12. DATE RECEIPTS (NEW — Hosted date history)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-[10px] font-bold text-cyber-lime uppercase tracking-widest">Date Receipts</span>
            <p className="text-white/40 text-xs mt-0.5">Past hangouts hosted by {profile.name}</p>
          </div>
          <Award className="w-5 h-5 text-cyber-lime/50" />
        </div>
        <div className="flex flex-col gap-3">
          {profile.dateReceipts.map((receipt, i) => (
            <DateReceiptCard key={i} receipt={receipt} />
          ))}
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          13. CONVERSATION STARTERS (NEW — Skip small talk)
      ═══════════════════════════════════════════ */}
      <motion.div className="glass-panel rounded-3xl p-5" variants={fadeUp}>
        <span className="text-[10px] font-bold text-electric-violet uppercase tracking-widest mb-3 block">💬 Ask me about...</span>
        <div className="flex flex-col gap-2">
          {profile.conversationStarters.map((q, i) => (
            <motion.button
              key={i}
              className="text-left px-4 py-3 rounded-2xl bg-electric-violet/8 border border-electric-violet/15 text-white/70 text-sm font-medium hover:bg-electric-violet/15 hover:text-white transition-all"
              whileTap={{ scale: 0.97 }}
            >
              {q}
            </motion.button>
          ))}
        </div>
      </motion.div>


      {/* ═══════════════════════════════════════════
          14. STICKY CTA — "Send an Invite"
      ═══════════════════════════════════════════ */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-obsidian via-obsidian/95 to-transparent z-50">
        <div className="max-w-md mx-auto flex gap-3">
          <motion.button
            className="w-14 h-14 rounded-2xl glass-panel flex items-center justify-center shrink-0"
            whileTap={{ scale: 0.9 }}
          >
            <X className="w-6 h-6 text-white/50" />
          </motion.button>
          <motion.button
            className="flex-1 bg-cyber-lime text-obsidian font-black text-base py-4 rounded-2xl flex items-center justify-center gap-2.5 shadow-[0_0_40px_rgba(191,255,0,0.25)]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            SEND AN INVITE
            <Navigation className="w-5 h-5" />
          </motion.button>
          <motion.button
            className="w-14 h-14 rounded-2xl bg-hyper-pink/15 border border-hyper-pink/25 flex items-center justify-center shrink-0"
            whileTap={{ scale: 0.9 }}
          >
            <Heart className="w-6 h-6 text-hyper-pink" />
          </motion.button>
        </div>
        <p className="text-center text-white/30 text-[10px] mt-2 font-medium uppercase tracking-widest max-w-md mx-auto">
          Attach an Indore event to meet up IRL
        </p>
      </div>

    </motion.div>
  );
}
