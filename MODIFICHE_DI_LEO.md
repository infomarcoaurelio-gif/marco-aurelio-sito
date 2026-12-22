# Modifiche di Leo

Registro delle modifiche tecniche al sito fatte da Leo. La voce più recente va in alto.

Le regole per modificare il sito e firmare i commit sono in `AGENTS.md`. Questo file è pubblico: non scriverci nulla di privato.

## Da decidere (sceglie la Bottega)

**Prezzi diversi tra home e pagina `/en`** (visto il 22/12/2026)

| Voce | Home (italiano e bottone ENG) | Pagina `/en` |
|---|---|---|
| Fede etrusca, coppia | da 980 euro | da 900 euro |
| Workshop | 440 euro a persona, due persone, due anelli | da 390 euro a persona, anello o pendente etrusco |
| Banco in autonomia | 50 euro l'ora, fisso | da 90 a 50 euro l'ora, a scalare |

Proposta: tenere una sola versione inglese, quella del bottone ENG, e far puntare `/en` a quella.

## Registro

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
