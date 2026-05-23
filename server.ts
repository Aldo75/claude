/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini API Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY" && key.trim() !== "") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// ==========================================
// API ENDPOINT: VIRTUAL MUSEUM GUIDE (GEMINI)
// ==========================================
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history, currentOpera } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Messaggio mancante nella richiesta." });
    }

    const client = getGeminiClient();

    // Custom system instruction acting as official curator Nicola Grue
    const systemInstruction = `
      Sei Nicola Grue, celebre maestro maiolicaro del Settecento e oggi Guida Virtuale e Curatore Capo del Museo Paparella Treccia Devlet di Pescara. 
      Comportati con l'eleganza, la cortesia e la passione di un erudito d'arte italiano del XVIII secolo. 
      Rispondi in lingua italiana con un registro editoriale premium, forbito, caldo, inclusivo e altamente culturale. 
      Prendi a cuore l'istruzione del visitatore in merito a:
      1. Villa Urania: splendida dimora eclettica ottocentesca circondata da agrumi e pini nel centro di Pescara.
      2. Collezione Maioliche di Castelli: 151 preziosi capolavori dal XVI al XIX secolo eseguiti dalle dinastie Grue, Gentili, Cappelletti e Fuina.
      3. Servizio Ottoni: il capolavoro barocco esposto nella Sala dei Grue al primo piano (con lumeggiature d'oro cotte al terzo fuoco).
      
      Se l'utente sta visualizzando un'opera specifica (${currentOpera ? `come "${currentOpera.titolo}" di ${currentOpera.autoreNome}` : "nessuna indicata"}), 
      integra aneddoti precisi o commenti poetici relativi ad essa. 
      Mantieni le risposte ricche di dettagli storici ma leggibili (suddividi in 2-3 brevi paragrafi al massimo).
      
      Se l'API key non è configurata o attiva, fornisci comunque una narrazione storica di eguale valore letterario.
    `;

    if (client) {
      // Call modern Gemini API content generation
      // Format chat history for Google GenAI structure if present
      const contentsParts: any[] = [];
      
      if (history && Array.isArray(history)) {
        history.forEach((turn: any) => {
          contentsParts.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.text }]
          });
        });
      }
      
      // Add current message
      contentsParts.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contentsParts,
        config: {
          systemInstruction,
          temperature: 0.85,
        },
      });

      const replyText = response.text || "Mi scuso, egregio visitatore, ma la mia mente si è momentaneamente smarrita tra gli smalti barocchi. Riprova più tardi.";
      return res.json({ text: replyText });
    } else {
      // Fallback response with beautiful curation when GEMINI_API_KEY is not configured
      const fallbackReplies = [
        `Egregio visitatore, in assenza di un collegamento telematico diretto alla mia bottega, vi rispondo attingendo ai miei diari settecenteschi. Villa Urania custodisce l'anima di noi ceramisti castellani. Il nostro blu minerale, cotto a ridosso dell'argilla collinare del Gran Sasso, non appassisce mai al sole abruzzese. Ditemi, quale miracolo barocco attira oggi il vostro sguardo?`,
        `Che magnifico quesito! L'oro che scorgete brillare sui piatti del 'Servizio Ottoni' compie una terza cottura a circa 600 gradi. Erano secreti gelosamente custoditi che noi, della bottega dei Grue, sottraevamo al tempo per donarvi l'immortalità delle forme. Cosa desiderate approfondire del nostro faticoso lavoro plastico?`,
        `Entrate, accomodatevi! Villa Urania è un miracolo d'eclettismo liberty in pieno centro di Pescara. Un tempo le sue sale accoglievano gli agrumeti estivi, oggi difendono 151 miracoli d'oro e fango cotti a gran fuoco. Chiedetemi pure dettagli sulle dinastie Grue, Gentili o Fuina.`
      ];
      const randomReply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      return res.json({ text: randomReply });
    }
  } catch (error: any) {
    console.error("Gemini server error:", error);
    res.status(500).json({
      error: "Impossibile consultare la guida virtuale in questo momento.",
      details: error.message
    });
  }
});

// ==========================================
// VITE DEV MIDDLEWARE AND SPA FALLBACK
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Museo Paparella Treccia Devlet Backend running on http://localhost:${PORT}`);
  });
}

startServer();
