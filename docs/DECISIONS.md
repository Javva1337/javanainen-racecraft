# Tekniska beslut

Läs relevanta beslut innan du ändrar arkitektur, arbetssätt, säkerhet eller gemensamma komponenter.
Använd löpande ID och datum i formatet YYYY-MM-DD. Länka till relevanta lärdomar och implementationer.
Bevara tidigare beslut. När ett beslut ersätts, ändra dess status och hänvisa till det nya beslutet.
Dokumentera aldrig hemligheter eller personuppgifter.

Status kan vara FÖRESLAGET, GODKÄNT, ERSATT eller UPPHÄVT.
Ett godkänt beslut beskriver vad som gäller. Genomförande och avvikelser följs upp i [lärdomsloggen](LESSONS.md).

## Beslutslogg

| ID | Datum | Beslut | Motivering | Konsekvens | Status |
|---|---|---|---|---|---|
| DEC-001 | 2026-12-20 | Kör alla tester lokalt. Använd aldrig GitHub Actions för test. | Rickard styr var tester körs. | Kör [lokala kontroller](../scripts/check.ps1) och relevanta tester. | GODKÄNT |
| DEC-002 | 2026-12-20 | Push och PR kräver egna uttryckliga godkännanden. | Rickard styr publiceringen. | Avsluta lokalt tills respektive steg är godkänt. | GODKÄNT |
| DEC-003 | 2026-12-20 | Automatisera återkommande fynd. | Minska risken för upprepade fel. | Skapa test eller lint-regel vid andra tillfället och mall eller skript vid tredje. Behåll skyddet. | GODKÄNT |
| DEC-004 | 2026-12-20 | Priser, betalflöden och hemligheter kräver uttryckligt OK. | Förebygg oavsiktliga ändringar och exponering. | Avgränsa arbetet och invänta godkännande för berörda delar. | GODKÄNT |
| DEC-005 | 2026-12-20 | Spara lärdomar och beslut per projekt. | Bevara erfarenhet mellan sessioner utan att blanda kunddata. | Läs loggarna inför varje uppgift. Tillämpa samma metod för äldre och nytt arbete. | GODKÄNT |
