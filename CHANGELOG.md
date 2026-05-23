# 📜 CHANGELOG.md

Formato: [Conventional Commits](https://www.conventionalcommits.org/)

---

## [Unreleased]

## [0.2.0] — 2026-05-23

### feat: importazione sito Museo Paparella Treccia Devlet
- Copiati tutti i file sorgente da `museo-paparella-treccia-devlet/`
- Stack: React 19 + TypeScript + Vite + Express + Tailwind v4 + Gemini AI
- File importati:
  - `index.html`, `server.ts`, `vite.config.ts`, `tsconfig.json`
  - `package.json`, `package-lock.json`, `metadata.json`
  - `src/App.tsx`, `src/main.tsx`, `src/index.css`
  - `src/data.ts`, `src/types.ts`
  - `src/components/blocks/GenericPageV2.tsx`
  - `src/components/museum/AIGuide.tsx`
  - `src/components/museum/CeramicViewer.tsx`
  - `src/components/museum/VillaUraniaMap.tsx`
- Creato `.env.local` con placeholder `GEMINI_API_KEY`
- Aggiornato `.gitignore` per escludere `.env.local`
- `npm install` completato (0 vulnerabilità)
- TypeScript lint: OK ✅
- Server test: HTTP 200 su `http://localhost:3000` ✅

---

## [0.1.0] — 2026-05-23

### chore: setup iniziale progetto
- Inizializzato repository git locale
- Collegato remote GitHub (`Aldo75/claude`, branch `main`)
- Configurata autenticazione con token PAT

### feat: configurazione Claude Code workflow
- Creato `CLAUDE.md` con istruzioni operative (6 passi)
- Creato `.claude/settings.json` con:
  - Hook `UserPromptSubmit` → legge file `.md` e inietta contesto
  - Hook `Stop` → auto-commit e push su GitHub
  - Permessi git pre-approvati
- Creati script helper:
  - `.claude/hooks/read-context.py`
  - `.claude/hooks/auto-commit.sh`

### docs: documentazione iniziale
- Creato `PROJECT.md`
- Creato `TODO.md`
- Creato `CHANGELOG.md`
