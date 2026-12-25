# RideShare — Java 5 · Hyrja dhe lejet

## Çfarë ndërtova

Shtova hyrjen me GitHub dhe panelin e përdoruesit. Sesioni identifikon përdoruesin; databaza ruan rolin dhe pronësinë e udhëtimit. Serveri kontrollon të dyja para se të ndryshojë orën në Neon.

## Provat që bëra

### Prova 1: Hyrja, rifreskimi dhe dalja

Pa hyrë, paneli kërkoi kyçjen me GitHub. Pas hyrjes u shfaqën emri dhe roli im. Rifreskimi e ruajti sesionin; pas klikimit “Dil”, paneli kërkoi përsëri hyrjen.

### Prova 2: Shoferi ndryshon udhëtimin e vet

Si shofer ndryshova orën e udhëtimit me ID 2 nga 08:15 në 08:25. Ndryshimi u shfaq në aplikacion dhe në Neon; pastaj e ktheva në 08:15.

### Prova 3: Veprimi pa leje refuzohet

Ndryshova ID-në e formularit nga 2 në 1 dhe provova ruajtjen. Aplikacioni shfaqi “Nuk ke leje për këtë udhëtim. Ora nuk ndryshoi.” Në Neon kontrollova se ID 1 mbeti në 08:00.

## Ku gjendet puna

- Skema për profilet, rolet dhe pronësinë: `aplikacioni/schema-java05.sql`
- Autentifikimi dhe konfigurimi i GitHub: `aplikacioni/src/lib/auth.ts` dhe `aplikacioni/src/app/api/auth/[...nextauth]/route.ts`
- Kontrolli i rolit dhe pronësisë: `aplikacioni/src/lib/lejet.ts`
- Paneli dhe veprimi server-side: `aplikacioni/src/app/panel/`
- Butoni i hyrjes/daljes: `aplikacioni/src/components/Hyrja.tsx`

Pas ekzekutimit të skemës, ID-ja e llogarisë GitHub caktohet si pronare e udhëtimit 2 në Neon; udhëtimi 1 i mbetet shoferit demonstrues. Udhëzimet SQL janë komentuar në `schema-java05.sql`.

## Çfarë mbetet për përmirësim

Kërkesa për vend mbetet simulim dhe nuk krijon rezervim. Më vonë do të shtoj ruajtjen e rezervimeve dhe hartën e udhëtimeve.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

Mora ndihmë për konfigurimin e GitHub, lidhjen me Neon dhe kontrollin e lejeve. Vetë realizova konfigurimet, ekzekutova SQL-në dhe provova hyrjen, daljen dhe ndryshimin e orës.


