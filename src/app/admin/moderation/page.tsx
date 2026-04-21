"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, AlertTriangle, CheckCircle, XCircle, Clock,
  Eye, Ban, MessageCircle, User, Flag, ChevronRight,
  Search, Filter, MoreHorizontal, ExternalLink
} from "lucide-react";
import { mockReports, mockProfiles } from "@/lib/mock-data";
import type { Report, ReportReason, ReportStatus } from "@/lib/types";

const reasonLabels: Record<ReportReason, { label: string; color: string; icon: React.ElementType }> = {
  fake_profile: { label: "Fake Profile", color: "#FF8C00", icon: User },
  harassment: { label: "Harassment", color: "#FF2D8A", icon: AlertTriangle },
  inappropriate_content: { label: "Inappropriate", color: "#FF4444", icon: Flag },
  spam: { label: "Spam", color: "#FFD700", icon: MessageCircle },
  other: { label: "Other", color: "#8B5CF6", icon: MoreHorizontal },
};

const statusLabels: Record<ReportStatus, { label: string; color: string; bg: string }> = {
  pending: { label: "Pending Review", color: "text-amber-400", bg: "bg-amber-400/10" },
  reviewed: { label: "Reviewed", color: "text-electric-violet", bg: "bg-electric-violet/10" },
  action_taken: { label: "Action Taken", color: "text-cyber-lime", bg: "bg-cyber-lime/10" },
  dismissed: { label: "Dismissed", color: "text-white/40", bg: "bg-white/5" },
};

function ReportDetailPanel({ report, onClose, onAction }: { report: Report; onClose: () => void; onAction: (action: string) => void }) {
  const reportedUser = mockProfiles.find(p => p.id === report.reportedUserId);
  const reporter = mockProfiles.find(p => p.id === report.reporterId);
  const reason = reasonLabels[report.reason];
  const ReasonIcon = reason.icon;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-obsidian-800 border border-white/[0.08] rounded-3xl w-full max-w-lg overflow-hidden"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/[0.06]" style={{ backgroundColor: `${reason.color}15` }}>
                <ReasonIcon className="w-5 h-5" style={{ color: reason.color }} />
              </div>
              <div>
                <h2 className="text-white font-bold text-lg">{reason.label} Report</h2>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${statusLabels[report.status].bg} ${statusLabels[report.status].color}`}>
                  {statusLabels[report.status].label}
                </span>
              </div>
            </div>
            <button onClick={onClose} className="text-white/30 hover:text-white">
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          {/* Involved Parties */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.04]">
              <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-2 block">Reporter</span>
              {reporter && (
                <div className="flex items-center gap-3">
                  <img src={reporter.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-white text-sm font-semibold">{reporter.fullName}</p>
                    <p className="text-white/30 text-xs">@{reporter.username}</p>
                  </div>
                </div>
              )}
            </div>
            <div className="bg-hyper-pink/5 rounded-xl p-4 border border-hyper-pink/10">
              <span className="text-[10px] text-hyper-pink/60 uppercase tracking-widest font-bold mb-2 block">Reported</span>
              {reportedUser && (
                <div className="flex items-center gap-3">
                  <img src={reportedUser.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-white text-sm font-semibold">{reportedUser.fullName}</p>
                    <p className="text-white/30 text-xs">Trust: {reportedUser.trustScore}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="mb-6">
            <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-2 block">Report Details</span>
            <div className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.04]">
              <p className="text-white/70 text-sm leading-relaxed">{report.details}</p>
            </div>
            <p className="text-white/20 text-xs mt-2">
              Reported on {new Date(report.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>

          {/* Prior Reports Count */}
          {reportedUser && (
            <div className="mb-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                <AlertTriangle className="w-3.5 h-3.5" />
                {mockReports.filter(r => r.reportedUserId === report.reportedUserId).length} total reports against this user
              </div>
            </div>
          )}

          {/* Actions */}
          {report.status === "pending" && (
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => onAction("warn")}
                className="bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold text-sm py-3 rounded-xl flex flex-col items-center gap-1 hover:bg-amber-500/20 transition-all"
              >
                <AlertTriangle className="w-4 h-4" />
                <span className="text-[10px]">Warn User</span>
              </button>
              <button
                onClick={() => onAction("suspend")}
                className="bg-hyper-pink/10 text-hyper-pink border border-hyper-pink/20 font-bold text-sm py-3 rounded-xl flex flex-col items-center gap-1 hover:bg-hyper-pink/20 transition-all"
              >
                <Ban className="w-4 h-4" />
                <span className="text-[10px]">Suspend</span>
              </button>
              <button
                onClick={() => onAction("dismiss")}
                className="bg-white/[0.04] text-white/50 border border-white/[0.06] font-bold text-sm py-3 rounded-xl flex flex-col items-center gap-1 hover:bg-white/[0.08] transition-all"
              >
                <CheckCircle className="w-4 h-4" />
                <span className="text-[10px]">Dismiss</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ModerationPage() {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const pendingCount = mockReports.filter(r => r.status === "pending").length;
  const uniqueReported = new Set(mockReports.map(r => r.reportedUserId)).size;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <motion.h1 className="text-3xl font-black text-white tracking-tight" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          Moderation
        </motion.h1>
        <p className="text-white/40 text-sm mt-1">Review reports and maintain community safety</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: pendingCount, icon: Clock, color: "#FF8C00" },
          { label: "Total Reports", value: mockReports.length, icon: Flag, color: "#FF2D8A" },
          { label: "Unique Reported", value: uniqueReported, icon: User, color: "#8B5CF6" },
          { label: "Suspended", value: mockProfiles.filter(p => p.status === "suspended").length, icon: Ban, color: "#FF4444" },
        ].map((s, i) => (
          <motion.div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <s.icon className="w-4 h-4 mb-2" style={{ color: s.color }} />
            <p className="text-xl font-black text-white">{s.value}</p>
            <p className="text-white/40 text-xs">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Reports List */}
      <motion.div
        className="bg-white/[0.02] border border-white/[0.06] rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
      >
        <div className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.02] flex items-center justify-between">
          <h3 className="text-white font-bold text-sm">All Reports</h3>
          <span className="text-amber-400 text-xs font-bold bg-amber-400/10 px-2.5 py-1 rounded-full">
            {pendingCount} need review
          </span>
        </div>

        <div className="divide-y divide-white/[0.04]">
          {mockReports.map((report, i) => {
            const reason = reasonLabels[report.reason];
            const ReasonIcon = reason.icon;
            return (
              <motion.div
                key={report.id}
                className="flex items-center gap-4 px-5 py-4 hover:bg-white/[0.03] cursor-pointer transition-all group"
                onClick={() => setSelectedReport(report)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.05 }}
              >
                {/* Reason Icon */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/[0.06] shrink-0" style={{ backgroundColor: `${reason.color}10` }}>
                  <ReasonIcon className="w-5 h-5" style={{ color: reason.color }} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-white text-sm font-semibold">{report.reportedUserName}</p>
                    <span className="text-white/20">•</span>
                    <span className="text-xs font-medium" style={{ color: reason.color }}>{reason.label}</span>
                  </div>
                  <p className="text-white/40 text-xs truncate mt-0.5">{report.details}</p>
                </div>

                {/* Status */}
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${statusLabels[report.status].bg} ${statusLabels[report.status].color}`}>
                  {statusLabels[report.status].label}
                </span>

                {/* Time */}
                <span className="text-white/20 text-xs font-mono shrink-0">
                  {new Date(report.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </span>

                <ChevronRight className="w-4 h-4 text-white/15 group-hover:text-white/30 transition-colors shrink-0" />
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ─── Suspended Users Section ─── */}
      <motion.div
        className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
      >
        <h3 className="text-white font-bold text-sm mb-4">Suspended Users</h3>
        <div className="space-y-3">
          {mockProfiles.filter(p => p.status === "suspended").map((user) => (
            <div key={user.id} className="flex items-center gap-3 p-3 rounded-xl bg-hyper-pink/5 border border-hyper-pink/10">
              <img src={user.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">{user.fullName}</p>
                <p className="text-white/30 text-xs">Trust Score: {user.trustScore} • Flaked: {user.eventsFlaked}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-cyber-lime/10 text-cyber-lime text-xs font-bold border border-cyber-lime/20 hover:bg-cyber-lime/20 transition-all">
                  Reinstate
                </button>
                <button className="px-3 py-1.5 rounded-lg bg-hyper-pink/10 text-hyper-pink text-xs font-bold border border-hyper-pink/20 hover:bg-hyper-pink/20 transition-all">
                  Ban
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Report Detail Modal */}
      <AnimatePresence>
        {selectedReport && (
          <ReportDetailPanel
            report={selectedReport}
            onClose={() => setSelectedReport(null)}
            onAction={(action) => {
              console.log(`Action: ${action} on report ${selectedReport.id}`);
              setSelectedReport(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
