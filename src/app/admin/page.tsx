"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users, Calendar, Zap, TrendingUp, TrendingDown, ArrowUpRight,
  ArrowDownRight, Clock, CheckCircle, XCircle, Star, Activity,
  UserPlus, Send, Eye, Sparkles
} from "lucide-react";
import { mockDashboardStats, mockAnalytics, mockInvites, mockProfiles, mockEvents } from "@/lib/mock-data";

// ─── Mini Sparkline SVG ───────────────────────────────
function Sparkline({ data, color, height = 32 }: { data: number[]; color: string; height?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 100;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${height - ((v - min) / range) * (height - 4) - 2}`).join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${points} ${w},${height}`}
        fill={`url(#grad-${color.replace("#", "")})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Mini Bar Chart ───────────────────────────────────
function MiniBarChart({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div className="flex items-end gap-1.5 h-16 w-full">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <motion.div
            className="w-full rounded-t-md min-h-[4px]"
            style={{ backgroundColor: color }}
            initial={{ height: 0 }}
            animate={{ height: `${(d.value / max) * 48}px` }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
          />
          <span className="text-[8px] text-white/30 font-medium">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────
function StatCard({
  label, value, change, changeLabel, icon: Icon, color, sparkData, delay = 0
}: {
  label: string; value: string | number; change?: number; changeLabel?: string;
  icon: React.ElementType; color: string; sparkData?: number[]; delay?: number;
}) {
  const isPositive = (change ?? 0) >= 0;
  return (
    <motion.div
      className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full opacity-[0.06] group-hover:opacity-[0.1] transition-opacity" style={{ background: color }} />

      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/[0.06]" style={{ backgroundColor: `${color}15` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? "bg-cyber-lime/10 text-cyber-lime" : "bg-hyper-pink/10 text-hyper-pink"}`}>
            {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(change)}%
          </div>
        )}
      </div>

      <div>
        <h3 className="text-3xl font-black text-white tracking-tight">{value}</h3>
        <p className="text-white/40 text-xs font-medium mt-1">{label}</p>
        {changeLabel && <p className="text-white/25 text-[10px] mt-0.5">{changeLabel}</p>}
      </div>

      {sparkData && (
        <div className="mt-3 -mx-1">
          <Sparkline data={sparkData} color={color} />
        </div>
      )}
    </motion.div>
  );
}

// ─── MAIN DASHBOARD ──────────────────────────────────
export default function AdminDashboard() {
  const stats = mockDashboardStats;
  const analytics = mockAnalytics;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <motion.h1
          className="text-3xl font-black text-white tracking-tight"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          Dashboard
        </motion.h1>
        <motion.p
          className="text-white/40 text-sm mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Welcome back. Here&apos;s what&apos;s happening with VYBE Indore today.
        </motion.p>
      </div>

      {/* ─── KPI GRID ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value={stats.totalUsers}
          change={stats.userGrowthRate}
          changeLabel="vs last month"
          icon={Users}
          color="#BFFF00"
          sparkData={analytics.userGrowth.map(d => d.value)}
          delay={0}
        />
        <StatCard
          label="Active Today"
          value={stats.dailyActiveUsers}
          change={12.4}
          changeLabel="vs yesterday"
          icon={Activity}
          color="#8B5CF6"
          sparkData={analytics.dailyActiveUsers.map(d => d.value)}
          delay={0.05}
        />
        <StatCard
          label="Invites Sent"
          value={stats.totalInvites}
          change={stats.inviteGrowthRate}
          changeLabel="vs last month"
          icon={Send}
          color="#FF2D8A"
          sparkData={analytics.invitesPerDay.map(d => d.value)}
          delay={0.1}
        />
        <StatCard
          label="Avg Trust Score"
          value={stats.avgTrustScore}
          icon={Sparkles}
          color="#FFD700"
          delay={0.15}
        />
      </div>

      {/* ─── SECOND ROW STATS ─── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Waitlist", value: stats.waitlistCount, icon: Clock, color: "#FF8C00" },
          { label: "Approved", value: stats.approvedCount, icon: CheckCircle, color: "#BFFF00" },
          { label: "Upcoming Events", value: stats.upcomingEvents, icon: Calendar, color: "#8B5CF6" },
          { label: "Accept Rate", value: `${stats.inviteAcceptRate}%`, icon: Star, color: "#FF2D8A" },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4 hover:bg-white/[0.05] transition-all"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
          >
            <item.icon className="w-4 h-4 mb-2" style={{ color: item.color }} />
            <h4 className="text-xl font-black text-white">{item.value}</h4>
            <p className="text-white/40 text-xs mt-0.5">{item.label}</p>
          </motion.div>
        ))}
      </div>

      {/* ─── CHARTS ROW ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Peak Activity Hours */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-white font-bold text-sm">Peak Activity Hours</h3>
              <p className="text-white/30 text-xs mt-0.5">When users are most active</p>
            </div>
            <div className="text-[10px] text-hyper-pink font-bold bg-hyper-pink/10 px-2 py-1 rounded-full">
              🔥 8 PM Peak
            </div>
          </div>
          <MiniBarChart
            data={analytics.peakActivityHours.map(d => ({ label: d.hour, value: d.users }))}
            color="#FF2D8A"
          />
        </motion.div>

        {/* Trust Score Distribution */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-white font-bold text-sm">Trust Score Distribution</h3>
              <p className="text-white/30 text-xs mt-0.5">Social Aura across all users</p>
            </div>
            <Sparkles className="w-4 h-4 text-electric-violet" />
          </div>
          <MiniBarChart
            data={analytics.trustScoreDistribution.map(d => ({ label: d.range, value: d.count }))}
            color="#8B5CF6"
          />
        </motion.div>
      </div>

      {/* ─── BOTTOM SECTION ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent Invites */}
        <motion.div
          className="lg:col-span-2 bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-white font-bold text-sm">Recent Invites</h3>
            <span className="text-cyber-lime text-xs font-semibold cursor-pointer hover:underline">View all →</span>
          </div>
          <div className="space-y-3">
            {mockInvites.slice(0, 4).map((inv) => (
              <div key={inv.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-all">
                <img src={inv.senderAvatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    <span className="text-white/80">{inv.senderName}</span>
                    <span className="text-white/30 mx-1.5">→</span>
                    <span className="text-white/80">{inv.receiverName}</span>
                  </p>
                  <p className="text-white/30 text-xs truncate">{inv.eventTitle}</p>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                  inv.status === "accepted" ? "bg-cyber-lime/10 text-cyber-lime" :
                  inv.status === "pending" ? "bg-amber-500/10 text-amber-400" :
                  inv.status === "declined" ? "bg-hyper-pink/10 text-hyper-pink" :
                  "bg-white/5 text-white/30"
                }`}>
                  {inv.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Events */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-white font-bold text-sm">Top Events</h3>
            <Calendar className="w-4 h-4 text-white/20" />
          </div>
          <div className="space-y-3">
            {analytics.topEvents.slice(0, 5).map((ev, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-white/20 text-xs font-mono w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{ev.name}</p>
                  <p className="text-white/30 text-xs">{ev.attendees} attendees</p>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-cyber-lime fill-cyber-lime" />
                  <span className="text-white/60 text-xs font-bold">{ev.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ─── Waitlist Preview ─── */}
      <motion.div
        className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="text-white font-bold text-sm">Velvet Rope — Waitlist</h3>
            <p className="text-white/30 text-xs mt-0.5">Users awaiting club committee review</p>
          </div>
          <span className="text-amber-400 text-xs font-bold bg-amber-400/10 px-3 py-1 rounded-full">{stats.waitlistCount} pending</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {mockProfiles.filter(p => p.status === "waitlist").slice(0, 3).map((user) => (
            <div key={user.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              <img src={user.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold truncate">{user.fullName}</p>
                <p className="text-white/30 text-xs truncate">@{user.username}</p>
              </div>
              <div className="flex gap-1.5">
                <button className="w-7 h-7 rounded-lg bg-cyber-lime/15 border border-cyber-lime/20 flex items-center justify-center hover:bg-cyber-lime/25 transition-all">
                  <CheckCircle className="w-3.5 h-3.5 text-cyber-lime" />
                </button>
                <button className="w-7 h-7 rounded-lg bg-hyper-pink/15 border border-hyper-pink/20 flex items-center justify-center hover:bg-hyper-pink/25 transition-all">
                  <XCircle className="w-3.5 h-3.5 text-hyper-pink" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
