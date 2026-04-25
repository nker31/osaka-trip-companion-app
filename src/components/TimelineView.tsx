import { useState } from 'react';
import { ChevronDown, ChevronUp, Copy } from 'lucide-react';

const TimelineView = ({ data, onCopy }: { data: any, onCopy: (text: string) => void }) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopy(text);
  };

  return (
    <div className="p-4 space-y-4">
      {data.itinerary.map((day: any) => (
        <div 
          key={day.day} 
          className="border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900/30 shadow-sm transition-all"
        >
          <button 
            onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
            className={`w-full p-4 flex items-center justify-between hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors ${expandedDay === day.day ? 'bg-neutral-50 dark:bg-neutral-800/50' : ''}`}
          >
            <div className="flex flex-col items-start text-left">
              <span className="text-[10px] text-blue-600 dark:text-blue-500 font-bold uppercase tracking-wider">Day {day.day} • {day.date}</span>
              <span className="text-lg font-bold">{day.title}</span>
            </div>
            {expandedDay === day.day ? <ChevronUp size={20} className="text-neutral-400" /> : <ChevronDown size={20} className="text-neutral-400" />}
          </button>

          {expandedDay === day.day && (
            <div className="p-4 pt-0 border-t border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-950/50">
              <p className="text-sm text-neutral-500 dark:text-neutral-400 my-4 italic font-medium leading-relaxed">"{day.focus}"</p>
              <div className="space-y-4 ml-2 border-l-2 border-neutral-100 dark:border-neutral-800">
                {day.items.map((item: any, idx: number) => (
                  <div key={idx} className="relative pl-4 pb-4 last:pb-0">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-widest block mb-1">{item.time}</span>
                    <button 
                      onClick={() => handleCopy(item.location || item.activity)}
                      className="text-left group"
                    >
                      <span className="text-sm font-bold text-neutral-800 dark:text-neutral-200 group-active:text-blue-500 transition-colors flex items-center gap-2">
                        {item.activity}
                        <Copy size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TimelineView;
