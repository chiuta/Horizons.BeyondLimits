# Horizons. Beyond Limits

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.1 (poprzednia: v2.2.9) · **Ostatnia aktualizacja:** 22 listopada 2026

**Stan:** stabilna (źródła są dodawane stopniowo) · **Offline:** pełne (sieć nie jest potrzebna)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa czasu od Wielkiego Wybuchu do końca Wszechświata: 91 wydarzeń, 8 dziedzin, 12 er.

**Na żywo:** https://chiuta.github.io/Horizons.BeyondLimits/

![Zrzut ekranu](screenshot.en.png)

## Czym to jest

Horizons. Beyond Limits to aplikacja HTML w jednym pliku, która łączy to, co o przeszłości wiadomo z rozsądną pewnością, z prognozami dotyczącymi przyszłości, każda z własnym poziomem pewności. Poza główną mapą oferuje alternatywne gałęzie, spiralę czasu 2D/3D oraz sekcje o naturze Wszechświata, paradoksach i życiu poza Ziemią, przedstawione jako konkurujące scenariusze, a nie jako odpowiedzi. Aplikacja wskazuje futuretimeline.net, podobny projekt w języku angielskim, jako deklarowany wzór; treść tutaj jest oryginalna.

## Funkcje

- **Przełączalna skala i źródła (v2.1.0):** porównawcza oś czasu oferuje teraz skalę **logarytmiczną ⇄ liniową** dla osi „lat temu” i „lat od teraz” (liniowa pokazuje, jak niemal cała historia ludzkości jest ściśnięta obok „teraz”; przybliż, aby ją zobaczyć; oś „sekundy od Wielkiego Wybuchu” pozostaje logarytmiczna, ponieważ liniowa obejmowałaby 50 rzędów wielkości). Karty wydarzeń i szczegóły osi czasu pokazują **źródła bibliograficzne**, tylko tam, gdzie zostały sprawdzone: **10 z 26 wydarzeń z przeszłości** je ma (v2.2.0 podnosi to do **25 z 26**: Guth 1981, Cyburt et al. 2016, Barkana & Loeb 2001, Rubin & Ford 1970 / Riess et al. 1998, Bromm & Larson 2004, Robertson et al. 2023, Burbidge et al. 1957, Gomes et al. 2005, Dodd et al. 2017, Zaremba-Niedzwiedzka et al. 2017, Mallick et al. 2016, Zeder 2011, Woods 2010, Allen 2009, Waters et al. 2016 + IUGS 2024; tylko „Rewolucja naukowa” nadal nie ma zweryfikowanego źródła); pierwotne 10 (Planck 2018 dla Wielkiego Wybuchu i CMB, Bouvier & Wadhwa 2010 dla Układu Słonecznego, Canup & Asphaug 2001 dla zderzenia, które utworzyło Księżyc, Lyons et al. 2014 dla Wielkiego Utlenienia, tabela ICS dla kambru, Renne et al. 2013 dla wymierania na końcu kredy, Hublin et al. 2017 dla Homo sapiens, NASA Apollo 11, CERN dla Sieci). Pozostałe 16 wydarzeń z przeszłości wyświetla „Źródło jeszcze nie dodane (do weryfikacji)”; wydarzenia przyszłe to prognozy/scenariusze i nie mają wiersza ze źródłem. Cytowania są zwykłym tekstem (bez linków, nic nie jest pobierane).
- **Porównawcza oś czasu (v2.0.0):** trzy skale czasu (kosmiczna, geologiczna i życia, ludzka) na jednej osi logarytmicznej z ciągłym powiększaniem, przesuwaniem przeciąganiem/klawiaturą i trzema osiami: przeszłość (lat temu), od Wielkiego Wybuchu (sekundy) i przyszłość (lat od teraz). Pozycje są obliczane z danych wydarzeń mapy (w przybliżeniu); eksport do SVG. Zdefiniowane przez użytkownika kolekcje wydarzeń nie są częścią tej wersji.
- Mapa czasu: 91 wydarzeń, 8 dziedzin, 12 er; wybór ery i karty ze szczegółami.
- Przycisk „🎲 Pokaż mi losową przyszłość” (losowa przyszłość).
- „Alternatywne gałęzie”: alternatywne trajektorie, niektóre ponownie połączone z główną mapą.
- „Spirala czasu”: spirala czasu w widoku 2D lub 3D (przeciąganie, powiększanie, dotknięcie węzła), z „Resetuj widok”.
- „Natura i cel Wszechświata”: scenariusze, antyscenariusze, nie-scenariusze i niemożliwości, z filtrami.
- „Paradoksy”, „Życie poza Ziemią i zaawansowane cywilizacje”, „Szlaki tematyczne” i „Słownik”.
- **Eksport do Markdown:** przycisk „⬇ Eksportuj mapę (.md)” (przetłumaczony na 8 języków) pobiera wszystkie 91 wydarzeń, według er, w bieżącym języku i z uwzględnieniem aktywnego filtra dziedziny, z ostrzeżeniem o spekulatywności na końcu; plik jest generowany lokalnie w przeglądarce. Treść wydarzeń istnieje tylko po rumuńsku i angielsku; w pozostałych językach plik zachowuje tekst rumuński, tak jak mapa.
- **Drukowanie:** arkusze stylów do druku (białe tło, czarny tekst, bez paska nawigacji, kontrolek i gwiazd; karty nie są dzielone między strony). Drukowana jest wybrana era oraz sekcje scenariuszy, paradoksów i słownika; dla całej mapy użyj eksportu do Markdown.
- Skrót: `/` przenosi fokus do pola wyszukiwania.
- Wyszukiwanie, jasny/ciemny motyw (przycisk ☀) i interfejs w 8 językach: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.
- Nawigacja klawiaturą w menu języków i w zakładkach (strzałki, Home, End, Enter, Spacja, Esc).

## Nowe funkcje (1.1.0)

- **Eksport do CSV** (przycisk „⬇ Eksportuj mapę (.csv)”, obok eksportu do Markdown): te same wydarzenia, w tej samej kolejności i z tym samym filtrem dziedziny co eksport do Markdown, w bieżącym języku; kolumny: era, dziedzina, data, pewność, tytuł, opis (nagłówek jest przetłumaczony). UTF-8 z BOM (poprawnie otwiera się w Excelu/LibreOffice), separator przecinek, komórki, które zaczynałyby się od `=`, `+`, `-` lub `@`, są poprzedzone apostrofem (ochrona przed formułami). Treść wydarzeń istnieje tylko po rumuńsku i angielsku (jak w Markdown).
- **Kod QR na kartach** (przycisk ▦ obok ⧉ przy wydarzeniach, gałęziach i scenariuszach): kod zawiera publiczny adres (`https://chiuta.github.io/Horizons.BeyondLimits/` lub adres bieżącej strony, jeśli jest serwowana przez HTTPS) oraz stały odnośnik `#card-title`, który aplikacja rozpoznaje przy otwarciu (już istniejący). Adres można również skopiować. Generowany lokalnie; pojawia się tylko z modułem QR.
- **Lokalne wyszukiwanie odporne na literówki** (bez sieci, moduł `search` z fff-kit): jeśli nie ma dokładnego dopasowania (istniejące wyszukiwanie podciągu pozostaje bez zmian), wyświetlane jest do 6 bliskich dopasowań na podstawie słów i pisowni (BM25, formy wyrazów, brakujące/zamienione litery), z wyraźną uwagą, że nie są dokładne. Np. „Big Bangul”, „nucleosynthesys”. To wyszukiwanie leksykalne, **nie** semantyczne rozumienie: nie znajduje synonimów, które nie są podobne w pisowni. Indeks jest budowany przy pierwszej potrzebie (RO lub EN w zależności od bieżącego języka; w FR/IT/ES/PT/DE treść nadal jest rumuńska).
- **Przejrzystość** (po naciśnięciu wersji w stopce): sieć (0 żądań zewnętrznych), pamięć (brak kluczy), plik z SHA-256.
- Drukowanie: nowe przyciski są ukryte w arkuszu stylów do druku.

Nowe teksty są dostępne w 8 językach aplikacji (RO, EN, FR, IT, ES, PT, DE, HU); w FR/IT/ES/PT/DE/HU tłumaczenia są generowane maszynowo, **niesprawdzone przez rodzimych użytkowników języka**.

## Zestaw „fff-kit”

Moduły wklejone do `index.html`: `core`, `label`, `bundle`, `qr`, `search` (~140 kB ponad aplikację). Bez nich aplikacja działa tak samo (przetestowano), ale bez przycisków QR i bez bliskich dopasowań; eksport do CSV pozostaje.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieć zablokowana; 36 sprawdzeń): CSV porównany wiersz po wierszu z istniejącym eksportem do Markdown (tytuły, opisy, kolejność, filtr), niezależny parser CSV, ochrona przed formułami, kod QR odczytany z powrotem, a jego adres otwarty na nowej stronie (karta pojawia się na ekranie), wyszukiwanie z literówkami w EN/DE, bezsensowny ciąg (brak fałszywych wyników), 8 języków, axe-core 0 naruszeń (jasny/ciemny motyw, okno dialogowe, bliskie wyniki), 360 px, bez zestawu.

## Przewodnik użytkownika

1. Wybierz język z menu języków (English, Română itd.).
2. Naciśnij „Odkryj mapę ↓” lub „🎲 Pokaż mi losową przyszłość”, aby zacząć.
3. Wybierz erę z „Skali czasu” i otwórz kartę, aby zobaczyć szczegóły.
4. Używaj linków „→ Oś czasu”, „→ Alternatywne gałęzie”, „→ Spirala 3D”, „→ Natura Wszechświata”, „→ Paradoksy”, „→ Życie poza Ziemią”, „→ Szlaki tematyczne”, „→ Słownik”, aby przechodzić między sekcjami.
5. W spirali przełączaj między 2D a 3D; w 3D przeciągaj i powiększaj, a „Resetuj widok” przywraca widok.
6. W sekcji o Wszechświecie filtruj za pomocą Wszystkie / Scenariusze / Antyscenariusze / Nie-scenariusze / Niemożliwości.
7. Zmień motyw przyciskiem ☀ / ☾.
8. Menu i zakładki: strzałki, Home/End, Enter lub Spacja do aktywacji, Esc do zamknięcia.

## Prywatność i sieć

- Strona ma politykę CSP (`default-src 'none'`, skrypt dozwolony tylko przez skrót `sha256`, bez `'unsafe-inline'` dla skryptów; style wbudowane, obrazy `data:`), bez połączeń z innymi hostami.
- Aplikacja nie używa `localStorage`, `sessionStorage` ani IndexedDB i nie wykonuje żądań sieciowych (bez `fetch`, CDN ani zewnętrznych skryptów); wybór języka i motywu nie jest zapamiętywany między wizytami.
- Zawiera tylko linki, otwierane po kliknięciu, do futuretimeline.net i Buy Me a Coffee.

## Ostrzeżenie

Fikcja / spekulacja: mapy przyszłości to ekstrapolacje i spekulacje, a nie zweryfikowane prognozy. Prognozy na nadchodzące dziesięciolecia ekstrapolują obecne trendy; te dotyczące tysiącleci i odległych er są spekulacyjne, a sekcje o naturze Wszechświata i życiu poza Ziemią przedstawiają konkurujące ramy wyjaśniające (fizyka graniczna, filozofia, teologia, fikcja; „Ciemny las” pochodzi z powieści science fiction). To samo oświadczenie pojawia się w stopce aplikacji. Treść edukacyjna/informacyjna; nie zastępuje referencyjnych źródeł naukowych.

## Użycie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; internet nie jest potrzebny. Obrazy `og-image*.png` w repozytorium służą tylko do podglądów udostępniania.

## Licencja

MIT — zobacz plik `LICENSE`. © 2026 Alexandru-Ionuț Chiuță (Alexio). Wszelkie biblioteki stron trzecich zawarte w pliku zachowują własne licencje.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Horizons. Beyond Limits to mapa czasu w jednym pliku HTML od Wielkiego Wybuchu do końca wszechświata: 91 wydarzeń, 8 dziedzin, 12 er, alternatywne gałęzie, spirala czasu 2D/3D oraz sekcje o naturze wszechświata, paradoksach i życiu poza Ziemią. 8 języków interfejsu. Niczego nie przechowuje i nie wykonuje żądań sieciowych; zawiera tylko linki do futuretimeline.net (deklarowany wzór) i Buy Me a Coffee.

## Audyt

Audyt: 10.10.2026 — twierdzenie „bez sieci / bez przechowywania” zweryfikowane (0 `fetch`/XHR/WebSocket, 0 `localStorage`; jedyne adresy URL to linki `<a>` i meta OG). Poprawiono kontrast kolorów, zwłaszcza w jasnym motywie (akcenty er, tekst dodatkowy), sprawdzono za pomocą axe w obu motywach, na komputerze i urządzeniach mobilnych. Licencja pozostaje niedeklarowana.

## Historia / Dziennik zmian

### 1.3.6 — 23.10.2026

- Audyt fff-kit 1.2.0: ostrzeżenie o parytecie i18n jest fałszywie pozytywne (klucze są uzupełniane w czasie działania); udokumentowano jako uzasadniony wyjątek w `fff.config.json`. Bez zmian funkcjonalnych.

### 1.3.4 — 22.10.2026

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.3.3 — 22.10.2026

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.2 — 22.10.2026
- Mobilnie: tekst ma co najmniej 12 px, a przyciski i pola mają większe cele dotykowe na wąskich ekranach.

- **19 października 2026 (v1.2.0)** — nowość: na karcie „Pierwsi ludzie na Księżycu” (Apollo 11) link „↗ TerRa” otwiera mapę 2D Ziemi z 20 lipca 1969, 20:17:40 UTC (7 języków).

- **14 października 2026 (v1.1.0)** — nowość: eksport do CSV, kod QR na kartach, lokalne wyszukiwanie odporne na literówki, okno „Przejrzystość” (fff-kit: core, label, bundle, qr, search); `tests/fff-r8.test.mjs`. CSP: skrót skryptu przeliczony ponownie.

- 1.0.0 — 12.10.2026: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- **11 października 2026** (runda 7) — przyciski kopiowania mają cel dotykowy co najmniej 28×28 px (wcześniej 18×14, 104 cele poniżej 24 px przy 360 px); „Pokaż mi losową przyszłość” (i skoki z linków) mocniej i dłużej (3,6 s) wyróżniają wybraną kartę i przenoszą na nią fokus; legenda spirali ma minimalną wysokość 28 px; 0 błędów, axe 0 naruszeń przy 1280×800 i 360×740.
- **11 października 2026** — eksport mapy do Markdown (filtrowany według dziedziny, w bieżącym języku), arkusze stylów do druku, skrót `/` do wyszukiwania, CSP ze skrótem dla skryptu (bez `'unsafe-inline'` w `script-src`); przetestowano z aktywnym CSP (0 błędów, axe-core 0 naruszeń przy 1280×800 i 360×740).
- **11 października 2026** — etykiety dat („4,5 miliarda lat temu”, „1 milion lat” itd.) są teraz zlokalizowane we wszystkich 7 językach (wcześniej pojawiały się po rumuńsku i w interfejsie angielskim); menu ☰ zamyka się po wyborze języka/motywu, po Enter w wyszukiwaniu, po kliknięciu poza nim lub po Esc; powiadomienia o osiągnięciach zostały przeniesione nad przycisk ♥, ograniczone do dwóch, zamykają się po kliknięciu i są szybsze; tekst „statusu” scenariuszy nie wychodzi już poza ekran 360 px.
- Dostępność i bezpieczeństwo: treść jest opakowana w jeden punkt orientacyjny `main` (jeden banner), stopka i panele pomocnicze są w punktach orientacyjnych; dodano meta CSP. axe-core: 0 naruszeń przy 1280×800 i 360×740. Aplikacja nie ma numeru wersji.

Nowość w 1.1.0: eksport osi czasu do CSV (te same filtry co eksport do Markdown), kod QR na każdej karcie wskazujący jej stały odnośnik, lokalne wyszukiwanie „bliskich dopasowań” odporne na literówki, pokazywane tylko wtedy, gdy dokładne wyszukiwanie nic nie znajdzie (leksykalne, nie semantyczne), oraz okno „Przejrzystość”. Maszynowo przetłumaczone ciągi w FR/IT/ES/PT/DE nie zostały sprawdzone przez rodzimych użytkowników języka.
