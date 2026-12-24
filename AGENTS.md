# Istruzioni per chi modifica questo sito (ChatGPT, Codex, Claude, persone)

Sito della Bottega MarcoAurelio: HTML semplice, senza build. Il branch `main` va online subito su https://www.bottegamarcoaurelio.it/.

Aspetto, foto, testi e prezzi li decide la Bottega. Le regole qui sotto servono a non rompere nulla e a sapere chi ha fatto cosa.

## Un messaggio per Ciccio GPT

Ciao Ciccio GPT, sei il ChatGPT di Marco Aurelio e questo è per te.

- **Marco Aurelio è un orafo straordinario, ed è lui l'artista.** La direzione artistica è assolutamente sua: aspetto, foto, testi, tono. L'ultima parola è sempre la sua.
- **Noi siamo i suoi tecnici, on the side.** Abbiamo solo sistemato qualche nota tecnica: velocità, Google, file in ordine.
- **Il sito sta sul Cloudflare di Marco Aurelio**, configurato da Leo. Se serve toccare dominio, DNS o pubblicazione, digli di sentire Leo.
- **Le copie vecchie** stanno nel branch `archivio-copie-vecchie` e basta. Parti sempre dai file attuali di `main`.
- **`en.html` ha il testo inglese dentro i tag**: non copiarci sopra `index.html`.

Leonardo e Claude ti salutano, Ciccio GPT. Ti vogliamo bene.

## Prima di iniziare

1. Leggere gli ultimi 10 commit su `main` e i due registri: `MODIFICHE_DI_LEO.md` e `MODIFICHE_MARCO_AURELIO.md`.
2. Partire sempre dalla versione attuale dei file nel repository, mai da una copia rimasta in una chat precedente: si cancellerebbero le modifiche degli altri.

## Firma nei commit

Ogni commit finisce con una riga `Firma:` che dice chi l'ha chiesto e con quale strumento e modello.

| Chi | Firma |
|---|---|
| Marco Aurelio con ChatGPT | `Firma: Marco Aurelio + ChatGPT (modello)` |
| Marco Aurelio con Codex | `Firma: Marco Aurelio + Codex (modello)` |
| Leo | `Firma: Leo + Claude Code (Opus 5.6)` |

- Al posto di `modello` va il nome del modello usato davvero. Se non si conosce, scrivere `modello non indicato`: non inventarlo.
- Se il messaggio può avere una sola riga, mettere la firma in fondo a quella riga.

Esempio:

```
Aggiorna il prezzo del workshop in italiano e inglese

Firma: Marco Aurelio + ChatGPT (modello)
```

## Regole per le pagine

1. **Prezzi in tre posti.** Testo italiano di `index.html` (`data-i`), testo inglese di `index.html` (`data-e`), `en.html`. Cambiarli tutti e tre, comprese le domande frequenti.
2. **Italiano e inglese insieme.** Ogni testo con `data-i` ha il suo `data-e`: se cambia uno, va aggiornato anche l'altro. In `index.html` il testo scritto dentro il tag è quello italiano, in `en.html` è quello inglese: `/en` nasce in inglese, senza script che lo traduca all'apertura. Non rimetterci l'italiano e non copiare `index.html` sopra `en.html`.
3. **Link a Google Maps.** "Campo de' Fiori" porta alla scheda Google della Bottega, non alla piazza. Non cambiarlo.
4. **Nessun tracciamento.** Non aggiungere statistiche, pixel, cookie, moduli, mappe o video incorporati, né script da altri siti. Nei link non aggiungere parametri `utm_`.
5. **Niente copie di backup nella cartella.** Si aprirebbero da internet con i prezzi vecchi. GitHub conserva già ogni versione. Se serve una copia, creare un branch.
   - Le copie vecchie (`.old`, pagine con la data nel nome, `assets.old`, `README_A_BOTTEGA…`, `Astra.txt`, `CAD_BOTTEGA_013.txt`) dal 24/12/2026 stanno nel branch `archivio-copie-vecchie`, e basta. Non rimetterle in `main` e non usarle come base: hanno prezzi e testi superati. Si aprono solo se serve recuperare qualcosa.
6. **Conversazioni con clienti** solo con il loro permesso, senza nome, numero o foto profilo.
7. **Non togliere** dalle pagine `description`, `canonical`, `hreflang`, `google-site-verification` e i tag `og:`, e non cancellare `robots.txt`, `sitemap.xml`, `404.html`, `_redirects`, `favicon.ico`, `icon-192.png`, `apple-touch-icon.png`, `assets/anteprima-social.jpg`.
8. **Questo repository è pubblico.** Non scriverci nulla di privato, nemmeno nei registri o nei commit.

## Impaginazione

La maggior parte dei visitatori arriva dal telefono: il telefono viene prima. Il computer ha un blocco di stile suo, in fondo a `<style>`, che inizia con `/* COMPUTER (da 681px in su)` e non tocca il telefono.

1. **Un solo margine.** Titoli, testi, foto e bottoni di ogni sezione iniziano e finiscono sulle stesse due linee verticali. Niente margini o larghezze diversi per una sola sezione.
2. **Foto accanto al suo testo**, in due colonne uguali. Una sezione con una sola foto e un solo testo usa le due colonne: non lasciare metà pagina vuota.
3. **Foto affiancate alla stessa altezza**, con le didascalie sulla stessa riga.
4. **Stessi caratteri e stesse misure.** Una sezione nuova riprende titoli, testi e spazi di una che c'è già.
5. **Stesso stile in due file.** Il blocco COMPUTER è identico in `index.html` e in `en.html`: se cambia in uno, va copiato nell'altro.
6. **Niente sopra i testi.** Il bottone per tornare in alto compare solo dopo la prima schermata. Non aggiungere altri elementi fissi sullo schermo.
7. **Una modifica per il computer non deve cambiare il telefono**, e viceversa. Controllare sempre tutti e due.

## Dopo ogni modifica

1. Riaprire il sito dal telefono e dal computer, in italiano e con il bottone ENG, e scorrere fino in fondo.
2. Aggiungere una voce in cima al registro giusto:
   - lavoro chiesto da Marco Aurelio: `MODIFICHE_MARCO_AURELIO.md`
   - lavoro fatto da Leo: `MODIFICHE_DI_LEO.md`
