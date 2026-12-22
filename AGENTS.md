# Istruzioni per chi modifica questo sito (ChatGPT, Codex, Claude, persone)

Sito della Bottega MarcoAurelio: HTML semplice, senza build. Il branch `main` va online subito su https://www.bottegamarcoaurelio.it/.

Aspetto, foto, testi e prezzi li decide la Bottega. Le regole qui sotto servono a non rompere nulla e a sapere chi ha fatto cosa.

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
2. **Italiano e inglese insieme.** Ogni testo con `data-i` ha il suo `data-e`: se cambia uno, va aggiornato anche l'altro.
3. **Link a Google Maps.** "Campo de' Fiori" porta alla scheda Google della Bottega, non alla piazza. Non cambiarlo.
4. **Nessun tracciamento.** Non aggiungere statistiche, pixel, cookie, moduli, mappe o video incorporati, né script da altri siti. Nei link non aggiungere parametri `utm_`.
5. **Niente copie di backup nella cartella.** Si aprirebbero da internet con i prezzi vecchi. GitHub conserva già ogni versione. Se serve una copia, creare un branch.
6. **Conversazioni con clienti** solo con il loro permesso, senza nome, numero o foto profilo.
7. **Non togliere** dalle pagine `description`, `canonical` e i tag `og:`, e non cancellare `robots.txt`, `sitemap.xml`, `404.html`, `_redirects`.
8. **Questo repository è pubblico.** Non scriverci nulla di privato, nemmeno nei registri o nei commit.

## Dopo ogni modifica

1. Riaprire il sito dal telefono, in italiano e con il bottone ENG.
2. Aggiungere una voce in cima al registro giusto:
   - lavoro chiesto da Marco Aurelio: `MODIFICHE_MARCO_AURELIO.md`
   - lavoro fatto da Leo: `MODIFICHE_DI_LEO.md`
