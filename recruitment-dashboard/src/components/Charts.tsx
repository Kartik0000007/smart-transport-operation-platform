import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { weeklyApplications, candidateActivity } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color?: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl p-3" style={{ background: '#1A1A1A', border: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-text-muted text-[10px] mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-xs font-semibold" style={{ color: p.color || '#C7FF3D' }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function WeeklyApplicationsChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass glass-hover rounded-3xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-text-muted text-xs font-medium uppercase tracking-wider">Applications</p>
          <p className="text-lg font-bold text-text-primary">This Week</p>
        </div>
        <div className="flex gap-1">
          {['D', 'W', 'M'].map((t) => (
            <button key={t} className={`px-3 py-1 rounded-lg text-[10px] font-semibold ${t === 'W' ? 'bg-lime text-bg-primary' : 'bg-bg-glass text-text-muted border border-border-glass'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={weeklyApplications} barCategoryGap="25%">
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C7FF3D" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#C7FF3D" stopOpacity={0.4} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#5A5A5A', fontSize: 10 }} />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <Bar dataKey="applications" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

function CandidateActivityChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass glass-hover rounded-3xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-text-muted text-xs font-medium uppercase tracking-wider">Candidate Activity</p>
          <p className="text-lg font-bold text-text-primary">Last 7 Days</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-lime" /><span className="text-[10px] text-text-muted">Active</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-white/30" /><span className="text-[10px] text-text-muted">New</span></div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={candidateActivity}>
          <defs>
            <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C7FF3D" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#C7FF3D" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.1} />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#5A5A5A', fontSize: 10 }} />
          <YAxis hide />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="active" stroke="#C7FF3D" fill="url(#activeGrad)" strokeWidth={2} name="Active" />
          <Area type="monotone" dataKey="new" stroke="rgba(255,255,255,0.3)" fill="url(#newGrad)" strokeWidth={1.5} name="New" strokeDasharray="4 4" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export default function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <WeeklyApplicationsChart />
      <CandidateActivityChart />
    </div>
  );
}
