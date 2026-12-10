// Garage door card strings: de. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Öffnen",
    "close": "Schließen",
    "confirm": "Zum Bestätigen tippen",
    "changed": "Geändert {time}",
    "open_for": "Seit {duration} offen",
    "partly_open": "Teilweise offen",
    "camera": "Kamera anzeigen",
    "door_view": "Tor anzeigen",
    "customize": "Anpassen",
    "details": "Details",
    "remotes_disabled": "Fernbedienungen deaktiviert",
    "fault": "Fehler {codes}",
    "battery": "Notstrombatterie",
    "command_failed": "{name} hat den Befehl nicht angenommen.",
    "check": "Jetzt prüfen",
    "checked": "Gerade geprüft",
    "check_failed": "{name} konnte nicht geprüft werden: {error}",
    "activity": "Letzte Aktivität",
    "no_activity": "Keine Änderungen in den letzten 7 Tagen",
    "by": "von {name}",
    "light": "Licht",
    "stop": "Stopp",
    "obstructed": "Hindernis",
    "motion": "Bewegung",
    "vehicle": "Fahrzeug geparkt",
    "vehicle_arriving": "Fahrzeug kommt an",
    "vehicle_leaving": "Fahrzeug fährt weg",
    "percent_open": "{percent} offen"
  },
  "camera": {
    "live": "Livebild",
    "stop_live": "Standbild",
    "expand": "Kamera öffnen",
    "unavailable": "Kamera nicht verfügbar",
    "updated": "Aktualisiert {time}",
    "loading": "Bild wird geladen…",
    "live_failed": "Livevideo fehlgeschlagen. Es werden Momentaufnahmen angezeigt.",
    "talk": "Zum Sprechen halten",
    "talk_failed": "Sprechen über die Kamera fehlgeschlagen.",
    "microphone_blocked": "Erlaube dieser Seite das Mikrofon, um zu sprechen.",
    "microphone_unavailable": "Sprechen geht nur, wenn Home Assistant über HTTPS geöffnet ist."
  },
  "card": {
    "name": "Garagentor",
    "description": "Ein Garagentor mit Steuerung, Status und Kamera.",
    "entity": "Garagentor",
    "compact": "Kompaktes Layout",
    "choose": "Ein Garagentor auswählen.",
    "not_found": "Garagentor nicht gefunden: {entity}",
    "error": "Das Garagentor konnte nicht geladen werden."
  },
  "customize": {
    "preview": "Vorschau",
    "preview_closed": "Geschlossen",
    "preview_open": "Offen",
    "preview_light": "Licht",
    "size": "Größe",
    "style": "Stil",
    "color": "Farbe",
    "painted": "Lackiert",
    "wood": "Holzoptik",
    "custom_color": "Eigene Farbe",
    "windows": "Fenster",
    "glass": "Glas",
    "hardware": "Dekorative Griffe und Scharniere",
    "trim": "Rahmenfarbe",
    "reset": "Zurücksetzen"
  },
  "settings": {
    "confirm": "Vor dem Öffnen oder Schließen bestätigen",
    "confirm_help": "Tore bewegen sich erst nach einem zweiten Tippen und werden so nie versehentlich bedient.",
    "open_warning": "Offen gelassene Tore hervorheben",
    "off": "Aus"
  },
  "width": {
    "single": "Einzeltor",
    "double": "Doppeltor"
  },
  "style": {
    "traditional": "Kassette",
    "long_panel": "Langkassette",
    "shaker": "Shaker-Stil",
    "carriage": "Flügeltor-Optik",
    "farmhouse": "Landhaus",
    "modern": "Glatt",
    "plank": "Planken",
    "glass": "Vollverglast"
  },
  "windows": {
    "none": "Keine",
    "plain": "Schlicht",
    "grid": "Sprossen",
    "arched": "Rundbogen",
    "side": "Seitlich"
  },
  "glass": {
    "tinted": "Getönt",
    "clear": "Klar",
    "frosted": "Satiniert"
  },
  "color": {
    "white": "Weiß",
    "almond": "Mandel",
    "sandstone": "Sandstein",
    "clay": "Lehm",
    "gray": "Grau",
    "charcoal": "Anthrazit",
    "black": "Schwarz",
    "brown": "Braun",
    "bronze": "Bronze",
    "green": "Tannengrün",
    "navy": "Marineblau",
    "red": "Ochsenblutrot",
    "aluminum": "Aluminium",
    "light_oak": "Eiche hell",
    "cedar": "Zeder",
    "walnut": "Nussbaum",
    "mahogany": "Mahagoni",
    "espresso": "Espresso",
    "driftwood": "Treibholz"
  },
  "editor": {
    "name": "Name",
    "camera": "Kamera",
    "camera_help": "Leer: eine Kamera am Gerät des Tors oder die einzige Kamera in seinem Bereich.",
    "light_help": "Leer: das Licht des Antriebs.",
    "talk": "Über die Kamera sprechen",
    "talk_help": "Die Live-Ansicht erhält eine Taste zum Sprechen. Dafür muss die Live-Ansicht der Kamera (WebRTC) Ton annehmen und Home Assistant über HTTPS geöffnet sein.",
    "open_warning_help": "Minuten, bis ein offenes Tor einen bernsteinfarbenen Rahmen erhält (0 schaltet es aus).",
    "demo": "Demo (ein simuliertes Tor)"
  }
};

export default strings;
