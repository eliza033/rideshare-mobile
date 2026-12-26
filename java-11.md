# Java 11 · Përgjigjja bëhet njoftim

## Çfarë u ndërtua

Përgjigjja e shoferit ruhet me një njoftim personal për udhëtarin. Njoftimi lidhet me ID-në e kërkesës, lexohet vetëm nga marrësi dhe shënohet si i lexuar vetëm pasi serveri e ruan ndryshimin. Lista rifreskohet automatikisht çdo pesë sekonda; hapja fillestare e historisë nuk paraqitet si njoftim i ri.

Pranimi, ulja e vendeve, ndryshimi i statusit të kërkesës dhe krijimi i njoftimit kryhen brenda të njëjtit funksion PostgreSQL. Kufizimi unik i pengon përgjigjet e përsëritura të krijojnë kopje njoftimi.

## Skema dhe skedarët

- `aplikacioni/schema-java11.sql` — tabela `njoftimet`, indeksi për marrësin dhe funksioni atomik i pranimit.
- `aplikacioni/src/lib/njoftimet.ts` — leximi i historisë dhe i njoftimit të vetëm sipas marrësit.
- `aplikacioni/src/app/api/njoftimet/route.ts` — lexim personal pa cache.
- `aplikacioni/src/app/api/njoftimet/[id]/lexo/route.ts` — shënimi idempotent si i lexuar, vetëm për marrësin.
- `aplikacioni/src/app/njoftimet/page.tsx` dhe `aplikacioni/src/app/njoftimet/[id]/page.tsx` — lista dhe hapja e kërkesës së saktë.
- `aplikacioni/src/components/Njoftimet.tsx` dhe `NjoftimHapur.tsx` — polling-u, numri i palexuar, alarmi një herë për ID të re dhe ruajtja e leximit.
- `aplikacioni/src/app/layout.tsx` dhe `aplikacioni/src/app/globals.css` — navigimi dhe pamja e njoftimeve.
- `aplikacioni/src/app/udhetimi/[id]/kerkesa/page.tsx` — njoftimet shfaqen edhe te faqja e kërkesës së udhëtarit.

## Provat e sjelljes

Provat u kryen me dy sesione të ndara: llogaria e shoferit pronar dhe llogaria e udhëtarit. Përgjigjja, leximi dhe rilidhja u vëzhguan në aplikacion; numri i njoftimeve u kontrollua në Neon.

1. **Përgjigjja bëhet njoftim:** u provua me dy sesione. Pas pranimit, udhëtari pa njoftimin K-1 të palexuar për udhëtimin 2. Thirrja e përsëritur e funksionit të pranimit la një rekord njoftimi për K-1.
2. **Hapja dhe leximi:** u provua. U hap K-1, ekrani tregoi se serveri e shënoi të lexuar; pas kthimit dhe rifreskimit numri ishte 0 dhe njoftimi mbeti në histori.
3. **Rilidhja:** u provua me K-3. Udhëtari ishte Offline dhe pa “Në pritje” me paralajmërimin “Po rilidhemi”; shoferi e pranoi kërkesën. Pas No throttling, pa rifreskim, udhëtari pa statusin “U pranua”, 1 vend dhe njoftimin K-3. Pas leximeve periodike, Neon ktheu `COUNT(*) = 1` për kërkesën 3.

## Kufizimet

Web Push dhe njoftimet e sistemit nuk janë përfshirë; ushtrimi bazë përdor listë brenda aplikacionit. Refuzimi i kërkesës nuk përfshihet, sepse projekti nuk kishte rrugë refuzimi para Javës 11.

## Ndihma e AI

AI ndihmoi me leximin e kërkesave, hartimin e migrimit SQL, endpoint-eve dhe ndërfaqes. Provat e sjelljes u kryen me dy sesione dhe rezultatet u shënuan sipas asaj që u pa në aplikacion dhe Neon.
