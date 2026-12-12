# Gruppo di Servizio

Web app gratuita per gestire un gruppo di servizio: persone e famiglie, presenze alle adunanze, visite, uscite nel ministero, attività di gruppo, rapporti mensili, statistiche, appunti e promemoria con invio al calendario.

- Funziona su telefono, tablet e computer; si installa dal browser e funziona anche offline.
- I dati sono salvati sul dispositivo. Con l'accesso (Google o email) si sincronizzano tra dispositivi tramite Firebase:
  **prima di partire vengono cifrati sul dispositivo** (AES-GCM 256, chiave derivata da una frase segreta con PBKDF2), quindi online c'è solo testo illeggibile.
- Il repository contiene solo il codice, nessun dato.

File: `index.html` (struttura e stile), `app.js` (app), `sync.js` (sincronizzazione), `config.js` (configurazione pubblica Firebase), `vendor/firebase.js` (SDK Firebase 11 incluso localmente).
