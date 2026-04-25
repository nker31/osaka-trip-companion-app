import { useState, useEffect } from 'react';
import { Plus, Trash2, CreditCard, Wallet, Smartphone, Banknote } from 'lucide-react';

interface Expense {
  id: number;
  amount: number;
  currency: 'YEN' | 'THB';
  note: string;
  paymentMethod: 'Cash' | 'Credit Card' | 'Travel Card' | 'IC Card';
}

const BudgetView = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<'YEN' | 'THB'>('YEN');
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Credit Card' | 'Travel Card' | 'IC Card'>('Cash');
  const [note, setNote] = useState('');

  const RATE = 0.2; // 1 JPY = 0.2 THB

  useEffect(() => {
    const saved = localStorage.getItem('osaka_expenses');
    if (saved) setExpenses(JSON.parse(saved));
  }, []);

  const addExpense = () => {
    if (!amount) return;
    const newExpense: Expense = {
      id: Date.now(),
      amount: parseFloat(amount),
      currency,
      paymentMethod,
      note: note || 'Misc'
    };
    const updated = [newExpense, ...expenses];
    setExpenses(updated);
    localStorage.setItem('osaka_expenses', JSON.stringify(updated));
    setAmount('');
    setNote('');
  };

  const removeExpense = (id: number) => {
    const updated = expenses.filter(e => e.id !== id);
    setExpenses(updated);
    localStorage.setItem('osaka_expenses', JSON.stringify(updated));
  };

  const totalYen = expenses.filter(e => e.currency === 'YEN').reduce((acc, curr) => acc + curr.amount, 0);
  const totalThb = expenses.filter(e => e.currency === 'THB').reduce((acc, curr) => acc + curr.amount, 0);
  
  // Grand total in THB (THB + (YEN * 0.2))
  const grandTotalThb = totalThb + (totalYen * RATE);

  const getMethodIcon = (method: string) => {
    switch(method) {
      case 'Cash': return <Banknote size={14} />;
      case 'Credit Card': return <CreditCard size={14} />;
      case 'Travel Card': return <Wallet size={14} />;
      case 'IC Card': return <Smartphone size={14} />;
      default: return <Banknote size={14} />;
    }
  };

  const getMethodColor = (method: string) => {
    switch(method) {
      case 'Cash': return 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20';
      case 'Credit Card': return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
      case 'Travel Card': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'IC Card': return 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20';
      default: return 'bg-neutral-500/10 text-neutral-500 border-neutral-500/20';
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Grand Total Box */}
      <div className="bg-blue-600 p-6 rounded-2xl shadow-lg shadow-blue-500/20 text-white transition-colors">
        <span className="text-xs font-bold uppercase tracking-widest opacity-80 block mb-1">Trip Grand Total (฿)</span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black">฿{grandTotalThb.toLocaleString()}</span>
          <span className="text-[10px] font-bold opacity-60 italic">(Rate: 1 JPY = 0.2 THB)</span>
        </div>
        <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase opacity-60 block">Total JPY</span>
            <span className="text-sm font-bold">¥{totalYen.toLocaleString()}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase opacity-60 block">Total THB</span>
            <span className="text-sm font-bold">฿{totalThb.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4 transition-colors">
        <h4 className="font-bold text-sm uppercase tracking-wider text-neutral-500">Add Expense</h4>
        <div className="flex gap-2">
          <input 
            type="number" 
            inputMode="decimal"
            placeholder="0.00" 
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl p-3 font-bold placeholder:text-neutral-400 focus:ring-2 focus:ring-blue-500 dark:text-neutral-100 transition-colors"
          />
          <select 
            value={currency}
            onChange={(e) => setCurrency(e.target.value as 'YEN' | 'THB')}
            className="bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl px-4 py-3 font-bold text-sm focus:ring-2 focus:ring-blue-500 dark:text-neutral-100 transition-colors"
          >
            <option value="YEN">YEN</option>
            <option value="THB">THB</option>
          </select>
        </div>

        <div>
          <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-2">Paid By</label>
          <div className="grid grid-cols-2 gap-2">
            {['Cash', 'Credit Card', 'Travel Card', 'IC Card'].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method as any)}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-[11px] font-bold transition-all ${
                  paymentMethod === method 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                    : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {getMethodIcon(method)}
                {method}
              </button>
            ))}
          </div>
        </div>

        <input 
          type="text" 
          placeholder="What was it for?" 
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full bg-neutral-100 dark:bg-neutral-800 border-none rounded-xl p-3 font-bold placeholder:text-neutral-400 focus:ring-2 focus:ring-blue-500 dark:text-neutral-100 transition-colors"
        />
        <button 
          onClick={addExpense}
          className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-[0.98] transition-all"
        >
          <Plus size={18} />
          ADD TO LOG
        </button>
      </div>

      <div className="space-y-3">
        <h4 className="font-bold text-sm uppercase tracking-wider text-neutral-500">Recent Expenses</h4>
        {expenses.length === 0 ? (
          <div className="bg-neutral-100 dark:bg-neutral-900/50 rounded-2xl p-12 text-center border border-dashed border-neutral-200 dark:border-neutral-800 transition-colors">
            <p className="text-neutral-400 text-sm font-bold uppercase tracking-widest">No expenses logged</p>
          </div>
        ) : (
          <div className="space-y-2">
            {expenses.map(expense => (
              <div key={expense.id} className="bg-white dark:bg-neutral-900/50 p-4 rounded-xl flex justify-between items-center border border-neutral-200 dark:border-neutral-800 shadow-sm transition-colors">
                <div className="flex-1">
                  <p className="font-bold text-neutral-800 dark:text-neutral-200">{expense.note}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md border text-[9px] font-black uppercase ${getMethodColor(expense.paymentMethod)}`}>
                      {getMethodIcon(expense.paymentMethod)}
                      {expense.paymentMethod}
                    </span>
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{new Date(expense.id).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className={`font-black block ${expense.currency === 'YEN' ? 'text-blue-600 dark:text-blue-400' : 'text-green-600 dark:text-green-400'}`}>
                      {expense.currency === 'YEN' ? '¥' : '฿'}{expense.amount.toLocaleString()}
                    </span>
                    {expense.currency === 'YEN' && (
                      <span className="text-[9px] font-bold text-neutral-400 uppercase italic">
                        ≈ ฿{(expense.amount * RATE).toFixed(0)}
                      </span>
                    )}
                  </div>
                  <button onClick={() => removeExpense(expense.id)} className="text-neutral-300 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetView;
