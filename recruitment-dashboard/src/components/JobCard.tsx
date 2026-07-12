import { motion } from 'framer-motion';
import { Heart, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';
import CircularProgress from './CircularProgress';

interface JobCardProps {
  id: number;
  title: string;
  company: string;
  logo: string;
  logoColor: string;
  salary: string;
  type: string;
  level: string;
  location: string;
  match: number;
  posted: string;
  tags: string[];
  index?: number;
}

export default function JobCard({ title, company, logo, logoColor, salary, type, level, location, match, posted, tags, index = 0 }: JobCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass glass-hover rounded-3xl p-5 transition-all duration-300 group relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(199,255,61,0.03) 0%, transparent 60%)' }} />

      <div className="flex items-start justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white" style={{ background: logoColor }}>
            {logo}
          </div>
          <div>
            <h3 className="font-semibold text-text-primary text-sm leading-tight">{title}</h3>
            <p className="text-text-muted text-xs mt-0.5">{company}</p>
          </div>
        </div>
        <button onClick={() => setLiked(!liked)} className="p-2 rounded-xl hover:bg-white/5 transition-colors">
          <Heart className={`w-4 h-4 transition-colors ${liked ? 'fill-red-400 text-red-400' : 'text-text-muted'}`} />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 flex-wrap">
        <span className="px-2.5 py-1 rounded-lg bg-lime-dim text-lime text-[10px] font-semibold">{type}</span>
        <span className="px-2.5 py-1 rounded-lg bg-white/5 text-text-secondary text-[10px] font-semibold">{level}</span>
        <span className="px-2.5 py-1 rounded-lg bg-white/5 text-text-secondary text-[10px] font-semibold">{salary}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-border-glass text-text-muted text-[10px]">{tag}</span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-text-muted text-[11px]">
        <MapPin className="w-3 h-3" />
        <span>{location}</span>
        <span className="text-border-glass">•</span>
        <Clock className="w-3 h-3" />
        <span>{posted}</span>
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-border-glass">
        <CircularProgress value={match} size={40} strokeWidth={2.5} />
        <button className="px-5 py-2 rounded-xl bg-lime text-bg-primary text-xs font-bold hover:shadow-[0_0_20px_rgba(199,255,61,0.3)] transition-all duration-300 active:scale-95">
          Apply Now
        </button>
      </div>
    </motion.div>
  );
}
