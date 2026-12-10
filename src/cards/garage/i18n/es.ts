// Garage door card strings: es. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Abrir",
    "close": "Cerrar",
    "confirm": "Toca para confirmar",
    "changed": "Cambió {time}",
    "open_for": "Abierta desde hace {duration}",
    "partly_open": "Parcialmente abierta",
    "camera": "Mostrar cámara",
    "door_view": "Mostrar puerta",
    "customize": "Personalizar",
    "details": "Detalles",
    "remotes_disabled": "Mandos a distancia desactivados",
    "fault": "Fallo {codes}",
    "battery": "Batería de respaldo",
    "command_failed": "{name} no ha aceptado el comando.",
    "check": "Comprobar ahora",
    "checked": "Comprobado ahora mismo",
    "check_failed": "No se ha podido comprobar {name}: {error}",
    "activity": "Actividad reciente",
    "no_activity": "Sin cambios en los últimos 7 días",
    "by": "por {name}",
    "light": "Luz",
    "stop": "Detener",
    "obstructed": "Obstrucción",
    "motion": "Movimiento",
    "vehicle": "Vehículo aparcado",
    "vehicle_arriving": "Vehículo llegando",
    "vehicle_leaving": "Vehículo saliendo",
    "percent_open": "Abierta al {percent}"
  },
  "camera": {
    "live": "En directo",
    "stop_live": "Instantánea",
    "expand": "Abrir cámara",
    "unavailable": "Cámara no disponible",
    "updated": "Actualizado {time}",
    "loading": "Cargando imagen…",
    "live_failed": "Falló el vídeo en directo. Se muestran instantáneas.",
    "talk": "Mantén pulsado para hablar",
    "talk_failed": "No se pudo hablar a través de la cámara.",
    "microphone_blocked": "Permite que este sitio use el micrófono para hablar.",
    "microphone_unavailable": "Para hablar, abre Home Assistant mediante HTTPS."
  },
  "card": {
    "name": "Puerta de garaje",
    "description": "Una puerta de garaje con sus controles, su estado y su cámara.",
    "entity": "Puerta de garaje",
    "compact": "Diseño compacto",
    "choose": "Elige una puerta de garaje.",
    "not_found": "No se ha encontrado la puerta de garaje: {entity}",
    "error": "No se ha podido cargar la puerta de garaje."
  },
  "customize": {
    "preview": "Vista previa",
    "preview_closed": "Cerrada",
    "preview_open": "Abierta",
    "preview_light": "Luz",
    "size": "Tamaño",
    "style": "Estilo",
    "color": "Color",
    "painted": "Pintado",
    "wood": "Efecto madera",
    "custom_color": "Color personalizado",
    "windows": "Ventanas",
    "glass": "Cristal",
    "hardware": "Bisagras y tiradores decorativos",
    "trim": "Color del marco",
    "reset": "Restablecer"
  },
  "settings": {
    "confirm": "Confirmar antes de abrir o cerrar",
    "confirm_help": "Las puertas solo se mueven tras un segundo toque, así nunca se accionan por accidente.",
    "open_warning": "Resaltar puertas que se quedan abiertas",
    "off": "Desactivado"
  },
  "width": {
    "single": "Sencilla",
    "double": "Doble"
  },
  "style": {
    "traditional": "Cuarterones",
    "long_panel": "Cuarterones largos",
    "shaker": "Estilo Shaker",
    "carriage": "Aspecto batiente",
    "farmhouse": "Estilo campestre",
    "modern": "Lisa",
    "plank": "Lamas",
    "glass": "Acristalada"
  },
  "windows": {
    "none": "Ninguna",
    "plain": "Sencillas",
    "grid": "Cuadrícula",
    "arched": "En arco",
    "side": "Laterales"
  },
  "glass": {
    "tinted": "Tintado",
    "clear": "Transparente",
    "frosted": "Esmerilado"
  },
  "color": {
    "white": "Blanco",
    "almond": "Almendra",
    "sandstone": "Arenisca",
    "clay": "Arcilla",
    "gray": "Gris",
    "charcoal": "Antracita",
    "black": "Negro",
    "brown": "Marrón",
    "bronze": "Bronce",
    "green": "Verde inglés",
    "navy": "Azul marino",
    "red": "Rojo óxido",
    "aluminum": "Aluminio",
    "light_oak": "Roble claro",
    "cedar": "Cedro",
    "walnut": "Nogal",
    "mahogany": "Caoba",
    "espresso": "Café",
    "driftwood": "Madera de deriva"
  },
  "editor": {
    "name": "Nombre",
    "camera": "Cámara",
    "camera_help": "Si se deja vacío: una cámara del propio dispositivo de la puerta o la única cámara de su área.",
    "light_help": "Si se deja vacío: la luz del propio motor.",
    "talk": "Hablar a través de la cámara",
    "talk_help": "La vista en directo muestra un botón para hablar manteniéndolo pulsado. Requiere una cámara cuya vista en directo (WebRTC) acepte audio y abrir Home Assistant mediante HTTPS.",
    "open_warning_help": "Minutos hasta que una puerta abierta se marca en ámbar (0 lo desactiva).",
    "demo": "Demostración (una puerta simulada)"
  }
};

export default strings;
