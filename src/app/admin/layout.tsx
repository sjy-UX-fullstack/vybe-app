"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, Calendar, Zap, BarChart3, Shield,
  ChevronLeft, ChevronRight, Bell, Search, LogOut, Settings,
  Menu, X
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users, badge: 3 },
  { label: "Events", href: "/admin/events", icon: Calendar },
  { label: "Daily Drops", href: "/admin/drops", icon: Zap },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Moderation", href: "/admin/moderation", icon: Shield, badge: 2 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian flex">
      {/* ─── SIDEBAR (Desktop) ─── */}
      <motion.aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen bg-obsidian-800 border-r border-white/[0.06] z-40 transition-all duration-300 ${collapsed ? "w-[72px]" : "w-[260px]"}`}
        layout
      >
        {/* Logo */}
        <div className={`h-16 flex items-center border-b border-white/[0.06] ${collapsed ? "justify-center px-2" : "px-6"}`}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyber-lime flex items-center justify-center">
                <Zap className="w-4 h-4 text-obsidian" />
              </div>
              <div>
                <h1 className="text-white font-black text-lg tracking-tighter italic">VYBE</h1>
                <span className="text-white/30 text-[9px] uppercase tracking-widest font-bold">Admin Panel</span>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-xl bg-cyber-lime flex items-center justify-center">
              <Zap className="w-4 h-4 text-obsidian" />
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={`
                    relative flex items-center gap-3 rounded-xl transition-all duration-200 group cursor-pointer
                    ${collapsed ? "justify-center p-3" : "px-4 py-3"}
                    ${isActive
                      ? "bg-cyber-lime/10 text-cyber-lime"
                      : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"
                    }
                  `}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-cyber-lime rounded-r-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="text-sm font-semibold flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="w-5 h-5 rounded-full bg-hyper-pink text-white text-[10px] font-bold flex items-center justify-center">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-hyper-pink" />
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Collapse toggle */}
        <div className="p-3 border-t border-white/[0.06]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-white/40 hover:text-white/60 hover:bg-white/[0.04] transition-all"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            {!collapsed && <span className="text-xs font-medium">Collapse</span>}
          </button>
        </div>
      </motion.aside>

      {/* ─── MOBILE SIDEBAR ─── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-screen w-[260px] bg-obsidian-800 border-r border-white/[0.06] z-50 lg:hidden flex flex-col"
            >
              <div className="h-16 flex items-center justify-between px-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-cyber-lime flex items-center justify-center">
                    <Zap className="w-4 h-4 text-obsidian" />
                  </div>
                  <h1 className="text-white font-black text-lg tracking-tighter italic">VYBE</h1>
                </div>
                <button onClick={() => setMobileOpen(false)} className="text-white/40 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-4 px-3 flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? "bg-cyber-lime/10 text-cyber-lime" : "text-white/50 hover:text-white/80 hover:bg-white/[0.04]"}`}>
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-semibold flex-1">{item.label}</span>
                        {item.badge && <span className="w-5 h-5 rounded-full bg-hyper-pink text-white text-[10px] font-bold flex items-center justify-center">{item.badge}</span>}
                      </div>
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ─── MAIN CONTENT ─── */}
      <div className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ${collapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"}`}>
        {/* Top Bar */}
        <header className="h-16 bg-obsidian-800/50 backdrop-blur-xl border-b border-white/[0.06] flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden text-white/60">
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search users, events..."
                className="bg-white/[0.04] border border-white/[0.06] rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 focus:bg-white/[0.06] transition-all w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/50 hover:text-white/80 hover:bg-white/[0.06] transition-all">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-hyper-pink border-2 border-obsidian-800" />
            </button>
            <button className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/50 hover:text-white/80 hover:bg-white/[0.06] transition-all">
              <Settings className="w-4 h-4" />
            </button>
            <div className="h-6 w-px bg-white/[0.06] mx-1" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyber-lime to-electric-violet flex items-center justify-center text-obsidian text-xs font-black">
                VC
              </div>
              <div className="hidden sm:block">
                <p className="text-white text-xs font-semibold leading-none">VYBE Club</p>
                <p className="text-white/40 text-[10px] mt-0.5">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
