"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Zap, Clock, Users, Send, Eye, CheckCircle, XCircle,
  Settings, RefreshCcw, TrendingUp, ArrowUpRight, Sparkles,
  Play, Pause, BarChart3
} from "lucide-react";
import { mockDropStats, mockProfiles, mockDashboardStats } from "@/lib/mock-data";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calcTimeLeft = () => {
      const now = new Date();
      const target = new Date();
      target.setHours(20, 0, 0, 0); // 8 PM
      if (now >= target) target.setDate(target.getDate() + 1);
      const diff = target.getTime() - now.getTime();
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calcTimeLeft());
    const interval = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <div className="flex gap-3">
      {[
        { value: pad(timeLeft.hours), label: "HRS" },
        { value: pad(timeLeft.minutes), label: "MIN" },
        { value: pad(timeLeft.seconds), label: "SEC" },
      ].map((unit, i) => (
        <div key={i} className="flex flex-col items-center">
          <motion.div
            className="bg-obsidian-700 border border-white/[0.08] rounded-xl w-16 h-16 flex items-center justify-center"
            key={unit.value}
            initial={{ rotateX: -90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-2xl font-black text-white font-mono">{unit.value}</span>
          </motion.div>
          <span className="text-[9px] text-white/30 font-bold mt-1.5 tracking-widest">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function DropsPage() {
  const [dropEngine, setDropEngine] = useState(true);
  const stats = mockDashboardStats;
  const drops = mockDropStats;

  const latestDrop = drops[drops.length - 1];
  const avgViewRate = Math.round(drops.reduce((sum, d) => sum + d.viewRate, 0) / drops.length);
  const avgInviteRate = Math.round(drops.reduce((sum, d) => sum + d.inviteRate, 0) / drops.length);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 className="text-3xl font-black text-white tracking-tight" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            Daily Drops
          </motion.h1>
          <p className="text-white/40 text-sm mt-1">5 curated profiles delivered at 8:00 PM IST every night</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button
            className="bg-white/[0.04] border border-white/[0.06] text-white font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-white/[0.08] transition-all"
            whileTap={{ scale: 0.97 }}
          >
            <RefreshCcw className="w-4 h-4" /> Force Drop
          </motion.button>
          <motion.button
            className="bg-white/[0.04] border border-white/[0.06] text-white font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-white/[0.08] transition-all"
            whileTap={{ scale: 0.97 }}
          >
            <Settings className="w-4 h-4" /> Config
          </motion.button>
        </div>
      </div>

      {/* ─── COUNTDOWN + ENGINE STATUS ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Countdown */}
        <motion.div
          className="lg:col-span-2 bg-gradient-to-br from-electric-violet/10 via-obsidian-800 to-hyper-pink/10 border border-white/[0.08] rounded-2xl p-8 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-electric-violet/5 blur-3xl rounded-full" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-electric-violet" />
              <span className="text-[10px] font-bold text-electric-violet uppercase tracking-widest">Next Drop In</span>
            </div>
            <p className="text-white/40 text-sm mb-6">New profiles drop for {stats.approvedCount} active users</p>
            <CountdownTimer />
            <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/[0.06]">
              <div className="text-center">
                <p className="text-white font-bold text-lg">{stats.approvedCount}</p>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">Recipients</p>
              </div>
              <div className="w-px h-8 bg-white/[0.06]" />
              <div className="text-center">
                <p className="text-white font-bold text-lg">5</p>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">Per User</p>
              </div>
              <div className="w-px h-8 bg-white/[0.06]" />
              <div className="text-center">
                <p className="text-white font-bold text-lg">{stats.approvedCount * 5}</p>
                <p className="text-white/30 text-[10px] uppercase tracking-wider">Total Drops</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Engine Status */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        >
          <div>
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Engine Status</span>
            <div className="flex items-center gap-3 mt-3">
              <div className={`w-3 h-3 rounded-full ${dropEngine ? "bg-cyber-lime animate-pulse" : "bg-hyper-pink"}`} />
              <span className={`text-lg font-bold ${dropEngine ? "text-cyber-lime" : "text-hyper-pink"}`}>
                {dropEngine ? "Active" : "Paused"}
              </span>
            </div>
            <p className="text-white/30 text-xs mt-2">
              {dropEngine ? "Matching engine is running. Drops will fire at 8 PM IST." : "Engine is paused. No drops will be sent."}
            </p>
          </div>
          <button
            onClick={() => setDropEngine(!dropEngine)}
            className={`mt-4 w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
              dropEngine
                ? "bg-hyper-pink/15 text-hyper-pink border border-hyper-pink/20 hover:bg-hyper-pink/25"
                : "bg-cyber-lime text-obsidian hover:brightness-110"
            }`}
          >
            {dropEngine ? <><Pause className="w-4 h-4" /> Pause Engine</> : <><Play className="w-4 h-4" /> Start Engine</>}
          </button>
        </motion.div>
      </div>

      {/* ─── DROP METRICS ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Avg View Rate", value: `${avgViewRate}%`, icon: Eye, color: "#BFFF00", desc: "Profiles viewed" },
          { label: "Avg Invite Rate", value: `${avgInviteRate}%`, icon: Send, color: "#FF2D8A", desc: "Sent an invite" },
          { label: "Today's Drops", value: latestDrop.totalDrops, icon: Zap, color: "#8B5CF6", desc: "Profiles delivered" },
          { label: "Conversion", value: `${Math.round((avgInviteRate / avgViewRate) * 100)}%`, icon: TrendingUp, color: "#FFD700", desc: "View → Invite" },
        ].map((m, i) => (
          <motion.div
            key={i}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <m.icon className="w-4 h-4 mb-2" style={{ color: m.color }} />
            <p className="text-xl font-black text-white">{m.value}</p>
            <p className="text-white/40 text-xs">{m.label}</p>
            <p className="text-white/20 text-[10px] mt-0.5">{m.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* ─── MATCHING ALGORITHM CONFIG ─── */}
      <motion.div
        className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-white font-bold text-sm">Matching Algorithm Weights</h3>
            <p className="text-white/30 text-xs mt-0.5">Adjust how profiles are curated for each user</p>
          </div>
          <Sparkles className="w-4 h-4 text-cyber-lime/40" />
        </div>

        <div className="space-y-5">
          {[
            { label: "Trust Score Priority", value: 75, color: "#BFFF00", desc: "Higher aura users appear more often" },
            { label: "Location Proximity", value: 60, color: "#8B5CF6", desc: "Prefer users closer in Indore" },
            { label: "Interest Overlap", value: 85, color: "#FF2D8A", desc: "Match based on shared widgets/prompts" },
            { label: "Activity Recency", value: 70, color: "#FFD700", desc: "Prioritize recently active users" },
            { label: "Diversity Factor", value: 40, color: "#00D4FF", desc: "Mix in varied profiles to prevent echo chambers" },
          ].map((w, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-white text-sm font-medium">{w.label}</span>
                  <p className="text-white/25 text-[10px]">{w.desc}</p>
                </div>
                <span className="text-white font-bold text-sm font-mono" style={{ color: w.color }}>{w.value}%</span>
              </div>
              <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: w.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${w.value}%` }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ─── 7-DAY DROP HISTORY ─── */}
      <motion.div
        className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
      >
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="text-white font-bold text-sm">7-Day Drop History</h3>
            <p className="text-white/30 text-xs mt-0.5">Daily engagement breakdown</p>
          </div>
          <BarChart3 className="w-4 h-4 text-white/20" />
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[500px] space-y-2">
            {drops.map((d, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.02] transition-all"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.04 }}
              >
                <span className="text-white/40 text-xs font-mono w-14">{d.date}</span>
                <div className="flex-1 flex items-center gap-2">
                  {/* Stacked bar */}
                  <div className="flex-1 flex h-5 rounded-full overflow-hidden bg-white/[0.03]">
                    <motion.div className="bg-cyber-lime/70 h-full" initial={{ width: 0 }} animate={{ width: `${d.inviteRate}%` }} transition={{ delay: 0.4 + i * 0.04, duration: 0.6 }} />
                    <motion.div className="bg-white/10 h-full" initial={{ width: 0 }} animate={{ width: `${d.passRate}%` }} transition={{ delay: 0.45 + i * 0.04, duration: 0.6 }} />
                  </div>
                </div>
                <div className="flex gap-4 text-xs shrink-0">
                  <span className="text-cyber-lime font-semibold w-8 text-right">{d.inviteRate}%</span>
                  <span className="text-white/30 font-semibold w-8 text-right">{d.passRate}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="flex gap-4 mt-4 text-xs text-white/30">
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-cyber-lime/70" /> Invited</div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-white/10" /> Passed</div>
        </div>
      </motion.div>
    </div>
  );
}
