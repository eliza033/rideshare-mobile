# RideShare · Java 9 · Udhëtimet e preferuara

## Rasti im

GitHub: `eliza033`  
ID e udhëtimit për provat: `2`  
Veprimi: ruajtja e udhëtimit te preferimet e përdoruesit të kyçur.

## Çfarë ndërtova

Shtova ruajtjen e udhëtimit te preferimet me gjendje optimiste. Ylli dhe numri përditësohen gjatë pritjes së serverit. Në sukses, preferimi lexohet përsëri nga Neon pas rifreskimit; në gabim, pamja kthehet te gjendja e mëparshme.

Serveri merr përdoruesin nga sesioni, jo nga vlera e dërguar nga shfletuesi. Tabela SQL ka çelës primar për çiftin `github_id`–`udhetim_id`, prandaj një përdorues nuk mund të krijojë kopje të preferimit për të njëjtin udhëtim.

## Skedarët

- `aplikacioni/src/app/page.tsx` — lexon preferimet e përdoruesit aktual nga serveri.
- `aplikacioni/src/app/actions.ts` — ruan preferimin duke verifikuar sesionin.
- `aplikacioni/src/lib/preferimet.ts` — lexon ID-të e preferuara.
- `aplikacioni/src/components/ListaUdhetimesh.tsx` — gjendja optimiste, numri dhe rikthimi pas gabimit.
- `aplikacioni/src/components/KartaUdhetimi.tsx` — butoni dhe gjendja e preferimit në kartë.
- `aplikacioni/src/app/globals.css` — pamja e butonit të preferimit.
- `aplikacioni/schema-java09.sql` — tabela e preferimeve me çelës unik për përdoruesin dhe udhëtimin.

## Provat

### Prova 1 · Ruajtja dhe rifreskimi

Hapat: Hyr si udhëtar, ruaj udhëtimin ID 2, prit përgjigjen dhe rifresko faqen.  
Pritshmëria: Ylli dhe numri ndryshojnë menjëherë; pas suksesit preferimi mbetet edhe pas rifreskimit.  
Vëzhgimi: Numri u bë 1 dhe ID 2 tregoi “I ruajtur”. Pas rifreskimit, numri mbeti 1 dhe ID 2 vazhdoi të shfaqej si i ruajtur.

### Prova 2 · Ruajtja dështon

Hapat: Nga udhëtimi ID 1 i paruajtur, aktivizova përkohësisht një refuzim lokal para shkrimit në tabelën e preferimeve dhe klikova ruajtjen. Pastaj çaktivizova simulimin, rinisa serverin normalisht dhe provova sërish ID 1.  
Pritshmëria: Gjatë kërkesës shfaqet gjendja optimiste; pas refuzimit ylli dhe numri kthehen. Pas heqjes së simulimit, ruajtja e dytë duhet të ketë sukses.  
Vëzhgimi: Refuzimi shfaqi “Nuk u ruajt. Provo përsëri.” Numri mbeti 1 dhe ID 1 u kthye në yll bosh. Pas rinisjes pa simulim, ID 1 u ruajt me sukses dhe numri u bë 2. Mekanizmi i përkohshëm i refuzimit u hoq nga kodi.

### Prova 3 · Klikime të përsëritura

Hapat: Klikova disa herë shpejt për ruajtjen e udhëtimit ID 3, ndërsa ID 1 dhe ID 2 ishin tashmë të ruajtura. Pastaj kontrollova çiftet përdorues–udhëtim në Neon.  
Pritshmëria: Butoni nuk nis ruajtje tjetër gjatë pritjes dhe databaza ka vetëm një rresht për çiftin përdorues–udhëtim.  
Vëzhgimi: Faqja tregoi 3 preferime gjithsej dhe ID 3 si të ruajtur. Në Neon dolën tri rreshta për përdoruesin, me `kopje = 1` për secilin çift; nuk u krijua preferim i dyfishtë.

## Kufizimet dhe ndihma

Preferimi është personal dhe nuk është rezervim. Veprimi i heqjes së preferimit nuk është pjesë e kësaj jave. AI ndihmoi të strukturoj gjendjen optimiste, veprimin e serverit dhe kufizimin unik; unë do t’i provoj rrjedhat dhe do t’i dokumentoj vëzhgimet para dorëzimit.
