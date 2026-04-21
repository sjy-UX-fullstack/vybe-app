"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageCircle, Mailbox, Search, MapPin, Sparkles, 
  CheckCircle, X, Navigation, Play, MoreHorizontal, ChevronLeft, Send
} from "lucide-react";
import { mockProfiles, mockEvents } from "@/lib/mock-data";

// Extracted from mock-data to simulate inbox state
const mockInvites = [
  {
    id: "inv_1",
    sender: mockProfiles[2], // Meera
    event: mockEvents[0],
    message: "Would love to go to this techno gig with someone who appreciates good transitions!",
    status: "pending",
    timestamp: "2h ago"
  },
  {
    id: "inv_2",
    sender: mockProfiles[4], // Ananya
    event: mockEvents[1],
    message: "I saw you have Before Sunrise in your favorites. We need to debate the ending.",
    status: "pending",
    timestamp: "5h ago"
  }
];

const mockChats = [
  {
    id: "chat_1",
    user: mockProfiles[1], // Kavya
    event: mockEvents[1],
    lastMessage: "Haha that's actually hilarious. 8PM works!",
    unread: 2,
    timestamp: "Just now"
  },
  {
    id: "chat_2",
    user: mockProfiles[3], // Isha
    event: mockEvents[2],
    lastMessage: "I'll grab the tickets right now.",
    unread: 0,
    timestamp: "Yesterday"
  }
];

export default function InboxPage() {
  const [activeTab, setActiveTab] = useState<"invites" | "chats">("invites");
  const [activeChat, setActiveChat] = useState<string | null>(null);

  // ─── CHAT DETAIL VIEW ─────────────────────────────────
  if (activeChat) {
    const chat = mockChats.find(c => c.id === activeChat);
    if (!chat) return null;

    return (
      <main className="min-h-screen bg-obsidian flex flex-col max-w-md mx-auto relative border-x border-white/[0.04]">
        {/* Chat Header */}
        <header className="sticky top-0 z-30 bg-obsidian/80 backdrop-blur-xl border-b border-white/[0.06] p-4 flex items-center gap-4">
          <button onClick={() => setActiveChat(null)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/[0.06] transition-colors">
            <ChevronLeft className="w-6 h-6 text-white/60" />
          </button>
          
          <div className="flex items-center gap-3 flex-1">
            <div className="relative">
              <img src={chat.user.avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-obsidian flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-cyber-lime" />
              </div>
            </div>
            <div>
              <h2 className="text-white font-bold text-sm">{chat.user.fullName}</h2>
              <div className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-electric-violet" />
                <span className="text-white/40 text-[10px] font-mono">Aura {chat.user.trustScore}</span>
              </div>
            </div>
          </div>

          <button className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </header>

        {/* Pinned Event Card */}
        <div className="bg-obsidian-800 p-4 border-b border-white/[0.04]">
          <div className="flex gap-4 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <img src={chat.event.coverImageUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
            <div className="flex-1 min-w-0">
              <span className="text-cyber-lime text-[9px] uppercase tracking-widest font-bold">The Plan</span>
              <h3 className="text-white font-bold text-sm truncate">{chat.event.title}</h3>
              <p className="text-white/40 text-xs truncate mt-0.5">{chat.event.venueName}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center self-center">
              <Navigation className="w-4 h-4 text-white/60" />
            </button>
          </div>
        </div>

        {/* Messages Layout */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="text-center">
            <span className="bg-white/[0.04] text-white/30 text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase">
              You both matched on Friday
            </span>
          </div>

          {/* Fake message history */}
          <div className="flex gap-3">
            <img src={chat.user.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover shrink-0 mt-auto" />
            <div className="bg-white/[0.06] p-3 rounded-2xl rounded-bl-sm max-w-[80%] text-sm text-white/80">
              Hey! That hot take about Poha is criminal 😭
            </div>
          </div>
          
          <div className="flex gap-3 justify-end">
            <div className="bg-cyber-lime/20 border border-cyber-lime/30 p-3 rounded-2xl rounded-br-sm max-w-[80%] text-sm text-white">
              I stand by it! Sarafa is overrated late at night.
            </div>
          </div>

          <div className="flex gap-3">
            <img src={chat.user.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover shrink-0 mt-auto" />
            <div className="bg-white/[0.06] p-3 rounded-2xl rounded-bl-sm max-w-[80%] text-sm text-white/80">
              Wow. Well we're going to the comedy show at Apollo so you can apologize in person.
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <div className="bg-cyber-lime/20 border border-cyber-lime/30 p-3 rounded-2xl rounded-br-sm max-w-[80%] text-sm text-white">
              Deal. See you there ✌️
            </div>
          </div>

          <div className="flex gap-3">
            <img src={chat.user.avatarUrl} alt="" className="w-8 h-8 rounded-full object-cover shrink-0 mt-auto" />
            <div className="bg-white/[0.06] p-3 rounded-2xl rounded-bl-sm max-w-[80%] text-sm text-white/80">
              {chat.lastMessage}
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-obsidian-800 border-t border-white/[0.06]">
          <div className="flex gap-2">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center cursor-pointer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/40">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                <line x1="12" y1="19" x2="12" y2="22"></line>
              </svg>
            </div>
            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="w-full h-12 bg-white/[0.04] border border-white/[0.08] rounded-2xl pl-4 pr-12 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-cyber-lime/30 transition-colors"
                autoFocus
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-cyber-lime flex items-center justify-center">
                <Send className="w-4 h-4 text-obsidian" />
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ─── INBOX LIST VIEW ──────────────────────────────────
  return (
    <main className="min-h-screen bg-obsidian flex flex-col max-w-md mx-auto border-x border-white/[0.04]">
      {/* Header */}
      <header className="p-6 pb-2">
        <h1 className="text-3xl font-black text-white tracking-tight mb-6">Inbox</h1>
        
        {/* Toggle Tabs */}
        <div className="flex p-1 bg-white/[0.04] rounded-2xl border border-white/[0.06]">
          <button 
            onClick={() => setActiveTab("invites")}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all relative ${activeTab === "invites" ? "text-obsidian" : "text-white/40 hover:text-white"}`}
          >
            {activeTab === "invites" && (
              <motion.div layoutId="inbox-tab" className="absolute inset-0 bg-cyber-lime rounded-xl" />
            )}
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Mailbox className="w-4 h-4" /> 
              Invites
              <span className="bg-obsidian/20 px-1.5 rounded-md">{mockInvites.length}</span>
            </span>
          </button>
          <button 
            onClick={() => setActiveTab("chats")}
            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all relative ${activeTab === "chats" ? "text-obsidian" : "text-white/40 hover:text-white"}`}
          >
            {activeTab === "chats" && (
              <motion.div layoutId="inbox-tab" className="absolute inset-0 bg-cyber-lime rounded-xl" />
            )}
            <span className="relative z-10 flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" /> 
              Chats
              {mockChats.some(c => c.unread > 0) && (
                <span className="w-2 h-2 rounded-full bg-hyper-pink" />
              )}
            </span>
          </button>
        </div>
      </header>

      {/* Internal Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <AnimatePresence mode="popLayout">
          {activeTab === "invites" ? (
            <motion.div 
              key="invites"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {mockInvites.map((invite, i) => (
                <motion.div 
                  key={invite.id}
                  className="bg-obsidian-800 border border-white/[0.08] rounded-[24px] overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {/* Sender Header */}
                  <div className="p-4 flex items-center justify-between border-b border-white/[0.04]">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <img src={invite.sender.avatarUrl} alt="" className="w-12 h-12 rounded-full object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white font-bold text-sm truncate">{invite.sender.fullName}, {invite.sender.age}</h3>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Sparkles className="w-3 h-3 text-electric-violet" />
                          <span className="text-white/40 text-[10px] font-mono">Aura {invite.sender.trustScore}</span>
                        </div>
                      </div>
                    </div>
                    <span className="text-white/20 text-xs font-mono shrink-0">{invite.timestamp}</span>
                  </div>

                  {/* Attached Event */}
                  <div className="p-4 bg-white/[0.02]">
                    <div className="flex gap-4">
                      <img src={invite.event.coverImageUrl} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div>
                        <div className="flex items-center gap-1.5 mb-1">
                          <MapPin className="w-3 h-3 text-cyber-lime" />
                          <span className="text-cyber-lime text-[9px] uppercase tracking-widest font-bold truncate">Proposed Event</span>
                        </div>
                        <h4 className="text-white font-bold text-sm">{invite.event.title}</h4>
                        <p className="text-white/40 text-xs">{new Date(invite.event.startTime).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} @ {invite.event.venueName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Message & Actions */}
                  <div className="p-4">
                    <p className="text-white/70 text-sm mb-5 leading-relaxed">&ldquo;{invite.message}&rdquo;</p>
                    
                    <div className="flex gap-3">
                      <button className="flex-1 py-3 rounded-xl bg-white/[0.04] text-white/50 text-sm font-bold border border-white/[0.08] hover:bg-white/[0.08] transition-colors">
                        Decline
                      </button>
                      <button className="flex-1 py-3 rounded-xl bg-hyper-pink/15 text-hyper-pink text-sm font-black border border-hyper-pink/20 hover:bg-hyper-pink/25 transition-colors shadow-[0_0_20px_rgba(255,45,138,0.1)]">
                        Accept Invite
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="chats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-2"
            >
              {/* Fake Search */}
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input 
                  type="text" 
                  placeholder="Search chats..." 
                  className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/10"
                />
              </div>

              {/* Chat List */}
              {mockChats.map((chat, i) => (
                <motion.button 
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className="w-full p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all flex justify-between items-center text-left"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="relative">
                      <img src={chat.user.avatarUrl} alt="" className="w-14 h-14 rounded-full object-cover" />
                      {chat.unread > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-hyper-pink flex items-center justify-center text-[10px] font-bold text-white border-2 border-obsidian">
                          {chat.unread}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className={`font-bold text-sm truncate ${chat.unread > 0 ? "text-white" : "text-white/80"}`}>{chat.user.fullName}</h3>
                        <span className={`text-[10px] font-mono shrink-0 ml-2 ${chat.unread > 0 ? "text-hyper-pink" : "text-white/30"}`}>{chat.timestamp}</span>
                      </div>
                      <p className={`text-xs truncate ${chat.unread > 0 ? "text-white font-medium" : "text-white/40"}`}>{chat.lastMessage}</p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <MapPin className="w-3 h-3 text-cyber-lime/60" />
                        <span className="text-cyber-lime/60 text-[9px] uppercase tracking-widest font-bold truncate">{chat.event.title}</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
