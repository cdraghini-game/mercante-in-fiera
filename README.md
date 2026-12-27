# Il mercante in fiera

Il mercante in fiera da giocare con i telefoni: https://cdraghini-game.github.io/mercante-in-fiera/

1. Apri il link su TV, computer o telefono e tocca «Prepara il tavolo»: quello schermo fa da banco del mercante, e può anche giocare.
2. Gli altri inquadrano il QR e scrivono il nome. A distanza si entra con «Manda il link».
3. Si comprano carte all'asta, poi si gira il secondo mazzo: le carte che escono hanno perso. Intanto si vende e si scambia. Le ultime rimaste vincono i premi.

## Per chi modifica

- Tutto il gioco è in `index.html`, senza niente da compilare. Il sito si aggiorna con un push su `main`.
- **Fiorini:** ognuno parte con 100 e ne versa 20 di posta. Il totale resta sempre 100 a testa: con i soldi veri 100 fiorini valgono la quota, e `passaggi` dice chi paga chi.
- **Asta:** lotti in vista, mezzi coperti o al buio (`comincia`, `lotto`). A ogni offerta riparte «e uno, e due, e tre» (`batti`). Un lotto senza offerte va in regalo a chi ha meno carte, quindi ogni carta ha un padrone e ogni premio un vincitore.
- **Secondo mazzo:** `gira` elimina quattro carte alla volta, poi due, poi una; `premia` scopre le vincenti dall'ultimo premio al primo. I premi sono da 3 a 6 secondo i giocatori (`QUOTE`).
- **Mercato:** vendite e offerte, anche con scambio (`mercato`). Decide sempre il tabellone.
- **Dispettosa (`S.sp`):** le prime otto carte hanno un effetto quando vengono eliminate (`SPE`, `speciale`), e c'è il bidone, l'ultima carta coperta senza premio.
- **Segreti:** carte vincenti e lotti al buio stanno in `H`, che non lascia mai il tabellone.
- **Rete:** come nella tombola, tre servizi pubblici ntfy uguali tra loro (`SRV`). Il tabellone manda ogni volta lo stato intero.
- **Prove** (Node e Playwright): `node prove/partita.js 1` (e `2`, `3`, `4`), indipendenti, anche insieme. Le foto vanno nella cartella `OUT`. `node prove/automatico.js` prova il mercante a tempo.
