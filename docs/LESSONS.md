# Lärdomar

Läs loggen innan du påbörjar en uppgift. Lägg till 1–3 rader efteråt.
Använd datumet för observationen i formatet YYYY-MM-DD. Lägg nya rader sist.

## Så räknas fynd

- Börja fyndet med ett stabilt ID och ange vad som faktiskt hände.
- Återanvänd ID för samma grundproblem. Ett nytt symptom behöver inte vara en ny orsak.
- Räkna separata uppgifter, aldrig antalet berörda filer eller omkörningar.
- Äldre fynd kräver en hänvisning till en separat uppgift, commit eller incident.
- För in en konkret regel. Länka till testet, mallen eller skriptet när det finns.
- Uppdatera status på samma rad om en väntande åtgärd slutförs senare.
- Utan nytt fynd, ange vad som verifierades och använd VERIFIERAD utan fynd-ID.
- Om inget kunde kontrolleras, ange hindret och använd EJ VERIFIERAD.
- Kontrollrader utan fynd räknas inte. Ta aldrig med hemligheter eller personuppgifter.

## Status

| Status | Betydelse |
|---|---|
| NY 1/3 | Första dokumenterade förekomsten |
| TEST VÄNTAR 2/3 | Test eller lint-regel återstår |
| TEST KLART 2/3 | Test eller lint-regel har verifierats lokalt |
| MALL VÄNTAR 3/3 | Mall eller skript återstår |
| MALL KLAR 3/3 | Återanvändbar lösning och befintligt skydd har verifierats |
| ÅTERFALL | Problemet återkom trots automatiskt skydd. Ange även vad som återstår |
| VERIFIERAD | Kontroll utan nytt fynd |
| EJ VERIFIERAD | Kontroll kunde inte genomföras |
| ERSATT | Regeln har ersatts. Hänvisa till efterföljaren |

## Logg

| Datum | Fynd | Regel | Status |
|---|---|---|---|
| 2026-12-20 | LOKAL-001 Vitest finns men separat lint-kommando saknas. | Kör Vitest och Next-bygget och redovisa saknad lint separat. | NY 1/3 |
| 2026-12-29 | SAK-001 Beroendegranskningen hittade advisorymatchningar. | Uppdatera patchar och kompatibla transitiva paket; verifiera lockfilen, lokalt bygge och servering separat. | NY 1/3 |
