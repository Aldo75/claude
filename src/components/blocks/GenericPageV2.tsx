/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Filter, ArrowRight, Eye, MapPin, Sparkles, Mail, CheckCircle2 } from "lucide-react";
import { PageBlock, Opera, ArtPeriod } from "../../types";
import { OPERE, AUTORI } from "../../data";

interface GenericPageV2Props {
  blocks: PageBlock[];
  onSelectOpera: (opera: Opera) => void;
  onOpenConsultant: (opera?: Opera) => void;
}

export default function GenericPageV2({ blocks, onSelectOpera, onOpenConsultant }: GenericPageV2Props) {
  return (
    <div className="space-y-0" id="generic-page-builder">
      {blocks.map((block) => {
        switch (block.type) {
          case "Hero":
            return (
              <HeroSection
                key={block.id}
                title={block.title}
                subtitle={block.subtitle}
                backdropImage={block.backdropImage}
                buttonText={block.buttonText}
                buttonTarget={block.buttonTarget}
                onOpenConsultant={() => onOpenConsultant()}
              />
            );
          case "CollectionGrid":
            return (
              <CollectionGridSection
                key={block.id}
                title={block.title}
                subtitle={block.subtitle}
                onSelectOpera={onSelectOpera}
                onOpenConsultant={onOpenConsultant}
              />
            );
          case "Newsletter":
            return (
              <NewsletterSection
                key={block.id}
                title={block.title}
                subtitle={block.subtitle}
                placeholderText={block.placeholderText}
                buttonText={block.buttonText}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

// ==========================================
// BLOCK 1: HERO SECTION
// ==========================================
interface HeroSectionProps {
  key?: string;
  title: string;
  subtitle: string;
  backdropImage: string;
  buttonText: string;
  buttonTarget: string;
  onOpenConsultant: () => void;
}

function HeroSection({
  title,
  subtitle,
  backdropImage,
  buttonText,
  buttonTarget,
  onOpenConsultant
}: HeroSectionProps) {
  const handleScroll = (e: React.MouseEvent) => {
    e.preventDefault();
    const selector = buttonTarget;
    const targetElement = document.querySelector(selector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden border-b border-black/5 bg-[#FAF9F6]">
      {/* LEFT COLUMN: HERO NARRATIVE */}
      <div className="lg:col-span-7 flex flex-col p-8 sm:p-12 lg:p-16 justify-between bg-[#FAF9F6] text-[#1A1A1A] border-r border-black/5 min-h-[75vh] lg:min-h-[85vh]">
        <div className="my-auto max-w-xl space-y-6">
          <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-black/40 block">
            History Reimagined
          </span>
          
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#1A1A1A] leading-[1.0] tracking-tighter italic">
            L'Anima <br/>
            <span className="text-[#B8860B] not-italic">fragile</span> di <br/>
            <span className="not-italic">Castelli.</span>
          </h2>
          
          <p className="text-base sm:text-lg leading-relaxed text-[#1A1A1A]/70 font-sans font-light">
            {subtitle}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <motion.a
              href={buttonTarget}
              onClick={handleScroll}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-black transition-all shadow-md inline-block text-center"
            >
              {buttonText}
            </motion.a>

            <motion.button
              onClick={() => onOpenConsultant()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 group px-4 py-2"
            >
              <div className="w-11 h-11 rounded-full border border-black/10 flex items-center justify-center group-hover:border-black transition-all">
                <Sparkles className="w-4 h-4 text-[#B8860B]" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">Nicola Virtuale AI</span>
            </motion.button>
          </div>
        </div>

        {/* Micro-stats bar precisely from design draft */}
        <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-black/5 text-left">
          <div>
            <div className="text-xl sm:text-2xl font-serif mb-1 font-medium text-stone-900">151</div>
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-mono">Opere Catalogate</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-serif mb-1 font-medium text-stone-900">XIX</div>
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-mono">Secolo Fondazione</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-serif mb-1 font-medium text-stone-900">24/7</div>
            <div className="text-[9px] uppercase tracking-widest text-[#1A1A1A]/50 font-mono">Curatela Virtuale</div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: VISUAL SHOWCASE (DARK CANVAS LOOK) */}
      <div className="lg:col-span-5 bg-[#141414] text-white flex flex-col justify-between p-8 sm:p-12 relative overflow-hidden group min-h-[50vh] lg:min-h-auto">
        {/* Abstract design: glowing concentric rings styling representation of fine pottery motifs */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-90 transition-transform duration-700 group-hover:scale-105">
          <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-white/10 flex items-center justify-center relative">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border-[0.5px] border-white/20 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-20 w-48 font-serif">
              <span className="text-[9px] uppercase tracking-[0.4em] text-white/50 block mb-1 font-sans">Dettaglio Macro</span>
              <span className="font-serif italic text-xl sm:text-2xl block text-white">Servizio Ottoni</span>
              <span className="block text-[10px] mt-1 text-[#B8860B] italic font-mono uppercase tracking-wider">Nicola Grue, 1695</span>
            </div>
          </div>
        </div>

        {/* Faded background representation from backdropImage inside right canvas */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-overlay pointer-events-none transition-all duration-700 group-hover:opacity-40"
          style={{ backgroundImage: `url(${backdropImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-85 pointer-events-none z-1" />

        <div className="relative z-10 my-auto pt-24 pb-8 space-y-3">
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#B8860B] block font-bold">
            Mostra In Corso
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif italic text-white leading-tight">
            L'avanguardia del <br/>
            <span className="not-italic text-[#FAF9F6]">bianco e oro.</span>
          </h3>
          <p className="text-xs text-white/60 max-w-xs leading-relaxed font-sans font-light">
            Una prospettiva contemporanea sulla tecnica compendiaria e doratura a terzo fuoco della maiolica di Castelli.
          </p>
        </div>

        <div className="relative z-10 pt-4 border-t border-white/10 flex justify-between items-center text-left">
          <div className="text-[10px] uppercase tracking-wider font-mono text-white/40">
            Visitabile al Piano Terra
          </div>
          <button 
            onClick={onOpenConsultant}
            className="text-[10px] uppercase font-bold text-[#B8860B] hover:text-white transition-colors tracking-widest font-mono flex items-center gap-1.5"
          >
            Chiedi Info <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// BLOCK 2: INTERACTIVE COLLECTION GRID BLOCK
// ==========================================
interface CollectionGridSectionProps {
  key?: string;
  title: string;
  subtitle: string;
  onSelectOpera: (opera: Opera) => void;
  onOpenConsultant: (opera?: Opera) => void;
}

function CollectionGridSection({
  title,
  subtitle,
  onSelectOpera,
  onOpenConsultant
}: CollectionGridSectionProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("Tutti");
  const [selectedFamily, setSelectedFamily] = useState<string>("Tutti");
  const [showOttoniOnly, setShowOttoniOnly] = useState(false);

  // Dynamic filter lists
  const periods = ["Tutti", ...Object.values(ArtPeriod)];
  const families = ["Tutti", "Grue", "Gentili", "Fuina", "Pompei / Altri"];

  // Filter logic
  const filteredOperas = useMemo(() => {
    return OPERE.filter((opera) => {
      // Search text match
      const textMatch =
        opera.titolo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opera.autoreNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opera.descrizioneNarrativa.toLowerCase().includes(searchTerm.toLowerCase());

      // Period match
      const periodMatch = selectedPeriod === "Tutti" || opera.periodo === selectedPeriod;

      // Family/author match
      let familyMatch = true;
      if (selectedFamily !== "Tutti") {
        const lowerAuthor = opera.autoreNome.toLowerCase();
        if (selectedFamily === "Grue") {
          familyMatch = lowerAuthor.includes("grue");
        } else if (selectedFamily === "Gentili") {
          familyMatch = lowerAuthor.includes("gentili");
        } else if (selectedFamily === "Fuina") {
          familyMatch = lowerAuthor.includes("fuina");
        } else {
          familyMatch = !lowerAuthor.includes("grue") && !lowerAuthor.includes("gentili") && !lowerAuthor.includes("fuina");
        }
      }

      // Special Ottoni filter
      const ottoniMatch = !showOttoniOnly || opera.servizioOttoni === true;

      return textMatch && periodMatch && familyMatch && ottoniMatch;
    });
  }, [searchTerm, selectedPeriod, selectedFamily, showOttoniOnly]);

  return (
    <section id="ceramics-collection" className="py-24 px-6 bg-[#FAF8F5] text-[#1a1a1a] scroll-mt-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8860B] block">Collezione di Maioliche</span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight font-serif text-[#111]">{title}</h2>
          <p className="max-w-2xl mx-auto text-base text-gray-600 font-light">{subtitle}</p>
          <div className="w-16 h-[1px] bg-[#B8860B] mx-auto mt-6" />
        </div>

        {/* Filters Panel with Premium Design */}
        <div className="bg-white border border-[#eae5dc] p-6 mb-12 shadow-sm space-y-6">
          
          {/* Advanced Search & Checkbox Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Cerca opere per titolo, autore, o parole chiave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#FAF8F5] border border-gray-200 focus:border-[#B8860B] focus:outline-none text-sm transition-all font-sans"
              />
            </div>
            
            <div className="flex items-center gap-3 self-start md:self-center">
              <label className="relative flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOttoniOnly}
                  onChange={(e) => setShowOttoniOnly(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#B8860B]"></div>
                <span className="ml-3 text-xs uppercase tracking-wider font-medium text-gray-700 font-sans">
                  Solo Servizio Ottoni 👑
                </span>
              </label>
            </div>
          </div>

          {/* Tag Selectors Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Period Filter */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 font-mono flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-[#B8860B]" /> Periodo Storico
              </label>
              <div className="flex flex-wrap gap-1.5">
                {periods.map((p) => (
                  <button
                    key={p}
                    onClick={() => setSelectedPeriod(p)}
                    className={`px-3 py-1.5 text-xs font-sans transition-all duration-300 ${
                      selectedPeriod === p
                        ? "bg-[#111] text-white"
                        : "bg-[#FAF8F5] text-gray-600 hover:bg-gray-100 border border-transparent"
                    }`}
                  >
                    {p === "Tutti" ? "Tutti Periodi" : p}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynasty Filter */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-gray-500 font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" /> Dinastia / Famiglia d'Arte
              </label>
              <div className="flex flex-wrap gap-1.5">
                {families.map((f) => (
                  <button
                    key={f}
                    onClick={() => setSelectedFamily(f)}
                    className={`px-3 py-1.5 text-xs font-sans transition-all duration-300 ${
                      selectedFamily === f
                        ? "bg-[#B8860B] text-white"
                        : "bg-[#FAF8F5] text-gray-600 hover:bg-gray-100 border border-transparent"
                    }`}
                  >
                    {f === "Tutti" ? "Tutti Maestri" : f}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Display Count */}
        <div className="flex items-center justify-between mb-8 text-xs text-gray-500 font-mono border-b border-gray-100 pb-4">
          <span>Trovati {filteredOperas.length} capolavori</span>
          {(searchTerm || selectedPeriod !== "Tutti" || selectedFamily !== "Tutti" || showOttoniOnly) && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedPeriod("Tutti");
                setSelectedFamily("Tutti");
                setShowOttoniOnly(false);
              }}
              className="text-[#B8860B] hover:underline font-semibold"
            >
              Azzera Filtri [X]
            </button>
          )}
        </div>

        {/* Masterpieces Grid with Smooth Framer Motion */}
        {filteredOperas.length === 0 ? (
          <div className="text-center py-20 bg-white border border-dashed border-gray-200">
            <span className="text-3xl block mb-2">🏺</span>
            <p className="text-gray-500 text-sm font-light font-serif italic">Nessuna opera corrisponde ai filtri selezionati.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredOperas.map((opera) => (
                <motion.div
                  layout
                  key={opera.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="group bg-white border border-[#ece7de] overflow-hidden flex flex-col hover:shadow-xl transition-all duration-500"
                >
                  
                  {/* Image Container with Macro interactions */}
                  <div className="relative aspect-4/3 bg-[#0a0a0a] overflow-hidden">
                    <img
                      src={opera.immagineUrl}
                      alt={opera.titolo}
                      className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge details */}
                    {opera.servizioOttoni && (
                      <span className="absolute top-3 left-3 bg-[#B8860B] text-white text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 font-mono shadow-md">
                        Servizio Ottoni 👑
                      </span>
                    )}

                    <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-[#d4af37] text-[9px] uppercase tracking-widest px-2.5 py-1 font-mono">
                      {opera.anno}
                    </span>

                    {/* Quick view slide on hover */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button
                        onClick={() => onSelectOpera(opera)}
                        className="p-3 bg-white text-black hover:bg-[#B8860B] hover:text-white rounded-full transition-all duration-300 shadow-lg transform translate-y-4 group-hover:translate-y-0"
                        title="Vedi Dettaglio"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      
                      <button
                        onClick={() => onOpenConsultant(opera)}
                        className="p-3 bg-[#B8860B] text-white hover:bg-[#a1750a] rounded-full transition-all duration-300 shadow-lg transform translate-y-4 group-hover:translate-y-0"
                        title="Chiedi alla Guida AI"
                      >
                        <Sparkles className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Card Info Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-white">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-[#B8860B] uppercase tracking-widest block font-medium">
                        {opera.autoreNome}
                      </span>
                      <h3 className="font-serif text-lg font-medium text-gray-900 group-hover:text-[#B8860B] transition-colors leading-snug">
                        {opera.titolo}
                      </h3>
                      <p className="text-xs text-gray-500 font-sans italic line-clamp-2">
                        {opera.descrizioneNarrativa}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#f4f1eb] flex items-center justify-between text-[11px] font-mono text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" /> {opera.posizioneInVilla}
                      </span>
                      <span className="text-[#B8860B] font-semibold group-hover:underline cursor-pointer flex items-center gap-1" onClick={() => onSelectOpera(opera)}>
                        Scheda d'arte →
                      </span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ==========================================
// BLOCK 3: NEWSLETTER SECTION (Villa Club)
// ==========================================
interface NewsletterSectionProps {
  key?: string;
  title: string;
  subtitle: string;
  placeholderText: string;
  buttonText: string;
}

function NewsletterSection({
  title,
  subtitle,
  placeholderText,
  buttonText
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorStatus(true);
      return;
    }
    setErrorStatus(false);
    setSubmitted(true);
    // Persist newsletter status in client localStorage for delightful state saving
    localStorage.setItem("museo_newsletter_email", email);
  };

  return (
    <section className="py-20 px-6 bg-[#111111] text-white relative overflow-hidden">
      {/* Decorative Ceramic Watermark Pattern Background */}
      <div className="absolute inset-0 opacity-5 select-none pointer-events-none flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full border border-dashed border-white flex items-center justify-center">
          <div className="w-[300px] h-[300px] rounded-full border border-dashed border-white"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10 space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <Mail className="w-8 h-8 mx-auto text-[#d4af37]" />
          <h2 className="text-3xl md:text-5xl font-light font-serif tracking-tight">{title}</h2>
          <p className="text-gray-400 text-sm md:text-base font-light max-w-lg mx-auto">
            {subtitle}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="newsletter-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-md mx-auto"
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorStatus) setErrorStatus(false);
                  }}
                  placeholder={placeholderText}
                  className={`flex-1 px-4 py-3 bg-white/5 border text-sm focus:outline-none transition-all ${
                    errorStatus ? "border-red-500 focus:border-red-500 text-red-100" : "border-white/10 focus:border-[#d4af37]"
                  }`}
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B8860B] hover:bg-[#a1750a] text-white text-xs uppercase tracking-widest font-semibold transition-all duration-300"
                >
                  {buttonText}
                </button>
              </div>
              {errorStatus && (
                <p className="text-red-400 text-left mt-2 text-xs font-mono">
                  * Inserisci un indirizzo e-mail valido.
                </p>
              )}
            </motion.form>
          ) : (
            <motion.div
              key="success-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 text-center max-w-sm mx-auto space-y-3 bg-[#d4af37]/10 border border-[#d4af37]/20 p-6"
            >
              <CheckCircle2 className="w-10 h-10 text-[#d4af37] mx-auto animate-bounce" />
              <h3 className="font-serif text-lg font-medium text-white">Benvenuto nel Circolo</h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Abbiamo registrato <span className="text-[#d4af37] font-mono">{email}</span>. Riceverai presto aggiornamenti d'archivio storico ed eventi.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
