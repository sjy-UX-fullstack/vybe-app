"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Filter, ChevronDown, ChevronUp, MoreHorizontal,
  CheckCircle, XCircle, Clock, Shield, AtSign, Smartphone,
  ScanFace, Eye, Ban, UserCheck, Sparkles, ArrowUpDown,
  X, Mail, Phone, Calendar, TrendingUp
} from "lucide-react";
import { mockProfiles } from "@/lib/mock-data";
import type { Profile, UserStatus } from "@/lib/types";

const statusConfig: Record<UserStatus, { label: string; color: string; bg: string }> = {
  approved: { label: "Approved", color: "text-cyber-lime", bg: "bg-cyber-lime/10" },
  waitlist: { label: "Waitlist", color: "text-amber-400", bg: "bg-amber-400/10" },
  suspended: { label: "Suspended", color: "text-hyper-pink", bg: "bg-hyper-pink/10" },
};

function TrustBadge({ score }: { score: number }) {
  const color = score >= 80 ? "#BFFF00" : score >= 50 ? "#FFD700" : "#FF2D8A";
  return (
    <div className="flex items-center gap-1.5">
      <div className="relative w-8 h-8">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
            strokeDasharray={`${(score / 100) * 94.2} 94.2`}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">{score}</span>
      </div>
    </div>
  );
}

function UserDetailDrawer({ user, onClose }: { user: Profile; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: 400 }}
        animate={{ x: 0 }}
        exit={{ x: 400 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-md bg-obsidian-800 border-l border-white/[0.06] h-full overflow-auto"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-4">
              <img src={user.avatarUrl} alt="" className="w-16 h-16 rounded-2xl object-cover" />
              <div>
                <h2 className="text-white text-xl font-black">{user.fullName}</h2>
                <p className="text-white/40 text-sm">@{user.username}</p>
                <div className={`inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusConfig[user.status].bg} ${statusConfig[user.status].color}`}>
                  {statusConfig[user.status].label}
                </div>
              </div>
            </div>
            <button onClick={onClose} className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Bio */}
          <div className="bg-white/[0.03] rounded-xl p-4 mb-4 border border-white/[0.04]">
            <p className="text-white/70 text-sm">{user.bio}</p>
          </div>

          {/* Verification Status */}
          <div className="mb-6">
            <h3 className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Verification</h3>
            <div className="space-y-2">
              {[
                { label: "Phone OTP", done: user.phoneVerified, icon: Smartphone },
                { label: "Instagram Sync", done: user.instagramLinked, icon: AtSign, extra: user.instagramHandle },
                { label: "Liveness Check", done: user.livenessVerified, icon: ScanFace },
              ].map((step, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${step.done ? "bg-cyber-lime/10" : "bg-white/[0.04]"}`}>
                    <step.icon className={`w-4 h-4 ${step.done ? "text-cyber-lime" : "text-white/20"}`} />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${step.done ? "text-white" : "text-white/30"}`}>{step.label}</p>
                    {step.extra && <p className="text-white/30 text-xs">{step.extra}</p>}
                  </div>
                  {step.done ? <CheckCircle className="w-4 h-4 text-cyber-lime" /> : <Clock className="w-4 h-4 text-white/20" />}
                </div>
              ))}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="mb-6">
            <h3 className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Activity</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Trust Score", value: user.trustScore, icon: Sparkles },
                { label: "Match Rate", value: `${user.matchRate}%`, icon: TrendingUp },
                { label: "Events Attended", value: user.eventsAttended, icon: Calendar },
                { label: "Events Flaked", value: user.eventsFlaked, icon: XCircle },
                { label: "Invites Sent", value: user.totalInvitesSent, icon: Mail },
                { label: "Invites Received", value: user.totalInvitesReceived, icon: Phone },
              ].map((stat, i) => (
                <div key={i} className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                  <stat.icon className="w-3.5 h-3.5 text-white/25 mb-1" />
                  <p className="text-white font-bold text-lg">{stat.value}</p>
                  <p className="text-white/30 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="mb-6">
            <h3 className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-3">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]">
                <Mail className="w-4 h-4 text-white/25" />
                <span className="text-white/60 text-sm">{user.email}</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02]">
                <Phone className="w-4 h-4 text-white/25" />
                <span className="text-white/60 text-sm">{user.phone}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {user.status === "waitlist" && (
              <button className="flex-1 bg-cyber-lime text-obsidian font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                <UserCheck className="w-4 h-4" /> Approve
              </button>
            )}
            {user.status === "approved" && (
              <button className="flex-1 bg-hyper-pink/15 text-hyper-pink font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 border border-hyper-pink/20 hover:bg-hyper-pink/25 transition-all">
                <Ban className="w-4 h-4" /> Suspend
              </button>
            )}
            {user.status === "suspended" && (
              <button className="flex-1 bg-cyber-lime/15 text-cyber-lime font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 border border-cyber-lime/20 hover:bg-cyber-lime/25 transition-all">
                <UserCheck className="w-4 h-4" /> Reinstate
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "all">("all");
  const [sortField, setSortField] = useState<"fullName" | "trustScore" | "createdAt">("createdAt");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null);

  const filteredUsers = useMemo(() => {
    let users = [...mockProfiles];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      users = users.filter(u =>
        u.fullName.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      users = users.filter(u => u.status === statusFilter);
    }

    // Sort
    users.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === "asc" ? Number(aVal) - Number(bVal) : Number(bVal) - Number(aVal);
    });

    return users;
  }, [searchQuery, statusFilter, sortField, sortDir]);

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortDir(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("desc");
    }
  };

  const SortIcon = ({ field }: { field: typeof sortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 text-white/20" />;
    return sortDir === "asc" ? <ChevronUp className="w-3 h-3 text-cyber-lime" /> : <ChevronDown className="w-3 h-3 text-cyber-lime" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 className="text-3xl font-black text-white tracking-tight" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            Users
          </motion.h1>
          <p className="text-white/40 text-sm mt-1">{mockProfiles.length} total members</p>
        </div>
        <div className="flex gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/[0.04] border border-white/[0.06] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 w-56"
            />
          </div>
          {/* Status Filter */}
          <div className="flex rounded-xl border border-white/[0.06] overflow-hidden">
            {(["all", "approved", "waitlist", "suspended"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2.5 text-xs font-semibold capitalize transition-all ${statusFilter === s ? "bg-white/[0.08] text-white" : "text-white/40 hover:text-white/60 hover:bg-white/[0.03]"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <motion.div
        className="bg-white/[0.02] border border-white/[0.06] rounded-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_100px_80px_100px_100px_48px] gap-4 px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <button onClick={() => toggleSort("fullName")} className="flex items-center gap-1.5 text-[10px] text-white/40 uppercase tracking-widest font-bold hover:text-white/60">
            User <SortIcon field="fullName" />
          </button>
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Status</span>
          <button onClick={() => toggleSort("trustScore")} className="flex items-center gap-1.5 text-[10px] text-white/40 uppercase tracking-widest font-bold hover:text-white/60">
            Aura <SortIcon field="trustScore" />
          </button>
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Verified</span>
          <button onClick={() => toggleSort("createdAt")} className="flex items-center gap-1.5 text-[10px] text-white/40 uppercase tracking-widest font-bold hover:text-white/60">
            Joined <SortIcon field="createdAt" />
          </button>
          <span />
        </div>

        {/* Rows */}
        <div className="divide-y divide-white/[0.04]">
          {filteredUsers.map((user, i) => (
            <motion.div
              key={user.id}
              className="grid grid-cols-[1fr_100px_80px_100px_100px_48px] gap-4 px-5 py-3.5 items-center hover:bg-white/[0.03] transition-all cursor-pointer group"
              onClick={() => setSelectedUser(user)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
            >
              {/* User */}
              <div className="flex items-center gap-3 min-w-0">
                <img src={user.avatarUrl} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
                <div className="min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{user.fullName}</p>
                  <p className="text-white/30 text-xs truncate">@{user.username}</p>
                </div>
              </div>
              {/* Status */}
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${statusConfig[user.status].bg} ${statusConfig[user.status].color}`}>
                  {statusConfig[user.status].label}
                </span>
              </div>
              {/* Trust */}
              <TrustBadge score={user.trustScore} />
              {/* Verified */}
              <div className="flex gap-1.5">
                <Smartphone className={`w-3.5 h-3.5 ${user.phoneVerified ? "text-cyber-lime" : "text-white/15"}`} />
                <AtSign className={`w-3.5 h-3.5 ${user.instagramLinked ? "text-cyber-lime" : "text-white/15"}`} />
                <ScanFace className={`w-3.5 h-3.5 ${user.livenessVerified ? "text-cyber-lime" : "text-white/15"}`} />
              </div>
              {/* Joined */}
              <span className="text-white/30 text-xs font-mono">
                {new Date(user.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
              </span>
              {/* More */}
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white/20 group-hover:text-white/50 hover:bg-white/[0.06] transition-all">
                <Eye className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-white/30 text-sm">No users found matching your criteria.</p>
          </div>
        )}
      </motion.div>

      {/* Detail Drawer */}
      <AnimatePresence>
        {selectedUser && <UserDetailDrawer user={selectedUser} onClose={() => setSelectedUser(null)} />}
      </AnimatePresence>
    </div>
  );
}
