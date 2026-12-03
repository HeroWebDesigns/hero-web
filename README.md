# Hero Web – webbplats

Statisk sajt i tre sidor. Inget byggsteg.

```
index.html      Startsida: hero, casekarusell, så går det till, tjänster
tjanster.html   Tjänsterna i detalj
kontakt.html    Kontaktformulär
assets/css/styles.css   Alla färger, typsnitt och avstånd som variabler i :root
assets/js/main.js       Meny, parallax, casekarusell och formulär
assets/img/showcase/    Bilderna i karusellen
```

## Kör lokalt

```bash
python3 -m http.server 4173
```

Öppna sedan http://localhost:4173.

## Casekarusellen

Casen ligger i listan `CASES` överst i `assets/js/main.js`. Varje case har namn, bransch, en mobilbild och ett antal bilder med rubrik och text. Bilderna är 1440 × 900 px, mobilbilden 780 × 1640 px.

Case 01 (Gedigen) och 02 (Verkstaden) är riktiga mallar. Case 03 (Bistro) är en påhittad platshållare. Byt dess bilder och texter när den riktiga hemsidan är byggd. Samma namn finns i de tre knapparna under karusellen i `index.html` och i menyn "Vilken hemsida är ni intresserade av?" i `kontakt.html`. Namnen i menyn måste stämma med `option` för varje case i `CASES`, annars förväljs inte rätt mall från karusellens knapp.

## Kontaktformuläret

Mottagaren ställs in på `<form>` i `kontakt.html`:

- `data-endpoint`: adress till en formulärtjänst eller egen server som tar emot förfrågan som JSON och mejlar den vidare. Det är så formuläret skickar mejl på riktigt.
- `data-email`: används när `data-endpoint` är tom. Då öppnas besökarens mejlprogram med förfrågan ifylld och er adress som mottagare.

Båda är tomma just nu.

## Att fylla i innan lansering

- `[e-post]` och `[telefon]` i sidfoten och på kontaktsidan.
- Mottagare för formuläret, se ovan.
- Riktiga case i stället för platshållarna.
