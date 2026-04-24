import { DUMMY_STOCKS } from "../constants";
import { TrendingUp, TrendingDown } from "lucide-react";

export const StockTable = () => {
  return (
    <div className="bg-brand-card rounded-2xl border border-white/5 shadow-2xl overflow-hidden">
      <div className="p-6 border-b border-white/5 flex justify-between items-center">
        <h3 className="font-bold text-white text-sm">Top Gainers</h3>
        <button className="text-brand-accent text-xs font-bold hover:underline">Lihat Semua</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-white/5">
              <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest">Emiten</th>
              <th className="px-6 py-3 text-right text-[10px] font-bold text-slate-500 uppercase tracking-widest">Harga</th>
              <th className="px-6 py-3 text-right text-[10px] font-bold text-slate-500 uppercase tracking-widest">Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {DUMMY_STOCKS.map((stock) => (
              <tr key={stock.symbol} className="hover:bg-white/5 transition-colors cursor-pointer group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-brand-accent/10 flex items-center justify-center text-[10px] font-bold text-brand-accent uppercase">
                      {stock.symbol.substring(0, 4)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-white group-hover:text-brand-accent transition-colors text-sm">{stock.symbol}</span>
                      <span className="text-[10px] text-slate-500 truncate max-w-[100px]">{stock.name}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-mono text-sm text-slate-200">{stock.price.toLocaleString("id-ID")}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className={`font-mono font-bold text-xs ${stock.change >= 0 ? "text-brand-accent" : "text-rose-400"}`}>
                    {stock.change >= 0 ? "+" : ""}{stock.pctChange.toFixed(2)}%
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
