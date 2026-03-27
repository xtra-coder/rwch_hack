import React from 'react';
import { Activity, Zap, Shield, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export const Analyzer = () => {
  return (
    <div className="flex-1 flex flex-col gap-6 overflow-y-auto p-2 scrollbar-hide">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Vibe Score Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel rounded-xl p-6 border-accent/20 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Vibe Score</span>
            <Activity size={16} className="text-accent" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-mono font-bold text-accent tracking-tighter">84</span>
            <span className="text-xs font-mono text-zinc-500 uppercase">/ 100</span>
          </div>
          <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
            <div className="bg-accent h-full w-[84%] shadow-[0_0_10px_rgba(217,119,87,0.5)]" />
          </div>
          <p className="text-[10px] font-mono text-zinc-400 leading-relaxed">
            Your current code vibe is optimal. High readability and low technical debt detected in the last 500 lines.
          </p>
        </motion.div>

        {/* Complexity Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel rounded-xl p-6 border-blue-500/20 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Complexity</span>
            <Zap size={16} className="text-blue-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-mono font-bold text-blue-500 tracking-tighter">LOW</span>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`h-8 w-full rounded ${i <= 2 ? 'bg-blue-500/40' : 'bg-zinc-800'}`} />
            ))}
          </div>
          <p className="text-[10px] font-mono text-zinc-400 leading-relaxed">
            Cyclomatic complexity is well within limits. Logic flow is straightforward and maintainable.
          </p>
        </motion.div>

        {/* Security Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel rounded-xl p-6 border-purple-500/20 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Security</span>
            <Shield size={16} className="text-purple-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-mono font-bold text-purple-500 tracking-tighter">SAFE</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            0 Vulnerabilities Found
          </div>
          <p className="text-[10px] font-mono text-zinc-400 leading-relaxed">
            No sensitive keys or insecure patterns detected in the current workspace. System integrity verified.
          </p>
        </motion.div>
      </div>

      {/* Detailed Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-panel rounded-xl p-6 flex flex-col gap-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Vibe Distribution</h3>
            <PieChart size={16} className="text-zinc-500" />
          </div>
          <div className="flex-1 flex items-center justify-center py-8">
            <div className="relative w-48 h-48 rounded-full border-[12px] border-zinc-900 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-[12px] border-accent border-t-transparent border-r-transparent transform rotate-45" />
              <div className="text-center">
                <div className="text-2xl font-mono font-bold">72%</div>
                <div className="text-[8px] font-mono text-zinc-500 uppercase">Clean Code</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-[10px] font-mono text-zinc-400">Logic (72%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-[10px] font-mono text-zinc-400">Structure (18%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500" />
              <span className="text-[10px] font-mono text-zinc-400">Comments (6%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-[10px] font-mono text-zinc-400">Debt (4%)</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-panel rounded-xl p-6 flex flex-col gap-6"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest">Performance Trend</h3>
            <TrendingUp size={16} className="text-zinc-500" />
          </div>
          <div className="flex-1 flex flex-col gap-4 justify-end py-4">
            <div className="flex items-end gap-2 h-32">
              {[40, 65, 45, 80, 55, 90, 84].map((val, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-accent/20 border-t border-accent/40 rounded-t transition-all hover:bg-accent/40 group relative"
                  style={{ height: `${val}%` }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[8px] font-mono bg-black px-1 rounded">
                    {val}%
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[8px] font-mono text-zinc-600 uppercase tracking-tighter">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          <p className="text-[10px] font-mono text-zinc-500 italic">
            * Vibe performance has increased by 12% compared to last week.
          </p>
        </motion.div>
      </div>
    </div>
  );
};
