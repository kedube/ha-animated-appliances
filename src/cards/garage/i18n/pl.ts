// Garage door card strings: pl. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Otwórz",
    "close": "Zamknij",
    "confirm": "Dotknij, aby potwierdzić",
    "changed": "Zmieniono {time}",
    "open_for": "Otwarta od {duration}",
    "partly_open": "Częściowo otwarta",
    "camera": "Pokaż kamerę",
    "door_view": "Pokaż bramę",
    "customize": "Dostosuj",
    "details": "Szczegóły",
    "remotes_disabled": "Piloty wyłączone",
    "fault": "Usterka {codes}",
    "battery": "Akumulator awaryjny",
    "command_failed": "{name}: polecenie nie zostało przyjęte.",
    "check": "Sprawdź teraz",
    "checked": "Sprawdzono przed chwilą",
    "check_failed": "{name}: nie udało się sprawdzić stanu: {error}",
    "activity": "Ostatnia aktywność",
    "no_activity": "Brak zmian w ciągu ostatnich 7 dni",
    "by": "przez {name}",
    "light": "Światło",
    "stop": "Zatrzymaj",
    "obstructed": "Przeszkoda",
    "motion": "Ruch",
    "vehicle": "Pojazd zaparkowany",
    "vehicle_arriving": "Pojazd nadjeżdża",
    "vehicle_leaving": "Pojazd odjeżdża",
    "percent_open": "Otwarta w {percent}"
  },
  "camera": {
    "live": "Na żywo",
    "stop_live": "Zdjęcie",
    "expand": "Otwórz kamerę",
    "unavailable": "Kamera niedostępna",
    "updated": "Zaktualizowano {time}",
    "loading": "Wczytywanie obrazu…",
    "live_failed": "Transmisja na żywo nie powiodła się. Wyświetlane są zdjęcia.",
    "talk": "Przytrzymaj, aby mówić",
    "talk_failed": "Nie udało się mówić przez kamerę.",
    "microphone_blocked": "Zezwól tej witrynie na użycie mikrofonu, aby mówić.",
    "microphone_unavailable": "Mówienie wymaga otwarcia Home Assistant przez HTTPS."
  },
  "card": {
    "name": "Brama garażowa",
    "description": "Brama garażowa ze sterowaniem, stanem i kamerą.",
    "entity": "Brama garażowa",
    "compact": "Układ kompaktowy",
    "choose": "Wybierz bramę garażową.",
    "not_found": "Nie znaleziono bramy garażowej: {entity}",
    "error": "Nie udało się wczytać bramy garażowej."
  },
  "customize": {
    "preview": "Podgląd",
    "preview_closed": "Zamknięta",
    "preview_open": "Otwarta",
    "preview_light": "Światło",
    "size": "Rozmiar",
    "style": "Styl",
    "color": "Kolor",
    "painted": "Malowane",
    "wood": "Drewnopodobne",
    "custom_color": "Własny kolor",
    "windows": "Okna",
    "glass": "Szkło",
    "hardware": "Ozdobne uchwyty i zawiasy",
    "trim": "Kolor obramowania",
    "reset": "Resetuj"
  },
  "settings": {
    "confirm": "Potwierdzaj otwieranie i zamykanie",
    "confirm_help": "Bramy ruszają dopiero po drugim dotknięciu, więc nigdy nie uruchomisz ich przypadkiem.",
    "open_warning": "Wyróżniaj bramy pozostawione otwarte",
    "off": "Wyłączone"
  },
  "width": {
    "single": "Pojedyncza",
    "double": "Podwójna"
  },
  "style": {
    "traditional": "Kasetony",
    "long_panel": "Długie kasetony",
    "shaker": "Styl Shaker",
    "carriage": "Powozownia",
    "farmhouse": "Styl rustykalny",
    "modern": "Gładka",
    "plank": "Deski",
    "glass": "Pełne przeszklenie"
  },
  "windows": {
    "none": "Brak",
    "plain": "Proste",
    "grid": "Szprosy",
    "arched": "Łukowe",
    "side": "Boczne"
  },
  "glass": {
    "tinted": "Przyciemniane",
    "clear": "Przezroczyste",
    "frosted": "Matowe"
  },
  "color": {
    "white": "Biały",
    "almond": "Migdałowy",
    "sandstone": "Piaskowiec",
    "clay": "Glina",
    "gray": "Szary",
    "charcoal": "Antracyt",
    "black": "Czarny",
    "brown": "Brązowy",
    "bronze": "Brąz antyczny",
    "green": "Butelkowa zieleń",
    "navy": "Granatowy",
    "red": "Bordowy",
    "aluminum": "Aluminium",
    "light_oak": "Jasny dąb",
    "cedar": "Cedr",
    "walnut": "Orzech",
    "mahogany": "Mahoń",
    "espresso": "Espresso",
    "driftwood": "Drewno dryfujące"
  },
  "editor": {
    "name": "Nazwa",
    "camera": "Kamera",
    "camera_help": "Puste: kamera na urządzeniu bramy albo jedyna kamera w jej obszarze.",
    "light_help": "Puste: własne światło napędu.",
    "talk": "Mów przez kamerę",
    "talk_help": "Podgląd na żywo dostaje przycisk „Przytrzymaj, aby mówić”. Wymaga kamery, której podgląd na żywo (WebRTC) przyjmuje dźwięk, oraz Home Assistant otwartego przez HTTPS.",
    "open_warning_help": "Minuty, po których otwarta brama otrzymuje bursztynową ramkę (0 wyłącza).",
    "demo": "Demo (symulowana brama)"
  }
};

export default strings;
