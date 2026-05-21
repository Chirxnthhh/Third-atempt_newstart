import { useMemo, useState } from 'react';
import { Bell, Search, Star } from 'lucide-react';
import { useTradingStore } from './store/useTradingStore';

export const App = () => {
  const { assets, suggestions, favorites, toggleFavorite, sortBy, setSortBy } = useTradingStore();
  const [query, setQuery] = useState('');
  const [capital, setCapital] = useState(1000);
  const [size, setSize] = useState(25);
  const [lev, setLev] = useState(10);

  const filtered = useMemo(() => assets.filter(a => (a.ticker+a.name).toLowerCase().includes(query.toLowerCase())).slice(0,80), [assets, query]);
  const sorted = useMemo(() => [...suggestions].sort((a,b) => (b as any)[sortBy] - (a as any)[sortBy]), [suggestions, sortBy]);
  const profit = (capital * (size/100) * lev * 0.032).toFixed(2);
  const loss = (capital * (size/100) * lev * 0.009).toFixed(2);

  return <div className='min-h-screen bg-slate-950 text-slate-100 p-6'>
    <header className='rounded-2xl border border-indigo-500/30 p-5 bg-slate-900/70 shadow-neon flex justify-between'>
      <div><h1 className='text-3xl font-semibold'>Butterfly Chats</h1><p className='text-indigo-300'>lock in chiranth</p></div>
      <button className='px-4 py-2 rounded-xl bg-indigo-600/40 border border-indigo-300/40' onClick={() => (window as any).desktopAPI?.notify('Strong setup detected','High confidence multi-timeframe confirmation on TSLA.') }><Bell className='inline mr-2' size={16}/>Enable alerts</button>
    </header>
    <div className='grid grid-cols-12 gap-4 mt-4'>
      <aside className='col-span-3 rounded-2xl p-4 bg-slate-900/60 border border-slate-700'>
        <p className='font-semibold mb-2'>Welcome</p><p className='text-sm text-slate-400'>AI trading assistant. Manual execution only.</p>
        <div className='mt-4 relative'><Search className='absolute left-2 top-3' size={14}/><input className='w-full bg-slate-800 rounded-xl py-2 pl-7 pr-3 border border-slate-700' placeholder='Search ticker / name' value={query} onChange={e=>setQuery(e.target.value)} /></div>
        <div className='max-h-64 overflow-auto mt-3 space-y-2 pr-1'>{filtered.map(a => <div key={a.id} className='bg-slate-800/70 rounded-lg p-2 text-sm'><div className='font-medium'>{a.ticker}</div><div className='text-slate-400 text-xs'>{a.name} • {a.exchange}</div></div>)}</div>
      </aside>
      <main className='col-span-6 rounded-2xl p-4 bg-slate-900/60 border border-slate-700'>
        <div className='flex justify-between items-center'><h2 className='font-semibold'>Live Trade Opportunities</h2><select className='bg-slate-800 border border-slate-700 rounded-lg p-2' value={sortBy} onChange={e=>setSortBy(e.target.value)}><option value='successRate'>Success rate</option><option value='confidence'>Confidence</option><option value='volatility'>Volatility</option></select></div>
        <div className='mt-3 space-y-3'>{sorted.map(s => <article key={s.id} className='rounded-xl p-3 bg-slate-800/60 border border-slate-700'>
          <div className='flex justify-between'><div className='font-medium'>{s.assetId} • {s.signal}</div><button onClick={()=>toggleFavorite(s.assetId)}><Star size={16} className={favorites.includes(s.assetId) ? 'fill-yellow-300 text-yellow-300' : ''}/></button></div>
          <div className='text-xs text-slate-300'>Entry {s.entry.toFixed(2)} | SL {s.stopLoss.toFixed(2)} | TP {s.takeProfit.toFixed(2)} | RR {Math.abs((s.takeProfit-s.entry)/(s.entry-s.stopLoss)).toFixed(2)}</div>
          <div className='text-xs text-indigo-300 mt-1'>{s.strategy} · {s.timeframe} · Confidence {s.confidence}% · Success {s.successRate}%</div>
          <p className='text-xs text-slate-400 mt-2'>{s.explanation}</p>
        </article>)}</div>
      </main>
      <section className='col-span-3 rounded-2xl p-4 bg-slate-900/60 border border-slate-700'>
        <h3 className='font-semibold'>Leverage Calculator</h3>
        <label className='text-xs text-slate-400'>Capital</label><input type='number' className='w-full bg-slate-800 rounded p-2 mb-2' value={capital} onChange={e=>setCapital(+e.target.value || 0)} />
        <label className='text-xs text-slate-400'>Position %</label><input type='number' className='w-full bg-slate-800 rounded p-2 mb-2' value={size} onChange={e=>setSize(+e.target.value || 0)} />
        <label className='text-xs text-slate-400'>Leverage ({lev}x)</label><input type='range' min={1} max={100} className='w-full mb-3' value={lev} onChange={e=>setLev(+e.target.value)} />
        <div className='rounded-xl bg-emerald-900/20 border border-emerald-700 p-2 text-sm'>TP Hit: +₹{profit}</div>
        <div className='rounded-xl bg-rose-900/20 border border-rose-700 p-2 text-sm mt-2'>SL Hit: -₹{loss}</div>
      </section>
    </div>
  </div>;
};
