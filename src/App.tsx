/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { TickerTape } from "./components/TickerTape";
import { NewsCard } from "./components/NewsCard";
import { StockTable } from "./components/StockTable";
import { Footer } from "./components/Footer";
import { MarketInsights } from "./components/MarketInsights";
import { DUMMY_NEWS } from "./constants";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, ChevronRight, TrendingUp } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {DUMMY_NEWS.map((news, index) => (
                  <NewsCard 
                    key={news.id} 
                    news={news} 
                    featured={index === 0}
                  />
                ))}
              </div>
              
              <div className="bg-slate-50 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h3 className="text-xl font-black text-slate-900 mb-2">Belajar Saham dari Nol</h3>
                  <p className="text-slate-500 text-sm max-w-md">Ikuti kelas edukasi gratis kami dan mulai perjalanan investasi Anda dengan pondasi yang kuat.</p>
                </div>
                <button 
                  onClick={() => setActiveTab("education")}
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center"
                >
                  Mulai Belajar <ChevronRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-1 space-y-8">
              <MarketInsights />
              <StockTable />
              
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Calendar className="mr-2 h-4 w-4 text-blue-600" />
                  Kalender Ekonomi
                </h3>
                <div className="space-y-4">
                  {[
                    { date: "25 Apr", event: "Pengumuman Inflasi AS" },
                    { date: "28 Apr", event: "Rapat Dewan Gubernur BI" },
                    { date: "02 Mei", event: "Laporan Keuangan Q1 BBRI" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center group cursor-pointer">
                      <div className="w-12 text-sm font-bold text-blue-600">{item.date}</div>
                      <div className="flex-1 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{item.event}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case "market":
        return (
          <div className="py-20 text-center">
            <h2 className="text-3xl font-black mb-4">Halaman Pasar</h2>
            <p className="text-slate-500">Data pasar real-time akan segera hadir.</p>
            <button onClick={() => setActiveTab("home")} className="mt-8 text-blue-600 font-bold underline">Kembali ke Beranda</button>
          </div>
        );
      default:
        return (
          <div className="py-20 text-center">
            <h2 className="text-3xl font-black mb-4">Sedang Dalam Pengembangan</h2>
            <p className="text-slate-500 text-lg">Fitur {activeTab} akan segera menyapa Anda.</p>
            <button onClick={() => setActiveTab("home")} className="mt-8 text-blue-600 font-bold underline">Kembali ke Beranda</button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-slate-200 font-sans selection:bg-brand-accent selection:text-black">
      <TickerTape />
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "home" ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8">
                <div className="lg:col-span-2 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {DUMMY_NEWS.map((news, index) => (
                      <NewsCard 
                        key={news.id} 
                        news={news} 
                        featured={index === 0}
                      />
                    ))}
                  </div>
                  
                  <div className="bg-brand-card rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-brand-accent/5 rounded-full -translate-x-16 -translate-y-16"></div>
                    <div className="mb-6 md:mb-0 relative z-10">
                      <h3 className="text-2xl font-bold text-white mb-2">Akademi InvestasiRin</h3>
                      <p className="text-slate-400 text-sm max-w-sm">Kuasai dasar-dasar pasar modal Indonesia bersama para ahli kami melalui kurikulum terstruktur.</p>
                    </div>
                    <button 
                      onClick={() => setActiveTab("education")}
                      className="bg-brand-accent text-black px-8 py-4 rounded-xl font-bold hover:bg-emerald-400 transition-all hover:scale-105 relative z-10 flex items-center"
                    >
                      Daftar Sekarang <ChevronRight className="ml-2 h-5 w-5" />
                    </button>
                  </div>
                </div>
                
                <div className="lg:col-span-1 space-y-8">
                  <MarketInsights />
                  <StockTable />
                  
                  <div className="bg-brand-card p-6 rounded-2xl border border-white/5 shadow-2xl">
                    <h3 className="font-bold text-white mb-6 flex items-center text-sm uppercase tracking-widest">
                      <Calendar className="mr-3 h-4 w-4 text-brand-accent" />
                      Global Events
                    </h3>
                    <div className="space-y-6">
                      {[
                        { date: "25 APR", event: "Wall Street Earnings Peak", mood: "high" },
                        { date: "28 APR", event: "BI Interest Rate Decision", mood: "med" },
                        { date: "02 MEI", event: "Q1 GDP Growth Report", mood: "high" },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center group cursor-pointer">
                          <div className="w-16 text-[10px] font-bold text-brand-accent uppercase tracking-tighter">{item.date}</div>
                          <div className="flex-1 text-sm text-slate-300 group-hover:text-white transition-colors">{item.event}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

