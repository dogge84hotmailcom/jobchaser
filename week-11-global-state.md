# Vecka 11 – Global state-hantering med Zustand

## User stories

- Som användare vill jag kunna filtrera jobb efter flera villkor (t.ex. kategori, ort, fritext) och att mina filterval behålls när jag navigerar, så att jag snabbt hittar relevanta jobb.
- Som användare vill jag bli omdirigerad till inloggningssidan om jag försöker nå en skyddad sida utan att vara inloggad, och förbli inloggad vid sidomladdning.
- Som utvecklare vill jag ha ett centralt ställe för global state, så att flera komponenter kan läsa och uppdatera samma data utan prop drilling.

---

# Teknikfokus

- **Zustand** – Lättviktigt bibliotek för globalt state
- **Auth-state** – Hantera inloggningsstatus i hela applikationen
- **Jämförelse med Context API** – Förstå skillnader och användningsområden

---

# Uppgift

## 1. Hantera auth-state i frontend

Skapa en **auth-store** med Zustand för att hålla koll på inloggningsstatus.

Storen ska innehålla:

- `user` – Den inloggade användarens information
- `token` – JWT-token för autentiserade API-anrop
- `isAuthenticated` – Boolean för att enkelt kolla inloggningsstatus

Skapa actions i storen:

- `login(user, token)` – Spara användare och token vid inloggning
- `logout()` – Rensa användare och token vid utloggning

Övrigt:

- Persistera token i **localStorage** så att användaren förblir inloggad vid sidomladdning.
- Visa eller dölj UI-element baserat på om användaren är inloggad  
  (t.ex. visa **"Logga ut"** istället för **"Logga in"**).

---

## 2. Skydda routes i frontend

Uppdatera **ProtectedRoute** så att den:

- Kontrollerar `isAuthenticated` från **auth-storen** (istället för att läsa `localStorage` direkt)
- Redirectar till `/signin` om användaren inte är inloggad
- Renderar barn-komponenten om användaren är inloggad

---

## 3. Implementera avancerad filtrering med Zustand

Skapa en **filter-store** med Zustand med minst **tre filter utöver fritextsökning**.

Välj filter som passar JSON-datat eller API:t du använder, till exempel:

- `position` – Filtrera på yrkestitel
- `level` – Filtrera på t.ex. Senior, Junior
- `location` – Filtrera på ort
- `category` – Filtrera på kategori

...eller andra fält som finns i ditt JSON-data/API.

Storen ska alltid innehålla:

- `textFilter` – Fritextsökning på valfria textfält
- `clearFilters()` – Återställ alla filter

### Komponenter

Skapa en **FilterPanel-komponent** med inputfält för varje filter.

Konsumera storen i olika komponenter:

- **FilterPanel** – Uppdaterar filter
- **JobList** – Läser filter och visar filtrerade jobb
- **Header** – Visar antal aktiva filter (valfritt)

---

## 4. Behåll Theme Context

Låt tidigare **Theme Context** (dark/light mode) ligga kvar.

Detta visar skillnaden mellan **Context API och Zustand i samma app**:

- Context passar bra för state som **sällan uppdateras** (t.ex. tema)
- Zustand passar bättre för state som **uppdateras ofta och delas mellan många komponenter**

---

# Teori och reflektionsfrågor

## Lokal vs global state

## När räcker lokal state (komponent-nivå) i React?

När det endast är just den komponenten som behöver använda denna aktuella state.

## Vilka problem uppstår när man behöver dela state mellan många komponenter?

Om en ändring av state sker i en av dessa komponenter behöver de övriga få vetskap om denna ändring. State-uppdateringar behöver således skickas fram och tillbaka mellan komponenter vilket kan leda till buggar. Det blir även svårt att hålla reda på vilka komponenter som är **single-source-of-truth**, dvs den komponent som uppdaterar en state och skickar vidare props.

## Vad är **prop drilling** och varför är det problematiskt?

Props skickas via flera mellankomponenter från en förälder ner till ett barn. Förutom att det innebär mer kod finns det risk att något händer på vägen som gör att en prop inte når till ett barn eller att barnet tar emot en felaktig prop. Detta som en följd av att mellankomponenterna måste förstå och veta vad de ska göra med propsen som skickas.

---

## Context API vs Zustand

## Vilka fördelar och nackdelar har Context API?

Fördelar:

- Det är färdiginstallerat i React och inga externa nedladdningar krävs.
- Det går snabbt att skriva set up-koden och att komma igång.
  Nackdelar:
- Ju fler komponenter som är inblandade, desto svårare blir det att debugga.
- Context API fungerar sämre för dynamisk data som ändras ofta.
- När data ändras re-renderas alla komponenter som använder denna Context, även om de inte behöver det.

## Vilka fördelar har ett dedikerat state management-bibliotek som Zustand?

Det fungerar som ett globalt filter för hela applikationen som alla komponenter kan använda utan prop drilling. Just **Zustand** har också relativt lite boilerplate och är enkel att debugga.

## När är det motiverat att införa globalt state i ett projekt?

När man ska använda sig av states som berör flera komponenter, oavsett hur ofta de uppdateras. Om bara 1-2 komponenter använder sig av datan kan man använda sig av lokalt state istället.

---

## Auth-state i frontend

## Varför är det viktigt att hantera auth-state **reaktivt** (inte bara läsa från localStorage)?

Det är för att alla delar av applikationen behöver renderas när auth-state ändras, t.ex. om en användare loggar ut i en viss flik men är inloggad i en annan flik.

# Hur säkerställer man att **skyddade routes verkligen är skyddade**?

Man kan använda sig av en **ProtectedRoute** som kontrollerar att token finns innan man skickas vidare. Man kan även använda en backend **Middleware** som kontrollerar token på servern. På detta sätt kontrolleras route bådfe i frontend och backend.

## Vad händer om en **token går ut** medan användaren är aktiv i appen?

Det finns olika sätt att lösa detta på:

- En **refresh token** som man använder sig av för att få en ny access token, utan att användaren märker det.
- Man kan **omdirigera användaren** tillbaka till login, vilket förstås inte är så användarvänligt.
- Man kan försöka uppdatera token automatiskt, utan att användaren märker det. En så kallad **tyst uppdatering**.

---

# Extrauppgifter

- Lägg till **"favoritjobb"** eller **"sparade jobb"** i Zustand-storen
- Implementera **automatisk utloggning när JWT-token går ut**
- Använd **Zustand devtools middleware** för att logga state-ändringar
- Visa **antal aktiva filter i Header**
