// Garage door card strings: da. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Åbn",
    "close": "Luk",
    "confirm": "Tryk for at bekræfte",
    "changed": "Ændret {time}",
    "open_for": "Åben i {duration}",
    "partly_open": "Delvist åben",
    "camera": "Vis kamera",
    "door_view": "Vis port",
    "customize": "Tilpas",
    "details": "Detaljer",
    "remotes_disabled": "Fjernbetjeninger slået fra",
    "fault": "Fejl {codes}",
    "battery": "Backupbatteri",
    "command_failed": "{name} accepterede ikke kommandoen.",
    "check": "Tjek nu",
    "checked": "Tjekket lige nu",
    "check_failed": "{name} kunne ikke tjekkes: {error}",
    "activity": "Seneste aktivitet",
    "no_activity": "Ingen ændringer de seneste 7 dage",
    "by": "af {name}",
    "light": "Lys",
    "stop": "Stop",
    "obstructed": "Forhindring",
    "motion": "Bevægelse",
    "vehicle": "Køretøj parkeret",
    "vehicle_arriving": "Køretøj ankommer",
    "vehicle_leaving": "Køretøj kører ud",
    "percent_open": "{percent} åben"
  },
  "camera": {
    "live": "Livebillede",
    "stop_live": "Stillbillede",
    "expand": "Åbn kamera",
    "unavailable": "Kamera utilgængeligt",
    "updated": "Opdateret {time}",
    "loading": "Indlæser billede…",
    "live_failed": "Livevideo mislykkedes. Viser øjebliksbilleder.",
    "talk": "Hold for at tale",
    "talk_failed": "Kunne ikke tale gennem kameraet.",
    "microphone_blocked": "Giv dette websted lov til at bruge mikrofonen for at tale.",
    "microphone_unavailable": "Tale kræver, at Home Assistant er åbnet via HTTPS."
  },
  "card": {
    "name": "Garageport",
    "description": "En garageport med betjening, status og kamera.",
    "entity": "Garageport",
    "compact": "Kompakt layout",
    "choose": "Vælg en garageport.",
    "not_found": "Garageporten blev ikke fundet: {entity}",
    "error": "Garageporten kunne ikke indlæses."
  },
  "customize": {
    "preview": "Forhåndsvisning",
    "preview_closed": "Lukket",
    "preview_open": "Åben",
    "preview_light": "Lys",
    "size": "Størrelse",
    "style": "Stil",
    "color": "Farve",
    "painted": "Malet",
    "wood": "Træimitation",
    "custom_color": "Egen farve",
    "windows": "Vinduer",
    "glass": "Glas",
    "hardware": "Dekorative håndtag og hængsler",
    "trim": "Karmfarve",
    "reset": "Nulstil"
  },
  "settings": {
    "confirm": "Kræv bekræftelse før åbning eller lukning",
    "confirm_help": "Portene bevæger sig først efter endnu et tryk, så de aldrig betjenes ved et uheld.",
    "open_warning": "Fremhæv porte, der står åbne",
    "off": "Fra"
  },
  "width": {
    "single": "Enkelt",
    "double": "Dobbelt"
  },
  "style": {
    "traditional": "Kassetter",
    "long_panel": "Lange kassetter",
    "shaker": "Shakerstil",
    "carriage": "Fløjportstil",
    "farmhouse": "Landstil",
    "modern": "Glat",
    "plank": "Brædder",
    "glass": "Helglas"
  },
  "windows": {
    "none": "Ingen",
    "plain": "Enkle",
    "grid": "Sprosser",
    "arched": "Buede",
    "side": "I siden"
  },
  "glass": {
    "tinted": "Tonet",
    "clear": "Klart",
    "frosted": "Matteret"
  },
  "color": {
    "white": "Hvid",
    "almond": "Mandel",
    "sandstone": "Sandsten",
    "clay": "Ler",
    "gray": "Grå",
    "charcoal": "Antracit",
    "black": "Sort",
    "brown": "Brun",
    "bronze": "Bronze",
    "green": "Jægergrøn",
    "navy": "Marineblå",
    "red": "Svenskrød",
    "aluminum": "Aluminium",
    "light_oak": "Lys eg",
    "cedar": "Ceder",
    "walnut": "Valnød",
    "mahogany": "Mahogni",
    "espresso": "Espresso",
    "driftwood": "Drivtømmer"
  },
  "editor": {
    "name": "Navn",
    "camera": "Kamera",
    "camera_help": "Tom: et kamera på portens egen enhed eller det eneste kamera i dens område.",
    "light_help": "Tom: åbnerens eget lys.",
    "talk": "Tal gennem kameraet",
    "talk_help": "Livevisningen får en knap, du holder inde for at tale. Kræver et kamera, hvis livevisning (WebRTC) tager imod lyd, og at Home Assistant er åbnet via HTTPS.",
    "open_warning_help": "Minutter, før en åben port får en ravgul kant (0 slår det fra).",
    "demo": "Demo (en simuleret port)"
  }
};

export default strings;
