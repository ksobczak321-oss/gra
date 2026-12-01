# Przywrócony Samouczek (25 lekcji) — DEV i PRE-PROD 0.15.4.1; PRE-PROD QUALITY HOLD

**Opublikowane; pełny odbiór PRE-PROD nieudany.** CODE `3c7011d278019bb6c04a06469057dfdbedce7a7a`, publikacja `62d5d0bc239e7c5c92e7c85f0ee2c0367a170c98`. Własny CI 46687316886: SUCCESS (42 min 52 s), 2016 Node / 173 Python / 84 programy Chromium. Pages 46687316849: SUCCESS (58 s); 469 plików PRE-PROD identycznych z committed package. Standardowy GCP 46696457419, próba 1: FAILURE (7 min 29 s); admin1 nie osiągnął gotowości przed wymaganym limitem 30 s, admin3 NOT_RUN. QUALITY HOLD; nie utworzono udanych artefaktów frontend/receipt ani zaakceptowanego nowego tagu PRE-PROD. Historyczny odbiór cache24 zachowuje odrębne dowody. Audyt przed/po: wszystkie trzy profile zachowały identyczne bajty, początki i generacje wysp oraz zegar admin3. 528 kart / 208 przypadków; wszystkie ręczne wyniki NOT RUN, wcześniejsze próby i dowody zachowano. Bez resetu, zapisów świata lub zegara, zmian haseł, PROD lub DNS.

Oddzielna odczytowa diagnostyka rzeczywistego hostingu ukończyła start admin1 po **3 min 19 s**. Następne 10 s pozostało responsywne; aktualny kurs ma enabled=true, blocking=false. Zapis wyspy pozostał identyczny, bez zmiany zegara lub obejścia TLS. Pomoc pominięto przez istniejący modal (zero kliknięć), więc nie deklarujemy pełnego przejścia panelu. Ten wynik funkcjonalny nie zalicza oryginalnego limitu 30 s, który nadal ma **FAIL**.

## Zakres

- Przywrócone opcje Pomoc→„Wznów samouczek” i „Samouczek od początku” oraz wejście z Zasad wyspy.
- Zachowane25 praktycznych lekcji, kursory przeglądu, ukończenia, odebrane skrzynie i rozwój wyspy. „Od początku” przegląda instrukcje, nie resetuje gry lub nagród.
- Jawne wznowienie wraca do zapisanego przeglądu albo aktualnej praktycznej lekcji. Stare reviewActive nie otwiera panelu przy logowaniu.
- Dostępność samouczka jest oddzielona od zachowanej historycznej polityki blokowania kursu. Zwykła gra, misje i Doradca pozostają dostępne.
- Poprawka przeglądu filtruje opcjonalne puste elementy przed replaceChildren, aby nie wyświetlać „null”.
- Angielski opis Młyna w bieżących zasadach podaje poprawne4 zboża→1 mąka i lokalną dostawę; historyczne zasady31 pozostają bez zmian.

## Walidacja i źródła

Pełny lokalny frontend Node ma1831/1831 PASS w192.673153325s, a15 kierunkowych testów polityki i historycznych zaproszeń ma osobny PASS. Rzeczywista domyślna przeglądarka, bez fikstury włączającej kurs, przeszła4 konteksty w19.638399592s: szerokości1440/390 oraz PL/EN. Pierwsza próba ujawniła rzeczywisty tekst „null”; druga nieaktualne oczekiwanie usunięcia DOM zamkniętego dialogu. Ich surowe FAIL i źródłowy zakres pozostają w [dowodach](RESTORE-PRACTICAL-TUTORIAL-20261201.json); późniejszy PASS ich nie przepisuje. Wyniki lokalne nie zastępują własnego CI nowego SHA, publikacji ani ręcznego testu.

## Ewidencja i granice

Dodano HL-CHG-1199 i HL-TC-0208:528kart oraz208ręcznych przypadków, wszystkie NOT RUN. Stare527 obiektów kart i207 definicji/wyników pozostają identyczne. Historyczne HL-CHG-1177 opisuje czasowe ukrycie; ta nowa dyspozycja przywraca dostęp. Nie resetujemy kont, wysp, zegara, haseł ani nagród; PROD i DNS pozostają poza zakresem.

Wymagany odbiór: aktualne kanoniczne źródła i eksporty, własny pełny CI/Pages, nowy standardowy PRE-PROD oraz niezależne oryginalne artefakty, publiczne bajty, natywne uruchomienie i porównanie trzech kont. Wynik ręczny HL-TC-0208 pozostaje NOT RUN do osobnego wykonania przez człowieka.

Pierwsza publikacja `f38a5d55d39b36825aa2dac0481ef0fa4916659d`: CI46674446131/próba1 FAILURE po przejściu2016 Node i173 Python. Archiwalny test learning-flow-v26:179 nadal wymagał automatycznego otwarcia przeglądu po odświeżeniu; nowy opcjonalny kurs zachowuje kursor, ale otwiera się na jawne żądanie z Pomocy. Pages46674445994 SUCCESS i468 plików oraz oba XLSX zweryfikowane osobno. PRE-PROD tej publikacji nie uruchomiono; błąd testu i własny ponowny odbiór pozostają odrębne.
