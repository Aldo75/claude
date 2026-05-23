/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Map, MapPin, Sparkles, Navigation, Layers, Compass, ArrowRight, BookOpen } from "lucide-react";
import { VILLA_ROOMS } from "../../data";

interface VillaUraniaMapProps {
  onSelectExhibitionRoom: (roomName: string) => void;
}

export default function VillaUraniaMap({ onSelectExhibitionRoom }: VillaUraniaMapProps) {
  const [activeLevel, setActiveLevel] = useState<"Piano Terra" | "Primo Piano">("Primo Piano");
  const [selectedRoomName, setSelectedRoomName] = useState<string>("Sala dei Grue");

  const currentRoomDetails = VILLA_ROOMS.find((r) => r.name === selectedRoomName) || VILLA_ROOMS[0];

  return (
    <section id="villa-urania-map" className="py-20 px-6 bg-white border-t border-[#eae5dc]">
      <div className="max-w-6xl mx-auto">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#B8860B] block">La Sede Museale</span>
          <h2 className="text-3xl md:text-5xl font-light font-serif text-[#111]">Mappa Interattiva di Villa Urania</h2>
          <p className="max-w-2xl mx-auto text-sm text-gray-500 font-light font-sans">
            Naviga tra le stanze del raffinato villino eclettico ottocentesco di Pescara. Scopri dove sono custodite le collezioni e come sono suddivisi i percorsi espositivi.
          </p>
          <div className="w-16 h-[1px] bg-[#B8860B] mx-auto mt-6" />
        </div>

        {/* Layout: Interactive Map Grid (left) & Room Description (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* LEFT COLUMN: Map Controller & Schematic Layout */}
          <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#eae5dc] p-6 flex flex-col justify-between space-y-8 select-none">
            
            {/* Top selectors */}
            <div className="flex items-center justify-between border-b border-[#eae5dc] pb-4">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold flex items-center gap-1.5 animate-pulse">
                <Compass className="w-4 h-4 text-[#B8860B]" /> Orientamento Spazi
              </span>
              <div className="bg-[#eae5dc] p-1 flex">
                <button
                  onClick={() => {
                    setActiveLevel("Piano Terra");
                    setSelectedRoomName("Galleria Neoclassica");
                  }}
                  className={`px-3 py-1.5 text-[10px] font-mono uppercase transition-all ${
                    activeLevel === "Piano Terra" ? "bg-[#111] text-white" : "text-gray-500 hover:text-black"
                  }`}
                >
                  Piano Terra
                </button>
                <button
                  onClick={() => {
                    setActiveLevel("Primo Piano");
                    setSelectedRoomName("Sala dei Grue");
                  }}
                  className={`px-3 py-1.5 text-[10px] font-mono uppercase transition-all ${
                    activeLevel === "Primo Piano" ? "bg-[#111] text-white" : "text-gray-500 hover:text-black"
                  }`}
                >
                  Primo Piano
                </button>
              </div>
            </div>

            {/* Visual Schematic Floorplan Grid */}
            <div className="relative py-12 flex items-center justify-center min-h-[300px]">
              
              {/* Inner Layout based on Active Floor Level */}
              <AnimatePresence mode="wait">
                {activeLevel === "Primo Piano" ? (
                  <motion.div
                    key="primo-piano-blueprint"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="grid grid-cols-2 gap-4 w-full max-w-md aspect-2/1"
                  >
                    {/* Room 1: Sala dei Grue */}
                    <button
                      onClick={() => setSelectedRoomName("Sala dei Grue")}
                      className={`relative p-8 border text-center transition-all ${
                        selectedRoomName === "Sala dei Grue"
                          ? "bg-[#111] border-[#B8860B] shadow-lg text-white"
                          : "bg-white border-[#eae5dc] text-gray-700 hover:bg-[#B8860B]/10 hover:border-[#B8860B]/30"
                      }`}
                    >
                      <MapPin className={`absolute top-2.5 left-2.5 w-4 h-4 ${selectedRoomName === "Sala dei Grue" ? "text-[#d4af37]" : "text-stone-400"}`} />
                      <span className="text-xs font-mono uppercase tracking-wider block font-bold mb-1">Sala dei Grue</span>
                      <span className="text-[9px] text-[#B8860B] font-mono block">19 Opere (Ottoni)</span>
                    </button>

                    {/* Room 2: Sala Gentili */}
                    <button
                      onClick={() => setSelectedRoomName("Sala Gentili")}
                      className={`relative p-8 border text-center transition-all ${
                        selectedRoomName === "Sala Gentili"
                          ? "bg-[#111] border-[#B8860B] shadow-lg text-white"
                          : "bg-white border-[#eae5dc] text-gray-700 hover:bg-[#B8860B]/10 hover:border-[#B8860B]/30"
                      }`}
                    >
                      <MapPin className={`absolute top-2.5 left-2.5 w-4 h-4 ${selectedRoomName === "Sala Gentili" ? "text-[#d4af37]" : "text-stone-400"}`} />
                      <span className="text-xs font-mono uppercase tracking-wider block font-bold mb-1">Sala Gentili</span>
                      <span className="text-[9px] text-[#B8860B] font-mono block">Colezione Barocca</span>
                    </button>

                    {/* Corridor/Stairs */}
                    <div className="col-span-2 border border-dashed border-stone-300 bg-white/40 p-3 text-center text-[10px] font-mono text-stone-400 uppercase tracking-widest flex items-center justify-center">
                      ⟨ Atrio d'Onore & Scalone Monumentale ⟩
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="piano-terra-blueprint"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="grid grid-cols-2 gap-4 w-full max-w-md aspect-2/1"
                  >
                    {/* Room 1: Galleria Neoclassica */}
                    <button
                      onClick={() => setSelectedRoomName("Galleria Neoclassica")}
                      className={`relative p-8 border text-center transition-all ${
                        selectedRoomName === "Galleria Neoclassica"
                          ? "bg-[#111] border-[#B8860B] shadow-lg text-white"
                          : "bg-white border-[#eae5dc] text-gray-700 hover:bg-[#B8860B]/10 hover:border-[#B8860B]/30"
                      }`}
                    >
                      <MapPin className={`absolute top-2.5 left-2.5 w-4 h-4 ${selectedRoomName === "Galleria Neoclassica" ? "text-[#d4af37]" : "text-stone-400"}`} />
                      <span className="text-xs font-mono uppercase tracking-wider block font-bold mb-1">Galleria Neoclassica</span>
                      <span className="text-[9px] text-[#B8860B] font-mono block">Gesualdo Fuina</span>
                    </button>

                    {/* Room 2: Saletta del Compendiario */}
                    <button
                      onClick={() => setSelectedRoomName("Saletta del Compendiario")}
                      className={`relative p-8 border text-center transition-all ${
                        selectedRoomName === "Saletta del Compendiario"
                          ? "bg-[#111] border-[#B8860B] shadow-lg text-white"
                          : "bg-white border-[#eae5dc] text-gray-700 hover:bg-[#B8860B]/10 hover:border-[#B8860B]/30"
                      }`}
                    >
                      <MapPin className={`absolute top-2.5 left-2.5 w-4 h-4 ${selectedRoomName === "Saletta del Compendiario" ? "text-[#d4af37]" : "text-stone-400"}`} />
                      <span className="text-xs font-mono uppercase tracking-wider block font-bold mb-1">Stanza Compendiario</span>
                      <span className="text-[9px] text-[#B8860B] font-mono block">Botteghe Cinquecentesche</span>
                    </button>

                    {/* Entrance / Bookshop */}
                    <div className="col-span-2 border border-dashed border-[#eae5dc] bg-white p-3 text-center text-[10px] font-mono text-stone-500 uppercase tracking-widest">
                      ✦ Ingresso Principale • Biglietteria & Bookshop ✦
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Bottom help text */}
            <div className="text-[10px] text-gray-400 font-mono text-center">
              Clicca su una stanza per visualizzare l'approfondimento curatellare ed i capolavori in essa esposti.
            </div>

          </div>

          {/* RIGHT COLUMN: Selected Room Detailed Description (Situated Narrative) */}
          <div className="lg:col-span-5 border border-[#eae5dc] bg-white p-8 flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="space-y-1">
                <span className="text-[#B8860B] font-mono text-xs uppercase tracking-widest font-bold">
                  {currentRoomDetails.level}
                </span>
                <h3 className="text-3xl font-light font-serif text-[#111]">{currentRoomDetails.name}</h3>
                <div className="w-12 h-0.5 bg-[#B8860B]" />
              </div>

              <p className="text-gray-600 text-sm leading-relaxed font-sans font-light">
                {currentRoomDetails.description}
              </p>

              {/* Highlights section with custom items */}
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-stone-400 block font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#B8860B]" /> Opere Principali Custodite:
                </span>
                
                <div className="space-y-2">
                  {currentRoomDetails.highlights.map((highlight, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#FAF8F5] border border-stone-200/60 feel-hover text-xs font-mono text-stone-800 flex items-center justify-between"
                    >
                      <span>✨ "{highlight}"</span>
                      <span className="text-[10px] text-[#B8860B] hover:underline cursor-pointer flex items-center gap-0.5" onClick={() => onSelectExhibitionRoom(highlight)}>
                        Mostra Scheda <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Simulated sound-walk button */}
            <div className="pt-8 border-t border-stone-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-gray-400 font-mono">Affollamento Stanza: Basso (Consigliato)</span>
              </div>
              
              <button
                onClick={() => onSelectExhibitionRoom(currentRoomDetails.highlights[0])}
                className="text-xs font-mono uppercase tracking-wider text-[#B8860B] font-semibold hover:underline flex items-center gap-1.5"
              >
                Esplora Stanza <Navigation className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
