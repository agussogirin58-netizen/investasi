/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  category: "Market" | "Regulation" | "Economy" | "Corporate";
  imageUrl: string;
}

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  pctChange: number;
}

export const DUMMY_NEWS: NewsItem[] = [
  {
    id: "1",
    title: "IHSG Melaju Kencang, Investor Asing Mulai Masuk ke Saham Blue Chip",
    summary: "Indeks Harga Saham Gabungan (IHSG) mencatatkan penguatan signifikan didorong oleh akumulasi beli investor asing pada saham-saham perbankan besar.",
    author: "Rina Investasi",
    date: "24 April 2026",
    category: "Market",
    imageUrl: "https://picsum.photos/seed/market1/800/450"
  },
  {
    id: "2",
    title: "Kebijakan Suku Bunga Baru: Dampaknya terhadap Sektor Properti",
    summary: "Bank Indonesia baru saja mengumumkan penyesuaian suku bunga acuan. Bagaimana dampaknya bagi emiten properti dan cicilan KPR?",
    author: "Budi Santoso",
    date: "23 April 2026",
    category: "Regulation",
    imageUrl: "https://picsum.photos/seed/economy1/800/450"
  },
  {
    id: "3",
    title: "Startup Teknologi Melantai di Bursa, Valuasi Tembus Triliunan",
    summary: "Satu lagi unicorn asal Indonesia resmi IPO hari ini. Permintaan melimpah hingga oversubscribed 10 kali.",
    author: "Santi Putri",
    date: "22 April 2026",
    category: "Corporate",
    imageUrl: "https://picsum.photos/seed/tech1/800/450"
  }
];

export const DUMMY_STOCKS: StockData[] = [
  { symbol: "BBCA", name: "Bank Central Asia Tbk.", price: 10250, change: 150, pctChange: 1.48 },
  { symbol: "TLKM", name: "Telkom Indonesia Tbk.", price: 3800, change: -50, pctChange: -1.30 },
  { symbol: "ASII", name: "Astra International Tbk.", price: 5400, change: 200, pctChange: 3.85 },
  { symbol: "GOTO", name: "GoTo Gojek Tokopedia Tbk.", price: 72, change: 2, pctChange: 2.86 },
  { symbol: "UNVR", name: "Unilever Indonesia Tbk.", price: 2800, change: -20, pctChange: -0.71 },
];
