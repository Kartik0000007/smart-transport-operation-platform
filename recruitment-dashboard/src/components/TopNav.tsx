import { motion } from 'framer-motion';
import { Search, Bell, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 border-b border-border-glass"
      style={{ background: 'rgba(11,11,11,0.8)', backdropFilter: 'blur(20px)' }}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-lime flex items-center justify-center">
          <span className="text-bg-primary font-extrabold text-sm">O</span>
        </div>
        <span className="text-lg font-bold hidden sm:block">Orion</span>
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search jobs, candidates, companies..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-glass border border-border-glass text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-lime/30 transition-colors"
          />
        </div>
      </div>

      <div className="hidden md:flex items-center gap-2">
        <button className="w-10 h-10 rounded-xl bg-bg-glass border border-border-glass flex items-center justify-center hover:border-lime/30 transition-colors relative">
          <Bell className="w-4 h-4 text-text-secondary" />
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-lime text-[8px] font-bold text-bg-primary flex items-center justify-center">3</span>
        </button>
        <button className="w-10 h-10 rounded-xl bg-bg-glass border border-border-glass flex items-center justify-center hover:border-lime/30 transition-colors">
          <Settings className="w-4 h-4 text-text-secondary" />
        </button>
        <div className="ml-2 w-10 h-10 rounded-xl bg-gradient-to-br from-lime/20 to-lime/5 border border-lime/20 flex items-center justify-center">
          <span className="text-lime font-bold text-sm">JD</span>
        </div>
      </div>

      <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden w-10 h-10 rounded-xl bg-bg-glass border border-border-glass flex items-center justify-center">
        {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 p-4 bg-bg-secondary border-b border-border-glass md:hidden"
        >
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-glass border border-border-glass text-sm text-text-primary placeholder:text-text-muted focus:outline-none" />
          </div>
          <div className="flex items-center gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-bg-glass border border-border-glass text-sm"><Bell className="w-4 h-4" /> Notifications</button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-bg-glass border border-border-glass text-sm"><Settings className="w-4 h-4" /> Settings</button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
