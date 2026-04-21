"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone, ArrowRight, CheckCircle, AtSign, ScanFace,
  Sparkles, Shield, Zap, Camera, Lock, Eye, EyeOff,
  ChevronLeft, Loader2, RefreshCcw, X
} from "lucide-react";

// ─── STEP INDICATOR ───────────────────────────────────
function StepIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  const labels = ["Phone", "Insta", "Liveness", "Review"];
  return (
    <div className="flex items-center gap-2 w-full max-w-xs mx-auto">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div key={i} className="flex items-center flex-1">
          <div className="flex flex-col items-center gap-1.5 flex-1">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500
              ${i < currentStep ? "bg-cyber-lime text-obsidian" : i === currentStep ? "bg-cyber-lime/20 text-cyber-lime border border-cyber-lime/40" : "bg-white/[0.04] text-white/20 border border-white/[0.06]"}
            `}>
              {i < currentStep ? <CheckCircle className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`text-[9px] uppercase tracking-wider font-bold ${i <= currentStep ? "text-white/60" : "text-white/20"}`}>
              {labels[i]}
            </span>
          </div>
          {i < totalSteps - 1 && (
            <div className="flex-1 h-px mx-1 mb-5">
              <div className={`h-full rounded-full transition-all duration-700 ${i < currentStep ? "bg-cyber-lime" : "bg-white/[0.06]"}`} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── STEP 1: OTP ──────────────────────────────────────
function StepOTP({ onNext }: { onNext: () => void }) {
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [timer, setTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (otpSent && timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [otpSent, timer]);

  const handlePhoneSubmit = () => {
    if (phone.length >= 10) {
      setOtpSent(true);
      setTimer(30);
      setTimeout(() => inputRefs.current[0]?.focus(), 200);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.every(d => d !== "") && newOtp.join("").length === 6) {
      setVerifying(true);
      setTimeout(() => {
        setVerifying(false);
        setVerified(true);
        setTimeout(onNext, 800);
      }, 1500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
    >
      <div className="w-16 h-16 rounded-2xl bg-cyber-lime/10 border border-cyber-lime/20 flex items-center justify-center mb-6">
        <Phone className="w-7 h-7 text-cyber-lime" />
      </div>

      <h2 className="text-3xl font-black text-white mb-2">What&apos;s your number?</h2>
      <p className="text-white/40 text-sm mb-8 max-w-xs">We&apos;ll send you a 6-digit code. No spam, ever. Indore numbers only.</p>

      <AnimatePresence mode="wait">
        {!otpSent ? (
          <motion.div key="phone" className="w-full max-w-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 text-sm font-mono">+91</span>
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="98765 43210"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-2xl pl-14 pr-4 py-4 text-lg text-white font-mono placeholder:text-white/20 focus:outline-none focus:border-cyber-lime/40 focus:bg-white/[0.06] transition-all tracking-wider"
                autoFocus
              />
            </div>
            <motion.button
              onClick={handlePhoneSubmit}
              disabled={phone.length < 10}
              className="w-full mt-4 bg-cyber-lime text-obsidian font-black text-base py-4 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(191,255,0,0.2)] hover:shadow-[0_0_40px_rgba(191,255,0,0.3)] transition-all"
              whileTap={{ scale: 0.97 }}
            >
              Send Code <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div key="otp" className="w-full max-w-sm" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-white/50 text-sm mb-4">Code sent to <span className="text-white font-semibold">+91 {phone}</span></p>

            {/* OTP Inputs */}
            <div className="flex gap-3 justify-center mb-4">
              {otp.map((digit, i) => (
                <motion.input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value.replace(/\D/g, ""))}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className={`
                    w-12 h-14 text-center text-xl font-black rounded-xl border transition-all focus:outline-none
                    ${digit ? "bg-cyber-lime/10 border-cyber-lime/40 text-cyber-lime" : "bg-white/[0.04] border-white/[0.08] text-white"}
                    ${verified ? "bg-cyber-lime/20 border-cyber-lime" : ""}
                  `}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                />
              ))}
            </div>

            {/* Status */}
            {verifying && (
              <motion.div className="flex items-center justify-center gap-2 text-white/50 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Loader2 className="w-4 h-4 animate-spin" /> Verifying...
              </motion.div>
            )}
            {verified && (
              <motion.div className="flex items-center justify-center gap-2 text-cyber-lime text-sm font-bold" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <CheckCircle className="w-5 h-5" /> Verified!
              </motion.div>
            )}

            {/* Resend */}
            {!verifying && !verified && (
              <div className="text-center mt-4">
                {timer > 0 ? (
                  <span className="text-white/30 text-xs">Resend in <span className="text-white/50 font-mono">{timer}s</span></span>
                ) : (
                  <button onClick={() => setTimer(30)} className="text-cyber-lime text-xs font-bold flex items-center gap-1 mx-auto">
                    <RefreshCcw className="w-3 h-3" /> Resend Code
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


// ─── STEP 2: INSTAGRAM SYNC ──────────────────────────
function StepInstagram({ onNext }: { onNext: () => void }) {
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(false);
  const [photos, setPhotos] = useState<number[]>([]);

  const handleSync = () => {
    setSyncing(true);
    // Simulate photo pull
    let loaded = 0;
    const interval = setInterval(() => {
      loaded++;
      setPhotos(prev => [...prev, loaded]);
      if (loaded >= 6) {
        clearInterval(interval);
        setSyncing(false);
        setSynced(true);
      }
    }, 400);
  };

  const placeholderPhotos = [
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  ];

  return (
    <motion.div className="flex flex-col items-center text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
      <div className="w-16 h-16 rounded-2xl bg-hyper-pink/10 border border-hyper-pink/20 flex items-center justify-center mb-6">
        <AtSign className="w-7 h-7 text-hyper-pink" />
      </div>

      <h2 className="text-3xl font-black text-white mb-2">Link your Insta</h2>
      <p className="text-white/40 text-sm mb-8 max-w-xs">We pull your best photos and verify you&apos;re a real human. No posting access, we promise.</p>

      {!synced ? (
        <>
          <motion.button
            onClick={handleSync}
            disabled={syncing}
            className="w-full max-w-sm bg-gradient-to-r from-hyper-pink to-electric-violet text-white font-black text-base py-4 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-60 shadow-[0_0_30px_rgba(255,45,138,0.2)] hover:shadow-[0_0_40px_rgba(255,45,138,0.3)] transition-all"
            whileTap={{ scale: 0.97 }}
          >
            {syncing ? <><Loader2 className="w-5 h-5 animate-spin" /> Pulling photos...</> : <><AtSign className="w-5 h-5" /> Connect Instagram</>}
          </motion.button>

          {/* Loading photo grid */}
          {photos.length > 0 && (
            <motion.div className="grid grid-cols-3 gap-2 mt-6 w-full max-w-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {photos.map((_, i) => (
                <motion.div
                  key={i}
                  className="aspect-square rounded-xl overflow-hidden"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <img src={placeholderPhotos[i]} alt="" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </motion.div>
          )}

          <button className="text-white/30 text-xs mt-6 hover:text-white/50 transition-colors">Skip for now →</button>
        </>
      ) : (
        <motion.div className="w-full max-w-sm" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          {/* Synced photos */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {placeholderPhotos.map((url, i) => (
              <motion.div
                key={i}
                className="aspect-square rounded-xl overflow-hidden ring-2 ring-cyber-lime/30"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <img src={url} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 text-cyber-lime text-sm font-bold mb-6">
            <CheckCircle className="w-5 h-5" /> 6 photos synced from @aarav.vibes
          </div>

          <motion.button
            onClick={onNext}
            className="w-full bg-cyber-lime text-obsidian font-black text-base py-4 rounded-2xl flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(191,255,0,0.2)]"
            whileTap={{ scale: 0.97 }}
          >
            Continue <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}


// ─── STEP 3: LIVENESS CHECK ──────────────────────────
function StepLiveness({ onNext }: { onNext: () => void }) {
  const [stage, setStage] = useState<"intro" | "scanning" | "done">("intro");
  const [scanProgress, setScanProgress] = useState(0);

  const startScan = () => {
    setStage("scanning");
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage("done");
          setTimeout(onNext, 1200);
          return 100;
        }
        return prev + 2;
      });
    }, 60);
  };

  return (
    <motion.div className="flex flex-col items-center text-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.div key="intro" className="flex flex-col items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="w-16 h-16 rounded-2xl bg-electric-violet/10 border border-electric-violet/20 flex items-center justify-center mb-6">
              <ScanFace className="w-7 h-7 text-electric-violet" />
            </div>

            <h2 className="text-3xl font-black text-white mb-2">Prove you&apos;re real</h2>
            <p className="text-white/40 text-sm mb-4 max-w-xs">Quick liveness check to keep VYBE catfish-free. Takes 5 seconds.</p>

            <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 mb-8 w-full max-w-sm">
              <div className="space-y-3">
                {["Position your face in the circle", "Follow the dot with your eyes", "Blink when prompted"].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-6 h-6 rounded-full bg-white/[0.04] flex items-center justify-center text-[10px] font-bold text-white/40">{i + 1}</div>
                    <span className="text-white/60">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <motion.button
              onClick={startScan}
              className="w-full max-w-sm bg-electric-violet text-white font-black text-base py-4 rounded-2xl flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(139,92,246,0.3)]"
              whileTap={{ scale: 0.97 }}
            >
              <Camera className="w-5 h-5" /> Start Scan
            </motion.button>
          </motion.div>
        )}

        {stage === "scanning" && (
          <motion.div key="scanning" className="flex flex-col items-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            {/* Face scan circle */}
            <div className="relative w-56 h-56 mb-8">
              {/* Outer ring with progress */}
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                <motion.circle
                  cx="100" cy="100" r="90"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 90}`}
                  strokeDashoffset={2 * Math.PI * 90 * (1 - scanProgress / 100)}
                  className="-rotate-90"
                  style={{ transformOrigin: "center" }}
                />
              </svg>

              {/* Face placeholder */}
              <div className="absolute inset-6 rounded-full bg-white/[0.03] border-2 border-dashed border-electric-violet/30 flex items-center justify-center overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop"
                  alt="Face"
                  className="w-full h-full object-cover rounded-full"
                />
                {/* Scanning overlay */}
                <motion.div
                  className="absolute inset-0 bg-electric-violet/10"
                  animate={{ opacity: [0, 0.3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
                {/* Scan line */}
                <motion.div
                  className="absolute left-0 right-0 h-0.5 bg-electric-violet shadow-[0_0_10px_rgba(139,92,246,0.8)]"
                  animate={{ top: ["10%", "90%", "10%"] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                />
              </div>
            </div>

            <p className="text-white/60 text-sm mb-2">Scanning your face...</p>
            <span className="text-electric-violet font-mono font-bold text-lg">{scanProgress}%</span>
          </motion.div>
        )}

        {stage === "done" && (
          <motion.div key="done" className="flex flex-col items-center" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <motion.div
              className="w-20 h-20 rounded-full bg-cyber-lime/15 flex items-center justify-center mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.5 }}
            >
              <CheckCircle className="w-10 h-10 text-cyber-lime" />
            </motion.div>
            <h2 className="text-2xl font-black text-white mb-2">You&apos;re verified!</h2>
            <p className="text-white/40 text-sm">Redirecting to the velvet rope...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}


// ─── STEP 4: VELVET ROPE WAITING ROOM ────────────────
function StepVelvetRope() {
  const [position, setPosition] = useState(47);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => Math.max(1, prev - Math.floor(Math.random() * 3)));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div className="flex flex-col items-center text-center min-h-[70vh] justify-center" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
      {/* Animated mesh gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%]"
          style={{
            background: "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(255,45,138,0.1) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(191,255,0,0.08) 0%, transparent 50%)",
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: "radial-gradient(ellipse at 60% 40%, rgba(191,255,0,0.08) 0%, transparent 40%), radial-gradient(ellipse at 30% 70%, rgba(139,92,246,0.12) 0%, transparent 40%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Icon */}
      <motion.div
        className="w-20 h-20 rounded-3xl bg-electric-violet/10 border border-electric-violet/20 flex items-center justify-center mb-8 relative"
        animate={{ boxShadow: ["0 0 20px rgba(139,92,246,0.1)", "0 0 40px rgba(139,92,246,0.3)", "0 0 20px rgba(139,92,246,0.1)"] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Shield className="w-9 h-9 text-electric-violet" />
        <motion.div
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-cyber-lime flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <CheckCircle className="w-3 h-3 text-obsidian" />
        </motion.div>
      </motion.div>

      <h2 className="text-3xl font-black text-white mb-3">You&apos;re in the queue</h2>
      <p className="text-white/40 text-sm max-w-sm mb-10 leading-relaxed">
        VYBE is an <span className="text-white/60 font-semibold">invite-only club</span>. Our committee reviews every profile to keep the community safe, real, and premium.
      </p>

      {/* Queue Position */}
      <motion.div
        className="bg-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 w-full max-w-sm mb-8"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
      >
        <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold block mb-2">Your Position</span>
        <div className="flex items-baseline justify-center gap-1">
          <motion.span
            className="text-6xl font-black text-white"
            key={position}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            #{position}
          </motion.span>
          <span className="text-white/30 text-lg font-medium">in line</span>
        </div>

        {/* Progress bar of people ahead */}
        <div className="mt-5">
          <div className="flex justify-between text-[10px] text-white/30 font-medium mb-1.5">
            <span>Almost there</span>
            <span>{position} ahead of you</span>
          </div>
          <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-electric-violet to-cyber-lime rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.max(10, 100 - position)}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </div>
      </motion.div>

      {/* What's next */}
      <div className="w-full max-w-sm space-y-3 mb-8">
        {[
          { icon: Sparkles, label: "Profile being reviewed by committee", status: "In progress", color: "#FFD700" },
          { icon: Shield, label: "Background verification", status: "Queued", color: "#8B5CF6" },
          { icon: Zap, label: "Match algorithm calibration", status: "Pending", color: "#BFFF00" },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
              <item.icon className="w-4 h-4" style={{ color: item.color }} />
            </div>
            <span className="text-white/60 text-sm flex-1">{item.label}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: item.color }}>{item.status}</span>
          </motion.div>
        ))}
      </div>

      <p className="text-white/20 text-xs max-w-xs">
        We&apos;ll send you a notification when you&apos;re approved. Most reviews take 24-48 hours.
      </p>
    </motion.div>
  );
}


// ─── MAIN ONBOARDING PAGE ─────────────────────────────
export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  return (
    <main className="min-h-screen bg-obsidian flex flex-col">
      {/* Header */}
      <header className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-cyber-lime flex items-center justify-center">
            <Zap className="w-4 h-4 text-obsidian" />
          </div>
          <h1 className="text-white font-black text-lg tracking-tighter italic">VYBE</h1>
        </div>
        {step < 4 && <StepIndicator currentStep={step} totalSteps={4} />}
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {step === 0 && <StepOTP key="otp" onNext={() => setStep(1)} />}
            {step === 1 && <StepInstagram key="insta" onNext={() => setStep(2)} />}
            {step === 2 && <StepLiveness key="liveness" onNext={() => setStep(3)} />}
            {step === 3 && <StepVelvetRope key="velvet" />}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
