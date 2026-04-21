"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, Users, Send, Calendar, BarChart3, PieChart,
  Clock, Sparkles, ArrowUpRight, Activity, Eye, Heart, Zap
} from "lucide-react";
import { mockAnalytics, mockDashboardStats, mockDropStats } from "@/lib/mock-data";

// ─── CHART COMPONENTS ─────────────────────────────────

function AreaChart({ data, color, height = 180, label }: { data: { date: string; value: number }[]; color: string; height?: number; label: string }) {
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;
  const w = 400;
  const padding = 40;
  const chartW = w - padding;

  const points = data.map((d, i) => ({
    x: padding + (i / (data.length - 1)) * chartW,
    y: height - 30 - ((d.value - min) / range) * (height - 60),
  }));

  const linePath = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - 30} L ${points[0].x} ${height - 30} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }}>
        <defs>
          <linearGradient id={`area-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = height - 30 - ratio * (height - 60);
          const val = Math.round(min + ratio * range);
          return (
            <g key={i}>
              <line x1={padding} y1={y} x2={w} y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <text x={padding - 8} y={y + 3} textAnchor="end" fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="monospace">{val}</text>
            </g>
          );
        })}

        {/* X labels */}
        {data.map((d, i) => (
          <text key={i} x={points[i].x} y={height - 10} textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="monospace">
            {d.date}
          </text>
        ))}

        {/* Area + Line */}
        <motion.path d={areaPath} fill={`url(#area-${color.replace("#", "")})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} />
        <motion.path d={linePath} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }} />

        {/* Data points */}
        {points.map((p, i) => (
          <motion.circle key={i} cx={p.x} cy={p.y} r="3.5" fill={color} stroke="#09090B" strokeWidth="2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 + i * 0.08 }} />
        ))}
      </svg>
    </div>
  );
}

function BarChartComponent({ data, color, height = 200 }: { data: { label: string; value: number }[]; color: string; height?: number }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div className="flex items-end gap-3 justify-between" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
          <span className="text-white/50 text-[10px] font-mono">{d.value}</span>
          <motion.div
            className="w-full rounded-lg min-h-[4px]"
            style={{ backgroundColor: color }}
            initial={{ height: 0 }}
            animate={{ height: `${(d.value / max) * (height - 40)}px` }}
            transition={{ delay: i * 0.06, duration: 0.6, ease: "easeOut" }}
          />
          <span className="text-[9px] text-white/30 font-medium text-center leading-tight">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ data, colors }: { data: { label: string; value: number; percentage: number }[]; colors: string[] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  let currentAngle = -90;

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32 shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {data.map((d, i) => {
            const angle = (d.value / total) * 360;
            const startAngle = currentAngle;
            currentAngle += angle;
            const largeArc = angle > 180 ? 1 : 0;
            const startRad = (startAngle * Math.PI) / 180;
            const endRad = ((startAngle + angle) * Math.PI) / 180;
            const x1 = 50 + 35 * Math.cos(startRad);
            const y1 = 50 + 35 * Math.sin(startRad);
            const x2 = 50 + 35 * Math.cos(endRad);
            const y2 = 50 + 35 * Math.sin(endRad);
            return (
              <motion.path
                key={i}
                d={`M 50 50 L ${x1} ${y1} A 35 35 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={colors[i]}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.15 }}
              />
            );
          })}
          <circle cx="50" cy="50" r="22" fill="#09090B" />
          <text x="50" y="48" textAnchor="middle" fill="white" fontSize="14" fontWeight="900">{total}</text>
          <text x="50" y="58" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="6">TOTAL</text>
        </svg>
      </div>
      <div className="flex flex-col gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors[i] }} />
            <span className="text-white/60 text-xs">{d.label}</span>
            <span className="text-white/30 text-xs font-mono ml-auto">{d.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeatmapRow({ data, color }: { data: { label: string; value: number }[]; color: string }) {
  const max = Math.max(...data.map(d => d.value));
  return (
    <div className="flex gap-2">
      {data.map((d, i) => {
        const intensity = d.value / max;
        return (
          <motion.div
            key={i}
            className="flex-1 flex flex-col items-center gap-1.5"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <div
              className="w-full aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold border border-white/[0.04]"
              style={{
                backgroundColor: `${color}${Math.round(intensity * 40).toString(16).padStart(2, "0")}`,
                color: intensity > 0.5 ? "white" : "rgba(255,255,255,0.4)"
              }}
            >
              {d.value}
            </div>
            <span className="text-[8px] text-white/25 font-medium">{d.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d">("30d");
  const analytics = mockAnalytics;
  const stats = mockDashboardStats;
  const drops = mockDropStats;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 className="text-3xl font-black text-white tracking-tight" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            Analytics & Insights
          </motion.h1>
          <p className="text-white/40 text-sm mt-1">Deep-dive into VYBE Indore performance metrics</p>
        </div>
        <div className="flex rounded-xl border border-white/[0.06] overflow-hidden self-start">
          {(["7d", "30d", "90d"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-xs font-semibold transition-all ${timeRange === range ? "bg-white/[0.08] text-white" : "text-white/40 hover:text-white/60"}`}
            >
              {range === "7d" ? "7 Days" : range === "30d" ? "30 Days" : "90 Days"}
            </button>
          ))}
        </div>
      </div>

      {/* Key Insights Banner */}
      <motion.div
        className="bg-gradient-to-r from-cyber-lime/10 via-electric-violet/10 to-hyper-pink/10 border border-white/[0.08] rounded-2xl p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-cyber-lime" />
          <span className="text-[10px] font-bold text-cyber-lime uppercase tracking-widest">Key Insights</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyber-lime/15 flex items-center justify-center shrink-0 mt-0.5">
              <Zap className="w-4 h-4 text-cyber-lime" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">8 PM is the magic hour</p>
              <p className="text-white/40 text-xs mt-0.5">178 users active during Daily Drop. Design notifications around this window.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-hyper-pink/15 flex items-center justify-center shrink-0 mt-0.5">
              <Heart className="w-4 h-4 text-hyper-pink" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Friday invites peak at 42</p>
              <p className="text-white/40 text-xs mt-0.5">Schedule more weekend events. Users are 2.3x more likely to RSVP on Fridays.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-electric-violet/15 flex items-center justify-center shrink-0 mt-0.5">
              <TrendingUp className="w-4 h-4 text-electric-violet" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">Trust Score &gt;80 = 3x matches</p>
              <p className="text-white/40 text-xs mt-0.5">Users with high aura scores receive 3x more invite acceptances. Gamify check-ins.</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── CHARTS GRID ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* User Growth */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        >
          <div className="flex justify-between items-center mb-2">
            <div>
              <h3 className="text-white font-bold text-sm">User Growth</h3>
              <p className="text-white/30 text-xs mt-0.5">Total member base over time</p>
            </div>
            <div className="flex items-center gap-1 text-cyber-lime text-xs font-bold">
              <ArrowUpRight className="w-3 h-3" /> {stats.userGrowthRate}%
            </div>
          </div>
          <AreaChart data={analytics.userGrowth} color="#BFFF00" label="Users" />
        </motion.div>

        {/* Invites Per Day */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-white font-bold text-sm">Invites Per Day</h3>
              <p className="text-white/30 text-xs mt-0.5">Weekly invite volume distribution</p>
            </div>
            <Send className="w-4 h-4 text-hyper-pink/40" />
          </div>
          <BarChartComponent
            data={analytics.invitesPerDay.map(d => ({ label: d.date, value: d.value }))}
            color="#FF2D8A"
            height={160}
          />
        </motion.div>

        {/* Gender Distribution */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-white font-bold text-sm">Gender Distribution</h3>
              <p className="text-white/30 text-xs mt-0.5">Club demographics breakdown</p>
            </div>
            <PieChart className="w-4 h-4 text-white/20" />
          </div>
          <DonutChart
            data={analytics.genderDistribution.map(d => ({ label: d.gender, value: d.count, percentage: d.percentage }))}
            colors={["#8B5CF6", "#FF2D8A", "#BFFF00"]}
          />
        </motion.div>

        {/* Age Distribution */}
        <motion.div
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-white font-bold text-sm">Age Distribution</h3>
              <p className="text-white/30 text-xs mt-0.5">Age brackets of club members</p>
            </div>
            <Users className="w-4 h-4 text-white/20" />
          </div>
          <BarChartComponent
            data={analytics.ageDistribution.map(d => ({ label: d.range, value: d.count }))}
            color="#8B5CF6"
            height={160}
          />
        </motion.div>
      </div>

      {/* ─── DAILY DROPS PERFORMANCE ─── */}
      <motion.div
        className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-white font-bold text-sm">Daily Drops Performance</h3>
            <p className="text-white/30 text-xs mt-0.5">How users interact with their 8 PM drops</p>
          </div>
          <Zap className="w-4 h-4 text-electric-violet/40" />
        </div>

        {/* Drop Stats Table */}
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Header */}
            <div className="grid grid-cols-5 gap-4 px-4 py-2 border-b border-white/[0.06]">
              {["Date", "Drops Sent", "View Rate", "Invite Rate", "Pass Rate"].map(h => (
                <span key={h} className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{h}</span>
              ))}
            </div>
            {/* Rows */}
            {drops.map((d, i) => (
              <motion.div
                key={i}
                className="grid grid-cols-5 gap-4 px-4 py-3 border-b border-white/[0.03] hover:bg-white/[0.02] transition-all"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 + i * 0.03 }}
              >
                <span className="text-white/60 text-sm font-mono">{d.date}</span>
                <span className="text-white text-sm font-semibold">{d.totalDrops}</span>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-cyber-lime rounded-full" style={{ width: `${d.viewRate}%` }} />
                  </div>
                  <span className="text-cyber-lime text-xs font-bold w-10 text-right">{d.viewRate}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-hyper-pink rounded-full" style={{ width: `${d.inviteRate}%` }} />
                  </div>
                  <span className="text-hyper-pink text-xs font-bold w-10 text-right">{d.inviteRate}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-white/20 rounded-full" style={{ width: `${d.passRate}%` }} />
                  </div>
                  <span className="text-white/40 text-xs font-bold w-10 text-right">{d.passRate}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ─── PEAK HOURS HEATMAP ─── */}
      <motion.div
        className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-white font-bold text-sm">Peak Activity Heatmap</h3>
            <p className="text-white/30 text-xs mt-0.5">User activity intensity by hour</p>
          </div>
          <Activity className="w-4 h-4 text-hyper-pink/40" />
        </div>
        <HeatmapRow
          data={analytics.peakActivityHours.map(d => ({ label: d.hour, value: d.users }))}
          color="#FF2D8A"
        />
      </motion.div>

      {/* ─── EVENT ATTENDANCE TREND ─── */}
      <motion.div
        className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
      >
        <div className="flex justify-between items-center mb-2">
          <div>
            <h3 className="text-white font-bold text-sm">Event Attendance Rate</h3>
            <p className="text-white/30 text-xs mt-0.5">% of RSVPs who actually showed up</p>
          </div>
          <Eye className="w-4 h-4 text-electric-violet/40" />
        </div>
        <AreaChart data={analytics.eventAttendance} color="#8B5CF6" label="Attendance %" />
      </motion.div>
    </div>
  );
}
