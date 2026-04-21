import { BentoProfile } from "@/components/BentoProfile";

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian flex flex-col items-center justify-center p-4">
      {/* 
        Quick App Header Simulation 
        In production, this would be part of the layout or specifically for the Daily Drop Feed overlay.
      */}
      <header className="w-full max-w-md mx-auto flex justify-between items-center py-4 px-2 mb-4">
        <div className="flex flex-col">
          <span className="text-hyper-pink text-[10px] uppercase tracking-widest font-bold">Daily Drop</span>
          <h1 className="text-white text-2xl font-black italic tracking-tighter">VYBE</h1>
        </div>
        <div className="text-right">
          <span className="text-white/40 text-xs uppercase tracking-wider block">Resets in</span>
          <span className="text-white font-mono font-bold">03:45:22</span>
        </div>
      </header>

      {/* Render the core Bento Box Profile UI */}
      <BentoProfile />
      
    </main>
  );
}
