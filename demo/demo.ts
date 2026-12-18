// Standalone showcase: renders every card against a simulated Home Assistant.
import '../src/index';
import { CARDS } from '../src/registry';
import { DemoHass } from '../src/shared/demo';
import { LANGUAGES, resolveLanguage } from '../src/i18n';
import { DASHBOARD_PROPS } from './dashboard';
import { DEMO_FIXTURES } from './fixtures';
import { LOCK_IMAGES } from './lock-images';

// Minimal stand-in for HA's <ha-card>.
if (!customElements.get('ha-card')) {
  customElements.define(
    'ha-card',
    class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = `<style>
          :host{display:block;background:var(--card-background-color);border-radius:var(--ha-card-border-radius,12px);
          border:1px solid var(--divider-color);color:var(--primary-text-color);box-shadow:var(--ha-card-box-shadow,none)}
        </style><slot></slot>`;
      }
    },
  );
}

const params = new URLSearchParams(location.search);
const only = params.get('card');
const width = params.get('width');
const dark = params.get('theme') === 'dark' || (!params.get('theme') && matchMedia('(prefers-color-scheme: dark)').matches);
document.documentElement.classList.toggle('dark', dark);

const hass = new DemoHass();
hass.darkMode = dark;
// ?lang=de: the simulated user's language (the browser's when not given)
const lang = params.get('lang');
if (lang) hass.language = lang;
const picker = document.getElementById('lang') as HTMLSelectElement | null;
if (picker) {
  picker.value = LANGUAGES.find((l) => l === resolveLanguage(hass.language)) ?? 'en';
  picker.addEventListener('change', () => {
    hass.setLanguage(picker.value);
    const url = new URL(location.href);
    url.searchParams.set('lang', picker.value);
    history.replaceState(null, '', url);
  });
}
for (const fx of new Set(DEMO_FIXTURES.map((f) => f.fixture))) hass.add(fx);

const grid = document.getElementById('grid')!;
// ?width=440: columns that wide too, so a card's neighbour doesn't overlap it
if (width) grid.style.gridTemplateColumns = `repeat(auto-fill, ${width}px)`;
const cards: Array<HTMLElement & { hass?: unknown; setConfig(c: unknown): void }> = [];
for (const fx of DEMO_FIXTURES) {
  const def = CARDS.find((c) => c.type === fx.type);
  if (!def || (only && !def.type.startsWith(only))) continue;
  const wrap = document.createElement('section');
  wrap.className = `slot ${fx.wide ? 'wide' : ''}`;
  if (width) wrap.style.width = `${width}px`;
  const el = document.createElement(def.type) as any;
  el.setConfig({ type: `custom:${def.type}`, device: fx.fixture.device.id, ...(fx.config ?? {}) });
  Object.assign(el, DASHBOARD_PROPS);
  wrap.appendChild(el);
  grid.appendChild(wrap);
  cards.push(el);
}

hass.subscribe((snap) => {
  for (const c of cards) c.hass = snap;
});

document.getElementById('theme')?.addEventListener('click', () => {
  const d = !document.documentElement.classList.contains('dark');
  document.documentElement.classList.toggle('dark', d);
  hass.setDarkMode(d);
});

// For scripted screenshots / manual poking from the console.
(window as any).demo = {
  hass,
  set: (id: string, state?: string, attrs?: Record<string, unknown>) => hass.set(id, state, attrs),
  call: (d: string, s: string, data: Record<string, unknown>) => hass.callService(d, s, data),
  lockImages: LOCK_IMAGES,
  dashboardProps: DASHBOARD_PROPS,
};
document.body.dataset.ready = '1';
