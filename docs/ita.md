# Nexus: Un Esperimento di URL Shortener Statico

[🇬🇧](/README.md)

Questo è un esperimento per creare un URL shortener (accorciatore di URL) personale, statico e gratuito utilizzando [Astro](https://astro.build).

Questo progetto funziona **senza un database** e può essere ospitato gratuitamente su qualsiasi piattaforma di hosting statico (come Netlify, Vercel o GitHub Pages). Funziona sfruttando il classico tag HTML `<meta http-equiv="refresh">` per reindirizzare gli utenti.

> Anche se tecnicamente funzionante, è suggerito di non adoperare questa soluzione come URL Shortener.

## ⚙️ Come Funziona

La logica è semplice e sfrutta la generazione di siti statici (SSG) di Astro (`prerender = true`):

1.  **Il "Database":** Un elenco di tutti gli URL di destinazione è definito in `src/lib/links.ts`. Questo file esporta un singolo array chiamato `links`.
2.  **L'"Accorciatore":** Una funzione di utilità in `src/lib/base62.ts` converte un numero (l'indice di un array) in una stringa breve in base62 (ad esempio, `indice 0` -> `0`, `indice 62` -> `10`).
3.  **Generazione Pagina Statica:** Il cuore del progetto è `src/pages/[id]/index.astro`. Utilizza la funzione `getStaticPaths` di Astro per:
    * Ciclare su ogni URL nell'array `links`.
    * Generare un `id` univoco in base62 dall'indice dell'array del link.
    * Generare una pagina HTML statica per ogni singolo link (ad es. `/0`, `/1`, `/a`, ecc.).
4.  **Il Reindirizzamento:** Ogni pagina generata è un file HTML minimo che contiene **solo** il "magico" tag *meta refresh*. Questo tag dice al browser dell'utente di navigare immediatamente (in 0 secondi) verso la `destinationUrl`.
5.  **La Homepage:** Il file `src/pages/index.astro` cicla semplicemente sulla stessa lista e mostra tutti i link brevi e le loro destinazioni corrispondenti, in modo da avere un comodo riferimento.

## 👍 Pro & 👎 Contro

### Pro
* **Assolutamente Gratuito:** Ospitalo su qualsiasi provider di hosting statico senza alcun costo.
* **Semplice:** Nessun database, nessun backend, nessuna logica server complessa. Solo file HTML statici.
* **Sicuro:** È solo HTML, quindi la superficie di attacco è minima.
* **Build Veloce:** La generazione statica di Astro è estremamente rapida.

### Contro
* **Flusso di Lavoro Manuale:** Per aggiungere un nuovo link, devi modificare il file `src/lib/links.ts`, effettuare un commit e **ricostruire e ridistribuire** l'intero sito.
* **Nessuna Analitica:** Non puoi tracciare quante persone fanno clic sui tuoi link. Un accorciatore tradizionale registra il clic *prima* di reindirizzare.
* **Reindirizzamento Non Ottimale:** Il tag `meta refresh` è leggermente più lento per l'utente rispetto a un corretto reindirizzamento `301` lato server. Il browser deve prima scaricare il file HTML, leggerlo e *poi* iniziare a caricare la destinazione reale.
* **SEO:** I motori di ricerca preferiscono nettamente un reindirizzamento `301` rispetto a un `meta refresh`.

## 🚀 Comandi del Progetto

| Comando | Azione |
| :--- | :--- |
| `pnpm install` | Installa le dipendenze |
| `pnpm dev` | Avvia il server di sviluppo locale su `localhost:4321` |
| `pnpm build` | Compila il tuo sito di produzione in `./dist/` |
| `pnpm preview` | Visualizza in anteprima la build in locale, prima della distribuzione |