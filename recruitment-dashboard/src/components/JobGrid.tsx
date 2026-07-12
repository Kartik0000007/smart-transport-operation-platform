import JobCard from './JobCard';
import FilterBar from './FilterBar';
import { jobCards } from '../data/mockData';
import { motion } from 'framer-motion';

export default function JobGrid() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.5 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5"
      >
        <div>
          <h2 className="text-xl font-bold text-text-primary">Recommended Jobs</h2>
          <p className="text-text-muted text-xs mt-1">Curated by Orion AI based on your profile</p>
        </div>
        <FilterBar />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {jobCards.map((job, i) => (
          <JobCard key={job.id} {...job} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 text-center"
      >
        <button className="px-8 py-3 rounded-2xl border border-border-glass text-text-secondary text-sm font-medium hover:border-lime/30 hover:text-text-primary transition-all duration-300">
          Load More Jobs
        </button>
      </motion.div>
    </div>
  );
}
