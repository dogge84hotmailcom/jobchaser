# Vecka 10 – Autentisering, säkerhet och JWT

## User stories

- Som användare vill jag kunna skapa ett konto (signup) och logga in (signin).
- Som inloggad användare vill jag bara kunna se och manipulera mina egna jobb.
- Som utvecklare vill jag skydda känsliga routes i API:et med autentisering.

## Teknikfokus

- Autentisering med JWT
- Lösenordshantering (hashning)
- Middleware i Express
- Grundläggande säkerhetstänk (tokens, skyddade routes)

## Uppgift

1. Skapa auth-endpoints:
   - `POST /auth/signup` – skapa en ny användare:
     - Hasha lösenordet innan det sparas i databasen.
   - `POST /auth/signin` – logga in användare:
     - Verifiera lösenord.
     - Generera och returnera en JWT.
2. Skapa middleware för auth:
   - Läser `Authorization`-header med bearer token.
   - Verifierar JWT.
   - Lägger användarinfo på `req.user` om token är giltig.
3. Skydda relevanta routes:
   - T.ex. `POST/PUT/DELETE /jobs` får bara användas av inloggade användare.
     8 - Koppla skapade jobb till `req.user.id` automatiskt.
   - Filtrera `GET /jobs` så att användare endast ser sina egna jobb.
4. Koppla frontend-formulären från `/signup` och `/signin`:
   - Skicka data till backend-auth-endpoints.
   - Spara JWT i frontend (t.ex. `localStorage` eller `http-only cookie`).
   - Skicka token i `Authorization`-header vid skyddade anrop.

## Teori / reflektionsfrågor

## Hur fungerar Middleware och vad används den till?

Middleware är något som ska hända mellan att en användare/user skickat en request och att svaret kommer. Den kan t.ex. användas för att omvandla data till json innan den returneras, hantera fel/errors eller för att kolla att en token är ok.

## Vad är skillnaden mellan autentisering och auktorisering?

Autentisering är att kontrollera att en viss användare är den han/hon säger sig vara. Auktorisering är för att ge denne användare åtkomst till något som är skyddat.

## Vad är en JWT och vilka för- och nackdelar finns?

**JSON Web Tokens** är en digital signatur som ska matcha mot en motsvarande sparad signatur, detta för att skyddad data inte ska skickas till någon obehörig. Den består av en header, payload och en signatur.
**Fördelar:**
Lagras ej i server - sparas istället lokalt hos användare, ej hotat om servern skulle bli hackad.
Stateless – Servern behöver inte lagra sessionsinformation.
Skalbar – Fungerar bra med många servrar/microservices.
Mobile-friendly – Bra för mobil-appar och API:er.
**Nackdelar:**
Kan inte återkalla den – Om tokenen är stulen måste du vänta tills den går ut eftersom man inte kan "logga ut".
Token-storlek – JWTs blir större ju mer data du lägger i dem, vilket gör att varje request blir större.
XSS-sårbarhet – Om localStorage blir hackad kan någon få åtkomst (om du sparar den där).
Kräver HTTPS – I produktion måste du använda HTTPS eller tokenen kan snappas upp.

## Vilka risker finns kring hantering av tokens i frontend?

**XSS-attacker** – Om en hacker injicerar ondskefull kod i användarens webbläsare kan de stjäla tokenen från `localStorage`.
**Token-stöld** – Om tokenen blir stulen kan hackern använda den tills den går ut.
**CSRF-attacker** – En hacker kan lura användaren att göra något utan att de vet det.

## Varför ska lösenord aldrig sparas i klartext?

Om en databas blir hackad eller läckt kan hackern omedelbart använda lösenorden för att logga in. Om du **hashar** lösenorden med bcrypt är de omöjliga att dekryptera, vilket skyddar användarna även om databasen blir stulen.

## Extrauppgifter

- Implementera "refresh tokens" för att förnya utgångna access tokens.
- Lägg till lösenordsvalidering (minst 8 tecken, specialtecken, etc.).
- Implementera "glömt lösenord"-funktionalitet.
- Lägg till rate limiting på auth-endpoints för att förhindra brute force-attacker.
- Använd HttpOnly cookies istället för localStorage för säkrare tokenlagring.
