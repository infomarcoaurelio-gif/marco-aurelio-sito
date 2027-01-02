# Modifiche di Marco Aurelio

Registro delle modifiche al sito chieste da Marco Aurelio e fatte con ChatGPT o Codex. La voce più recente va in alto.

Le regole per modificare il sito e firmare i commit sono in `AGENTS.md`. Questo file è pubblico: non scriverci nulla di privato.

## Modello da copiare

```
### GG/MM/AAAA: titolo breve

- **Firma:** Marco Aurelio + ChatGPT (modello)
- **Cosa è cambiato:**
- **Perché:**
- **File toccati:**
- **Da ricontrollare:** cosa e quando, oppure "niente"
```

## Registro

Le modifiche fino al 21/12/2026 sono nella cronologia dei commit su GitHub. Da qui in poi si aggiungono le voci nuove, sotto questa riga.


### 02/01/2027: durata minima del workshop individuale

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** minimo due ore anche nelle lezioni successive, terza ora facoltativa; primo incontro minimo 230 € invariato. Chiarita la durata complessiva libera del percorso. Aggiornate entrambe le lingue e le FAQ.
- **File toccati:** `index.html`, `en.html`, `MODIFICHE_MARCO_AURELIO.md`.

### 02/01/2027: chiarimento sulla terza ora del workshop individuale

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** separato il costo minimo del primo incontro (230 €) dalla regola per le lezioni successive, nelle quali la terza ora è facoltativa. Chiarimento anche nelle FAQ e in inglese. Prezzi e condizioni invariati.
- **File toccati:** `index.html`, `en.html`, `MODIFICHE_MARCO_AURELIO.md`.

### 02/01/2027: testata e galleria fisse durante lo scorrimento verticale

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** testata e galleria restano fisse in alto mentre il contenuto dal manifesto in giù scorre verticalmente. Scorrimento automatico orizzontale dopo 2 secondi, verticale dopo 5; ancoraggi compensati per la testata. Su finestre eccezionalmente basse la testata torna normale per lasciare leggibile la pagina. Testi, immagini, prezzi e collegamenti invariati.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** leggibilità del contenuto e collegamenti su smartphone e computer.

### 02/01/2027: scorrimento orizzontale automatico della galleria

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** la striscia delle opere inizia a scorrere lentamente dopo 2 secondi, si ripete in ciclo e si arresta all’interazione del visitatore. Pulsante di arresto nella galleria, rispetto delle preferenze di movimento ridotto; griglia, 51 opere, zoom, testi e disposizione invariati.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `assets/gallery-2026.js`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** movimento, arresto, apertura opere su telefono e computer.

### 02/01/2027: fascia avorio per il titolo dei servizi

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** titolo Gioielli · Workshop · Servizi ↓ in nero grassetto su fascia avorio, centrato; stesso ingombro della prima schermata. Modifica bilingue, menu e contenuti invariati.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** resa su smartphone.

### 01/01/2027: compattazione della prima schermata mobile

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** ridotte altezza della galleria, dimensioni dei caratteri e spazi del manifesto solo su telefono per anticipare il titolo e gli accessi ai servizi. Testi, immagini originali, dettagli ingrandibili, link e versione computer invariati.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** prima schermata su smartphone reale.

### 01/01/2027: testata più compatta e titolo dei servizi

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** eliminata la riga Orafo · Roma; spostato il collegamento WhatsApp sotto Solo su appuntamento; ridotti gli spazi nella testata e nel manifesto; aggiunto il titolo Gioielli · Workshop · Servizi ↓ sopra i pulsanti; rinominato il workshop individuale di oreficeria. Modifica bilingue, prezzi, fotografie e destinazioni dei collegamenti invariati.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** resa sul telefono e sul computer.

### 31/12/2026: accessi diretti ai servizi

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** pulsanti distinti per esperienze regalo, fedi, workshop per due, apprendistato, CAD, riparazioni e recupero, commissioni su misura. Rimandi alle sezioni esistenti, in italiano e inglese; galleria, prezzi e altre informazioni invariati.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** collegamenti e impaginazione dal telefono.

### 31/12/2026: nuova homepage e galleria residente

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** testata compatta, 51 opere nella galleria residente, Arabesco Nero originale in apertura, miniature e dettaglio centrato a richiesta. Testi e interfaccia in italiano e inglese; collegamenti e contenuti delle altre sezioni conservati.
- **Perché:** consentire anche a chi non usa i social di esplorare le opere direttamente sul sito.
- **File toccati:** `index.html`, `en.html`, `assets/gallery-2026.css`, `assets/gallery-2026.js`, `assets/opere/`, `MODIFICHE_MARCO_AURELIO.md`.
- **Backup:** branch `backup-homepage-2026-12-31`.
- **Da ricontrollare:** resa sui dispositivi reali e pubblicazione Cloudflare.

### 27/12/2026: testi più brevi e leggibili

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** titolo «Bottega non è un Negozio.»; testi di presentazione, workshop, inviti, apprendistato e FAQ sintetizzati in italiano e inglese. Prezzi e condizioni conservati; foto, link e stile invariati.
- **Perché:** rendere le informazioni più rapide da leggere, soprattutto da telefono.
- **File toccati:** `index.html`, `en.html`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** impaginazione dal telefono e dal computer.

### 26/12/2026: fotografie degli inviti consegnati

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** due miniature delle fotografie originali degli inviti 001 e 002, ingrandibili al tocco; ritagliate per eliminare lo sfondo e i dati di rete. Presenti in italiano e inglese.
- **File toccati:** `index.html`, `en.html`, `assets/invito-001.webp`, `assets/invito-002.webp`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** apertura delle miniature.

### 26/12/2026: inviti regalo per esperienze in Bottega

- **Firma:** Marco Aurelio + ChatGPT (GPT-6.2)
- **Cosa è cambiato:** sezione bilingue dedicata agli inviti personali per una prima esperienza individuale di oreficeria, collegamento diretto dalla testata e richiesta via WhatsApp. Annunciati i primi due inviti consegnati per Natale 2026; nessun dato dei destinatari pubblicato. Prezzi esistenti invariati.
- **Perché:** rendere disponibile la nuova proposta regalo sul sito.
- **File toccati:** `index.html`, `en.html`, `MODIFICHE_MARCO_AURELIO.md`.
- **Da ricontrollare:** impaginazione e condizioni commerciali della proposta.

