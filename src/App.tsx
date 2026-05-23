/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  MapPin,
  Calendar,
  ShoppingBag,
  Layers,
  Phone,
  Clock,
  CheckCircle2,
  ChevronRight,
  Bookmark,
  Volume2,
  HelpCircle,
  Minus,
  Plus
} from "lucide-react";

import { Opera, Mostra, Evento } from "./types";
import { OPERE, MOSTRE, EVENTI, HOMEPAGE_CMS_DATA } from "./data";

// Sub-components
import GenericPageV2 from "./components/blocks/GenericPageV2";
import CeramicViewer from "./components/museum/CeramicViewer";
import VillaUraniaMap from "./components/museum/VillaUraniaMap";
import AIGuide from "./components/museum/AIGuide";

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"home" | "villa" | "mostre" | "eventi" | "shop" | "curatela">("home");

  // Interaction Modals / Drawers states
  const [selectedOpera, setSelectedOpera] = useState<Opera | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideContextOpera, setGuideContextOpera] = useState<Opera | null>(null);

  // Cart / Booking states
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [bookingFormData, setBookingFormData] = useState<{ eventId: string; name: string; tickets: number } | null>(null);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState<string | null>(null);

  // Local storage checks
  useEffect(() => {
    const savedCart = localStorage.getItem("museo_cart_count");
    if (savedCart) setCartCount(parseInt(savedCart, 10));
  }, []);

  const addToCart = () => {
    const nextCount = cartCount + 1;
    setCartCount(nextCount);
    localStorage.setItem("museo_cart_count", nextCount.toString());
    setIsCartOpen(true);
  };

  const handleBookEvent = (event: Evento, tickets: number) => {
    // Decrease capacity locally in state
    event.postiDisponibili = Math.max(0, event.postiDisponibili - tickets);
    setBookingSuccessMsg(`Prenotazione autorizzata per "${event.titolo}" (${tickets} posti). Ti abbiamo inviato una ricevuta telematica ad personam.`);
    setTimeout(() => setBookingSuccessMsg(null), 8000);
  };

  const handleSelectOperaFromMap = (titleOrRoom: string) => {
    const matchingOpera = OPERE.find(
      (o) => o.titolo.toLowerCase().includes(titleOrRoom.toLowerCase()) || o.titolo === titleOrRoom
    );
    if (matchingOpera) {
      setSelectedOpera(matchingOpera);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] flex flex-col font-sans relative">
      
      {/* 1. TOP UTILITY ANNOUNCEMENT BAR */}
      <div id="top-announcement-bar" className="bg-[#141414] text-white/70 py-2.5 px-6 text-center text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] border-b border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 relative z-25">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-[#B8860B]" />
          <span>Aperto Oggi: 09:30 - 12:30 | 16:30 - 19:30 • Pescara, Italia</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[#B8860B] font-semibold">✦ Nuova Illuminazione Dodero-Forlani Attiva ✦</span>
          <a href="#villa-urania-map" className="hover:text-white underline">Mappa Stanze</a>
        </div>
      </div>

      {/* 2. MAJESTIC MUSEUM HEADERS & BRANDING */}
      <header id="main-editorial-header" className="bg-[#FAF9F6] border-b border-black/5 pt-10 pb-8 px-6 relative z-20 text-center flex flex-col items-center">
        <div className="max-w-6xl mx-auto space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-black/40 block">
            Pescara • Italia
          </span>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif tracking-tight text-[#1A1A1A] font-light italic leading-none">
            Museo Paparella Treccia <span className="not-italic">Devlet</span>
          </h1>
          
          <p className="text-black/50 text-xs sm:text-sm tracking-[0.25em] font-mono uppercase">
            Villa Urania • Custode delle Maioliche di Castelli (XVI-XIX sec.)
          </p>
        </div>
      </header>

      {/* 3. STICKY EDITORIAL NAVIGATION LINKS */}
      <nav id="top-nav-tabs" className="bg-[#FAF9F6] border-b border-black/5 sticky top-0 z-30 shadow-sm backdrop-blur-md bg-opacity-95">
        <div className="max-w-4xl mx-auto px-4 overflow-x-auto flex justify-center scrollbar-none">
          <div className="flex space-x-2 md:space-x-5 py-3 min-w-max">
            {([
              { id: "home", label: "Collezioni" },
              { id: "villa", label: "Mappa Villa Urania" },
              { id: "mostre", label: "Mostre Temporanee" },
              { id: "eventi", label: "Didattica & Calendario" },
              { id: "curatela", label: "Scienza & Restauro" },
              { id: "shop", label: "Catalogo & Shop" }
            ] as const).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 120, behavior: "smooth" });
                }}
                className={`px-3 md:px-5 py-2.5 text-[11px] uppercase tracking-[0.15em] font-semibold border-b-2 transition-all ${
                  activeTab === tab.id
                    ? "border-[#1A1A1A] text-[#1A1A1A] font-bold"
                    : "border-transparent text-black/40 hover:text-[#1A1A1A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* 4. MAIN DYNAMIC PANELS VIEWPORTS */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: COLLESIONI (DYNAMIC PAGES FROM CMS BUILDING BLOCKS) */}
          {activeTab === "home" && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GenericPageV2
                blocks={HOMEPAGE_CMS_DATA.blocks}
                onSelectOpera={(opera) => {
                  setSelectedOpera(opera);
                }}
                onOpenConsultant={(opera) => {
                  if (opera) setGuideContextOpera(opera);
                  setGuideOpen(true);
                }}
              />
            </motion.div>
          )}

          {/* TAB 2: MAPPA VILLA URANIA */}
          {activeTab === "villa" && (
            <motion.div
              key="villa-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-[#FAF8F5]"
            >
              {/* Interactive map widget */}
              <VillaUraniaMap onSelectExhibitionRoom={handleSelectOperaFromMap} />

              {/* Cultural Context Narrative section on Villa Urania */}
              <section id="villa-urania-history" className="py-20 px-6 border-t border-black/5 bg-[#FAF9F6] text-[#1A1A1A]">
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#B8860B] font-bold block">Architettura d'Epoca</span>
                    <h3 className="text-3xl font-serif font-light text-[#1A1A1A] leading-tight italic">Il Villino Eclettico di <span className="not-italic">Pescara</span></h3>
                    <p className="text-sm font-light text-[#1A1A1A]/70 leading-relaxed font-sans">
                      Ospitato nel cuore urbano di Pescara, nel villino edificato per volere di Urania Pomponi alla fine dell'Ottocento, il museo rappresenta una testimonianza architettonica eclettica unica, coronata da giardini di aranci amari e bifore sormontate da timpani fioriti.
                    </p>
                    <p className="text-sm font-light text-[#1A1A1A]/70 leading-relaxed font-sans">
                      Nel 1997, il Prof. Augusto Paparella Treccia e sua moglie Maria Devlet donarono l'ottocentesca villa e l'immensa perizia di 151 maioliche di Castelli ad una fondazione atta a garantirne nei secoli la protezione e la fruizione per il popolo internazionale.
                    </p>
                  </div>
                  
                  {/* Decorative illustrative image of historic villa gates/garden */}
                  <div className="relative group border border-black/5 overflow-hidden aspect-4/3">
                    <img
                      src="https://images.unsplash.com/photo-1545987796-200677ee1011?q=80&w=1000&auto=format&fit=crop"
                      alt="Villa Urania esterni"
                      className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-4 text-white hover:text-[#d4af37]">
                      <span className="text-[10px] font-mono uppercase tracking-wider">Pescara centro • Via Piave</span>
                      <p className="text-sm font-serif italic">Esterni e Giardino di Villa Urania</p>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* TAB 3: MOSTRE TEMPORANEE */}
          {activeTab === "mostre" && (
            <motion.div
              key="mostre-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-20 px-6 max-w-5xl mx-auto space-y-16"
            >
              <div className="text-center space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8860B] block">Connessioni Contemporanee</span>
                <h2 className="text-4xl font-serif font-light text-[#111]">Le Mostre Temporanee</h2>
                <p className="max-w-lg mx-auto text-xs text-gray-500 font-light font-sans">
                  Il Museo Paparella Treccia Devlet completa la sua vocazione tutelare organizzando prestigiose mostre d'arte moderna e contemporanea esposte al piano terra.
                </p>
                <div className="w-12 h-[1px] bg-[#B8860B] mx-auto mt-4" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {MOSTRE.map((m) => (
                  <div key={m.id} className="bg-white border border-[#ece7de] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all">
                    <div>
                      <div className="aspect-16/10 relative">
                        <img src={m.immagineCopertina} alt={m.titolo} className="w-full h-full object-cover" />
                        <span className="absolute bottom-3 left-3 bg-[#111] text-[#d4af37] text-[9px] uppercase tracking-widest font-mono p-1 px-2.5">
                          In Corso
                        </span>
                      </div>
                      
                      <div className="p-6 space-y-4">
                        <span className="text-[10px] font-mono text-gray-400 block uppercase">Curatore: {m.curatore}</span>
                        <h3 className="text-2xl font-serif font-light text-[#111]">{m.titolo}</h3>
                        <p className="text-xs text-gray-500 font-mono">Date: <strong>{m.dataInizio} - {m.dataFine}</strong></p>
                        <p className="text-xs text-gray-600 leading-relaxed font-sans">{m.descrizione}</p>
                        
                        <div className="pt-2">
                          <span className="text-[10px] font-mono uppercase text-stone-400 tracking-wider block font-bold mb-1">Artisti Coinvolti:</span>
                          <div className="flex flex-wrap gap-1">
                            {m.artisti.map((art) => (
                              <span key={art} className="text-[9px] font-mono bg-[#FAF8F5] border border-[#eae5dc] text-stone-700 p-1 px-2">
                                {art}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* PDF purchase Catalog button */}
                    <div className="p-6 border-t border-[#f4f1eb] bg-[#FAF8F5] flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-gray-700">Catalogo Cartaceo Illustrato</span>
                      <button
                        onClick={addToCart}
                        className="py-2 px-4 bg-[#B8860B] hover:bg-[#a1750a] text-white text-[10px] uppercase font-mono tracking-wider font-semibold transition-all"
                      >
                        Acquista Catalogo • €{m.prezzoCatalogo}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 4: DIDATTICA & CALENDARIO */}
          {activeTab === "eventi" && (
            <motion.div
              key="eventi-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-20 px-6 max-w-5xl mx-auto space-y-16"
            >
              <div className="text-center space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8860B] block">Programma Culturale</span>
                <h2 className="text-4xl font-serif font-light text-[#111]">Laboratori Didattici e Concerti</h2>
                <p className="max-w-lg mx-auto text-xs text-stone-500 font-light">
                  Percorsi tematici ideati per le scuole superiori, seminari specialistici e serate barocche animate nel parco di Villa Urania.
                </p>
                <div className="w-12 h-[1px] bg-[#B8860B] mx-auto mt-4" />
              </div>

              {/* Booking success overlay messages */}
              {bookingSuccessMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-300 p-4 font-mono text-xs text-emerald-800 flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <span>{bookingSuccessMsg}</span>
                </motion.div>
              )}

              {/* Event Listings with interactive fast ticket selector */}
              <div className="space-y-6">
                {EVENTI.map((ev) => (
                  <div key={ev.id} className="bg-white border border-[#eae5dc] p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-all">
                    <div className="flex flex-col sm:flex-row items-center gap-6 flex-1 w-full">
                      <div className="w-24 h-24 shrink-0 bg-[#0a0a0a] overflow-hidden border border-stone-200">
                        <img src={ev.immagineUrl} alt={ev.titolo} className="w-full h-full object-cover" />
                      </div>
                      
                      <div className="space-y-2 text-center sm:text-left w-full">
                        <span className="text-[10px] font-mono bg-[#FAF8F5] border border-[#B8860B]/20 text-[#B8860B] p-1 px-2 uppercase font-semibold">
                          {ev.tipologia}
                        </span>
                        <h4 className="text-xl font-serif font-medium text-stone-900 leading-tight">
                          {ev.titolo}
                        </h4>
                        <p className="text-xs font-mono text-stone-400">📅 Data e Ora: <strong>{ev.dataOra}</strong></p>
                        <p className="text-xs text-stone-500 leading-relaxed font-sans">{ev.descrizione}</p>
                      </div>
                    </div>

                    {/* Booking Selector Container */}
                    <div className="pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-stone-100 pl-0 md:pl-8 text-center md:text-right shrink-0 min-w-[200px] space-y-3 w-full md:w-auto">
                      <div className="space-y-1">
                        <span className="text-xs font-mono block text-gray-400">Prezzo Adulti:</span>
                        <p className="text-lg font-serif font-bold text-stone-900">
                          {ev.prezzo === 0 ? "Ingresso Gratuito" : `€${ev.prezzo},00`}
                        </p>
                        <span className="text-[10px] font-mono text-[#B8860B] block">
                          Disponibilità: {ev.postiDisponibili} posti
                        </span>
                      </div>

                      <button
                        onClick={() => handleBookEvent(ev, 1)}
                        disabled={ev.postiDisponibili === 0}
                        className={`w-full py-2 px-4 transition-all text-xs font-mono uppercase tracking-wider font-semibold ${
                          ev.postiDisponibili === 0
                            ? "bg-stone-300 text-stone-500 cursor-not-allowed"
                            : "bg-[#111] text-white hover:bg-[#B8860B]"
                        }`}
                      >
                        {ev.postiDisponibili === 0 ? "Posti Esauriti" : "Prenota Posto 🎟️"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 5: LA SCIENZA ED IL RESTAURO (CURATORIAL TECH-DIVE) */}
          {activeTab === "curatela" && (
            <motion.div
              key="curatela-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-20 px-6 max-w-4xl mx-auto space-y-12"
            >
              <div className="text-center space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8860B] block">Il Dietro le Quinte</span>
                <h2 className="text-4xl font-serif font-light text-[#111]">La Nuova Luce Dodero-Forlani</h2>
                <p className="max-w-lg mx-auto text-xs text-stone-500 leading-relaxed font-sans">
                  Come la tecnologia spettrometrica e l'illuminotecnica applicata hanno ridisegnato l'ispezione ottica dei capolavori di Castelli.
                </p>
                <div className="w-12 h-[1px] bg-[#B8860B] mx-auto mt-4" />
              </div>

              {/* Informative Grid of tech */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-6">
                
                <div className="border border-[#eae5dc] bg-white p-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-[#B8860B] uppercase tracking-widest block font-bold">Concept Luminoso</span>
                    <h4 className="text-2xl font-serif text-[#111] font-light">L'Illuminazione Dodero-Forlani</h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans font-light">
                      L'esclusiva configurazione ad ottiche coniche concentra pin-spot di luce calda micrometrica esclusivamente sulle superfici vetrificate dei manufatti. Tutto ciò che circonda l'opera è in penombra per enfatizzare l'andamento pittorico barocco e scongiurare l'ossidazione pigmentale derivante da sovraesposizione termica.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      // Open standard Grue plate in CeramicViewer under Dodero-Forlani lighting preselected
                      const gruePlate = OPERE.find((o) => o.id === "piatto-ottoni-orfeo");
                      if (gruePlate) setSelectedOpera(gruePlate);
                    }}
                    className="text-[11px] font-mono text-[#B8860B] uppercase font-bold text-left hover:underline"
                  >
                    Simula luce nei laboratori →
                  </button>
                </div>

                <div className="border border-[#eae5dc] bg-[#111] text-white p-8 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-[#d4af37] uppercase tracking-widest block font-bold">Chimica del Colore</span>
                    <h4 className="text-2xl font-serif text-white font-light">Il Mistero dell'Oro al Terzo Fuoco</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
                      L'oro castellano cinquecentesco e secentesco non era un semplice pigmento verniciato. Il metallo nobile colloidoso, sciolto in cappa acquaregia, veniva stratificato sull'ingobbio già cotto, assecondandone i rilievi, per subire una cottura aggiuntiva (il terzo fuoco) a bassissima temperatura per impedire la colatura vitrea.
                    </p>
                  </div>
                  <span className="text-[10px] text-gray-500 italic block font-mono">Processo di conservazione convalidato SOPRINTENDENZA ABRUZZO</span>
                </div>

              </div>

              {/* Educational diagram illustration */}
              <div className="bg-[#FAF8F5] border border-[#eae5dc] p-6 text-center space-y-3">
                <span className="p-1 px-3 bg-white text-[10px] font-mono text-gray-500 uppercase rounded-none border border-[#eae5dc]">Didattica del Restauro</span>
                <p className="text-xs text-gray-600 italic font-serif leading-relaxed max-w-xl mx-auto">
                  "Ogni frammento di argilla possiede la memoria della collina da cui proviene. Il nostro dovere a Villa Urania è fare in modo che quel frammento continui a dialogare con la modernità senza mai spegnersi."
                </p>
                <span className="text-[10px] font-mono uppercase text-[#B8860B] block font-bold">— Maria Devlet</span>
              </div>

            </motion.div>
          )}

          {/* TAB 6: CATALOGO & BOOKSHOP */}
          {activeTab === "shop" && (
            <motion.div
              key="shop-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-20 px-6 max-w-5xl mx-auto space-y-16"
            >
              <div className="text-center space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#B8860B] block">Boutique Culturale</span>
                <h2 className="text-4xl font-serif font-light text-[#111]">Il Bookshop di Villa Urania</h2>
                <p className="max-w-lg mx-auto text-xs text-gray-500 font-light font-sans">
                  Sostieni la ricerca storica acquistando i volumi ufficiali d'archivio o stampe in tiratura limitata certificate. Spedizione gratuita in tutto il territorio europeo.
                </p>
                <div className="w-12 h-[1px] bg-[#B8860B] mx-auto mt-4" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Product 1 */}
                <div className="bg-white border border-[#eae5dc] p-6 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="aspect-square bg-stone-100 flex items-center justify-center p-4 border border-stone-200">
                      <span className="text-4xl font-serif text-stone-300">📔</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Pubblicazione Ufficiale</span>
                      <h4 className="text-lg font-serif font-medium text-stone-900 leading-tight">Catalogo Generale del Museo</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-snug">Introduzione curatellare, rilievi fotografici HD di tutti i 151 pezzi storici. Volume rilegato in canapa vegetale.</p>
                    </div>
                  </div>
                  <div className="pt-6 flex items-center justify-between border-t border-stone-100 mt-6">
                    <span className="text-base font-serif font-bold text-[#111]">€45,00</span>
                    <button onClick={addToCart} className="py-2 px-3 bg-[#B8860B] text-white hover:bg-black uppercase font-mono text-[10px] tracking-wider transition-colors">
                      Acquista
                    </button>
                  </div>
                </div>

                {/* Product 2 */}
                <div className="bg-white border border-[#eae5dc] p-6 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="aspect-square bg-stone-100 flex items-center justify-center p-4 border border-stone-200">
                      <span className="text-4xl font-serif text-stone-300">🎨</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Stampa d'Autore</span>
                      <h4 className="text-lg font-serif font-medium text-stone-900 leading-tight">Vassoio Castelli (Posters HD)</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-snug">Riproduzione autentica del 'Vassoio Pastorale con Scena di Caccia' su carta fine tedesca cotone da 300g.</p>
                    </div>
                  </div>
                  <div className="pt-6 flex items-center justify-between border-t border-stone-100 mt-6">
                    <span className="text-base font-serif font-bold text-[#111]">€18,00</span>
                    <button onClick={addToCart} className="py-2 px-3 bg-[#B8860B] text-white hover:bg-black uppercase font-mono text-[10px] tracking-wider transition-colors">
                      Acquista
                    </button>
                  </div>
                </div>

                {/* Product 3 */}
                <div className="bg-white border border-[#eae5dc] p-6 hover:shadow-lg transition-all flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="aspect-square bg-stone-100 flex items-center justify-center p-4 border border-stone-200">
                      <span className="text-4xl font-serif text-stone-300">☕</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block font-bold">Artigianato Limitato</span>
                      <h4 className="text-lg font-serif font-medium text-stone-900 leading-tight">Tazza in Maiolica Dipinta a Mano</h4>
                      <p className="text-[11px] text-gray-500 font-light leading-snug">Fatta a mano a Castelli, con il classico decoro a rosellina selvatica e trame ghirlandate derivate da Gesualdo Fuina.</p>
                    </div>
                  </div>
                  <div className="pt-6 flex items-center justify-between border-t border-stone-100 mt-6">
                    <span className="text-base font-serif font-bold text-[#111]">€29,00</span>
                    <button onClick={addToCart} className="py-2 px-3 bg-[#B8860B] text-white hover:bg-black uppercase font-mono text-[10px] tracking-wider transition-colors">
                      Acquista
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 5. FLOATING COMPREHENSIVE AI GUIDE WIDGET ACTION POINT */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <motion.button
          onClick={() => {
            setGuideContextOpera(null);
            setGuideOpen(!guideOpen);
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#111] hover:bg-black border border-[#B8860B]/50 hover:border-[#B8860B] text-white shadow-2xl p-4 flex items-center gap-3 relative"
        >
          {/* Sparkles glowing indicator */}
          <span className="absolute -top-1.5 -left-1.5 bg-[#B8860B] text-black text-[8px] tracking-widest uppercase font-mono px-2 py-0.5 font-bold shadow-md">
            Guide Live ✦
          </span>
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
          <Sparkles className="w-5 h-5 text-[#d4af37]" />
          <span className="text-xs uppercase tracking-widest font-mono font-bold">Chiedi a Nicola Grue (AI)</span>
        </motion.button>
      </div>

      {/* Mobile-only float bot trigger bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-[#111111] border-t border-amber-500/30 p-3.5 text-center flex items-center justify-center">
        <button
          onClick={() => {
            setGuideContextOpera(null);
            setGuideOpen(true);
          }}
          className="text-white text-xs uppercase tracking-widest font-mono font-bold flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#d4af37] animate-pulse" /> Chiedi al Curatore Virtuale AI
        </button>
      </div>

      {/* 6. SYSTEM DRAWERS & MODALS MOUNTS */}

      {/* Modal 1: Ceramic Detailed Inspection */}
      <AnimatePresence>
        {selectedOpera && (
          <CeramicViewer
            opera={selectedOpera}
            onOpenConsultant={(opera) => {
              setGuideContextOpera(opera);
              setGuideOpen(true);
            }}
            onClose={() => setSelectedOpera(null)}
          />
        )}
      </AnimatePresence>

      {/* Drawer 2: AI Guide panel sliding overlay */}
      <AnimatePresence>
        {guideOpen && (
          <AIGuide
            currentOpera={guideContextOpera}
            onClose={() => {
              setGuideOpen(false);
              setGuideContextOpera(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Drawer 3: Realistic Checkout and Shopping Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              className="w-full sm:w-[400px] h-full bg-[#FAF8F5] text-[#1a1a1a] p-6 border-l border-[#eae5dc] flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#eae5dc] pb-4">
                  <h4 className="font-serif text-xl font-medium text-stone-900">La Tua Borsa di Studio</h4>
                  <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-black">✕</button>
                </div>

                {cartCount === 0 ? (
                  <p className="text-gray-500 text-xs font-mono font-light py-10">La tua borsa degli acquisti è vuota.</p>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-white border border-stone-200 flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs uppercase font-mono text-[#B8860B] font-bold">Volume Museale</span>
                        <p className="text-xs font-bold">Articoli Culturali / Cataloghi</p>
                        <span className="text-[11px] text-gray-400 font-mono">Spedizione Gratuita standard</span>
                      </div>
                      <span className="text-sm font-mono font-bold text-stone-700">Quantità: {cartCount}</span>
                    </div>

                    <div className="p-3 bg-[#B8860B]/10 border border-[#B8860B]/20 text-[11px] font-mono text-[#B8860B]">
                      📦 Spedizione Gratuita Attiva in Italia per gli Amici di Villa Urania.
                    </div>
                  </div>
                )}
              </div>

              {cartCount > 0 && (
                <div className="space-y-4">
                  <div className="flex justify-between text-xs font-mono border-t border-stone-200 pt-4">
                    <span>TOTALE IMPORTO:</span>
                    <span className="font-bold">€{(cartCount * 28).toFixed(2)}</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      alert("Simulatore di Checkout: Transazione eseguita con successo secondo i parametri prefissati!");
                      setCartCount(0);
                      localStorage.setItem("museo_cart_count", "0");
                      setIsCartOpen(false);
                    }}
                    className="w-full py-4 bg-[#111] hover:bg-black text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    Completa Ordine (Simulazione) →
                  </button>
                  <button onClick={() => {
                    setCartCount(0);
                    localStorage.setItem("museo_cart_count", "0");
                  }} className="text-center block text-[10px] w-full text-red-400 font-mono hover:underline">
                    Svuota borsa acquisti
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. SECURE EDITORIAL FOOTER */}
      <footer id="main-cultural-footer" className="bg-[#111111] text-[#eae5dc] pt-16 pb-24 sm:pb-16 px-6 border-t border-neutral-800 relative z-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-lg font-serif tracking-wide">MUSEO PAPARELLA TRECCIA DEVLET</h4>
            <p className="text-xs text-stone-400 leading-relaxed font-light max-w-sm">
              Ente morale e fondazione culturale senza scopo di lucro. Promuove, conserva e valorizza la collezione di 151 eccellenze ceramiche di Castelli collocate in Villa Urania.
            </p>
            <p className="text-[10px] text-stone-500 font-mono">
              © 2026 Fondazione Paparella Treccia Devlet • Tutti i diritti riservati.
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#B8860B] font-mono block font-bold">Orario d'Ingresso</span>
            <p className="text-xs text-stone-400 font-mono leading-relaxed">
              • Dal Martedì alla Domenica<br />
              • Mattina: 09:30 - 12:30<br />
              • Pomeriggio: 16:30 - 19:30<br />
              • Lunedì: Chiuso per restauri
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#B8860B] font-mono block font-bold">Contatti & Supporto</span>
            <p className="text-xs text-stone-400 font-mono leading-relaxed">
              • Tel: +39 085 422 3456<br />
              • Via Piave, 5 - Pescara, IT<br />
              • Email: info@museopaparella.it
            </p>
            <div className="pt-2">
              <span className="text-[10px] font-mono text-gray-500 uppercase">Progetto Sostenuto dal Ministero della Cultura</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
