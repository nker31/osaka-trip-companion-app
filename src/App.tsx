import { useState, useEffect } from 'react';
import { Calendar, MapPin, Wallet, Clock, Sun, Moon, Check } from 'lucide-react';
import TodayView from './components/TodayView';
import TimelineView from './components/TimelineView';
import PassesView from './components/PassesView';
import BudgetView from './components/BudgetView';
import itineraryData from './data/itinerary.json';

function App() {
  const [activeTab, setActiveTab] = useState('today');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [copyToast, setCopyToast] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('osaka_theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    localStorage.setItem('osaka_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const showCopyToast = (text: string) => {
    setCopyToast(text);
    setTimeout(() => setCopyToast(null), 2000);
  };

  const renderView = () => {
    switch (activeTab) {
      case 'today': return <TodayView data={itineraryData} onCopy={showCopyToast} />;
      case 'timeline': return <TimelineView data={itineraryData} onCopy={showCopyToast} />;
      case 'passes': return <PassesView data={itineraryData} onCopy={showCopyToast} />;
      case 'budget': return <BudgetView />;
      default: return <TodayView data={itineraryData} onCopy={showCopyToast} />;
    }
  };

  const tabs = [
    { id: 'today', icon: Clock, label: 'Today' },
    { id: 'timeline', icon: Calendar, label: 'Timeline' },
    { id: 'passes', icon: MapPin, label: 'Passes' },
    { id: 'budget', icon: Wallet, label: 'Budget' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 pb-20 transition-colors duration-300">
      <header className="p-4 border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/50 sticky top-0 z-10 backdrop-blur-md flex justify-between items-center">
        <div className="w-8"></div>
        <h1 className="text-xl font-bold">{itineraryData.tripName}</h1>
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        {renderView()}
      </main>

      {copyToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium z-50 animate-in fade-in slide-in-from-bottom-4">
          <Check size={16} />
          Copied: {copyToast.length > 20 ? copyToast.substring(0, 20) + '...' : copyToast}
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 max-w-[500px] mx-auto bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 safe-bottom z-10">
        <div className="flex justify-around items-center h-16">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors ${
                activeTab === id ? 'text-blue-500' : 'text-neutral-400 dark:text-neutral-500'
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] mt-1 uppercase tracking-wider font-bold">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;
