# FSC Site 2.0

Sito ufficiale FSC Racing Team: [www.fscracing.it](https://www.fscracing.it).
React, TypeScript, Vite, Tailwind CSS, Three.js, GSAP, Decap CMS e GitHub Pages.

## Come funziona la pubblicazione

- `main` è l'unica fonte di codice, dati dei membri e foto.
- Ogni push su `main`, compresi quelli del CMS, avvia `.github/workflows/pages.yml`: controllo di `members.json`, build e pubblicazione. Servono alcuni minuti.
- `gh-pages` non viene più usato: conserva il sito precedente al passaggio (dicembre 2026), con dati vecchi.

> **Tutto ciò che arriva su `main` va online.**

## Modificare membri e foto (CMS)

1. Apri [www.fscracing.it/admin/](https://www.fscracing.it/admin/) ed entra con un account GitHub che può scrivere sul repository.
2. In **Team (DEV)** scegli **Persone** o **Sponsor**, fai le modifiche e premi **Publish → Publish now**.
3. Attendi il segno verde nella scheda **Actions** di GitHub, poi ricarica il sito con Ctrl+F5.

**Persone:** c’è un riquadro per ogni reparto. Per spostare qualcuno, aggiungilo nel nuovo reparto e cancellalo dal vecchio.

- Per nascondere una persona, disattiva **Visibile**. Chi è in **Non assegnati** non compare.
- In ogni reparto compaiono prima i capi reparto, poi gli altri in base a **Ordine** e nome.

**Sponsor:** riquadri **Gold**, **Silver** e **Bronze**, con nome, logo, sito web facoltativo (con `https://`) e visibilità. L’ordine si cambia trascinando. I livelli vuoti non compaiono.

## Lavorare in locale

Servono Node.js 22 (minimo 20.19) e npm 10 o successivo.

```bash
git clone https://github.com/FSC-Racing-Team/FSCSite-2.0.git
cd FSCSite-2.0
npm ci
npm run dev
```

Il sito è su http://localhost:5173.

### CMS in locale

In un secondo terminale esegui `npm run decap:proxy`, poi apri http://localhost:5173/admin/index.html e premi **Login**. Le modifiche restano nei file del tuo PC (controlla con `git status`).

> **Se ti chiede di accedere con GitHub, non farlo:** il proxy non è in uso e scriveresti sul `main` online.

Per annullare le prove: `git restore public/dev/data`, poi elimina le eventuali foto di prova.

### GitHub Codespaces

Le dipendenze si installano da sole. Avvia con `npm run dev -- --host 0.0.0.0` e apri la porta `5173` dalla scheda **Ports**.
**Attenzione:** se apri il CMS da un indirizzo diverso da `localhost`, come quello di Codespaces, scrive sul `main` vero.

## Modificare il codice

```bash
git checkout main
git pull
git checkout -b nome-modifica
```

Prima della Pull Request verso `main`:

```bash
npm run check:members
npm run build
```

Il merge della Pull Request pubblica il sito. Ricorda che il CMS crea commit su `main`: fai `git pull` prima di iniziare e prima di un push.

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Avvia il sito in sviluppo |
| `npm run decap:proxy` | Avvia il proxy del CMS locale |
| `npm run build` | Controlla i tipi e compila |
| `npm run build:pages` | Compila senza controllo dei tipi (usato da Actions) |
| `npm run preview` | Mostra in locale il sito compilato |
| `npm run lint` | Controlla il codice con ESLint |
| `npm run check:members` | Controlla la struttura di `members.json` |

## Struttura

```text
.github/workflows/pages.yml    pubblicazione automatica
public/admin/                  Decap CMS e sua configurazione
public/dev/data/members.json   dati dei membri
public/dev/data/sponsors.json  dati degli sponsor
public/dev/assets/uploads/     foto e loghi caricati dal CMS
public/images/                 altre immagini del sito
src/components/                pagine e componenti
src/lib/teamMembers.ts         lettura dei membri
```

## Variabili d'ambiente

Per il modulo contatti si possono impostare in un file `.env` locale `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID` e `VITE_EMAILJS_TEMPLATE_ID`. Il sito online usa i valori presenti nel codice, perché Actions non legge il tuo `.env`. Non committare file `.env`.

## Se qualcosa va storto

- **La modifica non compare:** controlla in **Actions** che l'esecuzione sia verde, poi premi Ctrl+F5.
- **Actions è rosso:** apri l'esecuzione e guarda quale passaggio è fallito. Se è `Check members.json`, correggi i dati dal CMS.
- **Modifica sbagliata:** correggila dal CMS, oppure annulla il commit con `git revert <codice-commit>` e fai `git push`.
- **Solo in emergenza:** in **Settings → Pages** scegli **Deploy from a branch**, `gh-pages`, `/ (root)`. Torna il sito vecchio, e il suo CMS scrive su `gh-pages`. Per tornare al nuovo, rimetti **GitHub Actions** e lancia il workflow con **Run workflow**.

## Licenza

Repository FSC Racing Team.
Uso interno/progetto team salvo diversa indicazione del maintainer.
