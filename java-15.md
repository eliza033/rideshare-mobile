# RideShare — Java 15

## Çfarë ndërtova

Java 15 nuk shtoi veçori të re në aplikacion. Për Demo Day përgatita një demonstrim të rrjedhës ekzistuese të RideShare: udhëtari kërkon vend, shoferi e pranon dhe të dy shohin gjendjen e ruajtur.

## Provat që bëra

### Prova 1: Demoja ka një fillim, veprim dhe rezultat të qartë.

- Fillimi: udhëtimi Pejë → AAB, ID 2, me kërkesën K-3.
- Veprimi i demonstrimit: hap panelin e shoferit dhe faqen e kërkesës në sesionin e udhëtarit.
- Rezultati i pritur: kërkesa shfaqet `U pranua` dhe të dy sesionet lexojnë të njëjtin numër vendesh.
- Rezultati real në publik: paneli i shoferit dhe faqja e udhëtarit shfaqën K-3 `U pranua`, 1 vend dhe njoftimin e shoferit.
- Kufiri i kësaj prove: K-3 ishte pranuar më herët. Në deployment-in e Javës 14 rilexova gjendjen ekzistuese në dy sesione; nuk krijova/pranova një kërkesë të re.
- URL: `https://rideshare-mobile-mu.vercel.app/`.

### Prova 2: Mund të shpjegoj kontributin tim pa lexuar kodin e AI-së.

Shpjegimi im: “Udhëtari dërgon kërkesën. Serveri e ruan gjendjen. Kur shoferi pranon, serveri kontrollon identitetin e shoferit dhe vendet e lira para se ta ruajë përgjigjen. Udhëtari e sheh përgjigjen dhe njoftimin pas rileximit.”

Vendimi teknik që shpjegoj: kontrolli i pronarit dhe pranimi bëhen në server. Kështu, udhëtari ose një shofer tjetër nuk mund të pranojë kërkesën në emër të pronarit. Kur nuk ka vende, API kthen konflikt; kur përdoruesi s’është pronari, kthen pa leje.

### Prova 3: Raporti përmban linkun e demos dhe kufizimet e njohura.

- Demo publike: `https://rideshare-mobile-mu.vercel.app/`.
- Kufizim: testet e Javës 14 përdorin përgjigje të simuluara për tri rastet; nuk janë teste që shkruajnë në Neon. Gjendja publike K-3 ishte ekzistuese dhe vetëm u rilexua në dy sesione.
- Hapi i ardhshëm: për një provë të re publike duhet përgatitur një kërkesë e freskët me të dhëna fiktive dhe të verifikohet në të dy sesionet.

## Ku gjendet puna

- Udhëzimet dhe komandat: `README.md`.
- Endpoint-i i pranimit dhe kontrollit të hyrjes: `aplikacioni/src/app/api/kerkesat/[id]/prano/route.ts`.
- Logjika e pranimit dhe interpretimi i rezultatit: `aplikacioni/src/lib/pranimi.ts` dhe `aplikacioni/src/lib/pranimi-rezultati.mjs`.
- Testet: `aplikacioni/tests/pranimi.test.mjs`.
- Raporti i Javës 14: `java-14.md`.
- Repository: `https://github.com/eliza033/rideshare-mobile`.

## Çfarë mbetet për përmirësim

Të përgatit një kërkesë të re prove për demonstrimin publik dhe të regjistroj krijimin, pranimin, njoftimin dhe numrin e vendeve pas rileximit. Të dhënat e përdoruesve dhe udhëtimeve në demo janë fiktive.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

AI ndihmoi me kodin, testet dhe përgatitjen e raporteve. Unë ekzekutova testet dhe build-in, kontrollova faqet lokale e publike dhe krahasova gjendjen që shfaqën sesionet e shoferit dhe udhëtarit. Nuk përfshiva vlera sekrete në raport.
