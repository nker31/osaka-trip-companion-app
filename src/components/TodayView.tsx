import { MapPin, Navigation, Copy } from 'lucide-react';

interface ItineraryItem {
  time: string;
  activity: string;
  type: string;
  location?: string;
}

interface Day {
  day: number;
  date: string;
  title: string;
  focus: string;
  items: ItineraryItem[];
}

const TodayView = ({ data, onCopy }: { data: any, onCopy: (text: string) => void }) => {
  const today = new Date();
  const dateString = today.toISOString().split('T')[0];
  
  const currentDay = data.itinerary.find((d: Day) => d.date === dateString) || data.itinerary[0];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopy(text);
  };

  return (
    <div className="p-4 space-y-6">
      <div className="bg-blue-600/10 dark:bg-blue-600/20 border border-blue-500/30 p-4 rounded-xl">
        <h2 className="text-blue-500 dark:text-blue-400 font-semibold text-sm uppercase tracking-wider">Current Day</h2>
        <h3 className="text-2xl font-bold mt-1">Day {currentDay.day}: {currentDay.title}</h3>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-2 font-medium italic">"{currentDay.focus}"</p>
      </div>

      <div className="space-y-4">
        <h4 className="text-lg font-bold flex items-center gap-2">
          <MapPin size={20} className="text-blue-500" />
          Itinerary
        </h4>
        
        <div className="relative border-l-2 border-neutral-200 dark:border-neutral-800 ml-3 space-y-8 pb-4">
          {currentDay.items.map((item: ItineraryItem, idx: number) => (
            <div key={idx} className="relative pl-6">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-neutral-950 border-2 border-neutral-300 dark:border-neutral-800" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-500 uppercase tracking-widest">{item.time}</span>
                <button 
                  onClick={() => handleCopy(item.location || item.activity)}
                  className="text-left group"
                >
                  <span className="text-lg font-bold group-active:text-blue-500 transition-colors flex items-center gap-2">
                    {item.activity}
                    <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400" />
                  </span>
                </button>
                <div className="flex items-center gap-4 mt-2">
                  <button 
                    onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(item.location || item.activity)}`, '_blank')}
                    className="flex items-center gap-1 text-[10px] font-bold text-neutral-500 hover:text-blue-500 transition-colors"
                  >
                    <Navigation size={12} />
                    DIRECTIONS
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
        <h4 className="font-bold text-sm text-neutral-500 uppercase tracking-wider mb-2">Staying At:</h4>
        <button 
          onClick={() => handleCopy(data.hotel.address)}
          className="text-left w-full group"
        >
          <p className="font-bold group-active:text-blue-500 transition-colors">{data.hotel.name}</p>
          <p className="text-sm text-neutral-500 mt-1 flex items-center gap-2">
            {data.hotel.address}
            <Copy size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </p>
        </button>
        <button 
          onClick={() => handleCopy(data.hotel.addressJapanese)}
          className="w-full mt-4 py-3 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-xs font-bold hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors uppercase tracking-widest"
        >
          Copy Japanese Address
        </button>
      </div>
    </div>
  );
};

export default TodayView;
