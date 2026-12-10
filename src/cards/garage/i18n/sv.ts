// Garage door card strings: sv. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Öppna",
    "close": "Stäng",
    "confirm": "Tryck för att bekräfta",
    "changed": "Ändrad {time}",
    "open_for": "Öppen i {duration}",
    "partly_open": "Delvis öppen",
    "camera": "Visa kamera",
    "door_view": "Visa port",
    "customize": "Anpassa",
    "details": "Detaljer",
    "remotes_disabled": "Fjärrkontroller avstängda",
    "fault": "Fel {codes}",
    "battery": "Reservbatteri",
    "command_failed": "{name} tog inte emot kommandot.",
    "check": "Kontrollera nu",
    "checked": "Kontrollerad nyss",
    "check_failed": "{name} kunde inte kontrolleras: {error}",
    "activity": "Senaste aktivitet",
    "no_activity": "Inga ändringar de senaste 7 dagarna",
    "by": "av {name}",
    "light": "Belysning",
    "stop": "Stoppa",
    "obstructed": "Hinder",
    "motion": "Rörelse",
    "vehicle": "Fordon parkerat",
    "vehicle_arriving": "Fordon anländer",
    "vehicle_leaving": "Fordon kör ut",
    "percent_open": "{percent} öppen"
  },
  "camera": {
    "live": "Livebild",
    "stop_live": "Stillbild",
    "expand": "Öppna kamera",
    "unavailable": "Kamera otillgänglig",
    "updated": "Uppdaterad {time}",
    "loading": "Läser in bild…",
    "live_failed": "Livevideo misslyckades. Visar ögonblicksbilder.",
    "talk": "Håll in för att prata",
    "talk_failed": "Det gick inte att prata via kameran.",
    "microphone_blocked": "Låt den här webbplatsen använda mikrofonen för att prata.",
    "microphone_unavailable": "För att prata måste Home Assistant vara öppnat via HTTPS."
  },
  "card": {
    "name": "Garageport",
    "description": "En garageport med reglage, status och kamera.",
    "entity": "Garageport",
    "compact": "Kompakt layout",
    "choose": "Välj en garageport.",
    "not_found": "Garageporten hittades inte: {entity}",
    "error": "Garageporten kunde inte läsas in."
  },
  "customize": {
    "preview": "Förhandsvisning",
    "preview_closed": "Stängd",
    "preview_open": "Öppen",
    "preview_light": "Belysning",
    "size": "Storlek",
    "style": "Stil",
    "color": "Färg",
    "painted": "Målad",
    "wood": "Träimitation",
    "custom_color": "Egen färg",
    "windows": "Fönster",
    "glass": "Glas",
    "hardware": "Dekorativa handtag och gångjärn",
    "trim": "Karmfärg",
    "reset": "Återställ"
  },
  "settings": {
    "confirm": "Kräv bekräftelse före öppning eller stängning",
    "confirm_help": "Portarna rör sig först efter ett andra tryck, så att de aldrig manövreras av misstag.",
    "open_warning": "Markera portar som står öppna",
    "off": "Av"
  },
  "width": {
    "single": "Enkel",
    "double": "Dubbel"
  },
  "style": {
    "traditional": "Kassetter",
    "long_panel": "Långa kassetter",
    "shaker": "Shakerstil",
    "carriage": "Slagportsstil",
    "farmhouse": "Lantstil",
    "modern": "Slät",
    "plank": "Brädor",
    "glass": "Helglas"
  },
  "windows": {
    "none": "Inga",
    "plain": "Enkla",
    "grid": "Spröjsade",
    "arched": "Välvda",
    "side": "På sidan"
  },
  "glass": {
    "tinted": "Tonat",
    "clear": "Klart",
    "frosted": "Frostat"
  },
  "color": {
    "white": "Vit",
    "almond": "Mandel",
    "sandstone": "Sandsten",
    "clay": "Lera",
    "gray": "Grå",
    "charcoal": "Antracit",
    "black": "Svart",
    "brown": "Brun",
    "bronze": "Brons",
    "green": "Jägargrön",
    "navy": "Marinblå",
    "red": "Falurött",
    "aluminum": "Aluminium",
    "light_oak": "Ljus ek",
    "cedar": "Ceder",
    "walnut": "Valnöt",
    "mahogany": "Mahogny",
    "espresso": "Espresso",
    "driftwood": "Drivved"
  },
  "editor": {
    "name": "Namn",
    "camera": "Kamera",
    "camera_help": "Tomt: en kamera på portens egen enhet, eller den enda kameran i dess område.",
    "light_help": "Tomt: öppnarens egen belysning.",
    "talk": "Prata genom kameran",
    "talk_help": "Livebilden får en knapp som du håller in för att prata. Kräver en kamera vars livebild (WebRTC) tar emot ljud, och att Home Assistant är öppnat via HTTPS.",
    "open_warning_help": "Minuter innan en öppen port får en bärnstensfärgad kant (0 stänger av).",
    "demo": "Demo (en simulerad port)"
  }
};

export default strings;
