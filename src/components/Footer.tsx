import { Instagram, Twitter, Facebook, Youtube, Send, TrendingUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-brand-nav text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-brand-accent p-2 rounded-lg mr-2">
                <TrendingUp className="text-black h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tighter">
                INVESTASI<span className="text-brand-accent">RIN</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Premier financial gateway for Indonesian market analytics and real-time insights. Empowering smarter investment decisions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-brand-card rounded-full hover:bg-brand-accent hover:text-black transition-all"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="p-2 bg-brand-card rounded-full hover:bg-brand-accent hover:text-black transition-all"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="p-2 bg-brand-card rounded-full hover:bg-brand-accent hover:text-black transition-all"><Youtube className="h-4 w-4" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-slate-600">Layanan</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Analisis Fundamental</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Analisis Teknikal</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Data Pasar Pro</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-slate-600">Perusahaan</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Tentang Kami</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Karir</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Kontak</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-xs uppercase tracking-widest text-slate-600">Premium Access</h4>
            <p className="text-slate-500 text-sm mb-4">Dapatkan laporan eksklusif setiap hari Senin.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-brand-card border border-white/5 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-accent w-full"
              />
              <button className="bg-brand-accent text-black px-4 py-2 rounded-r-lg font-bold hover:bg-emerald-400 transition-colors">
                Gabung
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center text-slate-600 text-[10px] uppercase tracking-widest">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></div>
              <span>Data BEI Live Update</span>
            </div>
          </div>
          <p>© 2026 INVESTASIRIN FINANCIAL TECHNOLOGY. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};
