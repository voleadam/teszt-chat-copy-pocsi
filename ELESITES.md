# Statikus weboldal – építés és élesítés

A `src/templates.js` a tartalmi sablonokat, a `src/shell.html` a közös fejlécet és láblécet tartalmazza. A `build-site.cjs` ezekből állítja elő a `dist` mappában a 10 statikus oldalt. A szerkesztések után a projekt gyökeréből futtassa: `node build-site.cjs`. A stíluslap és az interakciók a `dist/style.css` és `dist/app.js` fájlban találhatók.

A tárhely dokumentumgyökere a `dist` mappa legyen. A tárhelynek a könyvtárak `index.html` fájljait kell kiszolgálnia; a közvetlen URL és a frissítés így szerveroldali SPA-fallback nélkül működik. A gyökérre relatív linkek miatt az oldalt a domain gyökerén kell közzétenni, nem almappában. A localhoston indított `python3 -m http.server 8765` a `dist` mappából megfelelő ellenőrzésre.

## Domain és indexelés

Amikor ismert és jóváhagyott a végleges HTTPS-domain, a projekt gyökerében futtassa: `SITE_URL="https://A-VEGLEGES-DOMAIN" node build-site.cjs` — a helyére a tényleges domain kerüljön. A generátor ekkor állítja elő az összes oldal önmagára mutató canonical címét, a `dist/sitemap.xml` fájlt a 10 végleges URL-lel, a `robots.txt` sitemap hivatkozását és a strukturált adat URL-jét. Domain nélkül szándékosan nincs canonical vagy sitemap.xml, a robots.txt engedélyezi a feltérképezést. Élesítés után ellenőrizze a canonical, robots.txt és sitemap.xml fájlokat a végleges domainen, és küldje be a sitemapet a Search Console-ban. A sitemap és canonical a használt HTTPS-t, hostnevet és perjeles útvonalakat tükrözze. Állítsa be a HTTP→HTTPS és a nem választott www/nem-www változat → választott host szerveroldali 301/308 átirányítását.

## Korábbi címek

Az esetleg már éles, ténylegesen létező URL-ek listáját előbb fel kell mérni, és minden régi útvonalhoz a megfelelő új tartalmi oldalra mutató szerveroldali 301/308 átirányítást kell létrehozni. Ne irányítson minden régi URL-t automatikusan a főoldalra. A `#` utáni hash-részt a böngésző nem küldi a szervernek, így a régi hash-alapú címek nem különböztethetők meg szerveroldali átirányításkor. A régi `/#/...` címekhez kliensoldali kompatibilitás készült; ez nem helyettesíti a régi, hash nélküli valós URL-ek szerveroldali átirányítását.

## Ellenőrizendő adatok

A telefonszám mintaszámnak tűnik: a valódit ellenőrizni és cserélni kell az oldalakon és a forrássablonban is. A LocalBusiness strukturált adat szándékosan nem tartalmaz telefonszámot, utcacímet, nyitvatartást vagy értékelést. Az e-mailt, szolgáltatási területet, 11+ éves tapasztalatot és a vállalt munkákat Lajossal ellenőrizni kell. Az ügyfélvélemények kizárólag valódi, felhasználható értékelések birtokában kerülhetnek ki. Az űrlap levelezőprogramot nyit, nem szerveroldali beküldést használ.
