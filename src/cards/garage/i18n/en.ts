// Garage door card strings: en. Carried over from the MyQ integration's card, with the strings it added.
import type { Strings } from '../i18n';

const strings: Strings = {
  "door": {
    "open": "Open",
    "close": "Close",
    "confirm": "Tap to confirm",
    "changed": "Changed {time}",
    "open_for": "Open for {duration}",
    "partly_open": "Partly open",
    "camera": "Show camera",
    "door_view": "Show door",
    "customize": "Customize",
    "details": "Details",
    "remotes_disabled": "Remotes disabled",
    "fault": "Fault {codes}",
    "battery": "Battery backup",
    "command_failed": "{name} did not accept the command.",
    "check": "Check now",
    "checked": "Checked just now",
    "check_failed": "{name} could not be checked: {error}",
    "activity": "Recent activity",
    "no_activity": "No changes in the last 7 days",
    "by": "by {name}",
    "light": "Light",
    "stop": "Stop",
    "obstructed": "Obstruction",
    "motion": "Motion",
    "vehicle": "Vehicle parked",
    "vehicle_arriving": "Vehicle arriving",
    "vehicle_leaving": "Vehicle leaving",
    "percent_open": "{percent} open"
  },
  "camera": {
    "live": "Live",
    "stop_live": "Snapshot",
    "expand": "Open camera",
    "unavailable": "Camera unavailable",
    "updated": "Updated {time}",
    "loading": "Loading image…",
    "live_failed": "Live video failed. Showing snapshots.",
    "talk": "Hold to talk",
    "talk_failed": "Couldn't talk through the camera.",
    "microphone_blocked": "Allow this site to use the microphone to talk.",
    "microphone_unavailable": "Talking needs Home Assistant opened over HTTPS."
  },
  "card": {
    "name": "Garage door",
    "description": "A garage door with its controls, status, and camera.",
    "entity": "Garage door",
    "compact": "Compact layout",
    "choose": "Choose a garage door.",
    "not_found": "Garage door not found: {entity}",
    "error": "The garage door could not be loaded."
  },
  "customize": {
    "preview": "Preview",
    "preview_closed": "Closed",
    "preview_open": "Open",
    "preview_light": "Light",
    "size": "Size",
    "style": "Style",
    "color": "Color",
    "painted": "Painted",
    "wood": "Wood look",
    "custom_color": "Custom color",
    "windows": "Windows",
    "glass": "Glass",
    "hardware": "Decorative handles and hinges",
    "trim": "Trim color",
    "reset": "Reset"
  },
  "settings": {
    "confirm": "Confirm before opening or closing",
    "confirm_help": "Doors move only after a second tap, so they are never operated by accident.",
    "open_warning": "Highlight doors left open",
    "off": "Off"
  },
  "width": {
    "single": "Single",
    "double": "Double"
  },
  "style": {
    "traditional": "Raised panel",
    "long_panel": "Long panel",
    "shaker": "Shaker",
    "carriage": "Carriage house",
    "farmhouse": "Farmhouse",
    "modern": "Flush",
    "plank": "Plank",
    "glass": "Full-view glass"
  },
  "windows": {
    "none": "None",
    "plain": "Plain",
    "grid": "Grid",
    "arched": "Arched",
    "side": "Side"
  },
  "glass": {
    "tinted": "Tinted",
    "clear": "Clear",
    "frosted": "Frosted"
  },
  "color": {
    "white": "White",
    "almond": "Almond",
    "sandstone": "Sandstone",
    "clay": "Clay",
    "gray": "Gray",
    "charcoal": "Charcoal",
    "black": "Black",
    "brown": "Brown",
    "bronze": "Bronze",
    "green": "Hunter green",
    "navy": "Navy",
    "red": "Barn red",
    "aluminum": "Aluminum",
    "light_oak": "Light oak",
    "cedar": "Cedar",
    "walnut": "Walnut",
    "mahogany": "Mahogany",
    "espresso": "Espresso",
    "driftwood": "Driftwood"
  },
  "editor": {
    "name": "Name",
    "camera": "Camera",
    "camera_help": "Left empty: a camera on the door's own device, or the only camera in its area.",
    "light_help": "Left empty: the opener's own light.",
    "talk": "Talk through the camera",
    "talk_help": "The live view gets a hold-to-talk button. Needs a camera whose live view (WebRTC) takes sound back, and Home Assistant opened over HTTPS.",
    "open_warning_help": "Minutes before an open door gets an amber outline (0 turns it off).",
    "demo": "Demo (a simulated door)"
  }
};

export default strings;
