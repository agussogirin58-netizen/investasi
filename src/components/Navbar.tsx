import { Search, Menu, Bell, User, TrendingUp } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar = ({ activeTab, setActiveTab }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "Beranda", id: "home" },
    { label: "Pasar", id: "market" },
    { label: "Analisis", id: "analysis" },
    { label: "Edukasi", id: "education" },
    { label: "Portofolio", id: "portfolio" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-nav border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => setActiveTab("home")}
            >
              <div className="bg-brand-accent p-2 rounded-lg mr-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <TrendingUp className="text-black h-6 w-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tighter">
                INVESTASI<span className="text-brand-accent">RIN</span>
              </span>
            </div>
            
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${
                    activeTab === item.id
                      ? "border-brand-accent text-brand-accent"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-500" />
              </div>
              <input
                type="text"
                className="block w-full bg-brand-bg pl-10 pr-3 py-2 border border-white/5 rounded-full text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-accent transition-all"
                placeholder="Cari emiten..."
              />
            </div>
            <button className="text-slate-400 hover:text-white">
              <Bell className="h-5 w-5" />
            </button>
            <button className="bg-brand-accent text-black px-4 py-2 rounded-md text-sm font-bold hover:bg-emerald-400 transition-colors">
              Mulai Investasi
            </button>
          </div>

          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-2 pt-2 pb-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                activeTab === item.id
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
