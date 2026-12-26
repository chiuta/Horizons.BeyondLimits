# Jurnal de modificări — Horizons. Beyond Limits

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.3 — 2026-11-03

- Nou (Etapa 6, suita cer–timp): **locația, ora și fusul orar comune** cu Eclipsa-2027, Bolta, Horizons, Universul Observabil 3D, ORARIUM, CLEPSIDRA și Orar (modul `fff-place`): butonul „📍 Locație” (formular, 38 de orașe, geolocalizare doar la cerere și cu acord explicit, plic `place/fff` prin fișier/clipboard/QR/link), panoul **„Astea se întâmplă deasupra ta mâine”** (Soare, Lună, planete, eclipse; calcul local, fără rețea) și **alertă la eclipsă**. Pe aceeași origine locația se propagă singură; între adrese diferite, printr-un link/plic (o apăsare). Vezi docs/SUITA-CER-TIMP.md în hub.

## 2.2.2 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.2 — 2026-10-31

- Compararea cronologică: nodurile SVG de la tastatură au zonă de atingere de 72×36 unități (≥24px pe telefon), fără schimbare vizuală.

## 2.2.1 — 2026-10-31

Doar interfață (accesibilitate pe telefon, 360×740): casetele de bifare mai mici de 24 px → 24 px (WCAG 2.5.8). Fără alte schimbări de comportament.

## 2.2.0 — 2026-10-27

Anterior: v2.1.0. Recenzie 2 (2026-10-27).

- Nou: **surse bibliografice pentru încă 15 dintre cele 16 evenimente din trecut** rămase fără sursă (acum 25 din 26 au): Guth 1981 (inflația), Cyburt et al. 2016 (nucleosinteza primordială), Barkana & Loeb 2001 (epoca întunecată), Rubin & Ford 1970 și Riess et al. 1998 (materia/energia întunecată), Bromm & Larson 2004 (primele stele), Robertson et al. 2023 (primele galaxii, JWST), Burbidge et al. 1957 (elementele grele), Gomes et al. 2005 (bombardamentul greu târziu), Dodd et al. 2017 (primele forme de viață), Zaremba-Niedzwiedzka et al. 2017 (celula eucariotă), Mallick et al. 2016 (ieșirea din Africa), Zeder 2011 (agricultura), Woods (ed.) 2010 (scrisul), Allen 2009 (revoluția industrială), Waters et al. 2016 + declarația IUGS din 20.03.2024 (Antropocenul, respins ca epocă formală). Toate verificate pe web (titlu, autori, revistă/an, DOI) la 2026-10-27; text simplu, fără linkuri, nimic nu se încarcă din rețea.
- Test `scara-surse` actualizat (25 cu sursă, 1 fără).

Nu s-a implementat:
- Sursă pentru „Revoluția științifică”: nu a putut fi verificată (pagina de referință nu a fost accesibilă), deci rămâne „Sursă încă neadăugată (de verificat)”. Cele 65 de evenimente viitoare sunt predicții/scenarii, fără sursă unică.
- Sursele sunt referințe generale pentru eveniment; nu au fost confruntate cu fiecare cifră din descrierile cardurilor.

## 2.1.0 — 2026-10-27

Anterior: v2.0.0. Recenzie 2026-10-27.

- Nou: **scară logaritmică ⇄ liniară** comutabilă în „Cronologie comparativă” pentru axele „ani în urmă” (0 – 13,8 mld.) și „ani de acum” (0 – 10⁶), cu gradații rotunde, zoom, deplasare, export SVG și notă explicativă; pe axa „secunde de la Big Bang” scara rămâne logaritmică (butonul „liniar” e dezactivat, cu explicație). Valorile din hartă nu s-au schimbat.
- Nou: **surse bibliografice** pe cardurile evenimentelor și în detaliul cronologiei, doar pentru cele 10 evenimente din trecut la care sursa a fost verificată pe web la 2026-10-27 (identitatea publicației: titlu, autori, revistă/an sau doi): Planck 2018 VI (Big Bang, radiația fosilă), Bouvier & Wadhwa 2010 (Sistemul Solar), Canup & Asphaug 2001 (Luna), Lyons et al. 2014 (Marea Oxidare), ICS International Chronostratigraphic Chart 2024/12 (Cambrian), Renne et al. 2013 (extincția dinozaurilor), Hublin et al. 2017 (Homo sapiens), NASA Apollo 11, CERN „A short history of the Web”. Celelalte 16 evenimente din trecut afișează „Sursă încă neadăugată (de verificat)”; nu s-a inventat nicio sursă.
- „Stare: stabil”, „Offline: complet” în README (EN/RO).
- Teste noi: `tests/scara-surse.test.mjs` (22 de verificări: scară liniară/logaritmică, poziții proporționale, zoom, dezactivare pe axa Big Bang, viitor liniar, surse, 8 limbi, axe, 0 rețea); `cronologie-comparativa` (43) și `fff-r8` (36) trec.
- Hash-urile CSP recalculate; versiunea aliniată (`app.json`, `fff-info`, `sw.js`, subsol).

Nu s-a implementat:
- Surse pentru restul de 16 evenimente din trecut și pentru cele 65 de viitor: nu au fost verificate; evenimentele viitoare sunt predicții/scenarii, nu fapte cu sursă unică.
- Etichetele noi ale scării: traduse în 8 limbi (fr/it/es/pt/de/hu automate, neverificate nativ); notele lungi doar în română și engleză (celelalte limbi arată engleza). README-urile FR/IT/ES/PT/DE/HU nu au fost actualizate.
