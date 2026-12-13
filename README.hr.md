# Horizons. Beyond Limits

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.1 (prethodna: v2.2.9) · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna (izvori se dodaju postupno) · **Izvan mreže:** potpuno (mreža nije potrebna)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Karta vremena od Velikog praska do kraja svemira: 91 događaj, 8 područja, 12 era.

**Uživo:** https://chiuta.github.io/Horizons.BeyondLimits/

![Snimka zaslona](screenshot.en.png)

## Što je to

Horizons. Beyond Limits je HTML aplikacija u jednoj datoteci koja spaja ono što se o prošlosti zna s razumnom sigurnošću s predviđanjima budućnosti, svako sa svojom razinom pouzdanosti. Uz glavnu kartu nudi alternativne grane, 2D/3D spiralu vremena i odjeljke o prirodi svemira, paradoksima i životu izvan Zemlje, predstavljene kao suprotstavljeni scenariji, a ne kao odgovori. Aplikacija navodi futuretimeline.net, sličan projekt na engleskom, kao svoj deklarirani uzor; sadržaj ovdje je izvoran.

## Značajke

- **Promjenjiva ljestvica i izvori (v2.1.0):** usporedna vremenska crta sada nudi **logaritamsku ⇄ linearnu** ljestvicu za osi „prije toliko godina” i „za toliko godina” (linearna pokazuje kako je gotovo cijela ljudska povijest stisnuta uz „sada”; povećajte prikaz da biste je vidjeli; os „sekunde od Velikog praska” ostaje logaritamska jer bi linearna obuhvaćala 50 redova veličine). Kartice događaja i detalji vremenske crte prikazuju **bibliografske izvore**, samo ondje gdje su provjereni: **10 od 26 prošlih događaja** ima izvor (v2.2.0 taj broj podiže na **25 od 26**: Guth 1981, Cyburt et al. 2016, Barkana & Loeb 2001, Rubin & Ford 1970 / Riess et al. 1998, Bromm & Larson 2004, Robertson et al. 2023, Burbidge et al. 1957, Gomes et al. 2005, Dodd et al. 2017, Zaremba-Niedzwiedzka et al. 2017, Mallick et al. 2016, Zeder 2011, Woods 2010, Allen 2009, Waters et al. 2016 + IUGS 2024; još samo „Znanstvena revolucija” nema provjeren izvor); izvornih 10 (Planck 2018 za Veliki prasak i kozmičko mikrovalno pozadinsko zračenje, Bouvier & Wadhwa 2010 za Sunčev sustav, Canup & Asphaug 2001 za udar koji je oblikovao Mjesec, Lyons et al. 2014 za Veliku oksidaciju, tablica ICS-a za kambrij, Renne et al. 2013 za izumiranje na kraju krede, Hublin et al. 2017 za Homo sapiens, NASA Apollo 11, CERN za Web). Ostalih 16 prošlih događaja prikazuje „Izvor još nije dodan (treba provjeriti)”; budući događaji su predviđanja/scenariji i nemaju redak s izvorom. Citati su običan tekst (bez poveznica, ništa se ne preuzima).
- **Usporedna vremenska crta (v2.0.0):** tri vremenske ljestvice (kozmička, geološka i života, ljudska) na jednoj logaritamskoj osi s neprekidnim zumiranjem, pomicanjem povlačenjem/tipkovnicom i tri osi: prošlost (prije toliko godina), od Velikog praska (sekunde) i budućnost (za toliko godina). Položaji se izračunavaju iz podataka o događajima na karti (približno); izvoz u SVG. Korisnički definirane zbirke događaja nisu dio ove verzije.
- Karta vremena: 91 događaj, 8 područja, 12 era; odabir ere i kartice s pojedinostima.
- Gumb „🎲 Pokaži mi nasumičnu budućnost” (nasumično odabrana budućnost).
- „Alternativne grane”: alternativne putanje, neke ponovno povezane s glavnom kartom.
- „Spirala vremena”: spirala vremena u 2D ili 3D prikazu (povlačenje, zumiranje, dodir čvora), s „Ponovno postavi prikaz”.
- „Priroda i svrha svemira”: scenariji, antiscenariji, nescenariji i nemogućnosti, s filtrima.
- „Paradoksi”, „Život izvan Zemlje i napredne civilizacije”, „Tematske staze” i „Rječnik”.
- **Izvoz u Markdown:** gumb „⬇ Izvezi kartu (.md)” (preveden na 8 jezika) preuzima svih 91 događaj, po erama, na trenutnom jeziku i uz poštivanje aktivnog filtra područja, s upozorenjem o spekulativnosti na kraju; datoteka se generira lokalno u pregledniku. Sadržaj događaja postoji samo na rumunjskom i engleskom; na ostalim jezicima datoteka zadržava rumunjski tekst, kao i karta.
- **Ispis:** stilovi za ispis (bijela pozadina, crni tekst, bez navigacijske trake, kontrola i zvijezda; kartice se ne lome preko stranica). Ispisuje se odabrana era, uz odjeljke sa scenarijima, paradoksima i rječnikom; za cijelu kartu koristite izvoz u Markdown.
- Prečac: `/` premješta fokus na polje za pretraživanje.
- Pretraživanje, svijetla/tamna tema (gumb ☀) i sučelje na 8 jezika: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.
- Navigacija tipkovnicom u izborniku jezika i u karticama (strelice, Home, End, Enter, razmaknica, Esc).

## Nove značajke (1.1.0)

- **Izvoz u CSV** (gumb „⬇ Izvezi kartu (.csv)”, pokraj izvoza u Markdown): isti događaji, istim redoslijedom i s istim filtrom područja kao izvoz u Markdown, na trenutnom jeziku; stupci: era, područje, datum, pouzdanost, naslov, opis (zaglavlje je prevedeno). UTF-8 s BOM-om (ispravno se otvara u Excelu/LibreOfficeu), zarez kao razdjelnik, ćelijama koje bi počinjale s `=`, `+`, `-` ili `@` dodaje se apostrof na početak (zaštita od formula). Sadržaj događaja postoji samo na rumunjskom i engleskom (kao kod Markdowna).
- **QR kod na karticama** (gumb ▦ pokraj ⧉ na događajima, granama i scenarijima): kod sadrži javnu adresu (`https://chiuta.github.io/Horizons.BeyondLimits/` ili adresu trenutne stranice ako se poslužuje preko HTTPS-a) plus trajnu poveznicu `#card-title`, koju aplikacija razrješava pri otvaranju (već postoji). Adresu je moguće i kopirati. Generira se lokalno; pojavljuje se samo uz modul QR.
- **Lokalno pretraživanje otporno na tipfelere** (bez mreže, modul `search` iz fff-kita): ako nema točnog podudaranja (postojeće pretraživanje podniza ostaje nepromijenjeno), prikazuje se do 6 bliskih podudaranja na temelju riječi i pravopisa (BM25, oblici riječi, slova koja nedostaju/zamijenjena), uz jasnu napomenu da nisu točna. Npr. „Big Bangul”, „nucleosynthesys”. To je leksičko pretraživanje, **ne** semantičko razumijevanje: ne pronalazi sinonime koji se pravopisno ne podudaraju. Indeks se gradi pri prvoj potrebi (RO ili EN ovisno o trenutnom jeziku; na FR/IT/ES/PT/DE sadržaj je i dalje rumunjski).
- **Transparentnost** (pritiskom na verziju u podnožju): mreža (0 vanjskih zahtjeva), pohrana (bez ključeva), datoteka sa SHA-256.
- Ispis: novi su gumbi skriveni u stilovima za ispis.

Novi tekstovi dostupni su na 8 jezika aplikacije (RO, EN, FR, IT, ES, PT, DE, HU); na FR/IT/ES/PT/DE/HU prijevodi su strojno generirani, **nisu provjereni od izvornih govornika**.

## Komplet „fff-kit”

Moduli umetnuti u `index.html`: `core`, `label`, `bundle`, `qr`, `search` (~140 kB povrh aplikacije). Bez njih aplikacija radi jednako (testirano), ali bez QR gumba i bez bliskih podudaranja; izvoz u CSV ostaje.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright, mreža blokirana; 36 provjera): CSV uspoređen redak po redak s postojećim izvozom u Markdown (naslovi, opisi, redoslijed, filtar), neovisni CSV parser, zaštita od formula, QR dekodiran natrag i njegova adresa otvorena na novoj stranici (kartica se pojavljuje na zaslonu), pretraživanje s tipfelerima na EN/DE, besmislen niz (bez lažnih rezultata), 8 jezika, axe-core 0 povreda (svijetla/tamna tema, dijalog, bliski rezultati), 360 px, bez kita.

## Korisnički vodič

1. Odaberite jezik u izborniku jezika (English, Română itd.).
2. Pritisnite „Istraži kartu ↓” ili „🎲 Pokaži mi nasumičnu budućnost” za početak.
3. Odaberite eru u „Ljestvici vremena” i otvorite karticu za pojedinosti.
4. Koristite poveznice „→ Vremenska crta”, „→ Alternativne grane”, „→ 3D spirala”, „→ Priroda svemira”, „→ Paradoksi”, „→ Život izvan Zemlje”, „→ Tematske staze”, „→ Rječnik” za prelazak među odjeljcima.
5. U spirali se prebacujte između 2D i 3D; u 3D-u povlačite i zumirajte, a „Ponovno postavi prikaz” vraća prikaz.
6. U odjeljku o svemiru filtrirajte pomoću Svi / Scenariji / Antiscenariji / Nescenariji / Nemogućnosti.
7. Promijenite temu gumbom ☀ / ☾.
8. Izbornici i kartice: strelice, Home/End, Enter ili razmaknica za aktiviranje, Esc za zatvaranje.

## Privatnost i mreža

- Stranica ima CSP politiku (`default-src 'none'`, skripta dopuštena samo putem `sha256` hasha, bez `'unsafe-inline'` za skripte; ugrađeni stilovi, slike `data:`), bez veza s drugim poslužiteljima.
- Aplikacija ne koristi `localStorage`, `sessionStorage` ni IndexedDB i ne šalje mrežne zahtjeve (bez `fetch`, CDN-a ili vanjskih skripti); odabir jezika i teme ne pamti se između posjeta.
- Sadrži samo poveznice, otvorene klikom, na futuretimeline.net i Buy Me a Coffee.

## Upozorenje

Fikcija / spekulacija: karte budućnosti su ekstrapolacije i spekulacije, a ne potvrđena predviđanja. Predviđanja za nadolazeća desetljeća ekstrapoliraju sadašnje trendove; ona za tisućljeća i daleka razdoblja spekulativna su, a odjeljci o prirodi svemira i životu izvan Zemlje predstavljaju suprotstavljene okvire objašnjenja (granična fizika, filozofija, teologija, fikcija; „Tamna šuma” potječe iz znanstvenofantastičnog romana). Ista se izjava nalazi u podnožju aplikacije. Obrazovni/informativni sadržaj; ne zamjenjuje referentne znanstvene izvore.

## Lokalna upotreba / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; internet nije potreban. Slike `og-image*.png` u repozitoriju služe samo za pretpreglede pri dijeljenju.

## Licenca

MIT — pogledajte datoteku `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Sve vanjske biblioteke uključene u datoteku zadržavaju vlastite licence.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Horizons. Beyond Limits je karta vremena u jednoj HTML datoteci, od Velikog praska do kraja svemira: 91 događaj, 8 područja, 12 era, alternativne grane, 2D/3D spirala vremena te odjeljci o prirodi svemira, paradoksima i životu izvan Zemlje. 8 jezika sučelja. Ne pohranjuje ništa i ne šalje mrežne zahtjeve; samo povezuje na futuretimeline.net (deklarirani uzor) i Buy Me a Coffee.

## Revizija

Revizija: 10. listopada 2026. — tvrdnja „bez mreže / bez pohrane” provjerena (0 `fetch`/XHR/WebSocket, 0 `localStorage`; jedini URL-ovi su poveznice `<a>` i OG meta). Ispravljen je kontrast boja, osobito u svijetloj temi (akcenti era, sekundarni tekst), provjeren alatom axe u obje teme, na računalu i mobitelu. Licenca ostaje nedeklarirana.

## Povijest / Dnevnik promjena

### 1.3.6 — 23. listopada 2026.

- Revizija fff-kita 1.2.0: upozorenje o paritetu i18n je lažno pozitivno (ključevi se dopunjuju tijekom izvođenja); dokumentirano kao opravdana iznimka u `fff.config.json`. Bez funkcionalne promjene.

### 1.3.4 — 22. listopada 2026.

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta. Ciljevi dodira/tekst ispravljeni u aplikaciji.

### 1.3.3 — 22. listopada 2026.

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.3.2 — 22. listopada 2026.
- Mobilni uređaji: tekst je najmanje 12 px, a gumbi i polja imaju veće ciljeve dodira na uskim zaslonima.

- **19. listopada 2026. (v1.2.0)** — novo: na kartici „Prvi ljudi na Mjesecu” (Apollo 11) poveznica „↗ TerRa” otvara 2D kartu Zemlje na dan 20. srpnja 1969., 20:17:40 UTC (7 jezika).

- **14. listopada 2026. (v1.1.0)** — novo: izvoz u CSV, QR kod na karticama, lokalno pretraživanje otporno na tipfelere, prozor „Transparentnost” (fff-kit: core, label, bundle, qr, search); `tests/fff-r8.test.mjs`. CSP: hash skripte ponovno izračunat.

- 1.0.0 — 12. listopada 2026.: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji
- **11. listopada 2026.** (runda 7) — gumbi za kopiranje imaju cilj dodira od najmanje 28×28 px (prije 18×14, 104 cilja ispod 24 px pri 360 px); „Pokaži mi nasumičnu budućnost” (i skokovi s poveznica) jače i dulje (3,6 s) ističu odabranu karticu i premještaju fokus na nju; legenda spirale ima najmanju visinu od 28 px; 0 pogrešaka, axe 0 povreda pri 1280×800 i 360×740.
- **11. listopada 2026.** — izvoz karte u Markdown (filtriran po području, na trenutnom jeziku), stilovi za ispis, prečac `/` za pretraživanje, CSP s hashom za skriptu (bez `'unsafe-inline'` u `script-src`); testirano uz aktivan CSP (0 pogrešaka, axe-core 0 povreda pri 1280×800 i 360×740).
- **11. listopada 2026.** — oznake datuma („prije 4,5 milijardi godina”, „1 milijun godina” itd.) sada su lokalizirane na svih 7 jezika (prije su se pojavljivale na rumunjskom i u engleskom sučelju); izbornik ☰ zatvara se nakon odabira jezika/teme, na Enter u pretraživanju, na klik izvan njega ili na Esc; obavijesti o postignućima premještene su iznad gumba ♥, ograničene na dvije, zatvaraju se klikom i brže su; tekst „statusa” scenarija više ne prelazi preko zaslona od 360 px.
- Pristupačnost i sigurnost: sadržaj je omotan u jedan `main` orijentir (jedan banner), podnožje i pomoćne ploče nalaze se u orijentirima; dodan je CSP meta. axe-core: 0 povreda pri 1280×800 i 360×740. Aplikacija nema broj verzije.

Novo u 1.1.0: izvoz vremenske crte u CSV (isti filtri kao izvoz u Markdown), QR kod na svakoj kartici koji vodi na njezinu trajnu poveznicu, lokalno pretraživanje „bliskih podudaranja” otporno na tipfelere, prikazano samo kad točno pretraživanje ništa ne nađe (leksičko, ne semantičko), te dijalog „Transparentnost”. Strojno prevedeni nizovi na FR/IT/ES/PT/DE nisu provjereni od izvornih govornika.
