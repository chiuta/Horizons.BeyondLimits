# Horizons. Beyond Limits

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.1 (předchozí: v2.2.9) · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní (zdroje se přidávají postupně) · **Offline:** úplně (síť není potřeba)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa času od Velkého třesku po konec vesmíru: 91 událostí, 8 oblastí, 12 er.

**Živě:** https://chiuta.github.io/Horizons.BeyondLimits/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Horizons. Beyond Limits je HTML aplikace v jediném souboru, která spojuje to, co je o minulosti známo s rozumnou jistotou, s předpověďmi budoucnosti, každou s vlastní úrovní spolehlivosti. Kromě hlavní mapy nabízí alternativní větve, 2D/3D spirálu času a části o povaze vesmíru, paradoxech a životě mimo Zemi, podané jako soupeřící scénáře, nikoli jako odpovědi. Aplikace uvádí futuretimeline.net, podobný projekt v angličtině, jako svůj deklarovaný vzor; zdejší obsah je původní.

## Funkce

- **Přepínatelná stupnice a zdroje (v2.1.0):** srovnávací časová osa nyní nabízí **logaritmickou ⇄ lineární** stupnici pro osy „před lety“ a „za roky“ (lineární ukazuje, jak je téměř celé lidské dějiny namačkáno vedle „nyní“; přibližte, abyste je viděli; osa „sekundy od Velkého třesku“ zůstává logaritmická, protože lineární by zahrnovala 50 řádů); karty událostí a detail časové osy zobrazují **bibliografické zdroje**, pouze tam, kde byly ověřeny: **10 z 26 minulých událostí** je má (v2.2.0 zvyšuje počet na **25 z 26**: Guth 1981, Cyburt et al. 2016, Barkana & Loeb 2001, Rubin & Ford 1970 / Riess et al. 1998, Bromm & Larson 2004, Robertson et al. 2023, Burbidge et al. 1957, Gomes et al. 2005, Dodd et al. 2017, Zaremba-Niedzwiedzka et al. 2017, Mallick et al. 2016, Zeder 2011, Woods 2010, Allen 2009, Waters et al. 2016 + IUGS 2024; ověřený zdroj stále chybí jen u „Vědecké revoluce“); původních 10 (Planck 2018 pro Velký třesk a reliktní záření, Bouvier & Wadhwa 2010 pro Sluneční soustavu, Canup & Asphaug 2001 pro srážku, jež vytvořila Měsíc, Lyons et al. 2014 pro Velkou oxidaci, tabulka ICS pro kambrium, Renne et al. 2013 pro vymírání na konci křídy, Hublin et al. 2017 pro Homo sapiens, NASA Apollo 11, CERN pro Web). Ostatních 16 minulých událostí zobrazuje „Zdroj dosud nebyl přidán (k ověření)“; budoucí události jsou předpovědi/scénáře a řádek se zdrojem nemají. Citace jsou prostý text (bez odkazů, nic se nestahuje).
- **Srovnávací časová osa (v2.0.0):** tři časová měřítka (kosmické, geologické a života, lidské) na jedné logaritmické ose se spojitým přibližováním, posouváním tažením/klávesnicí a třemi osami: minulost (před lety), od Velkého třesku (sekundy) a budoucnost (za roky). Pozice se počítají z dat událostí mapy (přibližně); export do SVG. Uživatelsky definované sbírky událostí nejsou součástí této verze.
- Mapa času: 91 událostí, 8 oblastí, 12 er; výběr éry a karty s podrobnostmi.
- Tlačítko „🎲 Ukaž mi náhodnou budoucnost“ (náhodně vybraná budoucnost).
- „Alternativní větve“: alternativní trajektorie, některé znovu napojené na hlavní mapu.
- „Spirála času“: spirála času ve 2D nebo 3D zobrazení (tažení, přibližování, klepnutí na uzel), s „Obnovit zobrazení“.
- „Povaha a účel vesmíru“: scénáře, antiscénáře, nescénáře a nemožnosti, s filtry.
- „Paradoxy“, „Život mimo Zemi a pokročilé civilizace“, „Tematické stezky“ a „Slovníček“.
- **Export do Markdownu:** tlačítko „⬇ Exportovat mapu (.md)“ (přeložené do 8 jazyků) stáhne všech 91 událostí, po érách, v aktuálním jazyce a s ohledem na aktivní filtr oblasti, s upozorněním na spekulativnost na konci; soubor se vytváří lokálně v prohlížeči. Obsah událostí existuje pouze v rumunštině a angličtině; v ostatních jazycích soubor ponechává rumunský text, stejně jako mapa.
- **Tisk:** tiskové styly (bílé pozadí, černý text, bez navigační lišty, ovládacích prvků a hvězd; karty se nelámou mezi stránky). Tiskne se vybraná éra a také části se scénáři, paradoxy a slovníčkem; pro celou mapu použijte export do Markdownu.
- Zkratka: `/` přesune fokus do vyhledávacího pole.
- Vyhledávání, světlý/tmavý motiv (tlačítko ☀) a rozhraní v 8 jazycích: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.
- Ovládání klávesnicí v nabídce jazyků a na kartách (šipky, Home, End, Enter, mezerník, Esc).

## Nové funkce (1.1.0)

- **Export do CSV** (tlačítko „⬇ Exportovat mapu (.csv)“, vedle exportu do Markdownu): stejné události, ve stejném pořadí a se stejným filtrem oblasti jako export do Markdownu, v aktuálním jazyce; sloupce: éra, oblast, datum, spolehlivost, název, popis (záhlaví je přeloženo). UTF-8 s BOM (v Excelu/LibreOffice se otevře správně), oddělovač čárka, buňky, které by začínaly `=`, `+`, `-` nebo `@`, dostanou na začátek apostrof (ochrana proti vzorcům). Obsah událostí existuje pouze v rumunštině a angličtině (stejně jako u Markdownu).
- **QR kód na kartách** (tlačítko ▦ vedle ⧉ u událostí, větví a scénářů): kód obsahuje veřejnou adresu (`https://chiuta.github.io/Horizons.BeyondLimits/`, nebo adresu aktuální stránky, pokud je servírována přes HTTPS) plus trvalý odkaz `#card-title`, který aplikace při otevření rozpozná (již existuje). Adresu lze také zkopírovat. Generuje se lokálně; objeví se pouze s modulem QR.
- **Lokální vyhledávání odolné vůči překlepům** (bez sítě, modul `search` z fff-kit): pokud neexistuje přesná shoda (stávající vyhledávání podřetězce zůstává beze změny), zobrazí se až 6 blízkých shod na základě slov a pravopisu (BM25, tvary slov, chybějící/prohozená písmena), s jasnou poznámkou, že nejsou přesné. Např. „Big Bangul“, „nucleosynthesys“. Jde o lexikální vyhledávání, **nikoli** sémantické porozumění: nenajde synonyma, která se pravopisně nepodobají. Index se vytvoří při první potřebě (RO nebo EN podle aktuálního jazyka; ve FR/IT/ES/PT/DE je obsah stále rumunský).
- **Transparentnost** (stisknutím verze v zápatí): síť (0 externích požadavků), úložiště (žádné klíče), soubor se SHA-256.
- Tisk: nová tlačítka jsou v tiskovém stylu skryta.

Nové texty jsou v 8 jazycích aplikace (RO, EN, FR, IT, ES, PT, DE, HU); ve FR/IT/ES/PT/DE/HU jsou překlady strojově generované, **nekontrolované rodilými mluvčími**.

## Sada „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`, `search` (~140 kB navíc k aplikaci). Bez nich aplikace funguje stejně (otestováno), ale bez tlačítek QR a bez blízkých shod; export do CSV zůstává.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, síť zablokována; 36 kontrol): CSV porovnané řádek po řádku se stávajícím exportem do Markdownu (názvy, popisy, pořadí, filtr), nezávislý parser CSV, ochrana proti vzorcům, QR dekódovaný zpět a jeho adresa otevřená na nové stránce (karta se zobrazí na obrazovce), vyhledávání s překlepy v EN/DE, nesmyslný řetězec (žádné falešné výsledky), 8 jazyků, axe-core 0 porušení (světlý/tmavý motiv, dialog, blízké výsledky), 360 px, bez sady.

## Uživatelská příručka

1. Vyberte jazyk v nabídce jazyků (English, Română atd.).
2. Začněte stisknutím „Prozkoumat mapu ↓“ nebo „🎲 Ukaž mi náhodnou budoucnost“.
3. Vyberte éru ze „Stupnice času“ a otevřete kartu s podrobnostmi.
4. Pomocí odkazů „→ Časová osa“, „→ Alternativní větve“, „→ 3D spirála“, „→ Povaha vesmíru“, „→ Paradoxy“, „→ Život mimo Zemi“, „→ Tematické stezky“, „→ Slovníček“ přecházejte mezi částmi.
5. Ve spirále přepínejte mezi 2D a 3D; ve 3D táhněte a přibližujte, „Obnovit zobrazení“ vrátí původní pohled.
6. V části o vesmíru filtrujte pomocí Vše / Scénáře / Antiscénáře / Nescénáře / Nemožnosti.
7. Motiv přepnete tlačítkem ☀ / ☾.
8. Nabídky a karty: šipky, Home/End, Enter nebo mezerník pro aktivaci, Esc pro zavření.

## Soukromí a síť

- Stránka má politiku CSP (`default-src 'none'`, skript povolen pouze podle hashe `sha256`, bez `'unsafe-inline'` pro skripty; vložené styly, obrázky `data:`), bez připojení k jiným hostitelům.
- Aplikace nepoužívá `localStorage`, `sessionStorage` ani IndexedDB a neprovádí žádné síťové požadavky (žádný `fetch`, CDN ani externí skripty); volba jazyka a motivu se mezi návštěvami neuchovává.
- Obsahuje pouze odkazy, otevírané kliknutím, na futuretimeline.net a Buy Me a Coffee.

## Upozornění

Fikce / spekulace: mapy budoucnosti jsou extrapolace a spekulace, nikoli ověřené předpovědi. Předpovědi na nadcházející desetiletí extrapolují současné trendy; ty na tisíciletí a vzdálené éry jsou spekulativní a části o povaze vesmíru a životě mimo Zemi představují soupeřící výkladové rámce (hraniční fyzika, filozofie, teologie, fikce; „Temný les“ pochází ze sci-fi románu). Totéž prohlášení se objevuje v zápatí aplikace. Vzdělávací/informativní obsah; nenahrazuje referenční vědecké zdroje.

## Lokální použití / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; internet není potřeba. Obrázky `og-image*.png` v repozitáři slouží pouze k náhledům při sdílení.

## Licence

MIT — viz soubor `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Případné knihovny třetích stran zahrnuté v souboru si ponechávají vlastní licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

Horizons. Beyond Limits je mapa času v jediném souboru HTML od Velkého třesku po konec vesmíru: 91 událostí, 8 oblastí, 12 er, alternativní větve, 2D/3D spirála času a části o povaze vesmíru, paradoxech a životě mimo Zemi. 8 jazyků rozhraní. Nic neukládá a neprovádí žádné síťové požadavky; pouze odkazuje na futuretimeline.net (svůj deklarovaný vzor) a Buy Me a Coffee.

## Audit

Audit: 10. 10. 2026 — tvrzení „bez sítě / bez úložiště“ ověřeno (0 `fetch`/XHR/WebSocket, 0 `localStorage`; jediné adresy URL jsou odkazy `<a>` a OG meta). Opraven barevný kontrast, zejména ve světlém motivu (akcenty er, sekundární text), ověřeno nástrojem axe v obou motivech, na počítači i mobilu. Licence zůstává nedeklarována.

## Historie / Seznam změn

### 1.3.6 — 23. 10. 2026

- Audit fff-kit 1.2.0: varování o paritě i18n je falešně pozitivní (klíče se doplňují za běhu); zdokumentováno jako odůvodněná výjimka v `fff.config.json`. Žádná funkční změna.

### 1.3.4 — 22. 10. 2026

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.3.3 — 22. 10. 2026

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.3.2 — 22. 10. 2026
- Mobil: text má alespoň 12 px a tlačítka a pole mají na úzkých obrazovkách větší dotykové cíle.

- **19. října 2026 (v1.2.0)** — nově: na kartě „První lidé na Měsíci“ (Apollo 11) odkaz „↗ TerRa“ otevírá 2D mapu Země z 20. července 1969, 20:17:40 UTC (7 jazyků).

- **14. října 2026 (v1.1.0)** — nově: export do CSV, QR kód na kartách, lokální vyhledávání odolné vůči překlepům, okno „Transparentnost“ (fff-kit: core, label, bundle, qr, search); `tests/fff-r8.test.mjs`. CSP: hash skriptu přepočítán.

- 1.0.0 — 12. 10. 2026: verze a datum poslední aktualizace se zobrazují v aplikaci
- **11. října 2026** (kolo 7) — tlačítka kopírování mají dotykový cíl alespoň 28×28 px (dříve 18×14, 104 cílů pod 24 px při 360 px); „Ukaž mi náhodnou budoucnost“ (a skoky z odkazů) zvýrazní vybranou kartu výrazněji a na delší dobu (3,6 s) a přesunou na ni fokus; legenda spirály má minimální výšku 28 px; 0 chyb, axe 0 porušení při 1280×800 a 360×740.
- **11. října 2026** — export mapy do Markdownu (filtrovaný podle oblasti, v aktuálním jazyce), tiskové styly, zkratka `/` pro vyhledávání, CSP s hashem pro skript (bez `'unsafe-inline'` v `script-src`); otestováno s aktivním CSP (0 chyb, axe-core 0 porušení při 1280×800 a 360×740).
- **11. října 2026** — popisky dat („před 4,5 miliardy let“, „1 milion let“ atd.) jsou nyní lokalizovány ve všech 7 jazycích (dříve se objevovaly v rumunštině a v anglickém rozhraní); nabídka ☰ se zavře po výběru jazyka/motivu, po Enter ve vyhledávání, po kliknutí mimo nebo po Esc; oznámení o úspěších jsou přesunuta nad tlačítko ♥, omezena na dvě, zavírají se kliknutím a jsou rychlejší; text „stavu“ scénářů již nepřetéká přes obrazovku o šířce 360 px.
- Přístupnost a bezpečnost: obsah je zabalen do jediného orientačního bodu `main` (jediný banner), zápatí a pomocné panely jsou v orientačních bodech; přidán meta CSP. axe-core: 0 porušení při 1280×800 a 360×740. Aplikace nemá číslo verze.

Nově v 1.1.0: export časové osy do CSV (stejné filtry jako export do Markdownu), QR kód na každé kartě odkazující na její trvalý odkaz, lokální vyhledávání „blízkých shod“ odolné vůči překlepům, zobrazené pouze tehdy, když přesné vyhledávání nic nenajde (lexikální, ne sémantické), a dialog „Transparentnost“. Strojově přeložené řetězce ve FR/IT/ES/PT/DE nebyly kontrolovány rodilými mluvčími.
