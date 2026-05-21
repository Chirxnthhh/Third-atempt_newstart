export type AssetType = 'Stock' | 'Future' | 'Forex' | 'Crypto' | 'ETF' | 'Index';
export type Signal = 'Buy' | 'Sell';

export interface Asset {
  id: string;
  ticker: string;
  name: string;
  exchange: string;
  type: AssetType;
}

export interface TradeSuggestion {
  id: string;
  assetId: string;
  signal: Signal;
  entry: number;
  stopLoss: number;
  takeProfit: number;
  confidence: number;
  successRate: number;
  strategy: string;
  timeframe: string;
  explanation: string;
  volatility: number;
  createdAt: number;
}
