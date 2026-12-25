# RideShare

Projekt ushtrimor për Programimin për Pajisje Mobile. Aplikacioni Next.js lexon udhëtimet nga Neon dhe përdor hyrjen me GitHub për panelin e shoferit.

## Nisja lokale

```sh
cd aplikacioni
npm install
npm run dev
```

Hape `http://localhost:3000`. Krijo `aplikacioni/.env.local` me `DATABASE_URL`, `GITHUB_ID`, `GITHUB_SECRET` dhe `NEXTAUTH_SECRET`. Mos i publiko vlerat e këtyre sekreteve.

## Skedarët e ushtrimeve

- Java 4: `aplikacioni/schema.sql`, `aplikacioni/src/lib/db.ts`, `java-04.md`
- Java 5: `aplikacioni/schema-java05.sql`, `aplikacioni/src/lib/auth.ts`, `aplikacioni/src/lib/lejet.ts`, `java-05.md`
- Java 3: `java-03.md`

Raportet javore janë në rrënjën e repository-t; kodi dhe skemat e databazës janë te `aplikacioni/`.
