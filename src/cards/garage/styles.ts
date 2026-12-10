/**
 * Garage door card styles, carried over from the MyQ integration's card (its sidebar panel's
 * parts left out). Colors come from Home Assistant theme variables so custom themes apply.
 * Icons are inline SVG (class "mdi"), sized by --mdc-icon-size as Home Assistant's own are.
 */

/** Home Assistant theme values. */
const theme = `
  color: var(--primary-text-color);
  font-family: var(--ha-font-family-body, Roboto, "Noto Sans", system-ui, sans-serif);
  -webkit-font-smoothing: antialiased;
  --gd-radius: var(--ha-card-border-radius, 12px);
  --gd-card: var(--ha-card-background, var(--card-background-color, #fff));
  --gd-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
  --gd-muted: var(--secondary-text-color, #6f6f6f);
  --gd-primary: var(--primary-color, #03a9f4);
  --gd-on-primary: var(--text-primary-color, #fff);
  /* Darker shades of the theme color keep button text at WCAG AA contrast (4.5:1) on light surfaces. */
  --gd-primary-fill: color-mix(in srgb, var(--gd-primary) 70%, #000);
  --gd-primary-text: color-mix(in srgb, var(--gd-primary) 70%, #000);
  --gd-closed: var(--success-color, #43a047);
  --gd-open: var(--warning-color, #ffa600);
  --gd-moving: var(--info-color, #039be5);
  --gd-error: var(--error-color, #db4437);
  --gd-neutral: #9aa0a6;
  --gd-lamp: #f2a516;
  --gd-lamp-text: #9a6400;
  --gd-tint: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  /* Plain backdrop behind a door's trim, in the card's own tone. */
  --gd-backdrop: linear-gradient(
    color-mix(in srgb, var(--primary-text-color) 4%, var(--gd-card)),
    color-mix(in srgb, var(--primary-text-color) 9%, var(--gd-card))
  );
  --gd-alert-text: color-mix(in srgb, var(--gd-open) 62%, var(--primary-text-color));
`;

/** Parts the card and its editor share. */
const base = `
[hidden] { display: none !important; }
*, *::before, *::after { box-sizing: border-box; }
button { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
button:focus-visible, input:focus-visible, label:focus-within:has(input[type="color"]:focus-visible) {
  outline: 2px solid var(--gd-primary);
  outline-offset: 2px;
}
.mdi {
  display: inline-block; flex: none; vertical-align: middle;
  width: var(--mdc-icon-size, 24px); height: var(--mdc-icon-size, 24px);
}
.spacer { flex: 1 1 auto; }
/* On dark surfaces, text in the theme color needs a lighter shade instead. */
:host([dark]) { --gd-primary-text: color-mix(in srgb, var(--gd-primary) 80%, #fff); --gd-lamp-text: #f6c45c; }

/* Scene layers */
.scene { position: relative; overflow: hidden; }
.scene.covered { visibility: hidden; }
.scene img {
  position: absolute; inset: 0; display: block; width: 100%; height: 100%;
  pointer-events: none; user-select: none; -webkit-user-drag: none;
}
.scene .opening { position: absolute; overflow: hidden; }
.scene .door-layer { position: absolute; inset: 0; will-change: transform; }
.scene .light, .scene .door-lit { opacity: 0; transition: opacity 0.9s ease; }
.scene.lit .light, .scene.lit .door-lit { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
`;

const card = `
.icon-button {
  width: 48px; height: 48px; flex: none; border: 0; border-radius: 50%;
  display: inline-grid; place-items: center; background: none; cursor: pointer;
  color: inherit; --mdc-icon-size: 24px;
}
.icon-button.small { width: 36px; height: 36px; --mdc-icon-size: 20px; }
.icon-button:hover:not(:disabled) { background: var(--gd-tint); }
.icon-button:disabled { opacity: 0.35; cursor: default; }

/* On a dashboard the card fills the space the dashboard gives it. */
.door-card {
  width: 100%; height: 100%; min-width: 0;
  display: flex; flex-direction: column; overflow: hidden;
  background: var(--gd-card);
  border: var(--ha-card-border-width, 1px) solid var(--gd-border);
  border-radius: var(--gd-radius);
  box-shadow: var(--ha-card-box-shadow, none);
}

.media { position: relative; overflow: hidden; background: var(--gd-backdrop); isolation: isolate; }
/* The scene stays in flow and sizes the media; door cards add room above it for the controls. */
.media > .camera { position: absolute; inset: 0; }
.door-card .media { padding-top: 40px; }
.media-top {
  position: absolute; z-index: 3; inset: 10px 10px auto 10px;
  display: flex; align-items: center; gap: 8px; pointer-events: none;
}
.media-top > * { pointer-events: auto; }
.camera-slot, .camera-controls { display: contents; }
.pill {
  display: inline-flex; align-items: center; gap: 8px; height: 30px; min-width: 0;
  padding: 0 13px 0 11px; border-radius: 15px;
  background: rgba(16, 17, 19, 0.6); color: #fff;
  font-size: 13px; font-weight: 500; letter-spacing: 0.01em; white-space: nowrap;
  backdrop-filter: blur(12px) saturate(1.3); -webkit-backdrop-filter: blur(12px) saturate(1.3);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
}
.dot {
  width: 8px; height: 8px; flex: none; border-radius: 50%; background: var(--dot, var(--gd-neutral));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dot, var(--gd-neutral)) 35%, transparent);
}
[data-state="closed"] > .dot { --dot: var(--gd-closed); }
[data-state="open"] > .dot { --dot: var(--gd-open); }
:is([data-state="opening"], [data-state="closing"]) > .dot { --dot: var(--gd-moving); animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 2px color-mix(in srgb, var(--dot) 55%, transparent); }
  50% { box-shadow: 0 0 0 6px transparent; }
}
.glass-button {
  height: 36px; min-width: 36px; flex: none; padding: 0; border: 0; border-radius: 18px;
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  background: rgba(16, 17, 19, 0.52); color: #fff; cursor: pointer;
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  --mdc-icon-size: 20px; transition: background 0.15s, color 0.15s;
}
.glass-button:hover { background: rgba(16, 17, 19, 0.72); }
.glass-button.wide { flex: 0 3 auto; padding: 0 14px 0 10px; font-size: 13px; font-weight: 500; }
/* On a narrow card the state and the Live label shorten instead of sliding under the buttons. */
.pill { overflow: hidden; }
.pill > span:last-child, .glass-button.wide > span {
  min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
}
.glass-button[aria-pressed="true"] { background: rgba(255, 255, 255, 0.94); color: #1b1c1e; }
.glass-button:disabled { opacity: 0.5; cursor: default; }
/* Held to talk: no text selection or scrolling while pressed; red while the camera listens. */
.glass-button.talk { touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
.glass-button.talk[data-state="connecting"] { background: rgba(255, 255, 255, 0.94); color: #1b1c1e; animation: talk-wait 1s ease-in-out infinite; }
.glass-button.talk[data-state="talking"] { background: var(--gd-error); color: #fff; }
@keyframes talk-wait { 50% { opacity: 0.6; } }

.offline {
  position: absolute; inset: 0; z-index: 2; display: grid; place-content: center; justify-items: center;
  gap: 6px; color: #fff; font-size: 14px; font-weight: 500; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  background: linear-gradient(rgba(20, 21, 24, 0.35), rgba(20, 21, 24, 0.55));
  --mdc-icon-size: 32px;
}
.door-card.unavailable .media > .scene { filter: grayscale(0.85) brightness(0.8); }
:host([dark]) .media > .scene { filter: brightness(0.93) saturate(0.95); }
:host([dark]) .door-card.unavailable .media > .scene { filter: grayscale(0.85) brightness(0.7); }

.body { display: flex; flex-direction: column; gap: 14px; padding: 16px 16px 10px; }
.heading { min-width: 0; }
.heading .name {
  margin: 0; font-size: 18px; font-weight: 500; line-height: 1.3;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.heading-row { display: flex; align-items: center; gap: 2px; min-width: 0; }
.heading-row .name { flex: 1 1 auto; min-width: 0; }
.heading-row .icon-button { margin: -6px -6px -6px 0; color: var(--gd-muted); }
.icon-button.busy .mdi { animation: spin 0.9s linear infinite; }
/* Inline so a long line wraps between words rather than between parts. */
.heading .subtitle { margin-top: 2px; font-size: 13.5px; line-height: 1.4; color: var(--gd-muted); }
.subtitle .alert-icon { vertical-align: -3px; margin-inline-end: 5px; --mdc-icon-size: 16px; }
.subtitle.alert { color: var(--gd-alert-text); font-weight: 500; }
.status { color: var(--primary-text-color); font-weight: 500; }
.status .dot {
  display: inline-block; vertical-align: 1px; margin-inline-end: 7px; width: 7px; height: 7px;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dot, var(--gd-neutral)) 30%, transparent);
}
.status .separator { margin: 0 6px; color: var(--gd-muted); font-weight: 400; }
/* A door left open past the card's limit gets an amber outline. */
.door-card.left-open {
  border-color: color-mix(in srgb, var(--gd-open) 80%, transparent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--gd-open) 80%, transparent), var(--ha-card-box-shadow, 0 0 0 transparent);
}

.actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
/* The light switch is a round button after the two door buttons. */
.actions.with-light { grid-template-columns: 1fr 1fr auto; }
.action {
  position: relative; overflow: hidden; height: 48px; min-width: 0; padding: 0 14px;
  border: 0; border-radius: 24px;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  font-size: 15px; font-weight: 500; letter-spacing: 0.01em; cursor: pointer;
  background: color-mix(in srgb, var(--gd-primary) 13%, transparent); color: var(--gd-primary-text);
  --mdc-icon-size: 20px; transition: background 0.2s, color 0.2s, box-shadow 0.2s, transform 0.08s;
}
.action:hover:not(:disabled) { background: color-mix(in srgb, var(--gd-primary) 20%, transparent); }
.action.primary { background: var(--gd-primary-fill); color: var(--gd-on-primary); box-shadow: 0 2px 6px color-mix(in srgb, var(--gd-primary) 35%, transparent); }
.action.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--gd-primary) 60%, #000); }
/* Stop, on the button for the way a door that can stop is moving. */
.action.stop { background: color-mix(in srgb, var(--primary-text-color) 11%, transparent); color: var(--primary-text-color); }
.action.stop:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-text-color) 17%, transparent); }
.action.light { width: 48px; padding: 0; --mdc-icon-size: 22px; }
.action.light.on { background: color-mix(in srgb, var(--gd-lamp) 24%, transparent); color: var(--gd-lamp-text); }
.action.light.on:hover:not(:disabled) { background: color-mix(in srgb, var(--gd-lamp) 32%, transparent); }
.action:active:not(:disabled) { transform: scale(0.98); }
.action:disabled {
  cursor: default; box-shadow: none;
  background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  color: color-mix(in srgb, var(--primary-text-color) 38%, transparent);
}
.action .label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.action.confirming { background: var(--gd-open); color: #241700; box-shadow: 0 2px 8px color-mix(in srgb, var(--gd-open) 45%, transparent); }
/* Confirmation prompts are longer in many languages: drop the icon and allow two short lines. */
.action.confirming .action-icon { display: none; }
.action.confirming .label {
  white-space: normal; text-align: center; font-size: 13.5px; line-height: 1.15;
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2;
}
.action .countdown {
  position: absolute; inset: auto 0 0 0; height: 3px; background: currentColor; opacity: 0.45;
  transform-origin: left center; transform: scaleX(0);
}
.action.confirming .countdown { animation: countdown 4s linear forwards; }
@keyframes countdown { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.action .spinner {
  display: none; width: 18px; height: 18px; border-radius: 50%;
  border: 2px solid currentColor; border-right-color: transparent; animation: spin 0.8s linear infinite;
}
.action.busy .spinner { display: block; }
.action.busy .action-icon { display: none; }
@keyframes spin { to { transform: rotate(360deg); } }

.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip {
  height: 30px; padding: 0 12px 0 9px; border: 0; border-radius: 15px;
  display: inline-flex; align-items: center; gap: 6px; cursor: pointer;
  font-size: 13px; font-weight: 500; color: var(--primary-text-color);
  background: color-mix(in srgb, var(--tone) 14%, transparent); --mdc-icon-size: 17px;
}
.chip .mdi { color: var(--tone); }
.chip { max-width: 100%; white-space: nowrap; }
.chip span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.chip:hover { background: color-mix(in srgb, var(--tone) 22%, transparent); }
.chip.remotes { --tone: var(--gd-moving); }
.chip.fault { --tone: var(--gd-error); }
.chip.warning { --tone: var(--gd-open); }
.chip.neutral { --tone: var(--gd-muted); }

.details-toggle {
  display: flex; align-items: center; justify-content: space-between; width: 100%;
  margin-top: 2px; padding: 10px 2px 4px; border: 0; border-top: 1px solid var(--divider-color);
  background: none; color: var(--gd-muted); font-size: 13.5px; cursor: pointer; --mdc-icon-size: 20px;
}
.details-toggle .chevron { transition: transform 0.2s; }
.details-toggle[aria-expanded="true"] .chevron { transform: rotate(180deg); }
.details { display: flex; flex-direction: column; margin: -6px -8px 0; }
.detail-rows { display: flex; flex-direction: column; }
.detail-row {
  display: grid; grid-template-columns: 22px minmax(0, 1fr) auto 18px; align-items: center; gap: 12px;
  padding: 9px 8px; border: 0; border-radius: 8px; background: none; text-align: start; cursor: pointer;
  font-size: 14px; --mdc-icon-size: 20px;
}
.detail-row:hover { background: var(--gd-tint); }
.detail-icon { color: var(--state-icon-color, var(--gd-muted)); }
.detail-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.detail-value { color: var(--gd-muted); font-variant-numeric: tabular-nums; text-align: end; }
.detail-chevron { color: var(--disabled-text-color, #bdbdbd); --mdc-icon-size: 18px; }

.activity { margin: 10px 8px 6px; }
.activity-title {
  margin: 0 0 4px; font-size: 12px; font-weight: 600; letter-spacing: 0.07em;
  text-transform: uppercase; color: var(--gd-muted);
}
.activity-list { list-style: none; margin: 0; padding: 0; }
.activity-row {
  display: grid; grid-template-columns: 22px minmax(0, 1fr) auto; align-items: center; column-gap: 12px;
  padding: 7px 0; font-size: 14px; --mdc-icon-size: 20px;
}
.activity-row + .activity-row { border-top: 1px solid color-mix(in srgb, var(--divider-color) 70%, transparent); }
.activity-icon { grid-row: span 2; align-self: start; margin-top: 1px; color: var(--gd-muted); }
.activity-time { color: var(--gd-muted); font-size: 13px; font-variant-numeric: tabular-nums; text-align: end; }
.activity-by { grid-column: 2 / -1; margin-top: 1px; font-size: 12.5px; color: var(--gd-muted); }
.activity-empty { margin: 4px 0 6px; font-size: 13.5px; color: var(--gd-muted); }

/* A fresh camera image after the door stops moving. */
.peek {
  position: absolute; z-index: 2; right: 10px; bottom: 10px; width: min(40%, 220px); aspect-ratio: 16 / 9;
  padding: 0; border: 0; border-radius: 10px; overflow: hidden; cursor: pointer; background: #0e0f11;
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.92), 0 8px 22px rgba(0, 0, 0, 0.35);
  animation: peek-in 0.35s cubic-bezier(0.2, 0.9, 0.3, 1);
}
.peek-image { display: block; width: 100%; height: 100%; object-fit: cover; }
.peek-badge {
  position: absolute; left: 6px; top: 6px; width: 24px; height: 24px; border-radius: 50%;
  display: grid; place-items: center; color: #fff; --mdc-icon-size: 15px;
  background: rgba(16, 17, 19, 0.6); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}
@keyframes peek-in { from { opacity: 0; transform: translateY(8px) scale(0.96); } }

/* Compact cards: the door picture beside the name and buttons, so several doors fit on a phone. */
.door-card.compact {
  display: grid; grid-template-columns: minmax(92px, 30%) minmax(0, 1fr); column-gap: 14px;
  align-items: center; padding: 12px 12px 2px;
}
.door-card.compact[data-width="double"] { grid-template-columns: minmax(120px, 40%) minmax(0, 1fr); }
.door-card.compact .body { display: contents; }
.door-card.compact .media { grid-column: 1; grid-row: 1 / span 3; padding-top: 0; border-radius: 10px; }
.door-card.compact .media-top { display: none; }
.door-card.compact :is(.heading, .actions, .chips) { grid-column: 2; }
.door-card.compact .heading .name { font-size: 16px; }
.door-card.compact .heading .subtitle { font-size: 13px; }
.door-card.compact .actions { display: flex; margin-top: 10px; gap: 8px; }
.door-card.compact .action { flex: 1 1 0; height: 40px; padding: 0 12px; border-radius: 20px; font-size: 14px; }
.door-card.compact .action.light { flex: 0 0 40px; width: 40px; padding: 0; }
.door-card.compact .chips { margin-top: 10px; }
.door-card.compact .chip { height: 26px; font-size: 12.5px; }
.door-card.compact .details-toggle { grid-column: 1 / -1; margin-top: 12px; }
.door-card.compact .details { grid-column: 1 / -1; margin: 0 -8px 6px; }
.door-card.compact .peek { inset: 0; width: auto; aspect-ratio: auto; border-radius: 0; box-shadow: none; }
.door-card.compact .offline { font-size: 12px; --mdc-icon-size: 22px; }

/* Camera */
.camera { display: grid; place-items: center; background: #0e0f11; }
.camera .camera-image, .camera .camera-player {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain;
}
.camera .camera-image { opacity: 0; transition: opacity 0.35s; }
.camera.has-image .camera-image { opacity: 1; }
.camera.live .camera-image { visibility: hidden; }
.camera-message { position: relative; z-index: 1; color: rgba(255, 255, 255, 0.72); font-size: 14px; }
.camera-updated {
  position: absolute; z-index: 2; left: 10px; bottom: 10px;
  padding: 4px 10px; border-radius: 12px; font-size: 12px; color: #fff;
  background: rgba(16, 17, 19, 0.55); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
}

.card-message {
  display: flex; align-items: center; gap: 12px; padding: 16px;
  background: var(--gd-card); border-radius: var(--gd-radius);
  border: var(--ha-card-border-width, 1px) solid var(--gd-border);
  color: var(--gd-muted); font-size: 14px; line-height: 1.4; --mdc-icon-size: 22px;
}
`;

/** The editor's look controls, from the MyQ card's Customize dialog. */
const editor = `
.look { display: flex; flex-direction: column; gap: 18px; margin-top: 24px; }
.look-controls { display: flex; flex-direction: column; gap: 22px; }
.look-title { margin: 0; font-size: 16px; font-weight: 500; }
.preview-frame { overflow: hidden; border-radius: 14px; background: var(--gd-backdrop); box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18); }
.preview-frame[data-width="single"] { max-width: 380px; }
.preview-controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 12px; }
.field-label {
  margin-bottom: 10px; font-size: 12px; font-weight: 600; letter-spacing: 0.07em;
  text-transform: uppercase; color: var(--gd-muted);
}
.segmented {
  display: inline-flex; flex-wrap: wrap; gap: 3px; max-width: 100%;
  padding: 3px; border-radius: 14px; background: var(--gd-tint);
}
.segment {
  min-height: 36px; padding: 6px 14px; border: 0; border-radius: 11px;
  background: none; font-size: 14px; cursor: pointer; color: var(--primary-text-color);
}
.segment:hover { background: var(--gd-tint); }
.segment[aria-pressed="true"] {
  background: var(--gd-card); font-weight: 500;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18), 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 6%, transparent);
}
.segment-toggle {
  min-height: 42px; padding: 0 16px 0 12px; border: 0; border-radius: 14px; cursor: pointer;
  display: inline-flex; align-items: center; gap: 8px; font-size: 14px;
  background: var(--gd-tint); --mdc-icon-size: 20px;
}
.segment-toggle[aria-pressed="true"] { background: color-mix(in srgb, var(--gd-lamp) 22%, transparent); }
.segment-toggle[aria-pressed="true"] .mdi { color: #e09a10; }

.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 10px; }
.tile {
  display: flex; flex-direction: column; align-items: stretch; gap: 7px;
  padding: 7px 7px 8px; border: 2px solid transparent; border-radius: 14px;
  background: var(--gd-tint); cursor: pointer; text-align: center;
  font-size: 12.5px; line-height: 1.25; transition: border-color 0.15s, background 0.15s;
}
.tile:hover { background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); }
.tile[aria-pressed="true"] {
  border-color: var(--gd-primary); background: color-mix(in srgb, var(--gd-primary) 10%, var(--gd-card));
}
.tile-art img { display: block; width: 100%; height: auto; aspect-ratio: 108 / 84; border-radius: 6px; }

.swatch-group + .swatch-group { margin-top: 14px; }
.swatch-group-label { margin-bottom: 8px; font-size: 12.5px; color: var(--gd-muted); }
.swatches { display: flex; flex-wrap: wrap; gap: 10px; }
.swatch {
  position: relative; width: 34px; height: 34px; flex: none; padding: 0; border: 0; border-radius: 50%;
  cursor: pointer; background: var(--swatch);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.16), inset 0 -8px 12px rgba(0, 0, 0, 0.1), inset 0 6px 10px rgba(255, 255, 255, 0.12);
  transition: transform 0.12s;
}
.swatch:hover { transform: scale(1.08); }
.swatch[aria-pressed="true"] { outline: 2px solid var(--gd-primary); outline-offset: 3px; }
.swatch.wood {
  background-image:
    repeating-linear-gradient(97deg, rgba(0, 0, 0, 0.13) 0 1.5px, transparent 1.5px 4px, rgba(0, 0, 0, 0.07) 4px 5px, transparent 5px 8px),
    linear-gradient(var(--swatch), var(--swatch));
}
.swatch.custom {
  display: grid; place-items: center; color: #fff; --mdc-icon-size: 16px;
  background: conic-gradient(from 210deg, #e5534b, #f0b429, #3fb950, #2f81f7, #a371f7, #e5534b);
}
.swatch.custom.filled { background: var(--swatch); color: color-mix(in srgb, var(--swatch) 20%, #fff); }
.swatch.custom input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; border: 0; padding: 0; }
.swatch.custom .mdi { pointer-events: none; filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.5)); }

.switch-row { display: flex; align-items: center; gap: 16px; cursor: pointer; }
.switch-text { flex: 1; display: flex; flex-direction: column; gap: 3px; font-size: 15px; }
.switch {
  appearance: none; -webkit-appearance: none; position: relative; flex: none; margin: 0;
  width: 44px; height: 26px; border-radius: 13px; cursor: pointer;
  background: color-mix(in srgb, var(--primary-text-color) 28%, transparent); transition: background 0.2s;
}
.switch::after {
  content: ""; position: absolute; top: 3px; inset-inline-start: 3px; width: 20px; height: 20px; border-radius: 50%;
  background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35); transition: transform 0.2s;
}
.switch:checked { background: var(--gd-primary); }
.switch:checked::after { transform: translateX(18px); }
:host(:dir(rtl)) .switch:checked::after { transform: translateX(-18px); }

.text-button {
  align-self: flex-start; height: 36px; padding: 0 12px; margin-inline-start: -12px; border: 0; border-radius: 18px;
  background: none; color: var(--gd-primary-text); font-size: 14px; font-weight: 500; cursor: pointer;
}
.text-button:hover:not(:disabled) { background: color-mix(in srgb, var(--gd-primary) 10%, transparent); }
.text-button:disabled { opacity: 0.45; cursor: default; }
`;

export const cardStyles = `
:host { display: block; ${theme} }
${base}
${card}`;

export const editorStyles = `
:host { display: block; ${theme} }
${base}
${editor}`;
