# Tymczasowe serce dla admin2

Na zlecenie użytkownika przygotowano duże czerwone serce i dokładny napis „kocham Cię Kasiu”, wyłącznie dla uwierzytelnionego UID `dev-admin2` na PRE-PROD `harborlight-dev`. Inne konta, lokalny/publiczny podgląd i PROD nie otrzymują komunikatu. Nie zmieniono zasad, kont, haseł, zapisów świata ani zegara.

Nakładka pojawia się po gotowości gry, ustępuje istniejącym oknom i pozostawia dostęp do interfejsu. Jej część graficzna przepuszcza kliknięcia do mapy; przycisk Zamknij jest aktywny. Można ją zamknąć przyciskiem lub Escape; zamyka się również po pięciu minutach od pierwszego pokazania. Techniczny termin wygaśnięcia: `2026-12-16T16:44:02Z`, według rzeczywistego zegara UTC. Przed tym terminem ponowne wejście może pokazać komunikat ponownie; nie zapisuje się flagi w przeglądarce ani w świecie.

Poprawione źródło aplikacji zamrożono w `bfd74dfdd2f19a931a427f3d720221e3763b785a`. Wersja i namespace cache pozostają 0.15.4.1 / frontend-v32-25. Pierwszy kandydat PUB `89a519db6ece7a768c93fb512455535a2a571128` miał [CI 49595809647](https://github.com/ksobczak321-oss/gra/actions/runs/49595809647) FAILURE: tytuł serca przechwytywał normalne kliknięcie Magazynu w pełnym teście samouczka. Nie uruchomiono dla niego GCP. Jego Pages zakończyło się SUCCESS; nie oznacza to publikacji PRE-PROD.

Po poprawce rzeczywista regresja kliknięć pod SVG i tytułem ma RED dla pierwszego źródła i GREEN dla nowego. Lokalnie: 5 testów Node, 11 odizolowanych przypadków UI Chromium oraz dokładnie wcześniejszy nieudany pakietowy test samouczka v22 na desktopie i360px PASS. Wcześniejsze sześć kontroli Pages/origin pozostaje osobnym wynikiem. Poprawiony kandydat wymaga własnego pełnego CI i standardowej publikacji.

Standardowo odświeżono master i sześć kart redakcyjnych oraz proweniencję katalogów i instrukcji minigier. Świeże walidacje i audyt zachowania PASS: 413 zaakceptowanych wierszy, 100 archiwalnych kart, 48 komentarzy i4982 wyniki formuł zachowano. Master: 8617437 bajtów, SHA-256 `f1bffcd8552cf927233d1a0ac6f12459244167dc500e35f5c41113f94dbc18fd`. Model i wszystkie7181 wierszy gospodarki pozostają identyczne. Wykorzystano dotychczasowe kanoniczne symulacje24/24/72h po potwierdzeniu identycznych43 źródeł modelu i eksportera; nie jest to nowe wykonanie tych symulacji.

Nowy CI i standardowa publikacja PRE-PROD są PENDING. Istniejący QUALITY HOLD wydania cache25 oraz jego nieudany standardowy test uruchomienia pozostają oddzielnymi, zachowanymi faktami. Nie zmieniono limitów wydajności i nie zapisuje się przeliczonych światów dla poprawienia wyników QA. PROD/DNS bez działań.

[Metadane i wyniki](ADMIN2-TEMPORARY-HEART.json).
