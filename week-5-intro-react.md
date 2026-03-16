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

React skapades för att göra arbetet lättare för utvecklare, som att skapa mindre komponenter med specifika ansvarsområden istället för att skriva all kod i en enda stor fil.

React införde även rutinen att jobba med **states** i en applikation. States håller koll på vilken data som eventuellt har förändrats på sidan och uppdaterar endast denna del av gränssnittet, istället för att hela sidan laddas om på nytt. Detta gör det möjligt att skapa **Single Page Applications (SPA)** som uppdaterar innehållet på en sida dynamiskt, vilket även ökar prestandan och gör upplevelsen för användaren bättre.

React håller koll på DOM:en och uppdaterar den vid behov, till skillnad från det gamla sättet där utvecklaren behövde rendera
DOM:en manuellt. Det gamla sättet fungerade men var tidskrävande och repetitivt och React gjorde jobbet lättare och effektivare.

React gjorde det helt enkelt enklare att bygga, skala och underhålla större frontend-applikationer.

## Vad är JSX?

JSX står för **Javascript XML** och är ett tillägg till syntaxen som gör det möjligt att skriva HTML-liknande struktur i Javascript-koden, ofta använd inom React.

JSX gör det lättare att läsa och förstå koden och gör det enklare att strukturera en komponent.

Även om JSX liknar HTML är det fortfarande Javascript och det gör det möjligt att hantera variabler och göra annan Javascript-kod inne i HTML-liknande taggar.

## Vad är en komponent i React?

En komponent är en enskild oberoende funktion som endast ansvarar för en del av en större app. En komponent tar emot data från en förälder-komponent i form av props, renderar UI baserat på datan och returnerar sedan JSX som visas i webbläsaren. Genom att den inte behöver veta något annat än sin egen del av flödet blir den återanvändbar i appen.

## Vad är props och hur används de?

Props är data som skickas från en förälderkomponent till en barnkomponent i en React-app. En prop är immutable och dess värde kan inte ändras av komponenten som tar emot den. Props används som JSX-argument av förälderkomponenten och som parametervärde i en funktion i barnkomponenten.

## Vad menas med "one-way data flow" i React?

Det innebär att data endast färdas i en riktning, från en förälderkomponent till en barnkomponent. En komponent kan alltså inte ändra och skicka data till en komponent som ligger ovanför denna i dataflödet. Detta gör att koden blir lättare att debugga och datan blir mer "förutsägbar".

## Vad är ett komponentträd? Rita ett och hur datan går genom komponenterna.

Det är en hierarkisk struktur över komponenterna i en app/ett projekt. Ett exempel kan vara:

App.tsx (äger data, state)
| (data/props skickas)
|
MoviePage
|
|  
MovieList (håller state, itererar lista)
| (data/props skickas)
|
MovieItem (vet hur en enskild film ska visas)

## Hur kan man använda konditionell rendering i React?

Det är vanligt att man använder Ternary operator eller Short-circuit:

**Ternary operator**

'Villkor ? gör detta : annars gör detta'

**Short-circuit**

'Villkor && gör detta'. Om villkoret inte uppfylls görs ingenting.

## Vad menas med en återanvändbar komponent?

Det är en komponent som **fungerar så självständigt** att den kan användas flera gånger i appen eller kanske till och med användas i andra
appar. Den gör något specifikt utan att den behöver veta vem som anropade den eller vad som händer efter att den har gjort det den ska.
Den tar emot data via props och returnerar JSX.

## Vad är React Fragment (</>)?

Det är ett sätt att **gruppera flera JSX-element** så att man inte behöver skapa extra noder i DOM, t.ex. om man skulle returnera flera div:s i en komponent. Den enkla syntaxen är <> och </> men man kan även använda den längre: <React.Fragment>.
Exempel:
return (
<>

<h1>Min hemsida</h1>
<p>Min hemsidas första paragraf</p>
</>
)
