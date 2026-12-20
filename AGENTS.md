# Projektinstruktioner för javanainen-racecraft

## Vid varje uppgift
1. Läs först projektkraven och `PRD.md` om filen finns.
2. Läs denna fil och instruktioner för berörda mappar.
3. Läs `docs/LESSONS.md` och `docs/DECISIONS.md` innan du väljer lösning.
4. Kontrollera arbetskopian och befintliga tester. Bevara andras ändringar.
5. Tillämpa relevanta lärdomar och beslut på både befintligt och nytt arbete.

## Arbetssätt
- Svara på svenska och följ Rickards globala instruktioner.
- Använd Windows PowerShell 5.1 när du ger Rickard kommandon.
- Begränsa ändringarna till uppgiften. Fråga vid oklarheter.
- Samma metod gäller kod, design, innehåll, drift och dokumentation.
- Starta ingen kvalitetsloop utan uttrycklig beställning.

## Säkerhet och godkännande
- Pusha aldrig utan Rickards uttryckliga OK för den aktuella pushen.
- Skapa ingen pull request utan uttryckligt OK.
- Rör aldrig priser, prismodeller, betalflöden eller Stripe utan uttryckligt OK.
- Rör aldrig hemligheter, miljövariabler eller .env-filer utan uttryckligt OK.
- Skriv aldrig hemligheter i kod, dokumentation, loggar eller Git.
- Gör inga produktionsändringar utan uttryckligt OK.
- Kontrollera Supabase RLS och säkerhetsheaders före produktion.

## Git
- Använd alltid Rickard Javanainen <129667943+Javva1337@users.noreply.github.com> som Git-author.
- Lägg aldrig till Co-Authored-By eller AI-trailers.
- Använd `codex/<kort-beskrivning>` för nya arbetsgrenar.
- Rikta godkända PR:er mot `main`.
- Håll ändringar och PR:er avgränsade. Ta aldrig med orelaterade ändringar.
- Använd [skip ci] vid godkänd push när CI inte behövs.

## Lokal verifiering
- Testa alltid lokalt. Kör projektets lint, tester och build efter kodändringar. Rapportera saknade steg.
- På Windows används `scripts/check.ps1` i Windows PowerShell 5.1.
- Kör relevanta integrations- och E2E-tester lokalt mot isolerad testmiljö.
- Använd aldrig produktion som testmiljö eller GitHub Actions för tester.
- Kontrollera utlösande villkor före push och PR. Utlös inga tester på GitHub.
- Vid UI-ändringar, granska mobil och desktop visuellt före leverans.
- Redovisa godkända, misslyckade och uteblivna kontroller var för sig.

## Lärloop
- Skriv 1–3 rader i `docs/LESSONS.md` efter varje uppgift.
- Vid skrivskydd, föreslå raderna i svaret och lämna filerna orörda.
- Beskriv verifierade fynd och en konkret regel. Följ loggens format och status.
- Återanvänd ID för samma grundproblem. Räkna högst en gång per uppgift.
- Räkna äldre fall endast när separata händelser kan styrkas med källor.
- Första gången dokumenteras regeln. Andra gången skapas test eller lint-regel.
- Tredje gången skapas en återanvändbar mall eller ett skript. Behåll testet.
- Vid återfall, undersök varför skyddet brast och förbättra det.
- Respektera uppgiftens gränser. Markera blockerade åtgärder som väntande.
- Markera bara verifierade åtgärder som klara. Hitta aldrig på ett fynd.
- Dela bara generella lärdomar mellan projekt. Håll kunduppgifter åtskilda.

## Beslut och avslut
- Dokumentera varaktiga beslut och skäl i `docs/DECISIONS.md`.
- Bevara historiken och motivera ändringar av godkända beslut.
- Redovisa ändrade filer, testresultat, lärdomar, automatisering och kvarstående risker.
