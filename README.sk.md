# Horizons. Beyond Limits

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.1 (predchádzajúca: v2.2.9) · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná (zdroje sa pridávajú postupne) · **Offline:** úplne (sieť nie je potrebná)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa času od Veľkého tresku po koniec Vesmíru: 91 udalostí, 8 oblastí, 12 období.

**Naživo:** https://chiuta.github.io/Horizons.BeyondLimits/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Horizons. Beyond Limits je jednosúborová HTML aplikácia, ktorá spája to, čo je o minulosti známe s rozumnou istotou, s predpoveďami o budúcnosti, pričom každá má vlastnú úroveň spoľahlivosti. Okrem hlavnej mapy ponúka alternatívne vetvy, 2D/3D špirálu času a časti o povahe Vesmíru, paradoxoch a živote mimo Zeme, predstavené ako súperiace scenáre, nie ako odpovede. Aplikácia uvádza futuretimeline.net, podobný projekt v angličtine, ako svoj deklarovaný vzor; obsah tu je pôvodný.

## Funkcie

- **Prepínateľná mierka a zdroje (v2.1.0):** porovnávacia časová os teraz ponúka **logaritmickú ⇄ lineárnu** mierku pre osi „pred rokmi“ a „o roky“ (lineárna ukazuje, že takmer celé dejiny ľudstva sú stlačené pri „teraz“; priblížte, aby ste ich videli; os „sekundy od Veľkého tresku“ zostáva logaritmická, pretože lineárna by pokrývala 50 rádov). Karty udalostí a detail časovej osi zobrazujú **bibliografické zdroje**, len tam, kde boli overené: **10 z 26 minulých udalostí** ho má (v2.2.0 zvyšuje počet na **25 z 26**: Guth 1981, Cyburt et al. 2016, Barkana & Loeb 2001, Rubin & Ford 1970 / Riess et al. 1998, Bromm & Larson 2004, Robertson et al. 2023, Burbidge et al. 1957, Gomes et al. 2005, Dodd et al. 2017, Zaremba-Niedzwiedzka et al. 2017, Mallick et al. 2016, Zeder 2011, Woods 2010, Allen 2009, Waters et al. 2016 + IUGS 2024; overený zdroj stále chýba len „Vedeckej revolúcii“); pôvodných 10 (Planck 2018 pre Veľký tresk a CMB, Bouvier & Wadhwa 2010 pre Slnečnú sústavu, Canup & Asphaug 2001 pre zrážku, ktorá vytvorila Mesiac, Lyons et al. 2014 pre Veľkú oxidáciu, tabuľka ICS pre kambrium, Renne et al. 2013 pre vymieranie na konci kriedy, Hublin et al. 2017 pre Homo sapiens, NASA Apollo 11, CERN pre Web). Ostatných 16 minulých udalostí zobrazuje „Zdroj ešte nebol pridaný (na overenie)“; budúce udalosti sú predpovede/scenáre a riadok so zdrojom nemajú. Citácie sú obyčajný text (bez odkazov, nič sa nesťahuje).
- **Porovnávacia časová os (v2.0.0):** tri časové mierky (kozmická, geologická a života, ľudská) na jednej logaritmickej osi so spojitým priblížením, posúvaním ťahaním/klávesnicou a tromi osami: minulosť (pred rokmi), od Veľkého tresku (sekundy) a budúcnosť (o roky). Polohy sa vypočítavajú z údajov o udalostiach mapy (približne); export do SVG. Používateľom definované zbierky udalostí nie sú súčasťou tejto verzie.
- Mapa času: 91 udalostí, 8 oblastí, 12 období; výber obdobia a detailné karty.
- Tlačidlo „🎲 Ukáž mi náhodnú budúcnosť“ (náhodná budúcnosť).
- „Alternatívne vetvy“: alternatívne trajektórie, niektoré znovu napojené na hlavnú mapu.
- „Špirála času“: špirála času v 2D alebo 3D zobrazení (ťahanie, priblíženie, ťuknutie na uzol) s tlačidlom „Obnoviť zobrazenie“.
- „Povaha a účel Vesmíru“: scenáre, antiscenáre, nescenáre a nemožnosti s filtrami.
- „Paradoxy“, „Život mimo Zeme a pokročilé civilizácie“, „Tematické trasy“ a „Slovník“.
- **Export do Markdownu:** tlačidlo „⬇ Exportovať mapu (.md)“ (preložené do 8 jazykov) stiahne všetkých 91 udalostí podľa období, v aktuálnom jazyku a s rešpektovaním aktívneho filtra oblastí, so spekulatívnym upozornením na konci; súbor sa generuje lokálne v prehliadači. Obsah udalostí existuje iba v rumunčine a angličtine; v ostatných jazykoch súbor zachováva rumunský text, rovnako ako mapa.
- **Tlač:** štýly pre tlač (biele pozadie, čierny text, bez navigačného panela, ovládacích prvkov a hviezd; karty sa nelámu cez stránky). Tlačí sa vybrané obdobie, ako aj časti so scenármi, paradoxmi a slovníkom; pre celú mapu použite export do Markdownu.
- Skratka: `/` presunie fokus do vyhľadávacieho poľa.
- Vyhľadávanie, svetlá/tmavá téma (tlačidlo ☀) a rozhranie v 8 jazykoch: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.
- Navigácia klávesnicou v ponuke jazykov a v kartách (šípky, Home, End, Enter, medzerník, Esc).

## Nové funkcie (1.1.0)

- **Export do CSV** (tlačidlo „⬇ Exportovať mapu (.csv)“ vedľa exportu do Markdownu): rovnaké udalosti, v rovnakom poradí a s rovnakým filtrom oblastí ako export do Markdownu, v aktuálnom jazyku; stĺpce: obdobie, oblasť, dátum, spoľahlivosť, názov, popis (hlavička je preložená). UTF-8 s BOM (správne sa otvorí v Exceli/LibreOffice), oddeľovač čiarka, bunky, ktoré by začínali znakmi `=`, `+`, `-` alebo `@`, dostanú na začiatok apostrof (ochrana pred vzorcami). Obsah udalostí existuje iba v rumunčine a angličtine (rovnako ako v Markdowne).
- **QR kód na kartách** (tlačidlo ▦ vedľa ⧉ pri udalostiach, vetvách a scenároch): kód obsahuje verejnú adresu (`https://chiuta.github.io/Horizons.BeyondLimits/` alebo adresu aktuálnej stránky, ak sa servíruje cez HTTPS) plus trvalý odkaz `#card-title`, ktorý aplikácia pri otvorení rozpozná (už existuje). Adresu možno aj skopírovať. Generuje sa lokálne; zobrazí sa len s modulom QR.
- **Lokálne vyhľadávanie tolerantné k preklepom** (bez siete, modul `search` z fff-kit): ak neexistuje presná zhoda (existujúce vyhľadávanie podreťazca zostáva nezmenené), zobrazí sa až 6 blízkych zhôd podľa slov a pravopisu (BM25, slovné tvary, chýbajúce/zamenené písmená) s jasnou poznámkou, že nejde o presné zhody. Napr. „Big Bangul“, „nucleosynthesys“. Ide o lexikálne vyhľadávanie, **nie** o sémantické chápanie: nenájde synonymá, ktoré si pravopisom nie sú podobné. Index sa vytvorí pri prvej potrebe (RO alebo EN podľa aktuálneho jazyka; vo FR/IT/ES/PT/DE je obsah stále rumunský).
- **Transparentnosť** (stlačením verzie v pätičke): sieť (0 externých požiadaviek), úložisko (žiadne kľúče), súbor so SHA-256.
- Tlač: nové tlačidlá sú v štýle pre tlač skryté.

Nové texty sú v 8 jazykoch aplikácie (RO, EN, FR, IT, ES, PT, DE, HU); preklady vo FR/IT/ES/PT/DE/HU sú strojové a **nekontrolované rodenými hovorcami**.

## Súprava „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`, `search` (~140 kB navyše k aplikácii). Bez nich aplikácia funguje rovnako (otestované), ale bez tlačidiel QR a bez blízkych zhôd; export do CSV zostáva.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná; 36 kontrol): CSV porovnané riadok po riadku s existujúcim exportom do Markdownu (názvy, popisy, poradie, filter), nezávislý parser CSV, ochrana pred vzorcami, QR dekódovaný späť a jeho adresa otvorená na novej stránke (karta sa zobrazí na obrazovke), vyhľadávanie s preklepmi v EN/DE, nezmyselný reťazec (žiadne falošné výsledky), 8 jazykov, axe-core 0 porušení (svetlá/tmavá téma, dialóg, blízke výsledky), 360 px, bez súpravy.

## Používateľská príručka

1. Vyberte jazyk v ponuke jazykov (English, Română atď.).
2. Na začiatok stlačte „Preskúmať mapu ↓“ alebo „🎲 Ukáž mi náhodnú budúcnosť“.
3. V časti „Mierka času“ vyberte obdobie a otvorte kartu s podrobnosťami.
4. Na presúvanie medzi časťami použite odkazy „→ Časová os“, „→ Alternatívne vetvy“, „→ 3D špirála“, „→ Povaha Vesmíru“, „→ Paradoxy“, „→ Život mimo Zeme“, „→ Tematické trasy“, „→ Slovník“.
5. V špirále prepínajte medzi 2D a 3D; v 3D ťahajte a približujte, „Obnoviť zobrazenie“ obnoví pohľad.
6. V časti o Vesmíre filtrujte pomocou Všetko / Scenáre / Antiscenáre / Nescenáre / Nemožnosti.
7. Tému prepnite tlačidlom ☀ / ☾.
8. Ponuky a karty: šípky, Home/End, aktivácia klávesom Enter alebo medzerníkom, zatvorenie klávesom Esc.

## Súkromie a sieť

- Stránka má politiku CSP (`default-src 'none'`, skript povolený iba pomocou hashu `sha256`, bez `'unsafe-inline'` pre skripty; vložené štýly, obrázky `data:`), bez pripojení k iným hostiteľom.
- Aplikácia nepoužíva `localStorage`, `sessionStorage` ani IndexedDB a nevykonáva žiadne sieťové požiadavky (žiadny `fetch`, CDN ani externé skripty); voľba jazyka a témy sa medzi návštevami neuchováva.
- Obsahuje iba odkazy, otvárané kliknutím, na futuretimeline.net a Buy Me a Coffee.

## Upozornenie

Fikcia / špekulácia: mapy budúcnosti sú extrapolácie a špekulácie, nie overené predpovede. Predpovede na nasledujúce desaťročia extrapolujú súčasné trendy; tie na tisícročia a vzdialené epochy sú špekulatívne a časti o povahe Vesmíru a živote mimo Zeme predstavujú súperiace vysvetľujúce rámce (hraničná fyzika, filozofia, teológia, fikcia; „Temný les“ pochádza zo sci-fi románu). To isté vyhlásenie sa nachádza v pätičke aplikácie. Vzdelávací/informatívny obsah; nenahrádza referenčné vedecké zdroje.

## Lokálne použitie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; internet nepotrebuje. Obrázky `og-image*.png` v repozitári slúžia iba na náhľady pri zdieľaní.

## Licencia

MIT — pozri súbor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Akékoľvek knižnice tretích strán zahrnuté v súbore si zachovávajú vlastné licencie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Horizons. Beyond Limits je jednosúborová HTML mapa času od Veľkého tresku po koniec vesmíru: 91 udalostí, 8 oblastí, 12 období, alternatívne vetvy, 2D/3D špirála času a časti o povahe vesmíru, paradoxoch a živote mimo Zeme. 8 jazykov rozhrania. Nič neukladá a nevykonáva žiadne sieťové požiadavky; obsahuje len odkazy na futuretimeline.net (deklarovaný vzor) a Buy Me a Coffee.

## Audit

Audit: 2026-10-10 — tvrdenie „bez siete / bez úložiska“ overené (0 `fetch`/XHR/WebSocket, 0 `localStorage`; jediné URL sú odkazy `<a>` a metaúdaje OG). Opravený farebný kontrast, najmä vo svetlej téme (akcenty období, sekundárny text), overené pomocou axe v oboch témach, na počítači aj na mobile. Licencia zostáva nedeklarovaná.

## História / Zoznam zmien

### 1.3.6 — 2026-10-23

- Audit fff-kit 1.2.0: upozornenie na paritu i18n je falošne pozitívne (kľúče sa dopĺňajú za behu); zdokumentované ako opodstatnená výnimka v `fff.config.json`. Žiadna funkčná zmena.

### 1.3.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.3.3 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.3.2 — 2026-10-22
- Mobil: text má najmenej 12 px a tlačidlá a polia majú na úzkych obrazovkách väčšie dotykové plochy.

- **19. októbra 2026 (v1.2.0)** — nové: na karte „Prví ľudia na Mesiaci“ (Apollo 11) odkaz „↗ TerRa“ otvorí 2D mapu Zeme z 20. júla 1969, 20:17:40 UTC (7 jazykov).

- **14. októbra 2026 (v1.1.0)** — nové: export do CSV, QR kód na kartách, lokálne vyhľadávanie tolerantné k preklepom, okno „Transparentnosť“ (fff-kit: core, label, bundle, qr, search); `tests/fff-r8.test.mjs`. CSP: hash skriptu prepočítaný.

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- **11. októbra 2026** (7. kolo) — tlačidlá kopírovania majú dotykovú plochu najmenej 28×28 px (predtým 18×14, 104 plôch pod 24 px pri 360 px); „Ukáž mi náhodnú budúcnosť“ (a skoky z odkazov) zvýrazní vybranú kartu silnejšie a dlhšie (3,6 s) a presunie na ňu fokus; legenda špirály má minimálnu výšku 28 px; 0 chýb, axe 0 porušení pri 1280×800 a 360×740.
- **11. októbra 2026** — export mapy do Markdownu (filtrovaný podľa oblasti, v aktuálnom jazyku), štýly pre tlač, skratka `/` pre vyhľadávanie, CSP s hashom pre skript (bez `'unsafe-inline'` v `script-src`); otestované s aktívnou CSP (0 chýb, axe-core 0 porušení pri 1280×800 a 360×740).
- **11. októbra 2026** — štítky dátumov („pred 4,5 miliardami rokov“, „1 milión rokov“ atď.) sú teraz lokalizované vo všetkých 7 jazykoch (predtým sa zobrazovali v rumunčine a v anglickom rozhraní); ponuka ☰ sa zatvorí po výbere jazyka/témy, po Enteri vo vyhľadávaní, po kliknutí mimo alebo po Esc; oznámenia o úspechoch sú presunuté nad tlačidlo ♥, obmedzené na dve, zatvárajú sa kliknutím a sú rýchlejšie; text „stavu“ scenárov už nepretekajú cez obrazovku 360 px.
- Prístupnosť a bezpečnosť: obsah je zabalený do jedinej oblasti `main` (jediný banner), pätička a pomocné panely sú v oblastiach; pridaný meta tag CSP. axe-core: 0 porušení pri 1280×800 a 360×740. Aplikácia nemá číslo verzie.

Novinky v 1.1.0: export časovej osi do CSV (rovnaké filtre ako export do Markdownu), QR kód na každej karte odkazujúci na jej trvalý odkaz, lokálne vyhľadávanie „blízkych zhôd“ tolerantné k preklepom, zobrazené len vtedy, keď presné vyhľadávanie nič nenájde (lexikálne, nie sémantické), a dialóg „Transparentnosť“. Strojovo preložené reťazce vo FR/IT/ES/PT/DE nie sú overené rodenými hovorcami.
