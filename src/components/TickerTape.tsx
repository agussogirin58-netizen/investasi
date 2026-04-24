import { motion } from "motion/react";
import { DUMMY_STOCKS } from "../constants";

export const TickerTape = () => {
  return (
    <div className="bg-brand-card text-white py-1 overflow-hidden border-b border-white/5">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -1000] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {[...DUMMY_STOCKS, ...DUMMY_STOCKS, ...DUMMY_STOCKS].map((stock, i) => (
          <div key={i} className="flex items-center px-6 border-r border-white/10 last:border-r-0">
            <span className="font-bold text-[10px] text-slate-500 mr-2 uppercase tracking-tight">{stock.symbol}</span>
            <span className="text-[13px] font-mono mr-2">{stock.price.toLocaleString("id-ID")}</span>
            <span className={`text-[11px] ${stock.change >= 0 ? "text-brand-accent" : "text-rose-400"}`}>
              {stock.change >= 0 ? "+" : ""}{stock.pctChange.toFixed(2)}%
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
