/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, Sparkles, MapPin, ZoomIn, Layers, Disc, CircleDot, Volume2, Info } from "lucide-react";
import { Opera } from "../../types";

interface CeramicViewerProps {
  opera: Opera;
  onOpenConsultant: (opera: Opera) => void;
  onClose: () => void;
}

export default function CeramicViewer({ opera, onOpenConsultant, onClose }: CeramicViewerProps) {
  // Lighting mode: 'standard' or 'dodero-forlani' (cinematographic spotlight)
  const [lightingMode, setLightingMode] = useState<"standard" | "dodero-forlani">("dodero-forlani");
  const [isZoomed, setIsZoomed] = useState(false);
  const [activeTab, setActiveTab] = useState<"story" | "tecnica" | "dettagli">("story");
  const [audioTourActive, setAudioTourActive] = useState(false);

  // Play a mock vocal walkthrough using synthesized ambient chime or text representation
  const handleToggleAudio = () => {
    setAudioTourActive(!audioTourActive);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/90 backdrop-blur-md">
      {/* Editorial side container - Left side is the dark canvas viewer */}
      <div className="flex-1 h-full hidden lg:flex flex-col justify-between p-8 relative">
        
        {/* Top Header */}
        <div className="relative z-10 flex items-center justify-between text-white">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#d4af37]">
              Ispezione d'Opera • {opera.periodo}
            </span>
            <h2 className="text-2xl font-serif font-light tracking-wide">{opera.titolo}</h2>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-gray-400">Illuminazione:</span>
            <div className="bg-white/10 p-1 flex rounded-none border border-white/20">
              <button
                onClick={() => setLightingMode("standard")}
                className={`px-3 py-1.5 text-[10px] uppercase font-mono transition-all ${
                  lightingMode === "standard"
                    ? "bg-white text-black font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Standard
              </button>
              <button
                onClick={() => setLightingMode("dodero-forlani")}
                className={`px-3 py-1.5 text-[10px] uppercase font-mono transition-all flex items-center gap-1 ${
                  lightingMode === "dodero-forlani"
                    ? "bg-[#d4af37] text-black font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <CircleDot className="w-3 h-3 animate-ping" /> Dodero-Forlani
              </button>
            </div>
          </div>
        </div>

        {/* Cinematic Canvas Arena */}
        <div className="flex-1 flex items-center justify-center relative my-10 min-h-0">
          
          {/* Subtle background glow when in Dodero-Forlani mode representing gold and copper refraction */}
          <AnimatePresence>
            {lightingMode === "dodero-forlani" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.4)_0%,transparent_60%)] pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Majestic plate render */}
          <motion.div
            layout
            className={`relative max-h-full aspect-square flex items-center justify-center transition-all duration-1000 p-8 ${
              lightingMode === "dodero-forlani"
                ? "bg-radial from-[#13110d] via-black to-black shadow-[0_0_80px_rgba(212,175,55,0.08)]"
                : "bg-radial from-stone-100 via-stone-300 to-stone-500 shadow-2xl"
            }`}
          >
            
            {/* Spotlight halo representation */}
            {lightingMode === "dodero-forlani" && (
              <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_10%,transparent_50%)]" />
            )}

            {/* Simulated 3D Gold Glint overlay (micro sparkles in dark mode) */}
            <AnimatePresence>
              {lightingMode === "dodero-forlani" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 pointer-events-none mix-blend-color-dodge overflow-hidden"
                >
                  <div className="absolute top-[25%] left-[45%] w-2 h-2 rounded-full bg-[#ffd700] blur-sm animate-pulse" />
                  <div className="absolute top-[60%] left-[30%] w-3 h-3 rounded-full bg-[#ffd700] blur-[3px] animate-pulse delay-700" />
                  <div className="absolute top-[45%] left-[70%] w-1.5 h-1.5 rounded-full bg-[#ffd700] blur-[1px] animate-pulse delay-500" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* The Ceramic plate representation itself */}
            <div className="relative group w-[400px] h-[400px] max-w-full max-h-full">
              <motion.img
                key={isZoomed ? "zoomed" : "normal"}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                src={isZoomed && opera.dettaglioImmagineUrl ? opera.dettaglioImmagineUrl : opera.immagineUrl}
                alt={opera.titolo}
                className={`w-full h-full object-contain rounded-full border shadow-xl transition-all duration-1000 ${
                  lightingMode === "dodero-forlani"
                    ? "border-amber-500/15 ring-2 ring-amber-500/5 hover:ring-amber-500/20"
                    : "border-stone-400/20 ring-4 ring-white"
                }`}
                referrerPolicy="no-referrer"
              />
              
              {/* Ceramic glaze shine overlay */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-10" />
            </div>

            {/* Interactive Zoom Label */}
            {opera.dettaglioImmagineUrl && (
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                className="absolute bottom-4 right-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white text-xs font-mono py-2 px-3 flex items-center gap-2"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                {isZoomed ? "Torna a Intero" : "Zoom Macro Dettaglio"}
              </button>
            )}
          </motion.div>
        </div>

        {/* Gallery bottom indicators */}
        <div className="relative z-10 flex items-center justify-between text-stone-400 text-xs font-mono">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#d4af37]" /> {opera.posizioneInVilla}
          </span>
          <span className="italic select-none">
            {opera.servizioOttoni ? "Pezzo appartenente al Servizio Ottoni d'Ancona" : "Serie d'Arte di Castelli"}
          </span>
        </div>
      </div>

      {/* INFORMATION PANEL (Slide-over on the right and fully responsive scrollable) */}
      <div className="w-full lg:w-[480px] h-full bg-[#FAF8F5] text-[#1a1a1a] flex flex-col justify-between border-l border-[#eae5dc]">
        
        {/* Panel Head */}
        <div className="p-6 border-b border-[#eae5dc] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 bg-[#FAF8F5] text-[#B8860B] text-[10px] uppercase font-mono border border-[#eae5dc] tracking-widest font-semibold">
              Scheda {opera.id.includes("ottoni") ? "Ottoni" : "Catalogo"}
            </span>
            <span className="text-[11px] font-mono text-gray-400">ID: {opera.id.toUpperCase()}</span>
          </div>
          
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Detail Tabs & Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Title Area */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8860B] inline-block font-semibold">
              {opera.autoreNome}
            </span>
            <h1 className="text-3xl font-light font-serif tracking-tight text-[#111] leading-tight">
              {opera.titolo}
            </h1>
            <p className="text-xs uppercase font-mono text-[#7a7364] mt-1 tracking-wider">
              {opera.anno} • {opera.periodo}
            </p>
          </div>

          {/* Quick Specifications list */}
          <div className="bg-[#FAF8F5] border border-[#ece7de] p-4 text-xs font-mono space-y-2 text-stone-600">
            <div className="flex justify-between">
              <span className="font-semibold text-stone-400">TECNICA:</span>
              <span className="text-right text-stone-800 max-w-[250px]">{opera.tecnica}</span>
            </div>
            <div className="w-full h-[1px] bg-[#eae5dc] my-1" />
            <div className="flex justify-between">
              <span className="font-semibold text-stone-400">DIMENSIONI:</span>
              <span className="text-[#111]">{opera.dimensioni}</span>
            </div>
            <div className="w-full h-[1px] bg-[#eae5dc] my-1" />
            <div className="flex justify-between">
              <span className="font-semibold text-stone-400">COLLOCAZIONE:</span>
              <span className="text-[#B8860B] font-semibold">{opera.posizioneInVilla}</span>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex border-b border-[#eae5dc] my-4">
            {(["story", "tecnica", "dettagli"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-4 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all -mb-[1.5px] ${
                  activeTab === tab
                    ? "border-[#B8860B] text-black"
                    : "border-transparent text-gray-400 hover:text-black"
                }`}
              >
                {tab === "story" ? "Narrazione" : tab === "tecnica" ? "Segreto Tecnico" : "Catalogo"}
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="min-h-[160px] font-sans text-sm leading-relaxed text-gray-700">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {activeTab === "story" && (
                  <p className="font-serif italic text-base text-gray-800 leading-relaxed font-light">
                    "{opera.descrizioneNarrativa}"
                  </p>
                )}
                
                {activeTab === "tecnica" && (
                  <div className="space-y-3">
                    <p className="text-stone-600 italic">
                      Dettagli tecnici della dinastia castellana d'appartenenza:
                    </p>
                    <p className="text-[#333]">{opera.storiaTecnica || "L'opera evidenzia i classici stilemi barocchi di Castelli, incentrati su una prima stesura della figura e successiva applicazione dettagliata di ossidi in cappa alcalina cotta a gran fuoco (950°C), seguita eventualmente da ritocchi dorati zecchini."}</p>
                  </div>
                )}

                {activeTab === "dettagli" && (
                  <div className="space-y-3 font-mono text-[11px] leading-relaxed text-stone-500">
                    <p>• Catalogato presso gli archivi della Soprintendenza Archeologia Belle Arti e Paesaggio dell'Abruzzo.</p>
                    <p>• Provenienza: Collezione privata d'arte antica Devlet, ceduta in tutela fondazionale nel 1997.</p>
                    <p>• Conservazione: Eccellente. Non mostra crepe strutturali, lucentezza originaria del piombo (vetrina piombifera o 'coperta' lucida) intatta.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Audio Tour Button */}
          <div className="pt-4 border-t border-[#eae5dc]">
            <button
              onClick={handleToggleAudio}
              className={`w-full p-3.5 border text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                audioTourActive
                  ? "bg-[#B8860B] text-white border-[#B8860B]"
                  : "bg-white text-stone-800 border-gray-300 hover:bg-gray-50"
              }`}
            >
              <Volume2 className={`w-4 h-4 ${audioTourActive ? "animate-pulse" : ""}`} />
              {audioTourActive ? "Audio Guida in Corso... (Pausa)" : "Sblocca Audio Guida Storica"}
            </button>
            {audioTourActive && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="text-[10px] text-[#B8860B] font-mono mt-2 text-center"
              >
                🔊 "Stai ascoltando la spiegazione guidata della Sala dei Grue... (simulazione)"
              </motion.p>
            )}
          </div>

        </div>

        {/* AI Guide CTA Promo */}
        <div className="p-6 bg-[#FAF8F5] border-t border-[#eae5dc] space-y-3 bg-gradient-to-t from-[#f4efe5] to-[#FAF8F5]">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-[#B8860B] text-white rounded-none">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1a1a1a]">Chiedi alla Guida AI</h4>
              <p className="text-[11px] text-gray-500 leading-tight">
                Dialoga direttamente con Nicola Grue o il Curatore del Museo in merito alla storia segreta di quest'opera.
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenConsultant(opera)}
            className="w-full py-3 bg-[#111] hover:bg-black text-white text-xs uppercase tracking-widest font-semibold transition-colors shadow-md"
          >
            Chiedi Consulenza AI Gratuita ✦
          </button>
        </div>

      </div>
    </div>
  );
}
