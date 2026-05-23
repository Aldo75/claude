#!/usr/bin/env python3
"""
UserPromptSubmit hook — legge tutti i file .md del progetto
e li inietta come additionalContext nel prompt di Claude.
"""
import json, os, subprocess, sys

PROJECT_DIR = "/Users/aldodifabrizio/Desktop/Claude"
MAX_FILE_CHARS = 3000   # limite per singolo file
MAX_TOTAL_CHARS = 10000  # limite totale context

# File prioritari (letti per primi e per intero)
PRIORITY_FILES = ["./PROJECT.md", "./TODO.md", "./CHANGELOG.md", "./CLAUDE.md"]

def read_file(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read().strip()
    except Exception:
        return ""

os.chdir(PROJECT_DIR)

# Trova tutti i .md escludendo .git e node_modules
result = subprocess.run(
    ["find", ".", "-name", "*.md",
     "-not", "-path", "./.git/*",
     "-not", "-path", "./node_modules/*",
     "-type", "f"],
    capture_output=True, text=True
)
all_md = [f.strip() for f in result.stdout.strip().split("\n") if f.strip()]

if not all_md:
    sys.exit(0)

# Ordina: prioritari prima, poi gli altri alfabeticamente
priority = [f for f in PRIORITY_FILES if f in all_md]
others   = sorted([f for f in all_md if f not in PRIORITY_FILES])
ordered  = priority + others

parts = []
total_chars = 0

for f in ordered:
    content = read_file(f)
    if not content:
        continue
    # Tronca se troppo lungo
    if len(content) > MAX_FILE_CHARS:
        content = content[:MAX_FILE_CHARS] + "\n…[troncato]"
    entry = f"### {f}\n{content}"
    if total_chars + len(entry) > MAX_TOTAL_CHARS:
        parts.append("*(altri file .md non inclusi per limite di spazio)*")
        break
    parts.append(entry)
    total_chars += len(entry)

if parts:
    context = (
        "## 📂 CONTESTO PROGETTO (da file .md — aggiornato ad ogni messaggio)\n\n"
        + "\n\n---\n\n".join(parts)
    )
    print(json.dumps({
        "hookSpecificOutput": {
            "hookEventName": "UserPromptSubmit",
            "additionalContext": context
        }
    }))
