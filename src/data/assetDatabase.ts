import { Asset, AssetType } from '../types/trading';

const bases = ['Alpha','Quantum','Nova','Zenith','Nimbus','Astra','Vertex','Pulse','Crest'];
const exchanges = ['NYSE','NASDAQ','NSE','BSE','CME','CBOT','Binance','FOREX'];
const types: AssetType[] = ['Stock','Future','Forex','Crypto','ETF','Index'];

export const buildAssets = (count = 7000): Asset[] => {
  const seed: Asset[] = [
    { id: 'TSLA', ticker: 'TSLA', name: 'Tesla Inc', exchange: 'NASDAQ', type: 'Stock' },
    { id: 'RELIANCE.NS', ticker: 'RELIANCE.NS', name: 'Reliance Industries', exchange: 'NSE', type: 'Stock' },
    { id: 'XAUUSD', ticker: 'XAUUSD', name: 'Gold Spot', exchange: 'FOREX', type: 'Forex' },
    { id: 'NIFTY50', ticker: 'NIFTY50', name: 'NIFTY 50', exchange: 'NSE', type: 'Index' }
  ];
  for (let i=0;i<count;i++) {
    const base = bases[i % bases.length];
    const ex = exchanges[i % exchanges.length];
    const type = types[i % types.length];
    seed.push({
      id: `${base}-${i}`,
      ticker: `${base.slice(0,3).toUpperCase()}${i}.${ex.slice(0,2)}`,
      name: `${base} ${type} ${i}`,
      exchange: ex,
      type
    });
  }
  return seed;
};
