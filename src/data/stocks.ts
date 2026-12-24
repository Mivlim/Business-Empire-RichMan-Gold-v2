// src/data/stocks.ts
import { Money, moneyFromDollars } from '../core/bigMoney';
import { getBrandLogo } from './media';
import type { StockMarketItem } from '../types/game';

interface StockBlueprint {
  id: string;
  ticker: string;
  name: string;
  domain: string;
  sector: string;
  color: string;
  minPrice: number;
  maxPrice: number;
  dividendPercentPerHour: number;
  totalShares: number;
}

export const STOCK_BLUEPRINTS: StockBlueprint[] = [
  { id: 'stk_01', ticker: 'KO', name: 'The Coca-Cola Company', domain: 'coca-cola.com', sector: 'Напитки', color: '#ef4444', minPrice: 14, maxPrice: 28, dividendPercentPerHour: 0.42, totalShares: 4_500_000 },
  { id: 'stk_02', ticker: 'PEP', name: 'PepsiCo', domain: 'pepsico.com', sector: 'Напитки', color: '#2563eb', minPrice: 18, maxPrice: 36, dividendPercentPerHour: 0.38, totalShares: 4_200_000 },
  { id: 'stk_03', ticker: 'MCD', name: "McDonald's", domain: 'mcdonalds.com', sector: 'Общепит', color: '#f59e0b', minPrice: 24, maxPrice: 48, dividendPercentPerHour: 0.45, totalShares: 5_000_000 },
  { id: 'stk_04', ticker: 'SBUX', name: 'Starbucks', domain: 'starbucks.com', sector: 'Общепит', color: '#15803d', minPrice: 21, maxPrice: 44, dividendPercentPerHour: 0.36, totalShares: 5_500_000 },
  { id: 'stk_05', ticker: 'ADS', name: 'Adidas', domain: 'adidas.com', sector: 'Одежда', color: '#0f172a', minPrice: 28, maxPrice: 59, dividendPercentPerHour: 0.34, totalShares: 6_200_000 },
  { id: 'stk_06', ticker: 'NKE', name: 'Nike', domain: 'nike.com', sector: 'Одежда', color: '#f97316', minPrice: 35, maxPrice: 74, dividendPercentPerHour: 0.35, totalShares: 7_000_000 },
  { id: 'stk_07', ticker: 'WMT', name: 'Walmart', domain: 'walmart.com', sector: 'Ритейл', color: '#0284c7', minPrice: 32, maxPrice: 65, dividendPercentPerHour: 0.41, totalShares: 8_500_000 },
  { id: 'stk_08', ticker: 'IKEA', name: 'IKEA Group', domain: 'ikea.com', sector: 'Ритейл', color: '#eab308', minPrice: 29, maxPrice: 61, dividendPercentPerHour: 0.39, totalShares: 7_800_000 },
  { id: 'stk_09', ticker: 'NESN', name: 'Nestlé', domain: 'nestle.com', sector: 'Продукты', color: '#0369a1', minPrice: 42, maxPrice: 82, dividendPercentPerHour: 0.44, totalShares: 9_000_000 },
  { id: 'stk_10', ticker: 'UL', name: 'Unilever', domain: 'unilever.com', sector: 'FMCG', color: '#4f46e5', minPrice: 38, maxPrice: 76, dividendPercentPerHour: 0.43, totalShares: 8_200_000 },
  { id: 'stk_11', ticker: 'F', name: 'Ford Motor', domain: 'ford.com', sector: 'Авто', color: '#1d4ed8', minPrice: 12, maxPrice: 29, dividendPercentPerHour: 0.48, totalShares: 14_000_000 },
  { id: 'stk_12', ticker: 'TM', name: 'Toyota Motor', domain: 'toyota.com', sector: 'Авто', color: '#dc2626', minPrice: 48, maxPrice: 96, dividendPercentPerHour: 0.40, totalShares: 12_000_000 },
  { id: 'stk_13', ticker: 'BMW', name: 'BMW Group', domain: 'bmw.com', sector: 'Авто', color: '#0ea5e9', minPrice: 64, maxPrice: 132, dividendPercentPerHour: 0.46, totalShares: 11_000_000 },
  { id: 'stk_14', ticker: 'MBG', name: 'Mercedes-Benz', domain: 'mercedes-benz.com', sector: 'Авто', color: '#64748b', minPrice: 72, maxPrice: 148, dividendPercentPerHour: 0.47, totalShares: 10_500_000 },
  { id: 'stk_15', ticker: 'P911', name: 'Porsche AG', domain: 'porsche.com', sector: 'Авто', color: '#b91c1c', minPrice: 88, maxPrice: 185, dividendPercentPerHour: 0.38, totalShares: 9_800_000 },
  { id: 'stk_16', ticker: 'TSLA', name: 'Tesla', domain: 'tesla.com', sector: 'Электрокары', color: '#e11d48', minPrice: 140, maxPrice: 390, dividendPercentPerHour: 0.18, totalShares: 18_000_000 },
  { id: 'stk_17', ticker: 'T', name: 'AT&T', domain: 'att.com', sector: 'Телеком', color: '#0284c7', minPrice: 19, maxPrice: 38, dividendPercentPerHour: 0.56, totalShares: 22_000_000 },
  { id: 'stk_18', ticker: 'VZ', name: 'Verizon', domain: 'verizon.com', sector: 'Телеком', color: '#be123c', minPrice: 26, maxPrice: 52, dividendPercentPerHour: 0.54, totalShares: 20_000_000 },
  { id: 'stk_19', ticker: 'TMUS', name: 'T-Mobile', domain: 't-mobile.com', sector: 'Телеком', color: '#db2777', minPrice: 62, maxPrice: 138, dividendPercentPerHour: 0.35, totalShares: 15_000_000 },
  { id: 'stk_20', ticker: 'FDX', name: 'FedEx', domain: 'fedex.com', sector: 'Логистика', color: '#7c3aed', minPrice: 95, maxPrice: 215, dividendPercentPerHour: 0.37, totalShares: 11_500_000 },
  { id: 'stk_21', ticker: 'NFLX', name: 'Netflix', domain: 'netflix.com', sector: 'Медиа', color: '#dc2626', minPrice: 180, maxPrice: 440, dividendPercentPerHour: 0.22, totalShares: 14_000_000 },
  { id: 'stk_22', ticker: 'DIS', name: 'The Walt Disney Co.', domain: 'disney.com', sector: 'Медиа', color: '#1d4ed8', minPrice: 68, maxPrice: 155, dividendPercentPerHour: 0.31, totalShares: 16_000_000 },
  { id: 'stk_23', ticker: 'SPOT', name: 'Spotify', domain: 'spotify.com', sector: 'Медиа', color: '#16a34a', minPrice: 115, maxPrice: 280, dividendPercentPerHour: 0.20, totalShares: 12_000_000 },
  { id: 'stk_24', ticker: 'SONY', name: 'Sony Group', domain: 'sony.com', sector: 'Техника', color: '#334155', minPrice: 58, maxPrice: 124, dividendPercentPerHour: 0.33, totalShares: 19_000_000 },
  { id: 'stk_25', ticker: 'NTDOY', name: 'Nintendo', domain: 'nintendo.com', sector: 'Гейминг', color: '#ef4444', minPrice: 44, maxPrice: 98, dividendPercentPerHour: 0.39, totalShares: 17_000_000 },
  { id: 'stk_26', ticker: 'INTC', name: 'Intel', domain: 'intel.com', sector: 'Чипы', color: '#0284c7', minPrice: 24, maxPrice: 64, dividendPercentPerHour: 0.42, totalShares: 28_000_000 },
  { id: 'stk_27', ticker: 'AMD', name: 'AMD', domain: 'amd.com', sector: 'Чипы', color: '#0f172a', minPrice: 78, maxPrice: 210, dividendPercentPerHour: 0.24, totalShares: 21_000_000 },
  { id: 'stk_28', ticker: 'TSM', name: 'TSMC', domain: 'tsmc.com', sector: 'Чипы', color: '#b91c1c', minPrice: 92, maxPrice: 205, dividendPercentPerHour: 0.36, totalShares: 25_000_000 },
  { id: 'stk_29', ticker: 'ORCL', name: 'Oracle', domain: 'oracle.com', sector: 'Софт', color: '#ea580c', minPrice: 74, maxPrice: 162, dividendPercentPerHour: 0.34, totalShares: 20_000_000 },
  { id: 'stk_30', ticker: 'ADBE', name: 'Adobe', domain: 'adobe.com', sector: 'Софт', color: '#e11d48', minPrice: 240, maxPrice: 530, dividendPercentPerHour: 0.23, totalShares: 12_500_000 },
  { id: 'stk_31', ticker: 'V', name: 'Visa', domain: 'visa.com', sector: 'Финансы', color: '#1e40af', minPrice: 165, maxPrice: 310, dividendPercentPerHour: 0.36, totalShares: 22_000_000 },
  { id: 'stk_32', ticker: 'MA', name: 'Mastercard', domain: 'mastercard.com', sector: 'Финансы', color: '#ea580c', minPrice: 210, maxPrice: 410, dividendPercentPerHour: 0.34, totalShares: 19_000_000 },
  { id: 'stk_33', ticker: 'JPM', name: 'JPMorgan Chase', domain: 'jpmorganchase.com', sector: 'Банки', color: '#475569', minPrice: 105, maxPrice: 215, dividendPercentPerHour: 0.49, totalShares: 26_000_000 },
  { id: 'stk_34', ticker: 'GS', name: 'Goldman Sachs', domain: 'goldmansachs.com', sector: 'Банки', color: '#0369a1', minPrice: 230, maxPrice: 450, dividendPercentPerHour: 0.45, totalShares: 15_000_000 },
  { id: 'stk_35', ticker: 'PFE', name: 'Pfizer', domain: 'pfizer.com', sector: 'Фарма', color: '#2563eb', minPrice: 27, maxPrice: 58, dividendPercentPerHour: 0.52, totalShares: 30_000_000 },
  { id: 'stk_36', ticker: 'JNJ', name: 'Johnson & Johnson', domain: 'jnj.com', sector: 'Фарма', color: '#dc2626', minPrice: 112, maxPrice: 198, dividendPercentPerHour: 0.47, totalShares: 24_000_000 },
  { id: 'stk_37', ticker: 'XOM', name: 'ExxonMobil', domain: 'exxonmobil.com', sector: 'Нефть', color: '#b91c1c', minPrice: 68, maxPrice: 145, dividendPercentPerHour: 0.55, totalShares: 32_000_000 },
  { id: 'stk_38', ticker: 'SHEL', name: 'Shell', domain: 'shell.com', sector: 'Нефть', color: '#ca8a04', minPrice: 52, maxPrice: 112, dividendPercentPerHour: 0.53, totalShares: 34_000_000 },
  { id: 'stk_39', ticker: 'BA', name: 'Boeing', domain: 'boeing.com', sector: 'Авиация', color: '#1d4ed8', minPrice: 120, maxPrice: 290, dividendPercentPerHour: 0.29, totalShares: 18_000_000 },
  { id: 'stk_40', ticker: 'LMT', name: 'Lockheed Martin', domain: 'lockheedmartin.com', sector: 'Космос/Оборона', color: '#0f766e', minPrice: 290, maxPrice: 520, dividendPercentPerHour: 0.44, totalShares: 14_000_000 },
  { id: 'stk_41', ticker: 'SSNLF', name: 'Samsung Electronics', domain: 'samsung.com', sector: 'Техника', color: '#1e3a8a', minPrice: 130, maxPrice: 275, dividendPercentPerHour: 0.37, totalShares: 28_000_000 },
  { id: 'stk_42', ticker: 'BABA', name: 'Alibaba Group', domain: 'alibaba.com', sector: 'E-Commerce', color: '#f97316', minPrice: 65, maxPrice: 185, dividendPercentPerHour: 0.28, totalShares: 30_000_000 },
  { id: 'stk_43', ticker: 'MC', name: 'LVMH (Louis Vuitton)', domain: 'lvmh.com', sector: 'Люкс', color: '#78350f', minPrice: 410, maxPrice: 820, dividendPercentPerHour: 0.35, totalShares: 16_000_000 },
  { id: 'stk_44', ticker: 'META', name: 'Meta Platforms', domain: 'meta.com', sector: 'Соцсети', color: '#2563eb', minPrice: 210, maxPrice: 540, dividendPercentPerHour: 0.25, totalShares: 24_000_000 },
  { id: 'stk_45', ticker: 'GOOG', name: 'Alphabet (Google)', domain: 'google.com', sector: 'Поиск/ИИ', color: '#16a34a', minPrice: 110, maxPrice: 245, dividendPercentPerHour: 0.29, totalShares: 42_000_000 },
  { id: 'stk_46', ticker: 'AMZN', name: 'Amazon', domain: 'amazon.com', sector: 'Облако/Ритейл', color: '#f59e0b', minPrice: 125, maxPrice: 270, dividendPercentPerHour: 0.27, totalShares: 45_000_000 },
  { id: 'stk_47', ticker: 'MSFT', name: 'Microsoft', domain: 'microsoft.com', sector: 'ИТ-гигант', color: '#0284c7', minPrice: 260, maxPrice: 495, dividendPercentPerHour: 0.34, totalShares: 38_000_000 },
  { id: 'stk_48', ticker: 'AAPL', name: 'Apple', domain: 'apple.com', sector: 'ИТ-гигант', color: '#334155', minPrice: 155, maxPrice: 325, dividendPercentPerHour: 0.33, totalShares: 52_000_000 },
  { id: 'stk_49', ticker: 'NVDA', name: 'NVIDIA', domain: 'nvidia.com', sector: 'ИИ-чипы', color: '#65a30d', minPrice: 320, maxPrice: 980, dividendPercentPerHour: 0.26, totalShares: 35_000_000 },
  { id: 'stk_50', ticker: 'BRK.A', name: 'Berkshire Hathaway', domain: 'berkshirehathaway.com', sector: 'Конгломерат', color: '#4338ca', minPrice: 1800, maxPrice: 3600, dividendPercentPerHour: 0.42, totalShares: 12_000_000 },
];

export function createInitialStocks(): Record<string, StockMarketItem> {
  const result: Record<string, StockMarketItem> = {};

  for (let i = 0; i < STOCK_BLUEPRINTS.length; i++) {
    const bp = STOCK_BLUEPRINTS[i];
    const logo = getBrandLogo(bp.domain);
    const span = bp.maxPrice - bp.minPrice;
    let phase = (i * 1.17) % (Math.PI * 2);
    const speed = 0.08 + (i % 7) * 0.015;
    const history: number[] = [];

    for (let step = 0; step < 30; step++) {
      phase = (phase + speed) % (Math.PI * 2);
      const jitter = Math.sin(step * 1.9 + i) * span * 0.04;
      const val = bp.minPrice + span * (0.5 + 0.36 * Math.sin(phase)) + jitter;
      history.push(Math.max(bp.minPrice, Math.min(bp.maxPrice, Number(val.toFixed(2)))));
    }

    const latest = history[history.length - 1];
    result[bp.id] = {
      id: bp.id,
      ticker: bp.ticker,
      name: bp.name,
      sector: bp.sector,
      color: bp.color,
      domain: bp.domain,
      logoUrl: logo.src,
      fallbackLogoUrl: logo.fallback,
      currentPrice: moneyFromDollars(latest),
      minPrice: moneyFromDollars(bp.minPrice),
      maxPrice: moneyFromDollars(bp.maxPrice),
      wavePhase: phase,
      waveSpeed: speed,
      dividendPercentPerHour: bp.dividendPercentPerHour,
      totalShares: bp.totalShares,
      ownedShares: 0,
      averageBuyPrice: Money.zero,
      priceHistory: history,
    };
  }

  return result;
}
