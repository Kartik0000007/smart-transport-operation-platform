import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: LucideIcon;
  chart?: ReactNode;
  index?: number;
}

export default function StatCard({ title, value, change, changeType = 'neutral', icon: Icon, chart, index = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass glass-hover rounded-3xl p-5 transition-all duration-300 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-text-muted text-xs font-medium uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold mt-1 text-text-primary">{value}</p>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-lime-dim flex items-center justify-center group-hover:scale-110 transition-transform">
            <Icon className="w-5 h-5 text-lime" />
          </div>
        )}
      </div>
      {change && (
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${changeType === 'up' ? 'text-lime' : changeType === 'down' ? 'text-red-400' : 'text-text-muted'}`}>
            {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : '→'} {change}
          </span>
          <span className="text-text-muted text-xs">vs last week</span>
        </div>
      )}
      {chart && <div className="mt-3">{chart}</div>}
      <div className="mt-3">
        <div className="w-full h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(Number(value) / 2, 100)}%` }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 + index * 0.1 }}
            className="h-full rounded-full bg-gradient-to-r from-lime/80 to-lime"
          />
        </div>
      </div>
    </motion.div>
  );
}
