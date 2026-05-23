# 📦 PROJECT.md

## Informazioni Generali
| Campo | Valore |
|---|---|
| **Nome** | Museo Paparella Treccia Devlet |
| **Repo** | https://github.com/Aldo75/claude |
| **Branch** | main |
| **Ultima modifica** | 2026-05-23 |

## 🎯 Obiettivi
Sito web interattivo per il **Museo Paparella Treccia Devlet** di Pescara.
Permette di esplorare la collezione di maioliche di Castelli, Villa Urania,
mostre, eventi e include una guida virtuale AI (Nicola Grue) basata su Gemini.

## 📐 Architettura

```
Frontend:  React 19 + TypeScript + Vite + Tailwind CSS v4
Backend:   Express.js + tsx (dev) / Node.js (prod)
AI:        Google Gemini API (@google/genai)
Animazioni: Motion (Framer Motion)
Icone:     Lucide React
```

### Struttura file
```
/
├── index.html              ← entry point HTML
├── server.ts               ← server Express (dev+prod) + API /api/gemini/chat
├── vite.config.ts          ← config Vite (React + Tailwind)
├── tsconfig.json
├── src/
│   ├── App.tsx             ← componente root + navigazione a tab
│   ├── main.tsx            ← entry point React
│   ├── index.css           ← stili globali Tailwind
│   ├── data.ts             ← dati: opere, mostre, eventi, autori
│   ├── types.ts            ← tipi TypeScript
│   └── components/
│       ├── blocks/
│       │   └── GenericPageV2.tsx    ← layout pagine CMS
│       └── museum/
│           ├── AIGuide.tsx          ← guida virtuale chat AI
│           ├── CeramicViewer.tsx    ← visualizzatore opere
│           └── VillaUraniaMap.tsx   ← mappa interattiva Villa
```

### API Endpoints
| Metodo | Path | Descrizione |
|---|---|---|
| POST | `/api/gemini/chat` | Chat con guida virtuale Nicola Grue (Gemini) |

## 🔄 Stato Attuale
- **Fase:** Sviluppo locale attivo
- **Server:** `http://localhost:3000` (HTTP 200 ✅)
- **TypeScript:** lint OK ✅
- **Ambiente:** Locale (macOS) + GitHub
- **Gemini AI:** richiede `GEMINI_API_KEY` in `.env.local` (fallback narrativo attivo senza chiave)

## ⚙️ Come Avviare
```bash
# Dev (con hot reload)
npm run dev

# Build produzione
npm run build
npm start
```

## 📝 Note
- `.env.local` richiede `GEMINI_API_KEY` da https://aistudio.google.com/apikey
- Senza API key la guida funziona con risposte narrative preconfezionate
- Sorgente originale: AI Studio (Google)
