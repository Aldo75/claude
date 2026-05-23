# 📜 CHANGELOG.md

Formato: [Conventional Commits](https://www.conventionalcommits.org/)

---

## [Unreleased]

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
