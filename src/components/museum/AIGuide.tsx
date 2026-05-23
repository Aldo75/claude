/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Sparkles, MessageSquare, Coffee, Trash2, X, HelpCircle, User, Award } from "lucide-react";
import { Opera } from "../../types";

interface AIGuideProps {
  currentOpera?: Opera | null;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export default function AIGuide({ currentOpera, onClose }: AIGuideProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting based on context
  useEffect(() => {
    const defaultGreeting = currentOpera
      ? `Benvenuto, nobile visitatore! Vedo che state rimirando "${currentOpera.titolo}", uno scrigno di segreti barocchi plasmati dalle mani esperte di ${currentOpera.autoreNome}. Chiedetemi pure quale prodigio si cela dietro le sue smaltature d'oro orlate di blu.`
      : `Salute a voi, nobile ospite! Entrate nelle sale di Villa Urania. Io sono Nicola Grue, maestro maiolicaro. Posso illuminarvi sulla dinastia dei Grue, sui segreti d'oro del prestigioso 'Servizio Ottoni' o sul neoclassicismo floreale di Gesualdo Fuina. Quale storia o leggenda desiderate svelare?`;

    setMessages([
      {
        id: "greeting-1",
        role: "model",
        text: defaultGreeting,
        timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      }
    ]);
  }, [currentOpera]);

  // Handle scrolling of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  // Call the server endpoint /api/gemini/chat
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      // Map history for API
      const historyFormatted = messages.map((m) => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyFormatted,
          currentOpera: currentOpera || undefined
        })
      });

      const data = await response.json();
      
      const replyMsg: ChatMessage = {
        id: `reply-${Date.now()}`,
        role: "model",
        text: data.text || "Mi scuso, ma l'ossido stagno del mio calamaio si è momentaneamente seccato. Provate a interrogarmi in seguito.",
        timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, replyMsg]);
    } catch (err) {
      console.error(err);
      const fallbackMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        text: "Purtroppo la mia bottega ceramica accusa un rallentamento nei fanti d'invio telematico. Sappiate comunque che la maiolica castellana barocca brilla di riflessi d'oro unici al mondo, cotti gelosamente a 600°C al terzo fuoco.",
        timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickQuestion = (qn: string) => {
    handleSendMessage(qn);
  };

  const clearChat = () => {
    setMessages([
      {
        id: `clear-greet-${Date.now()}`,
        role: "model",
        text: "La nostra conversazione è stata cortesemente archiviata sui registri di Villa Urania. Siete pronto per una nuova dissertazione?",
        timestamp: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      }
    ]);
  };

  const suggestions = currentOpera
    ? [
        `Chi ha dipinto questo capolavoro?`,
        `Quali tecniche d'oro ci sono su quest'opera?`,
        `Dove posso vederla dentro Villa Urania?`
      ]
    : [
        `Cos'è il celebre Servizio Ottoni?`,
        `Spiegami la tecnica dell'oro a 'terzo fuoco'`,
        `La storia del neoclassicismo di Gesualdo Fuina`,
        `Chi era Nicola Grue?`
      ];

  return (
    <div id="ai-guide-panel" className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] bg-[#111] text-white flex flex-col justify-between border-l border-neutral-800 shadow-2xl">
      {/* Drawer Head */}
      <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/60 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="p-1 px-2.5 bg-[#B8860B] text-black font-semibold text-[10px] uppercase font-mono tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3 fill-black" /> Guida AI
          </div>
          <span className="text-xs font-mono text-gray-400">Nicola Grue Virtuale</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={clearChat}
            className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-white/5 transition-colors"
            title="Svuota Cronologia"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            title="Chiudi Guida"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>

      {/* Messaging Area with smooth scrolling */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-neutral-900 via-[#111] to-[#141414]">
        
        {/* Decorative Badge details */}
        {currentOpera && (
          <div className="p-3 bg-white/5 border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-2.5 mb-2">
            <Award className="w-4 h-4 text-[#B8860B]" />
            <span>Consultando: <strong>{currentOpera.titolo}</strong></span>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "self-end ml-auto" : "self-startMR bg-white/5 mr-auto"}`}
          >
            {/* Sender header */}
            <div className="flex items-center gap-1 mb-1 text-[10px] text-gray-500 font-mono">
              {msg.role === "user" ? (
                <>
                  <span>Ospite</span>
                  <User className="w-3 h-3" />
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-[#B8860B]" />
                  <span>Nicola Grue</span>
                </>
              )}
              <span className="mx-1">•</span>
              <span>{msg.timestamp}</span>
            </div>

            {/* Bubble contents */}
            <div
              className={`p-4 text-xs sm:text-sm font-light leading-relaxed whitespace-pre-line ${
                msg.role === "user"
                  ? "bg-[#B8860B] text-white rounded-none border border-[#d4af37]/30"
                  : "bg-[#1f1e1c] border border-stone-800 text-gray-200"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Loading bubble */}
        {loading && (
          <div className="flex flex-col max-w-[80%] self-start mr-auto space-y-1">
            <div className="flex items-center gap-1 text-[10px] text-gray-500 font-mono">
              <Sparkles className="w-3 h-3 text-[#B8860B]" />
              <span>Il Curatore sta preparando lo smalto d'inchiostro...</span>
            </div>
            <div className="p-4 bg-white/5 border border-[#B8860B]/20 text-xs text-gray-400 font-mono animate-pulse rounded-none">
              ⌛ "Miscelando blu cobalto e oro colloidale..."
            </div>
          </div>
        )}

        {/* Dummy bottom buffer for scrollRef */}
        <div ref={scrollRef} />

      </div>

      {/* QUICK SUGGESTIONS DRAWER */}
      <div className="px-5 py-3 border-t border-white/5 bg-black/40">
        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 block mb-2 font-bold">
          Suggerimenti e Curiosità
        </span>
        <div className="flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto pr-1">
          {suggestions.map((qn, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickQuestion(qn)}
              className="text-[10px] sm:text-xs font-sans text-stone-400 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#B8860B] transition-colors py-1.5 px-3 rounded-none text-left"
            >
              {qn}
            </button>
          ))}
        </div>
      </div>

      {/* BOTTOM INPUT SYSTEM */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputVal);
        }}
        className="p-5 border-t border-white/10 bg-black/80 flex items-center gap-3"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Chiedi pure della storia, delle opere o di Villa Urania..."
          className="flex-1 px-4 py-3 bg-neutral-900 border border-white/10 focus:border-[#d4af37] focus:outline-none text-xs text-white uppercase placeholder-gray-500 font-mono"
        />
        <button
          type="submit"
          className="p-3 bg-[#B8860B] hover:bg-[#a1750a] text-black hover:text-white transition-colors flex items-center justify-center rounded-none shadow-md"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
