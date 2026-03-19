[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/TbqMr0NN)

# Jobchaser sammanfattning

## Projektöversikt

En applikation som hämtar en lista med lediga jobb från ett externt API. Listan kan sedan filtreras med ett sökord på jobbtitel, namn på arbetsgivare, geografisk plats och jobb som har ett visst sista ansökningsdatum. Appen erbjuder även användare att skapa konto där man kan skapa egna jobb och spara dessa i en databas. Ytterligare funktioner är en filtreringsräknare samt möjligheten att växla mellan dark och light mode.

## Techstack

Frontend - React, Typescript, React-Router, Zustand, React Hook Form, Context API
Backend - Node.js, Express.js, PostgreSQL, Drizzle ORM, JWT, bcrypt
Verktyg - Git, GitHub, PgAdmin

## Arkitektur

Projektet är indelat enligt klient och server, där kopplingen sker med HTTP requests som lyssnas på av Express.js. Express hanterar autentisering, validering och datalagring i en relationsdatabas (PostgreSQL via Drizzle ORM) enligt ett tabellschema.

## Styrkor

- Appen är en fullstacklösning
- Tydlig och enkel UI och med möjlighet att växla mellan light och dark mode
- En notis till användaren om att "jobb laddas"
- En PostgreSQL databas med möjlighet att spara och hämta jobb
- Autentisering och auktorisering med unika användare och egna listor där servern använder tokens för kontroll
- Global state management med Zustand där samtliga komponenenter i appen håller koll på vem som är inloggad

## Brister/utrymme för förbättring

- Appen är inte responsivt designad för mobiler
- Användaren kan inte spara ett jobb direkt från API:et, behöver skapa jobbet själv först
- Felhantering kan utvecklas och även visas för användaren och inte bara för utvecklaren
- Inga unit tests

## Installering

### Förutsättningar

- Node.js
- PostgreSQL installerat lokalt
- Git

### 1. Klona projektet

git clone <repo-url>

### 2. Installera dependencies

Frontend:
cd client
npm install

Backend:
cd server
npm install

### 3. Skapa .env-fil i server-mappen

Skapa en "server/.env" fil med tex:

DATABASE_URL=your_database_url
JWT_SECRET=your_secret

### 4. Sätt upp databasen

npx drizzle-kit push

### 5. Starta projektet

Backend:
npm run dev

Frontend:
npm run dev

### 6. Öppna i webbläsare

Gå till `http://localhost:5173`

## Reflektioner

Ett lärorikt projekt som blev lättare att överskåda tack vare veckomål. Det kändes pedagogiskt att börja fokusera på frontend och sedan applicera en server och databas. I takt med att appen utvecklades och viss logik skrevs om uppstod en del felhantering vilket alltid är nyttigt för lärandet. Jag hade problem i början med var jag skulle placera .env, där jag till slut satte dotenv.config() direkt i db/index.ts istället för att förlita mig på att en global läsning av index.ts skulle ladda det först.

Något jag underskattade från början var hur fort projektet skulle växa och hur mycket. Det är därför viktigt att man döper mappar, filer och variabler med viss eftertanke och att man skriver kommentarer i koden när man gör något utöver det vanliga. Det blev även lite rörigt när vi ersatte SQL-koden med Drizzle och man fick göra om mycket, men inte allt. Samma sak med att ersätta localstorage med JWT.

PgAdmin som verktyg är omfattande men när man har lärt sig var informationen hamnar är den enkel att förstå. Det var även en stor hjälp när man skulle felsöka problem med databasen i appen, eftersom man i PgAdmin snabbt kan se om jobb och användare har sparats.

Context API användes för theme men för övrig global state management (user auth och filtrering) använde jag Zustand, vilket jag upplevde som mer tidskrävande att sätta upp men som var lättare att förstå vid implementering.
