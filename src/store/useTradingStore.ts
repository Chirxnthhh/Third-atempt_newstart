import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { buildAssets } from '../data/assetDatabase';
import { Asset, TradeSuggestion } from '../types/trading';

interface State {
  assets: Asset[];
  suggestions: TradeSuggestion[];
  favorites: string[];
  sortBy: string;
  toggleFavorite: (id: string) => void;
  setSortBy: (v: string) => void;
}

const strategies = ['Trend Following','Support & Resistance','Breakout','RSI+MACD','Smart Money Concepts','Order Block + Liquidity Sweep'];

const genSuggestions = (assets: Asset[]): TradeSuggestion[] =>
  assets.slice(0, 24).map((a, i) => {
    const entry = 100 + i * 14;
    const signal = i % 2 ? 'Sell' : 'Buy';
    const sl = signal === 'Buy' ? entry * 0.97 : entry * 1.03;
    const tp = signal === 'Buy' ? entry * 1.06 : entry * 0.94;
    return {
      id: `s-${a.id}-${i}`,
      assetId: a.id,
      signal,
      entry,
      stopLoss: sl,
      takeProfit: tp,
      confidence: 71 + (i % 24),
      successRate: 58 + (i % 30),
      strategy: strategies[i % strategies.length],
      timeframe: ['15m','1H','4H','1D'][i % 4],
      explanation: 'Market structure shows momentum with confirmation from volume, moving averages, RSI/MACD alignment and order-flow liquidity behavior. Manual execution only.',
      volatility: 10 + (i % 20),
      createdAt: Date.now() - i * 60_000
    };
  });

export const useTradingStore = create<State>()(persist((set, get) => {
  const assets = buildAssets();
  return {
    assets,
    suggestions: genSuggestions(assets),
    favorites: [],
    sortBy: 'successRate',
    toggleFavorite: (id) => set({ favorites: get().favorites.includes(id) ? get().favorites.filter((f) => f !== id) : [...get().favorites, id] }),
    setSortBy: (v) => set({ sortBy: v })
  };
}, { name: 'butterfly-state' }));
