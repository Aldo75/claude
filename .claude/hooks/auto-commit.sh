#!/usr/bin/env bash
# Stop hook — esegue git commit + push se ci sono modifiche.
# Usato come safety-net: Claude esegue commit manuale con messaggio
# significativo; questo script cattura eventuali modifiche residue.

cd /Users/aldodifabrizio/Desktop/Claude || exit 0

STATUS=$(git status --porcelain 2>/dev/null)

if [ -z "$STATUS" ]; then
    printf '{"systemMessage":"ℹ️  Git: nessuna modifica da committare."}'
    exit 0
fi

DATE=$(date '+%Y-%m-%d %H:%M')
git add -A 2>&1

if git commit -m "Auto-save: $DATE" 2>&1; then
    if git push origin main 2>&1; then
        printf '{"systemMessage":"✅ Modifiche committate e pushate su GitHub (%s)"}\n' "$DATE"
    else
        printf '{"systemMessage":"⚠️  Commit ok ma PUSH fallito — verifica connessione."}'
    fi
else
    printf '{"systemMessage":"⚠️  Errore durante il commit automatico."}'
fi
