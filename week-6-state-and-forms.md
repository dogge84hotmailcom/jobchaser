# Vecka 6 – State, datahämtning och formulär

## User stories

- Som användare ska jag kunna filtrera jobb i listan baserat på en sökterm
- Som användare vill jag kunna se när jobben laddas in.
- Som användare ska jag kunna lägga till ett jobb via ett formulär (lagras i local state).

## Teknikfokus

- `useState`
- `useEffect` för datahämtning
- Formulär
- Kontrollerade komponenter
- Enkel loading-state

## Uppgift

1. Lägg till ett sökfält ovanför jobblistan:
   - Använd `useState` för att lagra söktermen.
   - Filtrera jobblistan baserat på söktermen (t.ex. på jobbtitel eller företag).
2. Gör sökfältet till en kontrollerad komponent:
   - Värdet styrs av state, `onChange` uppdaterar state.
3. Flytta jobbdatan till en separat JSON-fil eller en utforska ett externt API som tillhandahåller jobannsonser.
4. Använd `useEffect` för att hämta jobben:
   - Visa en loader eller texten "Laddar jobb…" medan data hämtas.
   - Hantera ev. fel (t.ex. visa ett felmeddelande).

## Teori / reflektionsfrågor

## Vad är lokalt state i React? Vad är syftet med Hook:en `useState`?

Det är ett state/tillstånd som i regel bara berör den komponent där den är skapad.
**useState** används för att spara värde mellan renders och för att trigga en ny render när state ändras. Detta genom att man använder en variabel för nuvarande state och en funktion
för att uppdatera denna variabel när state förändras.

## Vad är skillnaden mellan state och props?

State är tillståndet för en komponent medan **props** är något som skickas till komponenten. Props är alltid ett objekt men inom
detta objekt kan vara allt möjligt, som en funktion eller en array.

## Vad menas med en kontrollerad komponent?

Detta är formulärdata såsom input eller en radio-button som sätts och ändras av React state.

## Vad är en callback handler i React-sammanhang?

En callback handler är en funktion eller modul som skickas som en prop när något händer. T.ex. att någon
har klickat på en knapp eller att ett värde har förändrats.

## Skissa och förklara komponentträdet och hur data går genom komponenterna.

Det är en hierarkisk struktur över komponenterna i en app/ett projekt. Ett exempel kan vara:

App.tsx (äger data, state)
| (data/props skickas)
|
MoviePage
|
|  
MovieList (itererar lista)
| (data/props skickas)
|
MovieItem (vet hur en enskild film ska visas)

## Vad menas med "lifting state up"?

Det är att lyfta upp ett state till den lägst stående föräldern som behöver den och kan fördela den. Alltså den förälder som ansvarar för att interagera med alla barnkomponenter som behöver denna state. Ansvaret läggs då på en förälder och barnen får tillgång via props.

## Vad är en side-effect (sidoeffekt) och vad är syftet med `useEffect`?

En sidoeffekt är något som händer i en komponent efter rendering, och som ligger utanför render-logiken. Det kan vara att data hämtas eller att uppdatera DOM. **useEffect** är till för att hantera denna sidoeffekt.

## Vad är syftet med dependency-arrayen i `useEffect`?

useEffect tar två argument där det första är funktionen som utför sidoeffekten och den andra är en dependency i form av en array. Arrayen utgör vad själva funktionen ska bevaka, alltså vilken förändring som ska trigga funktionen.

## Extrauppgifter

1.  Skapa ett formulär för att lägga till ett nytt jobb:

- Kontrollerade inputs (titel, företag, ort, etc.).
- Vid submit: lägg till jobbet i jobblistan (local state).
- Töm formuläret efter lyckad submit.

2.  Skapa en s.k. debounce i sökrutan (fördröjning av användarens input) med biblioteket Lodash eller React `useDeferredValue` (React 19). Implementera funktionaliteten som en s.k. custom hook.
3.  Implementera autocomplete i sökrutan. Egen funktion utan extra bibliotek. Använd Hook:en `useRef`.
4.  Visa en animerad loader när jobben laddas in. Använd en fördröjning med `setTimeout` om det behövs för att den ska visas. Tips: Använd `Promise.all` som väntar på både fetch och en 1 sekunds timeout.
5.  Utforska andra alternativ för datahämtning istället för useEffect.

- React Query / TanStack Query
- SWR (Vercel)
- use() hook (React 19)
