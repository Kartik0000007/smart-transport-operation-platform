import TopNav from './components/TopNav';
import HeroSection from './components/HeroSection';
import Charts from './components/Charts';
import JobGrid from './components/JobGrid';

function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <TopNav />
      <main className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 space-y-8">
        <HeroSection />
        <Charts />
        <JobGrid />
      </main>
      <footer className="text-center py-6 text-text-muted text-xs border-t border-border-glass">
        Orion AI Recruitment Dashboard &copy; 2026
      </footer>
    </div>
  );
}

export default App;
