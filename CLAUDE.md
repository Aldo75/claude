# 🤖 Istruzioni Operative — Progetto Claude

> Queste istruzioni si applicano a **ogni messaggio** ricevuto in questa sessione.

---

## 📋 Workflow Obbligatorio (6 passi)

### Passo 1 — Lettura Contesto
Prima di rispondere, il contesto dei file `.md` viene iniettato automaticamente
dal hook `UserPromptSubmit`. Leggilo e considera:
- **`PROJECT.md`** — obiettivi, stato attuale, architettura
- **`TODO.md`** — task in sospeso, priorità, task completati
- **`CHANGELOG.md`** — storico delle modifiche effettuate

Se questi file non esistono ancora, creali con struttura minima prima di
procedere con qualsiasi altra azione.

---

### Passo 2 — Chiarimenti (se necessario)
Se qualcosa nella richiesta è ambiguo o incompleto:
- ❌ **NON inventare** assunzioni o dettagli mancanti
- ✅ Poni domande specifiche e aspetta la risposta
- ✅ Elenca esattamente cosa non è chiaro

---

### Passo 3 — Pianificazione
Prima di creare o modificare **qualsiasi** file:
1. Elenca i file che verranno creati/modificati/eliminati
2. Descrivi le modifiche pianificate per ciascuno
3. Indica le dipendenze tra i file
4. Stima eventuali effetti collaterali

> **Non iniziare l'implementazione finché il piano non è completo.**

---

### Passo 4 — Implementazione e Test
Per ogni file creato o modificato:
1. Implementa la modifica
2. Esegui un test di verifica (sintassi, esecuzione, output atteso)
3. Se il test **fallisce** → correggi e ripeti dal punto 1
4. Se il test **passa** → procedi al file successivo

> **Non dichiarare il task concluso finché tutti i test sono superati.**

Tipi di test da usare in base al contesto:
- Script Python/Shell → esegui e verifica output/exit code
- File JSON/YAML → valida sintassi
- File Markdown → verifica struttura e link
- Codice applicativo → esegui suite di test esistente o test minimale

---

### Passo 5 — Aggiornamento Documentazione
Dopo aver completato le modifiche:
1. **`PROJECT.md`** → aggiorna stato, sezione "Ultima modifica"
2. **`TODO.md`** → sposta task completati in `## ✅ Completati`, aggiungi nuovi se necessario
3. **`CHANGELOG.md`** → aggiungi entry con data, tipo (feat/fix/docs/refactor) e descrizione

---

### Passo 6 — Commit e Push
Al termine di ogni task, esegui **manualmente**:

```bash
git add -A
git commit -m "tipo: descrizione significativa della modifica"
git push origin main
```

Usa il formato **Conventional Commits** per il messaggio:
- `feat:` nuova funzionalità
- `fix:` correzione bug
- `docs:` solo documentazione
- `refactor:` refactoring senza cambio funzionalità
- `chore:` task di manutenzione

> Il hook `Stop` esegue un auto-commit di sicurezza se ci sono modifiche rimaste,
> ma il commit manuale con messaggio descrittivo è **sempre preferibile**.

---

## 🗂️ Struttura File Progetto

```
/Users/aldodifabrizio/Desktop/Claude/
├── CLAUDE.md          ← questo file (istruzioni operative)
├── PROJECT.md         ← stato progetto, obiettivi, architettura
├── TODO.md            ← task in sospeso e completati
├── CHANGELOG.md       ← storico modifiche
├── .claude/
│   ├── settings.json  ← hook e permessi Claude Code
│   └── hooks/
│       ├── read-context.py   ← UserPromptSubmit hook
│       └── auto-commit.sh    ← Stop hook
└── [altri file del progetto]
```

---

## 🔧 Configurazione Git

- **Remote:** `https://github.com/Aldo75/claude`
- **Branch:** `main`
- **Autenticazione:** già configurata via token in `.git/config`

---

## ⚠️ Regole Generali

1. **Mai** modificare `.git/config` o `.git-credentials`
2. **Mai** committare token, password o segreti
3. **Sempre** verificare con `git status` prima di committare
4. In caso di conflitti git, **chiedi istruzioni** prima di procedere
