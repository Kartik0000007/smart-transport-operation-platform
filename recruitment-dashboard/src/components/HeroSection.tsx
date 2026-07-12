import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, TrendingUp } from 'lucide-react';
import StatCard from './StatCard';
import { Users, Zap, Briefcase } from 'lucide-react';
import { salaryData, weeklyApplications } from '../data/mockData';
import { BarChart, Bar } from 'recharts';

function SalaryChart() {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <AreaChart data={salaryData}>
        <defs>
          <linearGradient id="salaryGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C7FF3D" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#C7FF3D" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#5A5A5A', fontSize: 10 }} />
        <YAxis hide />
        <Tooltip
          contentStyle={{ background: '#1A1A1A', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, fontSize: 12 }}
          labelStyle={{ color: '#A0A0A0' }}
        />
        <Area type="monotone" dataKey="max" stroke="rgba(199,255,61,0.2)" fill="none" strokeWidth={1} strokeDasharray="3 3" />
        <Area type="monotone" dataKey="avg" stroke="#C7FF3D" fill="url(#salaryGrad)" strokeWidth={2} />
        <Area type="monotone" dataKey="min" stroke="rgba(199,255,61,0.2)" fill="none" strokeWidth={1} strokeDasharray="3 3" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function MiniBarChart() {
  return (
    <ResponsiveContainer width="100%" height={40}>
      <BarChart data={weeklyApplications.slice(0, 5)}>
        <Bar dataKey="applications" fill="#C7FF3D" radius={[2, 2, 0, 0]} opacity={0.6} />
      </BarChart>
    </ResponsiveContainer>
  );
}

function IsometricIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative">
        <svg viewBox="0 0 400 300" className="w-full h-full opacity-80">
          <defs>
            <linearGradient id="cityGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C7FF3D" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#C7FF3D" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="cityGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* Ground grid */}
          {[...Array(8)].map((_, i) => (
            <line key={`h${i}`} x1="50" y1={180 + i * 12} x2="350" y2={180 + i * 12} stroke="rgba(199,255,61,0.06)" strokeWidth="0.5" />
          ))}
          {[...Array(12)].map((_, i) => (
            <line key={`v${i}`} x1={50 + i * 27} y1="180" x2={20 + i * 27} y2="280" stroke="rgba(199,255,61,0.06)" strokeWidth="0.5" />
          ))}
          {/* Buildings - isometric style */}
          <rect x="100" y="120" width="30" height="60" rx="3" fill="url(#cityGrad1)" filter="url(#glow)" />
          <rect x="100" y="120" width="30" height="4" rx="2" fill="#C7FF3D" opacity="0.6" />
          <rect x="140" y="100" width="25" height="80" rx="3" fill="url(#cityGrad2)" />
          <rect x="140" y="100" width="25" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
          <rect x="175" y="130" width="35" height="50" rx="3" fill="url(#cityGrad1)" filter="url(#glow)" />
          <rect x="175" y="130" width="35" height="3" rx="1.5" fill="#C7FF3D" opacity="0.5" />
          <rect x="220" y="110" width="28" height="70" rx="3" fill="url(#cityGrad2)" />
          <rect x="260" y="140" width="32" height="40" rx="3" fill="url(#cityGrad1)" opacity="0.7" />
          {/* Floating particles */}
          <circle cx="130" cy="90" r="2" fill="#C7FF3D" opacity="0.6" filter="url(#glow)">
            <animate attributeName="cy" values="90;80;90" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="200" cy="70" r="1.5" fill="#C7FF3D" opacity="0.4">
            <animate attributeName="cy" values="70;60;70" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="250" cy="85" r="2.5" fill="#C7FF3D" opacity="0.3" filter="url(#glow)">
            <animate attributeName="cy" values="85;75;85" dur="3.5s" repeatCount="indefinite" />
          </circle>
          {/* Connection lines */}
          <path d="M115 140 Q160 80 232 130" stroke="#C7FF3D" strokeWidth="0.8" fill="none" opacity="0.3" strokeDasharray="4 4">
            <animate attributeName="stroke-dashoffset" values="0;-8" dur="1s" repeatCount="indefinite" />
          </path>
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left - Title + Salary Chart */}
      <div className="lg:col-span-4 space-y-5">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full bg-lime-dim text-lime text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI Powered
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            YOUR JOB<br />
            <span className="gradient-text">MATCH</span>
          </h1>
          <p className="text-text-muted text-sm mt-3 max-w-xs">AI-driven insights to find your perfect career opportunity.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-3xl p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-text-muted text-xs font-medium uppercase tracking-wider">Salary Expectation</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-xl font-bold">$150k</span>
                <span className="text-lime text-xs font-semibold flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12%</span>
              </div>
            </div>
          </div>
          <SalaryChart />
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-lime" /><span className="text-[10px] text-text-muted">Average</span></div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-0.5 rounded bg-lime/30" /><span className="text-[10px] text-text-muted">Range</span></div>
          </div>
        </motion.div>
      </div>

      {/* Center - 3D Illustration */}
      <div className="lg:col-span-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass rounded-3xl p-5 h-full min-h-[300px] flex items-center justify-center relative overflow-hidden"
        >
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 30%, rgba(199,255,61,0.05) 0%, transparent 60%)' }} />
          <IsometricIllustration />
        </motion.div>
      </div>

      {/* Right - Stat Cards */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        <StatCard
          title="Candidates Online"
          value="2,847"
          change="+142 today"
          changeType="up"
          icon={Users}
          index={0}
        />
        <StatCard
          title="Orion Index"
          value="94.2"
          change="+2.1 pts"
          changeType="up"
          icon={Zap}
          chart={<MiniBarChart />}
          index={1}
        />
        <StatCard
          title="Active Vacancies"
          value="186"
          change="+23 new"
          changeType="up"
          icon={Briefcase}
          index={2}
        />
      </div>
    </div>
  );
}
