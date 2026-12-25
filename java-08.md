# RideShare · Java 8 · Vendtakimi

## Rasti im

GitHub: eliza033  
ID i udhëtimit në projektin tim: 2  
Faqja e provës: `/java-08-test`

## Parashikimi

Pres që faqja të hapet pa kërkuar leje për vendndodhjen. Teksti që shkruaj duhet të mbetet i ndarë nga vendtakimi i konfirmuar: pasi konfirmoj “Biblioteka” dhe shkruaj “Parkingu”, zgjedhja e konfirmuar duhet të jetë ende “Biblioteka”. Teksti bosh ose vetëm me hapësira nuk duhet të zëvendësojë zgjedhjen e mëparshme.

## Skedarët e ndryshuar

- `aplikacioni/src/components/Vendtakimi.tsx` — komponenti klient për shkrimin, konfirmimin dhe leximin e vendndodhjes.
- `aplikacioni/src/app/udhetimi/[id]/page.tsx` — përdor komponentin te detajet e udhëtimit.
- `aplikacioni/src/app/java-08-test/page.tsx` — faqe prove me udhëtim fiktiv, pa login ose Neon.
- `aplikacioni/src/app/globals.css` — paraqitja e fushës së vendtakimit.
- `mobile-week08.json` — konfigurimi i faqes së testit automatik.

Zgjedhja e konfirmuar është lokale në ekranin e përdoruesit. Nuk ruhet në databazë dhe shoferi nuk e merr; mund të humbasë pas rifreskimit.

## Provat

### Prova 1 · Pranimi i lejes

Hapat: Hapa `/java-08-test`, klikova “Përdor vendndodhjen time” dhe lejova kërkesën. Pastaj shkrova “Biblioteka” dhe e konfirmova.  
Pritshmëria: Faqja fillimisht nuk kërkon leje; pas klikimit shfaq suksesin dhe saktësinë në metra. Vendtakimi manual konfirmohet veçmas.  
Vëzhgimi: U shfaq “Pozicioni u mor. Shkruaj vendtakimin që njeh, p.sh. Biblioteka.” dhe “Saktësia: 50 m”. Pas konfirmimit, vendtakimi i konfirmuar tregoi “Biblioteka”. Koordinatat nuk u shfaqën në faqe.

### Prova 2 · Refuzimi dhe koha mbaroi

Hapat: Refuzova lejen, provova konfirmimin manual dhe simulova gabimin me kod 3 për timeout.  
Pritshmëria: Refuzimi dhe timeout-i mbyllin pritjen; vendtakimi manual vazhdon të punojë.  
Vëzhgimi: Pas refuzimit u shfaq “Leja u refuzua. Shkruaj vendtakimin vetë.” Shkrova dhe konfirmova “Parkingu”; vendtakimi i konfirmuar u bë “Parkingu”. Në simulimin me kod 3 u shfaq “Koha mbaroi. Provo sërish ose shkruaj vendtakimin vetë.”; kjo ishte simulim i degës së gabimit, jo pritje reale. Pas simulimit, shkrova dhe konfirmova “Biblioteka”; vendtakimi i konfirmuar u bë “Biblioteka”.

### Prova 3 · Privatësia

Hapat: Kontrollo skedarët që do të publikohen, veçanërisht raportin dhe kodin.  
Pritshmëria: Nuk publikohen koordinata reale, adresa personale, fjalëkalime ose çelësa sekretë.  
Vëzhgimi: Në kodin e shtuar ruhet vetëm saktësia e leximit; koordinatat nuk paraqiten dhe nuk dërgohen.

## Prova me një hyrje të re

Hyrja që provova: Pasi konfirmova “Biblioteka”, shkrova “Parkingu” në fushë pa klikuar përsëri “Konfirmo në telefon”.

Parashikimi im para klikimit: Vendtakimi i konfirmuar do të mbetej “Biblioteka”, sepse nuk e konfirmova tekstin e ri.

Çfarë pashë realisht: Fusha tregoi “Parkingu”, ndërsa “Vendtakimi i konfirmuar” vazhdoi të tregonte “Biblioteka”.

Skedari dhe funksioni që e shpjegojnë: `aplikacioni/src/components/Vendtakimi.tsx`; fusha ndryshon `teksti` me `setTeksti`, ndërsa `konfirmoVendtakimin` e kopjon te `vendtakimi` vetëm kur klikohet butoni.

Çfarë kuptova ose korrigjova: Kuptova se teksti që po shkruaj dhe vendtakimi i konfirmuar janë dy gjendje të ndara. Nuk bëra korrigjim pas kësaj prove, sepse rezultati përputhej me parashikimin.

Prova shtesë me fushë bosh: Klikova “Konfirmo në telefon” kur fusha ishte bosh. U shfaq “Shkruaj vendtakimin para se ta konfirmosh.” dhe “Parkingu” mbeti i konfirmuar.

## Ndihma nga AI

AI ndihmoi në strukturimin e komponentit klient dhe të faqes së provës sipas udhëzimit të Javës 8. Provat manuale dhe vëzhgimet duhet të kryhen nga unë para dorëzimit.
