import { useState, useEffect } from 'react';
import { Plane, Home, Ticket, Plus, Trash2, Copy, X, Image as ImageIcon } from 'lucide-react';

interface CustomPass {
  id: number;
  name: string;
  image: string; // base64
}

const PassesView = ({ data, onCopy }: { data: any, onCopy: (text: string) => void }) => {
  const [customPasses, setCustomPasses] = useState<CustomPass[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newImage, setNewImage] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('osaka_custom_passes');
    if (saved) setCustomPasses(JSON.parse(saved));
  }, []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    onCopy(text);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addPass = () => {
    if (!newName || !newImage) return;
    const newPass: CustomPass = {
      id: Date.now(),
      name: newName,
      image: newImage
    };
    const updated = [...customPasses, newPass];
    setCustomPasses(updated);
    localStorage.setItem('osaka_custom_passes', JSON.stringify(updated));
    setNewName('');
    setNewImage(null);
    setIsAdding(false);
  };

  const removePass = (id: number) => {
    const updated = customPasses.filter(p => p.id !== id);
    setCustomPasses(updated);
    localStorage.setItem('osaka_custom_passes', JSON.stringify(updated));
  };

  return (
    <div className="p-4 space-y-6">
      {/* Flights */}
      <section className="space-y-3">
        <h4 className="text-lg font-bold flex items-center gap-2">
          <Plane size={20} className="text-blue-500" />
          Flights
        </h4>
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 space-y-4 shadow-sm transition-colors">
          <div>
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mb-1">Departure • {data.flights.departure.airline}</span>
            <p className="text-xs font-medium text-neutral-500">{data.flights.departure.date}</p>
            <button onClick={() => handleCopy(data.flights.departure.flightNumber)} className="text-left group flex items-center gap-2 mt-1">
              <p className="text-lg font-bold group-active:text-blue-500 transition-colors dark:text-neutral-100">{data.flights.departure.flightNumber}</p>
              <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400" />
            </button>
            <p className="text-sm font-bold text-neutral-400 mt-1 uppercase tracking-tight">{data.flights.departure.from} → {data.flights.departure.to}</p>
          </div>
          <div className="border-t border-neutral-100 dark:border-neutral-800 pt-4">
            <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block mb-1">Return • {data.flights.return.airline}</span>
            <p className="text-xs font-medium text-neutral-500">{data.flights.return.date}</p>
            <button onClick={() => handleCopy(data.flights.return.flightNumber)} className="text-left group flex items-center gap-2 mt-1">
              <p className="text-lg font-bold group-active:text-blue-500 transition-colors dark:text-neutral-100">{data.flights.return.flightNumber}</p>
              <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-neutral-400" />
            </button>
            <p className="text-sm font-bold text-neutral-400 mt-1 uppercase tracking-tight">{data.flights.return.from} → {data.flights.return.to}</p>
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section className="space-y-3">
        <h4 className="text-lg font-bold flex items-center gap-2">
          <Home size={20} className="text-blue-500" />
          Accommodation
        </h4>
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 shadow-sm transition-colors">
          <p className="text-lg font-bold dark:text-neutral-100">{data.hotel.name}</p>
          <button onClick={() => handleCopy(data.hotel.address)} className="text-left group w-full mt-1">
            <p className="text-sm text-neutral-500 group-active:text-blue-500 transition-colors leading-snug flex items-center gap-2">
              {data.hotel.address}
              <Copy size={14} className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
            </p>
          </button>
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-3 font-bold italic uppercase tracking-wider">{data.hotel.notes}</p>
        </div>
      </section>

      {/* Passes & Dynamic List */}
      <section className="space-y-3">
        <div className="flex justify-between items-center">
          <h4 className="text-lg font-bold flex items-center gap-2">
            <Ticket size={20} className="text-blue-500" />
            Passes & QR
          </h4>
          <button 
            onClick={() => setIsAdding(true)}
            className="p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors shadow-lg"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {data.passes.map((pass: any, idx: number) => (
            <div key={idx} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 flex justify-between items-center shadow-sm transition-colors">
              <span className="font-bold dark:text-neutral-100">{pass.name}</span>
              <span className="text-blue-600 dark:text-blue-500 font-bold">{pass.cost} {pass.currency}</span>
            </div>
          ))}

          {customPasses.map(pass => (
            <div key={pass.id} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-4 shadow-sm space-y-4 transition-colors">
              <div className="flex justify-between items-center">
                <span className="font-bold dark:text-neutral-100">{pass.name}</span>
                <button onClick={() => removePass(pass.id)} className="text-neutral-400 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="rounded-lg overflow-hidden border border-neutral-100 dark:border-neutral-800">
                <img src={pass.image} alt={pass.name} className="w-full h-auto" />
              </div>
            </div>
          ))}

          {data.passes.length === 0 && customPasses.length === 0 && (
            <div className="bg-neutral-100 dark:bg-neutral-900/50 rounded-2xl p-8 text-center border border-dashed border-neutral-200 dark:border-neutral-800 transition-colors">
              <p className="text-neutral-400 text-xs font-bold uppercase tracking-widest leading-relaxed">No passes added yet.<br/>Tap the "+" to add QR codes or documents.</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal for adding pass */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-neutral-900 w-full max-w-sm rounded-2xl p-6 space-y-6 animate-in zoom-in-95 duration-200 shadow-2xl border border-neutral-200 dark:border-neutral-800">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold dark:text-neutral-100">Add Pass / QR</h4>
              <button onClick={() => setIsAdding(false)} className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"><X size={24} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">Pass Name</label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Visit Japan Web QR"
                  className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl p-3 font-bold placeholder:text-neutral-400 focus:ring-2 focus:ring-blue-500 dark:text-neutral-100 transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">QR Image / Screenshot</label>
                {!newImage ? (
                  <label className="flex flex-col items-center justify-center w-full h-40 bg-neutral-100 dark:bg-neutral-800 rounded-xl border-2 border-dashed border-neutral-200 dark:border-neutral-700 cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <ImageIcon size={32} className="text-neutral-400 mb-2" />
                      <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Select Image</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                  </label>
                ) : (
                  <div className="relative rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700">
                    <img src={newImage} className="w-full h-40 object-cover" />
                    <button 
                      onClick={() => setNewImage(null)}
                      className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full transition-colors hover:bg-black/70"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={addPass}
              disabled={!newName || !newImage}
              className="w-full py-4 bg-blue-600 disabled:bg-neutral-300 dark:disabled:bg-neutral-800 text-white rounded-xl font-bold transition-all shadow-lg active:scale-95"
            >
              SAVE PASS
            </button>
          </div>
        </div>
      )}

      <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
        <p className="text-[10px] text-yellow-600 dark:text-yellow-500 leading-relaxed font-bold uppercase tracking-wider">
          ⚠️ GOLDEN WEEK NOTICE: Expect high crowds. It is highly recommended to book reserved seats for Airport — Hotel transport.
        </p>
      </div>
    </div>
  );
};

export default PassesView;
