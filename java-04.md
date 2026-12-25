# RideShare — Java 4 · Neon dhe PostgreSQL

## Çfarë ndërtova

Lidha RideShare me PostgreSQL në Neon. Aplikacioni lexon listën dhe detajet e udhëtimeve nga databaza përmes kodit në anën e serverit.

## Provat që bëra

### Prova 1: Ndryshimi në databazë shfaqet në aplikacion

Në Neon SQL Editor ndryshova orën e udhëtimit me ID 2 nga 08:15 në 08:25. Pas rifreskimit ndryshimi u shfaq në aplikacion. E ktheva orën në 08:15 dhe e kontrollova përsëri.

### Prova 2: Lista bosh dhe rikthimi

Vendosa përkohësisht `WHERE false` te pyetja e listës dhe kontrollova mesazhin për listën bosh. Pasi e hoqa kushtin, tri udhëtimet u shfaqën përsëri.

### Prova 3: Lidhja dhe privatësia e konfigurimit

Kontrollova lidhjen me databazën dhe konfigurimin `DATABASE_URL`. Skedari `.gitignore` në rrënjë përjashton `.env` dhe `.env.*`, përfshirë `aplikacioni/.env.local`, nga Git.

## Ku gjendet puna

- Skema fillestare: `aplikacioni/schema.sql`
- Lidhja server-side me Neon: `aplikacioni/src/lib/db.ts`
- Leximi i udhëtimeve: `aplikacioni/src/lib/udhetimet.ts`
- Konfigurimi lokal: `aplikacioni/.env.local` (nuk dorëzohet në Git)
- Repository: `https://github.com/eliza033/rideshare-mobile`

## Çfarë mbetet për përmirësim

Kërkesa “Në pritje” mbetet simulim dhe nuk krijon rezervim real. Hapi i ardhshëm është ruajtja e kërkesave në databazë.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

Përdora AI për të kuptuar kërkesat dhe për të organizuar dokumentimin. Kontrollova vetë lidhjen me databazën dhe sjelljen e aplikacionit gjatë provave.
