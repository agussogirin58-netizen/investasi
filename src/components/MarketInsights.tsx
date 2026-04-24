import { useState, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2 } from "lucide-react";

export const MarketInsights = () => {
  const [insight, setInsight] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getInsight() {
      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          setInsight("Ringkasan pasar harian: IHSG diprediksi konsolidasi menguat hari ini dipicu oleh optimisme data ekonomi domestik.");
          setLoading(false);
          return;
        }

        const ai = new GoogleGenAI({ apiKey });
        const prompt = "Berikan ringkasan singkat (maksimal 3 kalimat) tentang kondisi pasar saham Indonesia (IHSG) hari ini dalam bahasa Indonesia yang profesional dan informatif.";
        
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
        });

        const text = response.text || "Pasar menunjukkan volatilitas rendah jelang pengumuman suku bunga.";
        setInsight(text);
      } catch (error) {
        console.error("Gemini Error:", error);
        setInsight("Ringkasan pasar harian: Pasar menunjukkan volatilitas rendah jelang pengumuman suku bunga.");
      } finally {
        setLoading(false);
      }
    }

    getInsight();
  }, []);

  return (
    <div className="bg-gradient-to-br from-emerald-900/40 to-brand-bg p-6 rounded-2xl border border-white/10 mb-8 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="h-16 w-16 text-brand-accent" />
      </div>
      <div className="flex items-center mb-4 relative z-10">
        <div className="bg-brand-accent p-1.5 rounded-md mr-3">
          <Sparkles className="text-black h-4 w-4" />
        </div>
        <h4 className="font-bold text-white text-sm uppercase tracking-widest">AI Market Pulse</h4>
      </div>
      
      {loading ? (
        <div className="flex items-center space-x-3 text-slate-500 relative z-10">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="text-sm font-medium italic">Merespons sinyal pasar...</span>
        </div>
      ) : (
        <p className="text-slate-300 text-sm leading-relaxed italic relative z-10">
          "{insight}"
        </p>
      )}
    </div>
  );
};
