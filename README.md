# Pokédex App, den revolutionerande pokemon appen som ska ta över marknaden hahah

## Nikolaos Kiosses

## Vad är detta?
En React-app där man kan kolla upp Pokémon, skapa egna, redigera och ta bort dem.

## Vilket API?
Jag körde på [PokeAPI](https://pokeapi.co/) som är gratis och öppen api, ingen nyckel behövs.

## Hur kör man det?

```bash
npm install
npm run dev
```

Sen öppnar man http://localhost:5173 i webbläsaren!

## Vad kan man göra?
- Se 20 Pokémon hämtade direkt från PokeAPI
- Klicka på en och se typ, förmågor och bild
- Skapa egna Pokémon
- Redigera dem på detaljsidan
- Ta bort dem från listan

## Buggar / begränsningar
- Egenskapade Pokémon försvinner om man laddar om sidan, de sparas bara i minnet
- PokeAPI är read-only så ändringar på riktiga Pokémon sparas inte på riktigt