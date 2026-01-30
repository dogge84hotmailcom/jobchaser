# Vecka 5 – React-grunder

## User stories

- Som användare vill jag kunna se en lista av jobb.
- Som användare vill jag se tydlig information om varje jobb (titel, företag, ort, typ av tjänst etc.).

## Teknikfokus

- Intro till React
- JSX
- Komponenter
- Props
- Listor

## Uppgift

1. Skapa ett nytt React-projekt (Typescript) för JobChaser med Vite.
2. Lägg till en statisk lista med jobb. Använd arrayen med objektdata i `data.ts`. SVG-ikoner finns under `/assets`
3. Skapa komponenter:
   - `JobList` som tar emot en lista av jobb via props och renderar dem.
   - `JobItem` som visar information om ett jobb.
4. Rendera listan av jobb i UI:
   - Använd `map` för att skapa en lista med `JobItem`-komponenter.
   - Använd semantiska HTML-element. För styling använder antingen global CSS (vanlig), CSS moduler eller Tailwind CSS
5. Implementera konditionell rendering:
   - Om listan är tom ska texten "Inga jobb" visas.

## Teori / reflektionsfrågor

Besvara kortfattat i denna fil eller i en separat `theory-week-5.md`:

## Hur och varför uppstod React?

React skapades 2013 av Jordan Walke som var en utvecklare på Facebook. Från början lanserades det som ett Open Source-projekt på GitHub.

React skapades för att göra arbetet lättare för utvecklare, som att skapa mindre komponenter med specifika ansvarsområden istället för
att skriva all kod i en enda stor fil.

React införde även rutinen att jobba med **states** i en applikation. States håller koll på vilken data som eventuellt har förändrats på sidan och uppdaterar endast denna del av gränssnittet, istället för att hela sidan laddas om på nytt. Detta gör det möjligt att skapa **Single Page Applications (SPA)** som uppdaterar innehållet på en sida dynamiskt, vilket även ökar prestandan och gör upplevelsen för användaren bättre.

React håller koll DOM:en och uppdaterar den vid behov, till skillnad från det gamla sättet där utvecklaren behövde rendera
DOM:en manuellt. Det gamla sättet fungerade men var tidskrävande och repetitivt och React gjorde jobbet lättare och effektivare.

React gjorde det helt enkelt enklare att bygga, skala och underhålla större frontend-applikationer.

- Vad är JSX?
- Vad är en komponent i React?
- Vad är props och hur används de?
- Vad menas med "one-way data flow" i React?
- Vad är ett komponentträd? Rita ett och hur datan går genom komponenterna.
- Hur kan man använda konditionell rendering i React?
- Vad menas med en återanvändbar komponent?
- Vad är React Fragment (</>)?
