# Vecka 7 – Routing och Context

## User stories

- Som användare vill jag kunna besöka sidan `/jobs` där jag ser listan av jobb.
- Som användare vill jag kunna besöka `/signup` där det finns ett formulär för att registrera konto.
- Som användare vill jag kunna besöka `/signin` där det finns ett formulär för inloggning.
- Som användare vill jag kunna växla mellan dark mode och light mode, och se valet slå igenom på alla sidor.

## Teknikfokus

- Routing med React Router (kodbaserad routing)
- Intro till filbaserad routing (konceptuellt/TanStack Router)
- Context API
- Globalt tema (dark/light)
- React Hook Form

## Uppgift

1. Installera och konfigurera React Router ELLER Tanstack Router i frontend-projektet.
2. Skapa följande routes:
   - `/jobs` – visar jobblistan från tidigare veckor.
   - `/signup` – visar ett registreringsformulär (ingen riktig backend-koppling ännu).
   - `/signin` – visar ett login-formulär.
3. Skapa en `Header`/`Nav`-komponent:
   - Länkar till `/jobs`, `/signup`, `/signin`.
   - Visas på alla sidor.
4. Använd React Hook Form för att hantera registrerings- och login-formuläret
5. Skapa ett Theme Context:
   - Global state för `theme` (`"light"`/`"dark"`).
   - En knapp i headern/nav som växlar tema.
   - Tillämpa tema på hela appen (val av metod beroende hur du använder CSS)

## Teori / reflektionsfrågor

## Vad menas med routing i en webapp?

Det är systemet för hur en app avgör vilken vy som ska visas beroende på url:en. Om url:en ändras matchas den
emot en viss route och rätt komponent renderas.

## Vad är fördelar / nackdelar med kodbaserad routing vs. filbaserad?

Vid kodbaserad routing samlar man denna navigering på ett ställe, i en routerfil, vilket gör det hela mer
överskådligt och lättare att ändra om det skulle behövas. Man kan även göra en app mer dynamisk genom att
ändra en rutt beroende på olika behörigheter, status, event eller annat. Fördelen med filbaserad routing kan
vara att det innebär mindre kod och den går ofta snabbare att förstå.

## Vad är fördelarna med att använda React Hook Form?

En stor fördel är att du använder ett förpreparerat bibliotek med färdiga funktioner och beteenden som gör
att vissa saker sker automatiskt utan att du måste programmera det, som att ändra fokus i ett inputfält eller att hantera vissa fel. En annan fördel är att Hook Form minskar antal gånger en sida behöver ändra sitt utseende (rendering) vilket gör hela appen snabbare och höjer prestandan.

## Vad är syftet med Context API?

Syftet är att göra ett state/tillstånd inom appen globalt i komponentträdet. Ofta hamnar ansvaret hos en förälderkomponent, och flera barnkomponenter kan nå datan oavsett var de befinner sig i relation till föräldern.

## Vilket problem med props löser Context?

Det löser problemet som kallas **prop drilling** och som innebär att data måste färdas via komponenter som inte har
användning för den, bara för att de ligger som ett mellanled i hierarkin. Det gör i sin tur att koden blir svårare att underhålla.

## Extrauppgifter

1. Implentera formulärvalidering med biblioteket Zod
2. Implementera både filbaserad routing och kodbaserad och utvärdera produktivitet och andra fördelar / nackdelar
3. Nested Routes – Skapa /jobs/:id för att visa detaljer om ett specifikt jobb
4. Använd Framer Motion eller CSS transitions för att animera sidbyten
5. Skapa ett User Context som håller koll på "inloggad" användare (simulera med localStorage)
6. Skapa en route /profile som bara är tillgänglig om användaren är "inloggad" (simulera med Context/localStorage)
7. History Navigation – Lägg till "Tillbaka"-knapp som använder browser history API
8. Skapa ett Context för toast-meddelanden (t.ex. "Jobb tillagt!" när man lägger till ett jobb)

## Bra att veta: Authentisering kommer att göras i vecka 10 med JWT.
