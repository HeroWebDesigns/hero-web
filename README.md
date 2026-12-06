# Hero Web – vår egen hemsida

**Det här är Hero Webs egen webbplats, sajten där vi säljer hemsidor.** Den är inte en kundmall. Besökaren ser exempel på hemsidor vi har byggt, läser om våra tjänster och skickar en förfrågan via kontaktformuläret.

## Om Hero Web och reposen

Hero Web är en webbyrå som säljer färdiga hemsidor och skräddarsyr dem efter varje kunds behov: färger, texter, bilder och funktioner. Vi sköter även hosting, underhåll, SEO, AEO och logotyper. Koden ligger i fyra privata repon:

| Repo | Vad det är |
|---|---|
| **hero-web** (det här) | Vår egen hemsida, där vi säljer hemsidorna |
| [hero-webb-portfolio-gedigen](https://github.com/HeroWebDesigns/hero-webb-portfolio-gedigen) | Kundmall **Gedigen** för hantverkare: bilverkstad, VVS, snickeri och el |
| [hero-webb-portfolio-verkstaden](https://github.com/HeroWebDesigns/hero-webb-portfolio-verkstaden) | Kundmall **Verkstaden** för bilverkstad och däckfirma |
| [hero-webb-portfolio-bistro](https://github.com/HeroWebDesigns/hero-webb-portfolio-bistro) | Kundmall **Bistro** för restaurang, med bordsbokning |

Kundmallarna är de hemsidor vi visar upp och säljer. När en kund köper en hemsida utgår vi från en av mallarna och anpassar den till kunden.

## Sidorna

| Sida | Innehåll |
|---|---|
| `index.html` (`/`) | Startsida: hero med animerad webbläsare och mobil, karusell med våra hemsidor (Gedigen, Verkstaden, Bistro), så går det till, tjänster och en avslutande uppmaning |
| `tjanster.html` (`/tjanster`) | Tjänsterna i detalj: hemsidor, hosting, underhåll, SEO-optimering, AEO och logotyper |
| `kontakt.html` (`/kontakt`) | "Köp din hemsida här": kontaktuppgifter och formulär där kunden väljer tjänster och vilken hemsida hen är intresserad av |

## Filer

```
index.html, tjanster.html, kontakt.html   De tre sidorna
assets/css/styles.css    Alla färger, typsnitt, avstånd och former som variabler i :root
assets/js/main.js        Meny, scroll, karusell och formulär
assets/img/favicon.svg   Ikonen i webbläsarfliken
assets/img/showcase/     Bilderna i karusellen
```

Sajten är statisk HTML, CSS och JavaScript. Det finns inget byggsteg och inget att installera.

## Kör lokalt

```bash
python3 .dev/server.py
```

Öppna sedan http://localhost:8000.

## Adresser

Sajten använder rena adresser: `/`, `/kontakt` och `/tjanster`. Länkar och bildvägar skrivs från roten (`/kontakt`, `/assets/...`), aldrig med `.html`. GitHub Pages hittar `kontakt.html` när någon går till `/kontakt`, och `.dev/server.py` gör likadant lokalt. Kommer någon till en gammal `.html`-adress byter `main.js` adressfältet till den rena. Varje sida har en `<link rel="canonical">` med sin rena adress.

## Design och rörelse

- **Hexagoner** är sajtens formspråk: bakgrundsmönstret, punkterna i loggan och listorna, ikonerna för tjänsterna och övergången i karusellen. Formerna ligger som variabler (`--hex-shape`, `--pattern-hex` med flera) överst i stilmallen.
- **Menyraden** glider upp när man scrollar nedåt och kommer tillbaka när man scrollar uppåt.
- **Mobilmenyn** öppnas i helskärm.
- **Heron:** webbläsaren, mobilen och brickorna tonar in och svävar sedan lugnt. De följer också scrollen i olika takt.
- Allt rörligt stängs av för besökare som har valt minskad rörelse i sitt system.

## Karusellen med hemsidor

Hemsidorna i karusellen ligger i listan `CASES` överst i `assets/js/main.js`. Varje hemsida har namn, bransch, en mobilbild och ett antal bilder med rubrik och text. Bilderna är 1440 × 900 px och mobilbilden 780 × 1640 px.

Alla tre visar skärmbilder av de riktiga mallarna. Ändras en mall tar man nya skärmbilder i samma storlek och behåller filnamnen.

När man byter hemsida eller bild växer hexagoner med den nya skärmdumpen fram ovanpå den gamla, så det blir aldrig ett mörkt mellanläge. Svepet startar först när den nya skärmdumpen är laddad, och mobilen visas först när dess bild finns på plats. På mindre skärmar får textpanelen höjden av den längsta texten, så att knapparna under karusellen står still när texten byts.

Namnen finns på tre ställen som måste stämma överens: i `CASES` (fältet `option`), i knapparna under karusellen i `index.html` och i menyn "Vilken hemsida är ni intresserade av?" i `kontakt.html`. Knappen i karusellen länkar till `/kontakt?hemsida=Namn` och förväljer då rätt hemsida i formuläret.

## Kontaktformuläret

Mottagaren ställs in på `<form>` i `kontakt.html`:

- `data-endpoint`: Web3Forms adress, som tar emot förfrågan och mejlar den vidare. Det är så formuläret skickar mejl på riktigt.
- `data-access-key`: Web3Forms-nyckeln.
- `data-email`: används när `data-endpoint` är tom. Då öppnas besökarens mejlprogram med förfrågan ifylld och vår adress som mottagare.

Formuläret skickar via [Web3Forms](https://web3forms.com) till herowebcontact@gmail.com. Nyckeln står i `data-access-key` och är gjord för att ligga öppet i sidan. Web3Forms panel (app.web3forms.com) har hCaptcha påslaget under "Block Spam", så varje förfrågan måste klara captcha-rutan. Rutan ritas av `https://web3forms.com/client/script.js` längst ner i `kontakt.html`.

## Publicering

Sajten ligger på GitHub Pages från grenen `main` och nås på https://heroweb.se. Filen `CNAME` talar om domänen för GitHub. Domänen är köpt hos one.com, där DNS pekar mot GitHub:

| Typ | Namn | Värde |
|---|---|---|
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (fyra poster) |
| CNAME | www | herowebdesigns.github.io |

En push till `main` publicerar ändringen inom någon minut.
