import { motion } from 'framer-motion';
import { useState } from 'react';

const filters = ['This Week', 'Remote', 'Salary Range', 'Full Time', 'Senior Level'];

export default function FilterBar() {
  const [active, setActive] = useState('This Week');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="flex flex-wrap gap-2"
    >
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActive(filter)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
            active === filter
              ? 'bg-lime text-bg-primary border-lime shadow-[0_0_20px_rgba(199,255,61,0.2)]'
              : 'bg-bg-glass border-border-glass text-text-secondary hover:border-lime/30 hover:text-text-primary'
          }`}
        >
          {filter}
        </button>
      ))}
    </motion.div>
  );
}
