'use client';

import { useState, useEffect } from 'react';
import { BrainCircuit, Loader2, Sparkles } from 'lucide-react';

export function AiInsights() {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function fetchInsights() {
    setLoading(true);
    setInsight(null);
    try {
      const res = await fetch('/api/ai/insights');
      const json = await res.json();
      if (json.data) {
        setInsight(json.data);
      } else {
        setInsight("No recent data to generate strategic insights. Log activities to activate the engine.");
      }
    } catch (err) {
      console.error(err);
      setInsight("AI Core offline. Start local Ollama instance.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-500/10 rounded-full blur-3xl" />
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <BrainCircuit className="w-5 h-5 text-fuchsia-400" />
        <h3 className="text-[12pt] font-black text-white">Strategic AI Insights</h3>
      </div>

      <div className="space-y-4">
        {/* Active Suggestion */}
        <div className="bg-fuchsia-400/5 border border-fuchsia-400/20 rounded-2xl p-4 flex gap-3 items-start min-h-[100px]">
          {loading ? (
             <div className="flex flex-col items-center justify-center w-full py-4 text-fuchsia-400/50">
                <Loader2 className="w-5 h-5 animate-spin mb-2" />
                <span className="text-[8pt] font-black uppercase tracking-widest animate-pulse">Running Intelligence Core</span>
             </div>
          ) : insight ? (
            <>
              <Sparkles className="w-4 h-4 text-fuchsia-400 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-[9pt] font-bold text-fuchsia-400 mb-2 uppercase tracking-widest">Qwen Strategic Output</h4>
                <p className="text-[8.5pt] text-white/80 leading-relaxed font-medium">
                  {insight}
                </p>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center w-full py-4">
              <button 
                onClick={fetchInsights}
                className="px-4 py-2 bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/20 rounded-lg text-[9pt] font-black uppercase tracking-widest hover:bg-fuchsia-500/20 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Trigger AI Analysis
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
