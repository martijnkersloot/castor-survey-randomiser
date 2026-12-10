# Castor survey randomiser

Castor kan geen twee vragenlijsten willekeurig verdelen vanuit één uitnodiging. Deze template lost dat op met een Cloudflare Worker: deelnemers openen één link (`jouw-domein.nl/vragenlijst`) en worden doorgestuurd naar een willekeurige Castor-survey uit een lijst. Alles gaat via GitHub Actions, je hoeft niets lokaal te installeren.

## Gebruik

1. Klik op **Use this template** en maak je eigen (privé) repo.
2. Pas in de repo aan (potloodje op GitHub):
   - `src/surveys.js`: zet je Castor open-survey-links in een pool. De key is het pad in de URL; voeg meer keys toe voor meer pools.
   - `wrangler.toml`: vervang `jouw-domein.nl` door je eigen domein.
3. Voeg onder **Settings → Secrets and variables → Actions** twee secrets toe:
   - `CLOUDFLARE_ACCOUNT_ID`: te vinden op de Workers & Pages-overzichtspagina in Cloudflare.
   - `CLOUDFLARE_API_TOKEN`: Cloudflare → My Profile → API Tokens → template "Edit Cloudflare Workers", plus Zone → Workers Routes → Edit en Zone → DNS → Edit voor jouw domein.
4. Commit naar `main`. De workflow draait de tests en deployt automatisch. Opnieuw deployen kan via **Actions → Deploy → Run workflow**.

Voorwaarde: het domein staat als zone in je Cloudflare-account (nameservers wijzen naar Cloudflare).

## Gedrag

- Elke bezoek is een nieuwe, uniform willekeurige keuze (302, geen cache).
- Een deelnemer die ververst kan een andere vragenlijst krijgen.
- Onbekende paden geven een 404.
- Aanpassen van de links = commit naar `main`, de workflow doet de rest.
