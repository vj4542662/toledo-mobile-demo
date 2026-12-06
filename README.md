# Toledo Mobile · installeren en demo

Live: https://vj4542662.github.io/toledo-mobile-demo/

- `index.html`: startpagina voor op de gsm, altijd in lichte modus. Kies de demo of installeer Toledo Mobile in 4 stappen (Userscripts downloaden, aanzetten in Safari, script installeren, inloggen en op het beginscherm zetten). De pagina onthoudt bij welke stap je zit.
- `demo/`: speelbare demo met een fictieve student (Lotte Vermeulen). Op een computer in een iPhone-kader, op een gsm schermvullend, altijd in lichte modus. Werkt zoals de echte app: Studieplek (met ⋯-menu en uren aanpassen), Groepswerken, Sport, Alma, Attesten, Hulp, Agenda en examens. Alle gegevens zijn verzonnen; er wordt niets naar KU Leuven of KURT gestuurd.
  - `demo/app.html` laadt `mock.js` (nepgegevens en nep-API's) en `tm.js` (het echte script, aangepast zodat het op een gewone webpagina draait).
- `count.js`: anonieme bezoekteller. Bij elk bezoek (hoogstens één keer per half uur per pagina) gaat een willekeurig bezoekers-id en `web:installeer` of `web:demo` naar het Google Formulier "Toledo Mobile teller". De tellingen staan in het tabblad *Bezoeken* van de Sheet "Toledo Mobile teller (antwoorden)". Telt niet op localhost.
- `make_demo.py` bouwt `demo/tm.js` uit de broncode (kloon vj4542662/toledo-mobile naar `src-repo/`, branch main). Nieuwe functies in de app hebben soms nepdata nodig in `mock.js`: kijk in de console naar `[demo] geen nepdata voor`.

Toledo Mobile is onofficieel en heeft niets te maken met KU Leuven of Toledo.
