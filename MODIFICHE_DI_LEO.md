# Modifiche di Leo

Registro delle modifiche tecniche al sito fatte da Leo. La voce più recente va in alto.

Le regole per modificare il sito e firmare i commit sono in `AGENTS.md`. Questo file è pubblico: non scriverci nulla di privato.

## Registro

### 24/12/2026: `/en` in inglese, copie vecchie in archivio, vecchio indirizzo

- **Firma:** Leo + Claude Code (Opus 5.6)
- **Cosa è cambiato:**
  - `/en` ha il testo inglese già nel codice. Prima nel codice c'era l'italiano e uno script lo cambiava all'apertura. Per chi visita non cambia nulla: testi, prezzi e bottone sono gli stessi.
  - Home e `/en` indicano a Google di essere la stessa pagina in due lingue (`hreflang`).
  - `/home-page`, probabilmente di un sito precedente, porta alla home. Prima dava errore.
  - Messaggio per il ChatGPT di Marco Aurelio in cima ad `AGENTS.md`.
  - 165 file vecchi (copie di pagine e foto, README, note) tolti da `main` e conservati nel branch `archivio-copie-vecchie`. Le pagine non li usavano.
- **Perché:** avviso di Search Console del 24/12 su `/home-page`. Con il testo inglese nel codice, `/en` si legge in inglese anche per chi non esegue gli script, e Google non rischia di scambiarla per una copia della home. Le copie vecchie confondevano chi modifica il sito.
- **File toccati:** `en.html`, `index.html`, `_redirects`, `AGENTS.md`, `MODIFICHE_DI_LEO.md`, più i file spostati.
- **Da ricontrollare:** a fine gennaio 2027 in Search Console: `/home-page` non è più tra le pagine duplicate e `/en` è ancora indicizzata.

### 22/12/2026: icona del sito e anteprima per i social

- **Firma:** Leo + Claude Code (Opus 5.6)
- **Cosa è cambiato:**
  - Icona nella scheda del browser e sulla schermata del telefono, ritagliata dalla foto di Marco Aurelio già presente nel sito.
  - Quando si condivide il link compare un'immagine grande dell'anello, nelle misure usate dai social (1200x630).
  - Corretta la data di due voci di questo registro: erano del 22/12, non del 23/12.
- **Perché:** l'icona mancava e l'anteprima non indicava misure e formato.
- **File toccati:** `index.html`, `en.html`, `404.html`, `favicon.ico`, `icon-192.png`, `apple-touch-icon.png`, `assets/anteprima-social.jpg`, `AGENTS.md`, `MODIFICHE_DI_LEO.md`
- **Da ricontrollare:** a fine gennaio 2027, se Google mostra l'icona nei risultati.

### 22/12/2026: codice di verifica per Google Search Console

- **Firma:** Leo + Claude Code (Opus 5.6)
- **Cosa è cambiato:** nella home c'è il codice che permette a Google di verificare il sito in Search Console. Non si vede nella pagina e non raccoglie dati sui visitatori.
- **Perché:** Search Console mostra con quali ricerche il sito compare su Google e se ci sono errori. Serve anche per inviare la sitemap.
- **File toccati:** `index.html`, `AGENTS.md`, `MODIFICHE_DI_LEO.md`
- **Da ricontrollare:** il codice deve restare nella pagina, altrimenti la verifica decade.

### 22/12/2026: versione computer allineata e bottone "torna in alto"

- **Firma:** Leo + Claude Code (Opus 5.6)
- **Cosa è cambiato:**
  - **Computer:** foto, titoli e testi di tutte le sezioni partono dalla stessa linea e finiscono sulla stessa linea. Le foto stanno accanto al loro testo, le tre opere hanno la stessa altezza, le tre tariffe dell'apprendistato sono affiancate. Titoli e testi sono un po' più piccoli. La barra dorata accanto ai titoli resta solo sul telefono.
  - **Telefono:** l'impaginazione è la stessa di prima. Cambia solo il bottone per tornare in alto: copriva il "non" di "non telefonare" nella prima schermata. Ora compare dopo aver scorso circa una schermata.
  - Le stesse modifiche sono su `/en`.
  - Nuova sezione "Impaginazione" in `AGENTS.md`.
  - Testi, prezzi e foto sono gli stessi.
- **Perché:** sul computer testi e foto non erano allineati e alcune sezioni restavano mezze vuote. Le regole servono a non tornare al punto di partenza con le prossime modifiche.
- **File toccati:** `index.html`, `en.html`, `AGENTS.md`, `MODIFICHE_DI_LEO.md`
- **Da ricontrollare:** niente di datato. A ogni sezione nuova, guardare la pagina sia dal telefono sia dal computer.

### 22/12/2026: prezzi di `/en` uguali alla home

- **Firma:** Leo + Claude Code (Opus 5.6)
- **Cosa è cambiato:** la pagina `/en` aveva ancora prezzi e offerte vecchi. Ora sono gli stessi della home, in italiano e in inglese:

| Voce | Prima su `/en` | Ora |
|---|---|---|
| Fede etrusca, coppia | da 900 euro | da 980 euro |
| Workshop | da 390 euro a persona, anello o pendente etrusco | 440 euro a persona, 880 per due: due incontri, due anelli in argento |
| Apprendistato, primo incontro | non indicato | minimo 230 euro |
| Apprendistato, terza ora | non indicata | 50 euro |
| Banco in autonomia | da 90 a 50 euro l'ora, a scalare | 50 euro l'ora |

  Aggiornati anche i testi che descrivono workshop e apprendistato e le tre risposte con i prezzi nelle domande frequenti. `/en` è stata aggiunta alla `sitemap.xml`.
- **Perché:** valgono i prezzi della versione italiana. Chi apriva `/en` ne vedeva di vecchi.
- **File toccati:** `en.html`, `sitemap.xml`, `MODIFICHE_DI_LEO.md`
- **Da ricontrollare:** niente di datato. A ogni cambio di prezzo vanno aggiornati i tre posti indicati in `AGENTS.md`.

### 22/12/2026: parte tecnica e link alla scheda Google

- **Firma:** Leo + Claude Code (Opus 5.6)
- **Cosa è cambiato** (l'aspetto delle pagine è lo stesso):
  - "Campo de' Fiori" apre la scheda Google della Bottega. Prima apriva la piazza.
  - Descrizione della pagina per Google e anteprima con foto quando si condivide il link.
  - Indicato a Google l'indirizzo principale, quello con www.
  - Aggiunti `robots.txt` e `sitemap.xml`. La pagina `/en` si aggiunge quando i prezzi sono allineati.
  - Pagina di errore per gli indirizzi sbagliati: prima mostravano la home.
  - Copie vecchie e README: i file restano nel repository, ma dal sito portano alla home.
  - Le foto più in basso si caricano quando servono.
  - Regole comuni in `AGENTS.md`, con le firme nei commit, e un registro per ciascuno.
- **Perché:** la Bottega ha chiesto di mandare alla scheda giusta. Il resto aiuta Google a trovare la pagina giusta ed evita di mostrare prezzi vecchi.
- **File toccati:** `index.html`, `en.html`, `404.html`, `robots.txt`, `sitemap.xml`, `_redirects`, `AGENTS.md`, `MODIFICHE_DI_LEO.md`, `MODIFICHE_MARCO_AURELIO.md`
- **Da ricontrollare:** a fine gennaio 2027, se Google mostra la nuova descrizione.
