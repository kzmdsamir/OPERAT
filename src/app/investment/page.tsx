'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ReferenceLine } from 'recharts';
import { Plus, ArrowUpRight, ArrowDownRight, Send, Mic, Paperclip, SlidersHorizontal, ArrowLeftRight, MoreHorizontal, ChevronDown, Download, CornerRightUp } from 'lucide-react';

const cashflowData = [
  { name: 'Jan', income: 4000, expense: 2000 },
  { name: 'Feb', income: 3000, expense: 3000 },
  { name: 'Mar', income: 5000, expense: 2000 },
  { name: 'Apr', income: 6500, expense: 3500 },
  { name: 'May', income: 4200, expense: 2500 },
  { name: 'Jun', income: 6000, expense: 4000 },
  { name: 'Jul', income: 5500, expense: 2800 },
  { name: 'Aug', income: 7000, expense: 3500 },
  { name: 'Sep', income: 4800, expense: 2200 },
  { name: 'Oct', income: 5500, expense: 3500 },
  { name: 'Nov', income: 4000, expense: 2500 },
  { name: 'Dec', income: 6000, expense: 3000 },
];

const statisticData = [
  { name: 'Rent & Living', value: 2100, color: '#0B3B24' },
  { name: 'Investment', value: 525, color: '#10B981' },
  { name: 'Education', value: 420, color: '#A7F3D0' },
  { name: 'Misc', value: 455, color: '#34D399' }
];

const txData = [
  { name: 'Dividend Payout', sub: 'Investments', account: 'VISA Platinum Plus', date: '2024-09-25', time: '10:00', amount: '+$200.00', status: 'Completed', positive: true },
  { name: 'Grocery Shopping', sub: 'Food & Dining', account: 'VISA Platinum Plus', date: '2024-09-24', time: '14:30', amount: '-$154.20', status: 'Completed', positive: false },
  { name: 'Freelance Payment', sub: 'Income', account: 'Freedom Mastercard', date: '2024-09-23', time: '15:00', amount: '+$850.00', status: 'Completed', positive: true },
  { name: 'Electricity Bill', sub: 'Utilities', account: 'Freedom Mastercard', date: '2024-09-22', time: '09:15', amount: '-$120.75', status: 'Completed', positive: false },
  { name: 'Online Subscription', sub: 'Entertainment', account: 'VISA Platinum Plus', date: '2024-09-18', time: '08:00', amount: '-$12.99', status: 'Pending', positive: false },
];

export default function InvestmentPage() {
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
        return;
      }
      setLoading(false);
    };
    init();
  }, [supabase, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F1A]">
        <div className="text-center animate-pulse">
          <div className="text-[14pt] font-black text-white mb-2">OPERAT</div>
          <div className="text-[8pt] text-[rgba(230,237,243,0.35)] uppercase tracking-widest">Loading Finance...</div>
        </div>
      </div>
    );
  }

  const CustomCashflowTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0B0F1A] border border-[rgba(230,237,243,0.1)] p-4 rounded-xl shadow-2xl backdrop-blur-xl">
          <p className="text-[9pt] font-black text-white mb-3 uppercase tracking-widest">{label} 2025</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex justify-between gap-6 items-center mb-1">
              <span className="text-[8.5pt] font-bold text-white/50 capitalize flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
                {entry.name}
              </span>
              <span className="text-[9.5pt] font-black text-white">${entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#0B0F1A] p-4 lg:p-8 font-inter flex justify-center w-full max-w-[100vw] overflow-x-hidden">
      <div className="w-full max-w-[1600px] flex flex-col gap-6">
        
        {/* ROW 1: Balance (3) | AI Enhancements (6) | Score (3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Total Balance */}
          <div className="lg:col-span-3 bg-gradient-to-br from-[#10B981] to-[#047857] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between shadow-2xl shadow-emerald-900/20">
            {/* Abstract background shapes */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-black/10 rounded-full blur-2xl" />
            
            <div className="relative z-10 flex justify-between items-start mb-6">
              <div>
                <h3 className="text-[10pt] font-bold text-emerald-100 mb-1">Total Balance</h3>
                <div className="text-[28px] font-black text-white tracking-tight leading-none">$20,670 <span className="text-[14px] font-bold text-emerald-200">USD</span></div>
              </div>
              <button className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors backdrop-blur-md">
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="relative z-10 flex gap-3">
              <button className="flex-1 py-3 bg-white text-emerald-900 text-[9.5pt] font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors shadow-lg shadow-black/10">
                Deposit <Download className="w-3.5 h-3.5" />
              </button>
              <button className="flex-1 py-3 bg-[#022C22] text-[#10B981] text-[9.5pt] font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-[#064E3B] transition-colors shadow-lg shadow-black/10">
                Send <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* AI Enhancements */}
          <div className="lg:col-span-6 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[11pt] font-black text-white">AI Enhancements</h3>
              <button className="text-[8.5pt] font-bold text-white/40 hover:text-white flex items-center gap-1.5 transition-colors">
                <Plus className="w-3 h-3" /> Add Enhancements
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Income', amount: '$14,480.24', trend: '+1.5%', trendUp: true },
                { title: 'Expense', amount: '$14,480.24', trend: '+4.8%', trendUp: false },
                { title: 'Savings', amount: '$14,480.24', trend: '+0.5%', trendUp: true },
              ].map((stat, i) => (
                <div key={i} className="bg-[rgba(11,15,26,0.6)] border border-white/5 rounded-2xl p-4 hover:border-[#10B981]/30 transition-colors cursor-default">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-md bg-[#10B981]/10 flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981]" />
                    </div>
                    <span className="text-[9pt] font-bold text-white/50">{stat.title}</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-[14pt] font-black text-white tracking-tight">{stat.amount}</div>
                    <div className={`text-[7pt] font-black px-1.5 py-0.5 rounded ${stat.trendUp ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-rose-500/10 text-rose-400'}`}>
                      {stat.trend}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Finance Score */}
          <div className="lg:col-span-3 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-[11pt] font-black text-white">Finance Score</h3>
              <button className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors">
                <MoreHorizontal className="w-4 h-4 text-white/50" />
              </button>
            </div>
            <div>
              <div className="text-[9pt] font-bold text-white/50 mb-1">Finance Quality</div>
              <div className="flex justify-between items-baseline mb-4">
                <div className="text-[22px] font-black text-white">Excellent</div>
                <div className="text-[20px] font-black text-[#10B981]">92%</div>
              </div>
              <div className="flex h-3 w-full bg-[#0B0F1A] rounded-full overflow-hidden p-0.5 gap-1">
                <div className="h-full rounded-full bg-[#064E3B]" style={{ width: '75%' }}></div>
                <div className="h-full rounded-full bg-[#10B981]" style={{ width: '17%' }}></div>
              </div>
            </div>
          </div>

        </div>

        {/* ROW 2: Cashflow (7) | AI Assistant (5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Cashflow */}
          <div className="lg:col-span-7 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-[11pt] font-black text-white mb-2">Cashflow</h3>
                <div className="text-[9pt] font-bold text-white/40 mb-1">Total Balance</div>
                <div className="text-[24px] font-black text-white tracking-tight">$562,000</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex gap-4 mr-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#10B981]" />
                    <span className="text-[8.5pt] font-bold text-white/60">Income</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#064E3B]" />
                    <span className="text-[8.5pt] font-bold text-white/60">Expense</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-lg border border-white/10 text-[8.5pt] font-bold text-white/70 flex items-center gap-2 hover:bg-white/5 transition-colors">
                  This Year <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="h-[250px] w-full mt-4 mt-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cashflowData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} barGap={0} barCategoryGap="30%">
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 600 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.4)', fontWeight: 600 }} tickFormatter={(val) => `${val / 1000}K`} />
                  <Tooltip content={<CustomCashflowTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                  <ReferenceLine y={0} stroke="rgba(255,255,255,0.05)" />
                  <Bar dataKey="income" fill="#064E3B" radius={[4, 4, 0, 0]} stackId="a" />
                  <Bar dataKey="expense" fill="#10B981" radius={[0, 0, 4, 4]} stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Assistant */}
          <div className="lg:col-span-5 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-[11pt] font-black text-white">AI Assistant</h3>
               <button className="w-8 h-8 rounded-full border border-white/5 hover:bg-white/5 flex items-center justify-center transition-colors">
                 <MoreHorizontal className="w-4 h-4 text-white/50" />
               </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center mb-8">
              <div className="relative w-24 h-24 rounded-full mb-6 p-[2px] bg-gradient-to-tr from-[#10B981] via-emerald-800 to-transparent animate-pulse">
                <div className="w-full h-full rounded-full bg-[#0B0F1A] border-4 border-[#0B0F1A] overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/40 to-transparent blur-xl" />
                </div>
              </div>
              <h2 className="text-[14pt] font-black text-white mb-4">What Can I help with?</h2>
              <div className="flex flex-wrap justify-center gap-2 max-w-[80%]">
                <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[8pt] font-medium text-white/60 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> Show me my cash flow
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[8pt] font-medium text-white/60 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> Help me set a savings goal
                </button>
                <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[8pt] font-medium text-white/60 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> Plan my monthly budget
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <SparklesIcon className="w-4 h-4 text-emerald-400" />
              </div>
              <input 
                type="text" 
                placeholder="Ask anything..." 
                className="w-full bg-[#0B0F1A] border border-white/10 rounded-2xl pl-11 pr-32 py-4 text-[9pt] font-medium text-white placeholder-white/30 focus:outline-none focus:border-[#10B981]/50 transition-colors"
              />
              <div className="absolute inset-y-0 right-2 flex items-center gap-1">
                <button className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors">
                  <Mic className="w-4 h-4 text-white/50 hover:text-white" />
                </button>
                <button className="w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors">
                  <Paperclip className="w-4 h-4 text-white/50 hover:text-white" />
                </button>
                <button className="px-4 h-9 rounded-xl bg-[#10B981] hover:bg-emerald-400 text-black text-[9pt] font-black flex items-center gap-1.5 transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] ml-1">
                  <CornerRightUp className="w-3.5 h-3.5" /> Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 3: Transactions (6) | Statistic (3) | Exchange (3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Recent Transactions */}
          <div className="lg:col-span-6 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[11pt] font-black text-white">Recent Transactions</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg border border-white/10 text-[8.5pt] font-bold text-white/70 flex items-center gap-2 hover:bg-white/5 transition-colors">
                  This Month <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/70 hover:bg-white/5 transition-colors">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="pb-3 text-[8pt] font-bold text-white/30 flex items-center gap-1">Transaction Name <ChevronDown className="w-3 h-3" /></th>
                    <th className="pb-3 text-[8pt] font-bold text-white/30">Account</th>
                    <th className="pb-3 text-[8pt] font-bold text-white/30">Date & Time</th>
                    <th className="pb-3 text-[8pt] font-bold text-white/30">Amount</th>
                    <th className="pb-3 text-[8pt] font-bold text-white/30 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {txData.map((tx, i) => (
                    <tr key={i} className="group hover:bg-white/[0.02]">
                      <td className="py-3">
                        <div className="text-[9pt] font-bold text-white mb-0.5">{tx.name}</div>
                        <div className="text-[7.5pt] font-medium text-white/40">{tx.sub}</div>
                      </td>
                      <td className="py-3">
                         <div className="flex items-center gap-2">
                            <div className="w-5 h-3 bg-white/10 rounded-sm" />
                            <div className="text-[8.5pt] font-medium text-white/60">{tx.account}</div>
                         </div>
                      </td>
                      <td className="py-3">
                        <div className="text-[8.5pt] font-bold text-white mb-0.5">{tx.date}</div>
                        <div className="text-[7.5pt] font-medium text-white/40">{tx.time}</div>
                      </td>
                      <td className="py-3">
                        <div className={`text-[9.5pt] font-black ${tx.positive ? 'text-[#10B981]' : 'text-rose-400'}`}>
                          {tx.amount}
                        </div>
                      </td>
                      <td className="py-3 text-right">
                        <span className={`inline-block px-2.5 py-1 rounded-md text-[7pt] font-black uppercase tracking-widest ${tx.status === 'Completed' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-rose-500/10 text-rose-400'}`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Statistic */}
          <div className="lg:col-span-3 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[11pt] font-black text-white">Statistic</h3>
              <button className="px-3 py-1.5 rounded-lg border border-white/10 text-[8.5pt] font-bold text-white/70 flex items-center gap-2 hover:bg-white/5 transition-colors">
                This Month <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex border-b border-white/10 mb-6">
              <button className="flex-1 pb-3 text-[9pt] font-bold text-white/40 hover:text-white transition-colors">Income <span className="text-[7.5pt] font-medium ml-1">($4,800)</span></button>
              <button className="flex-1 pb-3 text-[9pt] font-black text-white border-b-2 border-[#10B981]">Expense <span className="text-[7.5pt] font-bold text-[#10B981] ml-1">($3,500)</span></button>
            </div>

            <div className="relative h-[160px] flex items-center justify-center mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statisticData} innerRadius={55} outerRadius={75} dataKey="value" stroke="none" strokeWidth={0}>
                    {statisticData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[7pt] font-bold text-white/40 uppercase tracking-widest mb-1">Total Expense</span>
                <span className="text-[16pt] font-black text-white">$3,500</span>
              </div>
            </div>

            <div className="space-y-3">
              {statisticData.map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-[7pt] font-black px-1.5 py-0.5 rounded text-black" style={{ backgroundColor: item.color }}>
                      {Math.round((item.value / 3500) * 100)}%
                    </span>
                    <span className="text-[9pt] font-bold text-white/70">{item.name}</span>
                  </div>
                  <span className="text-[9.5pt] font-black text-white">${item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Exchange */}
          <div className="lg:col-span-3 bg-[rgba(17,24,39,0.7)] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[11pt] font-black text-white">Exchange</h3>
              <button className="px-3 py-1.5 rounded-lg border border-white/10 text-[8.5pt] font-bold text-white/70 hover:bg-white/5 transition-colors">
                Currencies
              </button>
            </div>

            <div className="text-center mb-8">
              <div className="text-[9.5pt] font-bold text-white/50 tracking-wider">1 USD = 0.77 GBP</div>
            </div>

            <div className="relative flex justify-between gap-4 mb-8">
              <button className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-[rgba(11,15,26,0.6)] flex justify-between items-center hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[8pt] text-white">US</div>
                  <span className="text-[9.5pt] font-black text-white">USD</span>
                </div>
                <ChevronDown className="w-4 h-4 text-white/40" />
              </button>
              
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0B0F1A] border border-[rgba(230,237,243,0.06)] flex items-center justify-center">
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#10B981]" />
              </div>

              <button className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-[rgba(11,15,26,0.6)] flex justify-between items-center hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[8pt] text-white">UK</div>
                  <span className="text-[9.5pt] font-black text-white">GBP</span>
                </div>
                <ChevronDown className="w-4 h-4 text-white/40" />
              </button>
            </div>

            <div className="text-center mb-8">
              <div className="text-[28px] font-black text-white tracking-tight mb-1">$100.00</div>
              <div className="text-[9.5pt] font-bold text-white/40">Available: $1600.86</div>
            </div>

            <div className="flex justify-between items-end mb-6 pb-6 border-b border-white/10">
              <div>
                <div className="text-[8pt] font-medium text-white/40 mb-1">Tax (2%)</div>
                <div className="text-[9.5pt] font-black text-white">$2.00</div>
              </div>
              <div className="text-center">
                <div className="text-[8pt] font-medium text-white/40 mb-1">Exchange fee (1%)</div>
                <div className="text-[9.5pt] font-black text-white">$1.00</div>
              </div>
              <div className="text-right">
                <div className="text-[8pt] font-medium text-white/40 mb-1">Total amount</div>
                <div className="text-[11pt] font-black text-white">£90.7</div>
              </div>
            </div>

            <button className="w-full py-4 bg-[#10B981] hover:bg-emerald-400 text-black rounded-2xl text-[10pt] font-black transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              Exchange
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v18M3 12h18M5 5l14 14M19 5L5 19" />
    </svg>
  );
}
