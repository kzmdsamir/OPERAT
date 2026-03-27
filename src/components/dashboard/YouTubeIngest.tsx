'use client';

import { useState } from 'react';
import { Youtube, Search, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';

export function YouTubeIngest() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'PROCESSING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [message, setMessage] = useState('');

  const handleIngest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setStatus('PROCESSING');
    try {
      const res = await fetch('/api/ai/youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to process video');
      }

      setStatus('SUCCESS');
      setMessage(data.data?.title || 'Learning processed and KPI updated!');
      setUrl('');
      
      setTimeout(() => {
         setStatus('IDLE');
         setMessage('');
      }, 5000);

    } catch (err: any) {
      console.error(err);
      setStatus('ERROR');
      setMessage(err.message || 'Processing failed');
      setTimeout(() => setStatus('IDLE'), 4000);
    }
  };

  return (
    <div className="bg-[rgba(17,24,39,0.7)] border border-red-500/20 rounded-3xl p-6 relative overflow-hidden group hover:border-red-500/40 transition-colors">
      <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-3xl" />
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <Youtube className="w-5 h-5 text-red-500" />
        <h3 className="text-[12pt] font-black text-white">YouTube Auto-Learn</h3>
      </div>

      <form onSubmit={handleIngest} className="relative z-10 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input 
            type="url" 
            placeholder="Paste tutorial link here..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={status === 'PROCESSING'}
            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-[9pt] text-white outline-none focus:border-red-500/50 transition-all placeholder:text-white/20 disabled:opacity-50"
          />
        </div>

        {status === 'IDLE' && (
           <button 
             type="submit" 
             disabled={!url}
             className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl font-black text-[9pt] uppercase tracking-wider transition-all disabled:opacity-50 disabled:pointer-events-none"
           >
             Extract & Learn <ArrowRight className="w-4 h-4" />
           </button>
        )}

        {status === 'PROCESSING' && (
           <div className="w-full flex items-center justify-center gap-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white/60">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-[8pt] font-black uppercase tracking-widest animate-pulse">Running Ingestion Engine</span>
           </div>
        )}

        {status === 'SUCCESS' && (
           <div className="w-full flex items-center justify-center gap-3 py-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl">
              <CheckCircle2 className="w-4 h-4 mt-0.5" />
              <div className="flex flex-col">
                 <span className="text-[9pt] font-black uppercase tracking-widest leading-tight">Insight Captured</span>
                 <span className="text-[7.5pt] font-bold opacity-70 truncate max-w-[200px]">{message}</span>
              </div>
           </div>
        )}

        {status === 'ERROR' && (
           <div className="w-full flex items-start gap-2 py-3 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl px-4">
              <span className="text-[8pt] font-bold mt-1 text-center w-full">{message}</span>
           </div>
        )}
      </form>
    </div>
  );
}
