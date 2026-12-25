# RideShare — Java 6 · PWA dhe puna offline

## Çfarë ndërtova

Shtova manifestin e PWA-së, API-në publike të udhëtimeve dhe service worker-in që ruan vetëm faqen e leximit, ikonat dhe përgjigjen publike të listës. Paneli, hyrja me GitHub dhe kërkesat POST nuk ruhen offline. Faqja offline paralajmëron se kopja mund të jetë e vjetër dhe nuk konfirmon rezervime.

## Provat që bëra

### Prova 1: Manifesti dhe vizita online

Hapa `/manifest.webmanifest`; manifesti tregoi emrin RideShare AAB dhe adresat e ikonave 192×192 e 512×512. Të dy adresat PNG u hapën. Vizita online e mbushi kopjen publike, të cilën e lexova më pas offline.

### Prova 2: Pa internet, edhe pas rifreskimit

Me Network → Offline rifreskova faqen e leximit. Shfletuesi shfaqi mesazhin se lidhja ishte ndërprerë, por tri kartat u hapën nga kopja e ruajtur; ID 2 tregoi 08:15 dhe koha e kopjes u shfaq.

### Prova 3: Rikthe lidhjen dhe merr të dhënat e reja

Me RideShare offline ndryshova në Neon orën e ID 2 nga 08:15 në 08:25. Pasi e ktheva lidhjen në No throttling dhe rifreskova listën, ajo erdhi nga serveri me orën 08:25. E riktheva në Neon në 08:15 dhe rifreskova përsëri; RideShare tregoi 08:15.

## Ku gjendet puna

- Manifesti: `aplikacioni/src/app/manifest.ts`
- API publike: `aplikacioni/src/app/api/udhetimet/route.ts`
- Service worker dhe faqja offline: `aplikacioni/public/sw.js`, `aplikacioni/public/offline.html`
- Ikonat PWA: `aplikacioni/public/icons/icon-192.png`, `aplikacioni/public/icons/icon-512.png`
- Regjistrimi në aplikacion: `aplikacioni/src/components/Pwa.tsx`, `aplikacioni/src/app/layout.tsx`

## Çfarë mbetet për përmirësim

Kopja offline mund të vjetrohet; para çdo veprimi përdoruesi duhet ta rifreskojë listën kur ka lidhje.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

AI ndihmoi me strukturën e PWA-së dhe kodin e lexuesit offline. Kontrollova që projekti kalon kontrollin TypeScript dhe verifikova kopjen offline, rifreskimin pas rikthimit të lidhjes dhe kthimin e orës në vlerën fillestare.
