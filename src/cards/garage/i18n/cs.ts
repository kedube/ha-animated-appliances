// Garage door card strings: cs. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Otevřít",
    "close": "Zavřít",
    "confirm": "Klepnutím potvrďte",
    "changed": "Změněno {time}",
    "open_for": "Otevřeno {duration}",
    "partly_open": "Částečně otevřeno",
    "camera": "Zobrazit kameru",
    "door_view": "Zobrazit vrata",
    "customize": "Přizpůsobit",
    "details": "Podrobnosti",
    "remotes_disabled": "Ovladače vypnuty",
    "fault": "Porucha {codes}",
    "battery": "Záložní baterie",
    "command_failed": "{name}: příkaz nebyl přijat.",
    "check": "Zkontrolovat nyní",
    "checked": "Právě zkontrolováno",
    "check_failed": "{name}: stav se nepodařilo zkontrolovat: {error}",
    "activity": "Nedávná aktivita",
    "no_activity": "Za posledních 7 dní beze změn",
    "by": "Spuštěno: {name}",
    "light": "Světlo",
    "stop": "Zastavit",
    "obstructed": "Překážka",
    "motion": "Pohyb",
    "vehicle": "Vozidlo zaparkováno",
    "vehicle_arriving": "Vozidlo přijíždí",
    "vehicle_leaving": "Vozidlo odjíždí",
    "percent_open": "Otevřeno na {percent}"
  },
  "camera": {
    "live": "Živě",
    "stop_live": "Snímek",
    "expand": "Otevřít kameru",
    "unavailable": "Kamera nedostupná",
    "updated": "Aktualizováno {time}",
    "loading": "Načítání obrázku…",
    "live_failed": "Živé video se nezdařilo. Zobrazují se snímky.",
    "talk": "Podržte a mluvte",
    "talk_failed": "Mluvit přes kameru se nepodařilo.",
    "microphone_blocked": "Chcete-li mluvit, povolte tomuto webu používat mikrofon.",
    "microphone_unavailable": "Mluvení vyžaduje Home Assistant otevřený přes HTTPS."
  },
  "card": {
    "name": "Garážová vrata",
    "description": "Garážová vrata s ovládáním, stavem a kamerou.",
    "entity": "Garážová vrata",
    "compact": "Kompaktní rozložení",
    "choose": "Vyberte garážová vrata.",
    "not_found": "Garážová vrata nebyla nalezena: {entity}",
    "error": "Garážová vrata se nepodařilo načíst."
  },
  "customize": {
    "preview": "Náhled",
    "preview_closed": "Zavřená",
    "preview_open": "Otevřená",
    "preview_light": "Světlo",
    "size": "Velikost",
    "style": "Styl",
    "color": "Barva",
    "painted": "Lakované",
    "wood": "Dřevodekor",
    "custom_color": "Vlastní barva",
    "windows": "Okna",
    "glass": "Sklo",
    "hardware": "Ozdobná madla a panty",
    "trim": "Barva rámu",
    "reset": "Obnovit výchozí"
  },
  "settings": {
    "confirm": "Potvrzovat otevření a zavření",
    "confirm_help": "Vrata se pohnou až po druhém klepnutí, takže se nikdy nespustí omylem.",
    "open_warning": "Zvýraznit vrata ponechaná otevřená",
    "off": "Vypnuto"
  },
  "width": {
    "single": "Pro 1 auto",
    "double": "Pro 2 auta"
  },
  "style": {
    "traditional": "Kazety",
    "long_panel": "Dlouhé kazety",
    "shaker": "Styl Shaker",
    "carriage": "Kočárovna",
    "farmhouse": "Venkovský styl",
    "modern": "Hladká",
    "plank": "Prkna",
    "glass": "Celoprosklená"
  },
  "windows": {
    "none": "Žádná",
    "plain": "Jednoduchá",
    "grid": "Mřížka",
    "arched": "Oblouková",
    "side": "Boční"
  },
  "glass": {
    "tinted": "Tónované",
    "clear": "Čiré",
    "frosted": "Matné"
  },
  "color": {
    "white": "Bílá",
    "almond": "Mandlová",
    "sandstone": "Pískovcová",
    "clay": "Hliněná",
    "gray": "Šedá",
    "charcoal": "Antracitová",
    "black": "Černá",
    "brown": "Hnědá",
    "bronze": "Bronzová",
    "green": "Myslivecká zelená",
    "navy": "Námořnická modrá",
    "red": "Oxidová červená",
    "aluminum": "Hliníková",
    "light_oak": "Světlý dub",
    "cedar": "Cedr",
    "walnut": "Ořech",
    "mahogany": "Mahagon",
    "espresso": "Espresso",
    "driftwood": "Naplavené dřevo"
  },
  "editor": {
    "name": "Název",
    "camera": "Kamera",
    "camera_help": "Když zůstane prázdné: kamera na zařízení vrat, nebo jediná kamera v jejich oblasti.",
    "light_help": "Když zůstane prázdné: vlastní světlo pohonu.",
    "talk": "Mluvit přes kameru",
    "talk_help": "Živý obraz dostane tlačítko „Podržte a mluvte“. Vyžaduje kameru, jejíž živý obraz (WebRTC) přijímá zvuk, a Home Assistant otevřený přes HTTPS.",
    "open_warning_help": "Minuty, po kterých otevřená vrata dostanou oranžový rámeček (0 vypne).",
    "demo": "Ukázka (simulovaná vrata)"
  }
};

export default strings;
