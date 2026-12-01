# Przywrócenie opcjonalnego Samouczka — 1 grudnia2026

**Lokalna implementacja0.15.4.1/frontend-v32-25. Kanoniczne artefakty zweryfikowane dla źródła`3c7011d278019bb6c04a06469057dfdbedce7a7a`; własne CI, Pages, tagi i nowe wdrożenie PRE-PROD PENDING.** Użytkownik polecił „przywróc samouczka” i jawnie zatwierdził DEV oraz PRE-PROD. Bieżący odebrany cache24 zachowuje własne historyczne dowody; nie jest odbiorem nowej zmiany.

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
