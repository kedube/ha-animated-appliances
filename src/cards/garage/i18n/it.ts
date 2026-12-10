// Garage door card strings: it. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Apri",
    "close": "Chiudi",
    "confirm": "Tocca per confermare",
    "changed": "Ultima modifica {time}",
    "open_for": "Aperta da {duration}",
    "partly_open": "Parzialmente aperta",
    "camera": "Mostra telecamera",
    "door_view": "Mostra porta",
    "customize": "Personalizza",
    "details": "Dettagli",
    "remotes_disabled": "Telecomandi disattivati",
    "fault": "Guasto {codes}",
    "battery": "Batteria di riserva",
    "command_failed": "{name} non ha accettato il comando.",
    "check": "Verifica ora",
    "checked": "Verificato ora",
    "check_failed": "Impossibile verificare {name}: {error}",
    "activity": "Attività recente",
    "no_activity": "Nessuna modifica negli ultimi 7 giorni",
    "by": "da {name}",
    "light": "Luce",
    "stop": "Ferma",
    "obstructed": "Ostacolo",
    "motion": "Movimento",
    "vehicle": "Veicolo parcheggiato",
    "vehicle_arriving": "Veicolo in arrivo",
    "vehicle_leaving": "Veicolo in uscita",
    "percent_open": "Aperta al {percent}"
  },
  "camera": {
    "live": "In diretta",
    "stop_live": "Istantanea",
    "expand": "Apri telecamera",
    "unavailable": "Telecamera non disponibile",
    "updated": "Aggiornato {time}",
    "loading": "Caricamento immagine…",
    "live_failed": "Video in diretta non riuscito. Vengono mostrate istantanee.",
    "talk": "Tieni premuto per parlare",
    "talk_failed": "Impossibile parlare tramite la telecamera.",
    "microphone_blocked": "Consenti a questo sito di usare il microfono per parlare.",
    "microphone_unavailable": "Per parlare, apri Home Assistant tramite HTTPS."
  },
  "card": {
    "name": "Porta del garage",
    "description": "Una porta del garage con comandi, stato e telecamera.",
    "entity": "Porta del garage",
    "compact": "Layout compatto",
    "choose": "Scegli una porta del garage.",
    "not_found": "Porta del garage non trovata: {entity}",
    "error": "Impossibile caricare la porta del garage."
  },
  "customize": {
    "preview": "Anteprima",
    "preview_closed": "Chiusa",
    "preview_open": "Aperta",
    "preview_light": "Luce",
    "size": "Dimensioni",
    "style": "Stile",
    "color": "Colore",
    "painted": "Verniciato",
    "wood": "Effetto legno",
    "custom_color": "Colore personalizzato",
    "windows": "Finestre",
    "glass": "Vetro",
    "hardware": "Maniglie e cerniere decorative",
    "trim": "Colore del telaio",
    "reset": "Ripristina"
  },
  "settings": {
    "confirm": "Chiedi conferma prima di aprire o chiudere",
    "confirm_help": "Le porte si muovono solo dopo un secondo tocco, così non vengono mai azionate per errore.",
    "open_warning": "Evidenzia le porte rimaste aperte",
    "off": "Disattivato"
  },
  "width": {
    "single": "Singola",
    "double": "Doppia"
  },
  "style": {
    "traditional": "Cassettoni",
    "long_panel": "Cassettoni lunghi",
    "shaker": "Stile Shaker",
    "carriage": "Effetto battente",
    "farmhouse": "Stile rustico",
    "modern": "Liscia",
    "plank": "Doghe",
    "glass": "Tutto vetro"
  },
  "windows": {
    "none": "Nessuna",
    "plain": "Semplici",
    "grid": "Inglesine",
    "arched": "Ad arco",
    "side": "Laterali"
  },
  "glass": {
    "tinted": "Fumé",
    "clear": "Trasparente",
    "frosted": "Satinato"
  },
  "color": {
    "white": "Bianco",
    "almond": "Mandorla",
    "sandstone": "Arenaria",
    "clay": "Argilla",
    "gray": "Grigio",
    "charcoal": "Antracite",
    "black": "Nero",
    "brown": "Marrone",
    "bronze": "Bronzo",
    "green": "Verde bosco",
    "navy": "Blu marino",
    "red": "Rosso ossido",
    "aluminum": "Alluminio",
    "light_oak": "Rovere chiaro",
    "cedar": "Cedro",
    "walnut": "Noce",
    "mahogany": "Mogano",
    "espresso": "Espresso",
    "driftwood": "Legno di mare"
  },
  "editor": {
    "name": "Nome",
    "camera": "Telecamera",
    "camera_help": "Se vuoto: una telecamera del dispositivo della porta o l'unica telecamera della sua area.",
    "light_help": "Se vuoto: la luce del motore stesso.",
    "talk": "Parla attraverso la telecamera",
    "talk_help": "La diretta mostra un pulsante da tenere premuto per parlare. Serve una telecamera la cui diretta (WebRTC) accetti l'audio e Home Assistant aperto tramite HTTPS.",
    "open_warning_help": "Minuti prima che una porta aperta venga bordata di arancione (0 disattiva).",
    "demo": "Demo (una porta simulata)"
  }
};

export default strings;
