"use client";

import React, { useState } from "react";
import { motion, Reorder, AnimatePresence } from "framer-motion";
import { 
  Plus, X, Image as ImageIcon, Music, Mic, Flame, 
  MessageCircle, GripVertical, Check, Palette, Sparkles, Move
} from "lucide-react";

// Types of widgets available in the builder
type WidgetType = "photo" | "spotify" | "voice" | "prompt" | "flags" | "dna";

interface WidgetItem {
  id: string;
  type: WidgetType;
  span: number; // 1 = square, 2 = 2x2 large, 3 = wide rect
  title: string;
  color: string;
  content?: string;
  icon: React.ElementType;
}

const initialWidgets: WidgetItem[] = [
  { id: "w_1", type: "photo", span: 2, title: "Main Photo", color: "bg-obsidian-700", icon: ImageIcon, content: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" },
  { id: "w_2", type: "spotify", span: 3, title: "On Repeat", color: "bg-cyber-lime/20", icon: Music, content: "Electric Feel - MGMT" },
  { id: "w_3", type: "prompt", span: 1, title: "Hot Take", color: "bg-hyper-pink/20", icon: Flame, content: "Poha > anything else." },
  { id: "w_4", type: "voice", span: 1, title: "Voice Note", color: "bg-electric-violet/20", icon: Mic, content: "0:14s" },
];

const availableWidgets: Omit<WidgetItem, "id">[] = [
  { type: "prompt", span: 1, title: "Two Truths & a Lie", color: "bg-white/[0.04]", icon: MessageCircle },
  { type: "dna", span: 3, title: "Texting DNA", color: "bg-white/[0.04]", icon: Sparkles },
  { type: "photo", span: 1, title: "Square Photo", color: "bg-white/[0.04]", icon: ImageIcon },
];

export default function ProfileBuilderPage() {
  const [widgets, setWidgets] = useState<WidgetItem[]>(initialWidgets);
  const [isAdding, setIsAdding] = useState(false);

  // Reorder framer-motion handler
  const handleReorder = (newOrder: WidgetItem[]) => {
    setWidgets(newOrder);
  };

  const removeWidget = (id: string) => {
    setWidgets(widgets.filter(w => w.id !== id));
  };

  const addWidget = (w: Omit<WidgetItem, "id">) => {
    const newWidget = { ...w, id: `w_${Date.now()}` };
    setWidgets([...widgets, newWidget]);
    setIsAdding(false);
  };

  return (
    <main className="min-h-screen bg-obsidian flex flex-col max-w-md mx-auto border-x border-white/[0.04]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-obsidian/80 backdrop-blur-xl border-b border-white/[0.06] p-4 flex items-center justify-between">
        <div>
          <h1 className="text-white text-xl font-black">Bento Builder</h1>
          <p className="text-white/40 text-xs">Drag to reorder your aura points</p>
        </div>
        <button className="bg-white text-black text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/90">
          <Check className="w-3.5 h-3.5" /> Save
        </button>
      </header>

      {/* Editor Grid Area */}
      <div className="flex-1 p-4 overflow-y-auto overflow-x-hidden">
        {/* We use roughly a 2-column flex or grid layout. Reorder requires a flex/grid container */}
        <Reorder.Group 
          axis="y" 
          values={widgets} 
          onReorder={handleReorder} 
          className="flex flex-wrap gap-4"
          layoutScroll
        >
          {widgets.map((widget) => {
            // Determine sizing for pseudo grid
            const wClass = 
              widget.span === 2 ? "w-full aspect-square" : 
              widget.span === 3 ? "w-full h-24" : 
              "w-[calc(50%-8px)] aspect-square";

            const Icon = widget.icon;

            return (
              <Reorder.Item 
                key={widget.id} 
                value={widget}
                className={`relative rounded-[32px] overflow-hidden border border-white/[0.08] group flex flex-col items-center justify-center cursor-grab active:cursor-grabbing ${wClass} ${widget.type === "photo" ? "" : widget.color}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                layout
                // Framer motion drag styling config
                whileDrag={{ scale: 1.05, zIndex: 50, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
              >
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex flex-col items-center justify-center p-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2">
                    <Move className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white text-[10px] font-bold uppercase tracking-widest">Hold to Drag</span>
                </div>

                <div className="absolute top-3 right-3 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onPointerDown={(e) => { e.stopPropagation(); removeWidget(widget.id); }}
                    className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white/50 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {widget.type === "photo" && widget.content ? (
                  <img src={widget.content} alt="Widget bg" className="w-full h-full object-cover relative z-10" />
                ) : (
                  <div className="relative z-10 flex flex-col items-center text-center p-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center mb-2">
                      <Icon className="w-5 h-5 text-white opacity-80" />
                    </div>
                    <span className="text-white text-xs font-bold">{widget.title}</span>
                    {widget.content && <span className="text-white/60 text-[10px] mt-1 line-clamp-2 max-w-[120px]">{widget.content}</span>}
                  </div>
                )}
              </Reorder.Item>
            );
          })}
          
          {/* Add Widget Button */}
          <motion.div 
            className="w-[calc(50%-8px)] aspect-square rounded-[32px] border-2 border-dashed border-white/[0.1] hover:border-white/[0.2] hover:bg-white/[0.02] flex flex-col items-center justify-center cursor-pointer transition-colors"
            onClick={() => setIsAdding(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            layout
          >
            <div className="w-10 h-10 rounded-full bg-white/[0.04] flex items-center justify-center mb-2">
              <Plus className="w-5 h-5 text-white/40" />
            </div>
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Add Block</span>
          </motion.div>
        </Reorder.Group>
      </div>

      {/* Adding Modal */}
      <AnimatePresence>
        {isAdding && (
          <motion.div 
            className="fixed inset-0 z-50 flex flex-col justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAdding(false)} />
            
            <motion.div 
              className="relative bg-obsidian border-t border-white/[0.08] rounded-t-[32px] p-6 pb-10"
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="w-12 h-1 bg-white/10 rounded-full mx-auto mb-6" />
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white text-xl font-black">Choose a Widget</h3>
                <button onClick={() => setIsAdding(false)} className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center text-white/40 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {availableWidgets.map((w, i) => (
                  <button 
                    key={i}
                    onClick={() => addWidget(w)}
                    className="w-full flex items-center gap-4 p-4 bg-white/[0.03] border border-white/[0.04] rounded-2xl hover:bg-white/[0.06] transition-colors text-left"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${w.color}`}>
                      <w.icon className="w-5 h-5 text-white shadow-sm" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{w.title}</h4>
                      <p className="text-white/40 text-xs">Add to your Bento Grid</p>
                    </div>
                    <Plus className="w-4 h-4 text-white/20 ml-auto" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
