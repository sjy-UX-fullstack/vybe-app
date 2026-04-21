"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, MapPin, Users, CheckCircle, Clock, Plus,
  Star, QrCode, TrendingUp, ArrowUpRight, Eye, X,
  Send, BarChart3
} from "lucide-react";
import { mockEvents } from "@/lib/mock-data";
import type { VybeEvent, EventStatus } from "@/lib/types";

const statusColors: Record<EventStatus, { label: string; color: string; bg: string; dot: string }> = {
  upcoming: { label: "Upcoming", color: "text-electric-violet", bg: "bg-electric-violet/10", dot: "bg-electric-violet" },
  live: { label: "Live Now", color: "text-cyber-lime", bg: "bg-cyber-lime/10", dot: "bg-cyber-lime animate-pulse" },
  completed: { label: "Completed", color: "text-white/50", bg: "bg-white/5", dot: "bg-white/30" },
  cancelled: { label: "Cancelled", color: "text-hyper-pink", bg: "bg-hyper-pink/10", dot: "bg-hyper-pink" },
};

function EventDetailModal({ event, onClose }: { event: VybeEvent; onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-obsidian-800 border border-white/[0.08] rounded-3xl w-full max-w-lg overflow-hidden"
      >
        {/* Cover */}
        <div className="relative h-48">
          <img src={event.coverImageUrl} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-800 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/60 hover:text-white">
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-5">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[event.status].bg} ${statusColors[event.status].color}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${statusColors[event.status].dot}`} />
              {statusColors[event.status].label}
            </div>
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-2xl font-black text-white mb-1">{event.title}</h2>
          <p className="text-white/50 text-sm mb-4">{event.description}</p>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <MapPin className="w-4 h-4 text-hyper-pink shrink-0" />
              <div>
                <p className="text-white font-medium">{event.venueName}</p>
                <p className="text-white/40 text-xs">{event.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <Calendar className="w-4 h-4 text-electric-violet shrink-0" />
              <p>{new Date(event.startTime).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</p>
            </div>
            <div className="flex items-center gap-3 text-white/60 text-sm">
              <Clock className="w-4 h-4 text-cyber-lime shrink-0" />
              <p>{new Date(event.startTime).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} — {new Date(event.endTime).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</p>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {[
              { label: "RSVPs", value: event.totalRSVPs, icon: Users, color: "#8B5CF6" },
              { label: "Check-ins", value: event.totalCheckins, icon: QrCode, color: "#BFFF00" },
              { label: "Attendance", value: `${event.attendanceRate}%`, icon: TrendingUp, color: "#FF2D8A" },
              { label: "Invites", value: event.totalInvitesSent, icon: Send, color: "#FFD700" },
            ].map((m, i) => (
              <div key={i} className="bg-white/[0.03] rounded-xl p-3 text-center border border-white/[0.04]">
                <m.icon className="w-3.5 h-3.5 mx-auto mb-1" style={{ color: m.color }} />
                <p className="text-white font-bold text-lg">{m.value}</p>
                <p className="text-white/30 text-[10px]">{m.label}</p>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex-1 bg-white/[0.04] border border-white/[0.06] text-white font-semibold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/[0.08] transition-all">
              <QrCode className="w-4 h-4" /> Generate QR
            </button>
            <button className="flex-1 bg-white/[0.04] border border-white/[0.06] text-white font-semibold text-sm py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/[0.08] transition-all">
              <BarChart3 className="w-4 h-4" /> Analytics
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function EventsPage() {
  const [filterStatus, setFilterStatus] = useState<EventStatus | "all">("all");
  const [selectedEvent, setSelectedEvent] = useState<VybeEvent | null>(null);

  const filteredEvents = filterStatus === "all" ? mockEvents : mockEvents.filter(e => e.status === filterStatus);

  const eventStats = {
    total: mockEvents.length,
    upcoming: mockEvents.filter(e => e.status === "upcoming").length,
    live: mockEvents.filter(e => e.status === "live").length,
    completed: mockEvents.filter(e => e.status === "completed").length,
    totalRSVPs: mockEvents.reduce((sum, e) => sum + e.totalRSVPs, 0),
    avgAttendance: Math.round(mockEvents.filter(e => e.status === "completed").reduce((sum, e) => sum + e.attendanceRate, 0) / (mockEvents.filter(e => e.status === "completed").length || 1)),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <motion.h1 className="text-3xl font-black text-white tracking-tight" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            Events
          </motion.h1>
          <p className="text-white/40 text-sm mt-1">Manage verified Indore events for the O2O engine</p>
        </div>
        <motion.button
          className="bg-cyber-lime text-obsidian font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 hover:brightness-110 transition-all self-start"
          whileTap={{ scale: 0.97 }}
        >
          <Plus className="w-4 h-4" /> Create Event
        </motion.button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: eventStats.total, icon: Calendar, color: "#8B5CF6" },
          { label: "Upcoming", value: eventStats.upcoming, icon: Clock, color: "#BFFF00" },
          { label: "Total RSVPs", value: eventStats.totalRSVPs, icon: Users, color: "#FF2D8A" },
          { label: "Avg Attendance", value: `${eventStats.avgAttendance}%`, icon: TrendingUp, color: "#FFD700" },
        ].map((s, i) => (
          <motion.div
            key={i}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <s.icon className="w-4 h-4 mb-2" style={{ color: s.color }} />
            <p className="text-xl font-black text-white">{s.value}</p>
            <p className="text-white/40 text-xs mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "upcoming", "live", "completed", "cancelled"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold capitalize transition-all border ${filterStatus === s ? "bg-white/[0.08] text-white border-white/[0.12]" : "text-white/40 hover:text-white/60 border-white/[0.04] hover:bg-white/[0.03]"}`}
          >
            {s === "all" ? `All (${mockEvents.length})` : `${s} (${mockEvents.filter(e => e.status === s).length})`}
          </button>
        ))}
      </div>

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEvents.map((event, i) => (
          <motion.div
            key={event.id}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/[0.12] transition-all cursor-pointer group"
            onClick={() => setSelectedEvent(event)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -2 }}
          >
            {/* Cover Image */}
            <div className="relative h-40 overflow-hidden">
              <img
                src={event.coverImageUrl}
                alt={event.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian to-transparent opacity-60" />
              <div className="absolute top-3 right-3">
                <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider backdrop-blur-md ${statusColors[event.status].bg} ${statusColors[event.status].color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${statusColors[event.status].dot}`} />
                  {statusColors[event.status].label}
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="text-white font-bold text-base mb-1 group-hover:text-cyber-lime transition-colors">{event.title}</h3>
              <div className="flex items-center gap-1.5 text-white/40 text-xs mb-3">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{event.venueName}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                <div className="flex items-center gap-1.5 text-white/40 text-xs">
                  <Users className="w-3 h-3" />
                  <span>{event.totalRSVPs} RSVPs</span>
                </div>
                {event.status === "completed" && (
                  <div className="flex items-center gap-1 text-cyber-lime text-xs font-bold">
                    <CheckCircle className="w-3 h-3" />
                    {event.attendanceRate}% showed
                  </div>
                )}
                {event.status === "upcoming" && (
                  <div className="flex items-center gap-1 text-electric-violet text-xs font-medium">
                    <Send className="w-3 h-3" />
                    {event.totalInvitesSent} invites
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />}
      </AnimatePresence>
    </div>
  );
}
