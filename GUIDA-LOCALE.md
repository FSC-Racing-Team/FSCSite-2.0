# Prova in locale (non tocca il sito online)

Serve Node 22 (o 20.19+). Scompatta lo zip in una cartella nuova.

1. `npm ci`
2. `npm run dev` e apri http://localhost:5173
3. In un secondo terminale: `npm run decap:proxy`
4. Apri http://localhost:5173/admin/index.html e premi Login. I salvataggi restano sul tuo PC.

**Se ti chiede di accedere con GitHub, il proxy non è attivo: chiudi la pagina e non accedere.**

# Messa online (solo quando decidi tu)

Avvisa il team: durante il passaggio nessuno usa il CMS e nessuno esegue `npm run deploy`.

1. `git clone https://github.com/FSC-Racing-Team/FSCSite-2.0.git` in una cartella nuova.
2. Copiaci dentro il contenuto dello zip (compresa la cartella nascosta `.github`), poi: `git rm src/data/team-members.json`
3. `npm run migra` (riprende da gh-pages le modifiche fatte nel frattempo), poi `npm ci` e `npm run build`.
4. Controlla con `git status` che non ci siano foto o dati di prova.
5. Su GitHub: Settings → Pages → Source: **GitHub Actions**.
6. Su GitHub: Settings → Environments → `github-pages`: il branch `main` deve essere autorizzato.
7. Se `main` è protetto, il CMS deve poterci scrivere direttamente (Settings → Branches / Rules).
8. `git add -A`, `git commit -m "Pubblicazione da main"`, `git push`.
9. Scheda Actions: attendi il segno verde. Controlla sito e dominio www.fscracing.it.
10. Chiudi le vecchie schede del CMS, ricarica `/admin/` con Ctrl+F5 e fai una piccola modifica di prova: deve comparire un commit su `main`.

Dopo: le modifiche compaiono in qualche minuto; prima di lavorare sul codice fai sempre `git pull`.

# Se qualcosa va storto

Settings → Pages → Source: "Deploy from a branch" → `gh-pages`. Il ramo resta intatto, quindi torna il sito di prima.
