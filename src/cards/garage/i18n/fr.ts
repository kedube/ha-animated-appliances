// Garage door card strings: fr. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Ouvrir",
    "close": "Fermer",
    "confirm": "Appuyez pour confirmer",
    "changed": "Modifié {time}",
    "open_for": "Ouverte depuis {duration}",
    "partly_open": "Partiellement ouverte",
    "camera": "Afficher la caméra",
    "door_view": "Afficher la porte",
    "customize": "Personnaliser",
    "details": "Détails",
    "remotes_disabled": "Télécommandes désactivées",
    "fault": "Défaut {codes}",
    "battery": "Batterie de secours",
    "command_failed": "{name} n'a pas accepté la commande.",
    "check": "Vérifier maintenant",
    "checked": "Vérifié à l'instant",
    "check_failed": "Impossible de vérifier {name} : {error}",
    "activity": "Activité récente",
    "no_activity": "Aucun changement ces 7 derniers jours",
    "by": "par {name}",
    "light": "Éclairage",
    "stop": "Arrêter",
    "obstructed": "Obstacle",
    "motion": "Mouvement",
    "vehicle": "Véhicule garé",
    "vehicle_arriving": "Véhicule en approche",
    "vehicle_leaving": "Véhicule qui part",
    "percent_open": "Ouverte à {percent}"
  },
  "camera": {
    "live": "En direct",
    "stop_live": "Instantané",
    "expand": "Ouvrir la caméra",
    "unavailable": "Caméra indisponible",
    "updated": "Mis à jour {time}",
    "loading": "Chargement de l'image…",
    "live_failed": "La vidéo en direct a échoué. Affichage des instantanés.",
    "talk": "Maintenir pour parler",
    "talk_failed": "Impossible de parler via la caméra.",
    "microphone_blocked": "Autorisez ce site à utiliser le micro pour parler.",
    "microphone_unavailable": "Pour parler, ouvrez Home Assistant en HTTPS."
  },
  "card": {
    "name": "Porte de garage",
    "description": "Une porte de garage avec ses commandes, son état et sa caméra.",
    "entity": "Porte de garage",
    "compact": "Disposition compacte",
    "choose": "Choisissez une porte de garage.",
    "not_found": "Porte de garage introuvable : {entity}",
    "error": "Impossible de charger la porte de garage."
  },
  "customize": {
    "preview": "Aperçu",
    "preview_closed": "Fermée",
    "preview_open": "Ouverte",
    "preview_light": "Éclairage",
    "size": "Taille",
    "style": "Style",
    "color": "Couleur",
    "painted": "Peint",
    "wood": "Aspect bois",
    "custom_color": "Couleur personnalisée",
    "windows": "Fenêtres",
    "glass": "Vitrage",
    "hardware": "Poignées et charnières décoratives",
    "trim": "Couleur de l'encadrement",
    "reset": "Réinitialiser"
  },
  "settings": {
    "confirm": "Confirmer avant d'ouvrir ou de fermer",
    "confirm_help": "Les portes ne bougent qu'après un second appui, elles ne sont donc jamais actionnées par accident.",
    "open_warning": "Signaler les portes restées ouvertes",
    "off": "Désactivé"
  },
  "width": {
    "single": "Simple",
    "double": "Double"
  },
  "style": {
    "traditional": "Cassettes",
    "long_panel": "Cassettes longues",
    "shaker": "Style Shaker",
    "carriage": "Porte cochère",
    "farmhouse": "Champêtre",
    "modern": "Lisse",
    "plank": "Lames",
    "glass": "Vitrage intégral"
  },
  "windows": {
    "none": "Aucune",
    "plain": "Simples",
    "grid": "Petits-bois",
    "arched": "Cintrées",
    "side": "Latérales"
  },
  "glass": {
    "tinted": "Teinté",
    "clear": "Transparent",
    "frosted": "Dépoli"
  },
  "color": {
    "white": "Blanc",
    "almond": "Amande",
    "sandstone": "Grès",
    "clay": "Argile",
    "gray": "Gris",
    "charcoal": "Anthracite",
    "black": "Noir",
    "brown": "Brun",
    "bronze": "Bronze",
    "green": "Vert chasseur",
    "navy": "Bleu marine",
    "red": "Rouge sang-de-bœuf",
    "aluminum": "Aluminium",
    "light_oak": "Chêne clair",
    "cedar": "Cèdre",
    "walnut": "Noyer",
    "mahogany": "Acajou",
    "espresso": "Expresso",
    "driftwood": "Bois flotté"
  },
  "editor": {
    "name": "Nom",
    "camera": "Caméra",
    "camera_help": "Si vide : une caméra de l'appareil de la porte, ou la seule caméra de sa pièce.",
    "light_help": "Si vide : l'éclairage de la motorisation.",
    "talk": "Parler via la caméra",
    "talk_help": "Le direct affiche un bouton à maintenir pour parler. Nécessite une caméra dont le direct (WebRTC) accepte le son, et Home Assistant ouvert en HTTPS.",
    "open_warning_help": "Minutes avant qu'une porte ouverte soit entourée d'orange (0 désactive).",
    "demo": "Démo (une porte simulée)"
  }
};

export default strings;
