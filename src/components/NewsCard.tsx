import React from "react";
import { NewsItem } from "../constants";
import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";

interface NewsCardProps {
  news: NewsItem;
  featured?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news, featured }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`bg-brand-card rounded-2xl overflow-hidden border border-white/5 shadow-2xl hover:border-brand-accent/20 transition-all duration-300 ${
        featured ? "md:flex lg:col-span-2 md:col-span-2" : ""
      }`}
    >
      <div className={`${featured ? "md:min-h-[300px] md:w-1/2" : "w-full"} relative aspect-[16/9]`}>
        <img
          src={news.imageUrl}
          alt={news.title}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-brand-accent text-black text-[10px] font-bold uppercase tracking-wider rounded">
            {news.category}
          </span>
        </div>
      </div>

      <div className={`p-6 flex flex-col justify-between ${featured ? "md:w-1/2" : ""}`}>
        <div>
          <div className="flex items-center text-slate-500 text-xs mb-3 space-x-4">
            <span className="font-bold text-slate-400 uppercase tracking-tight">{news.author}</span>
            <div className="flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              <span>{news.date}</span>
            </div>
          </div>
          <h3 className={`${featured ? "text-3xl font-bold" : "text-lg font-semibold"} text-white leading-tight mb-3 hover:text-brand-accent cursor-pointer transition-colors`}>
            {news.title}
          </h3>
          <p className="text-slate-400 text-sm line-clamp-3 mb-6">
            {news.summary}
          </p>
        </div>
        
        <button className="flex items-center text-brand-accent text-sm font-bold group">
          Baca Selengkapnya
          <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
};
