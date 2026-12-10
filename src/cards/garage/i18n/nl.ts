// Garage door card strings: nl. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Openen",
    "close": "Sluiten",
    "confirm": "Tik om te bevestigen",
    "changed": "Gewijzigd {time}",
    "open_for": "Al {duration} open",
    "partly_open": "Gedeeltelijk open",
    "camera": "Camera tonen",
    "door_view": "Deur tonen",
    "customize": "Aanpassen",
    "details": "Details",
    "remotes_disabled": "Afstandsbedieningen uitgeschakeld",
    "fault": "Storing {codes}",
    "battery": "Noodstroomaccu",
    "command_failed": "{name} heeft de opdracht niet geaccepteerd.",
    "check": "Nu controleren",
    "checked": "Zojuist gecontroleerd",
    "check_failed": "{name} kon niet worden gecontroleerd: {error}",
    "activity": "Recente activiteit",
    "no_activity": "Geen wijzigingen in de afgelopen 7 dagen",
    "by": "door {name}",
    "light": "Licht",
    "stop": "Stoppen",
    "obstructed": "Obstakel",
    "motion": "Beweging",
    "vehicle": "Voertuig geparkeerd",
    "vehicle_arriving": "Voertuig komt aan",
    "vehicle_leaving": "Voertuig vertrekt",
    "percent_open": "{percent} open"
  },
  "camera": {
    "live": "Livebeeld",
    "stop_live": "Momentopname",
    "expand": "Camera openen",
    "unavailable": "Camera niet beschikbaar",
    "updated": "Bijgewerkt {time}",
    "loading": "Afbeelding wordt geladen…",
    "live_failed": "Livevideo mislukt. Momentopnamen worden weergegeven.",
    "talk": "Ingedrukt houden om te praten",
    "talk_failed": "Praten via de camera is mislukt.",
    "microphone_blocked": "Geef deze site toegang tot de microfoon om te praten.",
    "microphone_unavailable": "Praten werkt alleen als Home Assistant via HTTPS is geopend."
  },
  "card": {
    "name": "Garagedeur",
    "description": "Een garagedeur met bediening, status en camera.",
    "entity": "Garagedeur",
    "compact": "Compacte indeling",
    "choose": "Kies een garagedeur.",
    "not_found": "Garagedeur niet gevonden: {entity}",
    "error": "De garagedeur kon niet worden geladen."
  },
  "customize": {
    "preview": "Voorbeeld",
    "preview_closed": "Gesloten",
    "preview_open": "Open",
    "preview_light": "Licht",
    "size": "Formaat",
    "style": "Stijl",
    "color": "Kleur",
    "painted": "Gelakt",
    "wood": "Houtdecor",
    "custom_color": "Aangepaste kleur",
    "windows": "Ramen",
    "glass": "Glas",
    "hardware": "Decoratieve handgrepen en scharnieren",
    "trim": "Kozijnkleur",
    "reset": "Herstellen"
  },
  "settings": {
    "confirm": "Bevestiging vragen bij openen of sluiten",
    "confirm_help": "Deuren bewegen pas na een tweede tik, zodat ze nooit per ongeluk worden bediend.",
    "open_warning": "Openstaande deuren markeren",
    "off": "Uit"
  },
  "width": {
    "single": "Enkel",
    "double": "Dubbel"
  },
  "style": {
    "traditional": "Cassettes",
    "long_panel": "Lange cassettes",
    "shaker": "Shakerstijl",
    "carriage": "Koetshuis",
    "farmhouse": "Landelijk",
    "modern": "Vlak",
    "plank": "Planken",
    "glass": "Volledig glas"
  },
  "windows": {
    "none": "Geen",
    "plain": "Eenvoudig",
    "grid": "Roedes",
    "arched": "Boog",
    "side": "Zijkant"
  },
  "glass": {
    "tinted": "Getint",
    "clear": "Helder",
    "frosted": "Mat"
  },
  "color": {
    "white": "Wit",
    "almond": "Amandel",
    "sandstone": "Zandsteen",
    "clay": "Klei",
    "gray": "Grijs",
    "charcoal": "Antraciet",
    "black": "Zwart",
    "brown": "Bruin",
    "bronze": "Brons",
    "green": "Jagersgroen",
    "navy": "Marineblauw",
    "red": "Ossenbloedrood",
    "aluminum": "Aluminium",
    "light_oak": "Licht eiken",
    "cedar": "Ceder",
    "walnut": "Walnoot",
    "mahogany": "Mahonie",
    "espresso": "Espresso",
    "driftwood": "Drijfhout"
  },
  "editor": {
    "name": "Naam",
    "camera": "Camera",
    "camera_help": "Leeg: een camera op het eigen apparaat van de deur, of de enige camera in zijn ruimte.",
    "light_help": "Leeg: het eigen licht van de aandrijving.",
    "talk": "Praten via de camera",
    "talk_help": "De livebeelden krijgen een knop om ingedrukt te houden en te praten. Vereist een camera waarvan de livebeelden (WebRTC) geluid aannemen, en Home Assistant geopend via HTTPS.",
    "open_warning_help": "Minuten voordat een open deur een oranje rand krijgt (0 schakelt dit uit).",
    "demo": "Demo (een gesimuleerde deur)"
  }
};

export default strings;
