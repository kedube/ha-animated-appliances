import { css, html, nothing, unsafeCSS } from 'lit';
import type { PropertyValues } from 'lit';
import {
  mdiCarElectric,
  mdiFlash,
  mdiLightningBolt,
  mdiSineWave,
  mdiThermometer,
  mdiWifiOff,
  mdiWifiStrength1,
  mdiWifiStrength2,
  mdiWifiStrength3,
  mdiWifiStrength4,
} from '@mdi/js';
import { ApplianceCard, ICON_INFO, ICON_WARN, type AlertItem, type BaseConfig, type StatItem } from '../../shared/base-card';
import { findDevices, type RoleSpecs } from '../../shared/discovery';
import { cardStyles } from '../../shared/styles';
import { heroStyles } from '../../shared/hero';
import { stubFor } from '../../shared/stub';
import type { HomeAssistant } from '../../ha-types';
import { VB, renderWallConnector, wcStageStyles, type LightMode, type WcView } from './render';
import { WallConnectorStage, type Quality } from './stage';
import { glAvailable, onRestore } from './gl';
import { wallConnectorFixture } from './fixture';
import { faceplateFrom } from './model';

type Role =
  | 'status'
  | 'connected'
  | 'contactor'
  | 'power'
  | 'session'
  | 'lifetime'
  | 'current'
  | 'grid_v'
  | 'grid_hz'
  | 'handle_temp'
  | 'pcb_temp'
  | 'mcu_temp'
  | 'rssi';

export interface WallConnectorConfig extends BaseConfig {
  /** The faceplate: white (as it comes), midnight_silver, deep_blue, red or black (Tesla's colour-matched ones). */
  faceplate?: string;
}

/** What the Wall Connector is doing, from the integration's Status sensor (its EVSE state). */
type Mode = 'offline' | 'booting' | 'idle' | 'connecting' | 'plugged' | 'waiting' | 'charging' | 'reduced' | 'complete' | 'fault';

const MODES: Record<string, Mode> = {
  booting: 'booting',
  not_connected: 'idle',
  connected: 'connecting',
  ready: 'plugged',
  negotiating: 'connecting',
  error: 'fault',
  charging_finished: 'complete',
  waiting_car: 'waiting',
  charging_reduced: 'reduced',
  charging: 'charging',
};

/** The integration's own names for its Status states (its strings.json), for when Home Assistant's aren't to hand. */
const STATE_NAMES: Record<string, string> = {
  booting: 'Booting',
  charging: 'Charging',
  charging_finished: 'Charging finished',
  charging_reduced: 'Charging (reduced)',
  connected: 'Vehicle connected',
  error: 'Error',
  negotiating: 'Negotiating connection',
  not_connected: 'Vehicle not connected',
  ready: 'Ready to charge',
  waiting_car: 'Waiting for car',
};

/** The core Tesla Wall Connector integration (local API, polled every 30 s). */
const PLATFORMS = ['tesla_wall_connector'];

/** The temperature sensors: Tesla's manual puts them at the relays (on the PCB), the microcontroller and the charge handle. */
type TempRole = 'handle_temp' | 'pcb_temp' | 'mcu_temp';
const TEMP_ROLES: TempRole[] = ['handle_temp', 'pcb_temp', 'mcu_temp'];

/**
 * Where each sensor makes the Wall Connector back off, in °C. Tesla publishes
 * none of these: its manual says only that it cuts the current when it runs
 * warm and stops charging if the heat keeps rising (three red blinks). These
 * are from Tessie's catalogue of the car's charge-port alerts, which names the
 * thresholds for the 2012–2020 Model S and X: over `hot` the handle and the
 * PCB cut the current in 25 % steps and the processor stops charging, and each
 * recovers once it is back under `clear`.
 */
const HEAT: Record<TempRole, { hot: number; clear: number; name: string }> = {
  handle_temp: { hot: 78, clear: 58, name: 'handle' },
  pcb_temp: { hot: 100, clear: 80, name: 'PCB' },
  mcu_temp: { hot: 85, clear: 65, name: 'MCU' },
};

type Heat = 'cool' | 'warm' | 'hot';
interface Reading {
  role: TempRole;
  heat: Heat;
  /** °C left before it backs off (negative once past it). */
  margin: number;
}

/** Wi-Fi signal in dBm, in words, with the icon to match. */
function wifiLevel(dbm: number): { word: string; icon: string; weak: boolean } {
  if (dbm >= -60) return { word: 'strong', icon: mdiWifiStrength4, weak: false };
  if (dbm >= -70) return { word: 'good', icon: mdiWifiStrength3, weak: false };
  if (dbm >= -80) return { word: 'fair', icon: mdiWifiStrength2, weak: false };
  return { word: 'weak', icon: mdiWifiStrength1, weak: true };
}

const cap1 = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * A device of the integration. Home Assistant 2026.8 and newer report the model
 * as "Wall Connector" and the part number as the model id; older releases put
 * the part number in the model. Universal Wall Connectors are 1734412-…, the
 * Gen 3 1457768-… (North America) or 1529455-… (Europe).
 */
export function isWallConnector(d: { manufacturer: string; model: string; name: string; modelId: string }): boolean {
  return /tesla/.test(d.manufacturer) || /wall connector/.test(`${d.model} ${d.name}`) || /^\d{7}-\d{2}-[a-z0-9]$/.test(d.modelId || d.model);
}

export class TeslaWallConnectorCard extends ApplianceCard<Role, WallConnectorConfig> {
  static styles = [
    cardStyles,
    heroStyles,
    css`${unsafeCSS(wcStageStyles)}`,
    css`
      :host {
        --aa-accent: #3e6ae1;
      }
      .hero .big.charging {
        color: var(--aa-fg);
      }
      .hero .big.fault {
        color: var(--aa-error);
      }
      .hero .big.dim {
        color: var(--aa-fg2);
      }
    `,
  ];

  protected readonly primaryRole = 'status' as const;
  protected readonly viewBox = VB;
  protected readonly defaultName = 'Tesla Universal Wall Connector';
  protected readonly roleSpecs: RoleSpecs<Role> = {
    status: { domains: ['sensor'], keys: ['status'], deviceClasses: ['enum'], patterns: [/_status$/], filter: (c) => !/code/.test(c.objectId) },
    connected: { domains: ['binary_sensor'], keys: ['vehicle_connected'], deviceClasses: ['plug'], patterns: [/vehicle_connected$/] },
    contactor: { domains: ['binary_sensor'], keys: ['contactor_closed'], deviceClasses: ['battery_charging'], patterns: [/contactor_closed$/] },
    power: { domains: ['sensor'], keys: ['total_power_w'], deviceClasses: ['power'], units: ['W', 'kW'], patterns: [/total_power$/, /_power$/] },
    session: { domains: ['sensor'], keys: ['session_energy_wh'], deviceClasses: ['energy'], patterns: [/session_energy$/] },
    lifetime: {
      domains: ['sensor'],
      keys: ['energy_kwh'],
      deviceClasses: ['energy'],
      patterns: [/_energy$/, /lifetime_energy$/],
      filter: (c) => !/session/.test(c.objectId),
    },
    current: { domains: ['sensor'], keys: ['vehicle_current_a'], deviceClasses: ['current'], units: ['A'], patterns: [/vehicle_current$/] },
    grid_v: { domains: ['sensor'], keys: ['grid_v'], deviceClasses: ['voltage'], units: ['V'], patterns: [/grid_voltage$/] },
    grid_hz: { domains: ['sensor'], keys: ['grid_hz'], deviceClasses: ['frequency'], patterns: [/grid_frequency$/] },
    handle_temp: { domains: ['sensor'], keys: ['handle_temp_c'], deviceClasses: ['temperature'], patterns: [/handle_temperature$/] },
    pcb_temp: { domains: ['sensor'], keys: ['pcba_temp_c'], deviceClasses: ['temperature'], patterns: [/pcb_temperature$/] },
    mcu_temp: { domains: ['sensor'], keys: ['mcu_temp_c'], deviceClasses: ['temperature'], patterns: [/mcu_temperature$/] },
    rssi: { domains: ['sensor'], keys: ['wifi_rssi'], deviceClasses: ['signal_strength'], patterns: [/wifi_rssi$/] },
  };

  private stage?: WallConnectorStage;
  private unRestore?: () => void;
  private ro?: ResizeObserver;

  static getConfigElement() {
    return document.createElement('tesla-wall-connector-card-editor');
  }

  static getStubConfig(hass: HomeAssistant | undefined) {
    return stubFor(hass, PLATFORMS, isWallConnector);
  }

  getCardSize(): number {
    return 7;
  }

  protected demoFixture() {
    return wallConnectorFixture({ simulate: true });
  }

  protected hasPower(): boolean {
    return false;
  }

  protected isOn(): boolean {
    const m = this.mode();
    return m === 'charging' || m === 'reduced';
  }

  protected defaultDevice(h: HomeAssistant): string | undefined {
    return findDevices(h, PLATFORMS, isWallConnector)[0];
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unRestore?.();
    this.unRestore = undefined;
    this.ro?.disconnect();
    this.ro = undefined;
    this.stage = undefined;
  }

  // ---- state ---------------------------------------------------------------------------------------

  private mode(): Mode {
    const s = this.ent('status');
    if (!s || s.state === 'unavailable') return 'offline';
    const m = MODES[s.state];
    if (m) return m;
    // A state the integration doesn't name (newer firmware): go by the plug and the contactor.
    if (this.st('contactor') === 'on') return 'charging';
    return this.st('connected') === 'on' ? 'plugged' : 'idle';
  }

  /** The handle is out of its dock, in a car. */
  private plugged(): boolean {
    if (this.st('connected') === 'on') return true;
    if (this.st('connected') === 'off') return false;
    return ['connecting', 'plugged', 'waiting', 'charging', 'reduced', 'complete'].includes(this.mode());
  }

  /** Power in kW (the integration reports W, shown in kW by default). */
  private kw(): number | undefined {
    const p = this.num('power');
    if (p === undefined) return undefined;
    return this.ent('power')?.attributes.unit_of_measurement === 'W' ? p / 1000 : p;
  }

  private kwh(role: 'session' | 'lifetime'): number | undefined {
    const e = this.num(role);
    if (e === undefined) return undefined;
    const u = this.ent(role)?.attributes.unit_of_measurement;
    return u === 'Wh' ? e / 1000 : u === 'MWh' ? e * 1000 : e;
  }

  private tempUnit(role: TempRole): string {
    return (this.ent(role)?.attributes.unit_of_measurement as string) ?? '°C';
  }

  /** A temperature in °C, whatever unit Home Assistant shows it in (°F on a US-customary system). */
  private toC(v: number, unit: string): number {
    return /F/.test(unit) ? ((v - 32) * 5) / 9 : unit === 'K' ? v - 273.15 : v;
  }

  private fromC(c: number, unit: string): number {
    return /F/.test(unit) ? (c * 9) / 5 + 32 : unit === 'K' ? c + 273.15 : c;
  }

  /** The sensors that report, the one nearest to where it backs off first. */
  private readings(): Reading[] {
    const out: Reading[] = [];
    for (const role of TEMP_ROLES) {
      const v = this.num(role);
      if (v === undefined) continue;
      const c = this.toC(v, this.tempUnit(role));
      const { hot, clear } = HEAT[role];
      out.push({ role, heat: c >= hot ? 'hot' : c >= clear ? 'warm' : 'cool', margin: hot - c });
    }
    return out.sort((a, b) => a.margin - b.margin);
  }

  /** "150 °F": a sensor's reading in its own unit. */
  private tempText(role: TempRole): string {
    return `${this.fmt(this.num(role), 0)} ${this.tempUnit(role)}`;
  }

  /** Where a sensor has to cool to before the Wall Connector recovers, in that sensor's unit. */
  private clearText(role: TempRole): string {
    const u = this.tempUnit(role);
    return `${this.fmt(this.fromC(HEAT[role].clear, u), 0)} ${u}`;
  }

  // ---- the light bar -------------------------------------------------------------------------------

  /** What the light bar shows for the integration's status, per Tesla's light codes (see render.ts). */
  private light(): LightMode {
    switch (this.mode()) {
      case 'offline':
        return 'off';
      case 'booting':
        return 'startup';
      case 'idle':
        return 'standby';
      case 'connecting':
        return 'connecting';
      case 'charging':
      case 'reduced':
        return 'charging';
      case 'fault':
        return 'fault';
      default:
        // plugged in but not charging (ready, waiting for the car, finished): "Blue solid"
        return 'waiting';
    }
  }

  // ---- header / stats / alerts -------------------------------------------------------------------------

  protected statusText(): string {
    const s = this.ent('status');
    if (!s) return 'Not found';
    const m = this.mode();
    if (m === 'offline') return 'Offline';
    const formatted = this.h?.formatEntityState?.(s);
    const name = formatted && formatted !== s.state ? formatted : (STATE_NAMES[s.state] ?? s.state);
    if (m === 'charging' || m === 'reduced') {
      const kw = this.kw();
      return kw !== undefined ? `${name} · ${this.fmt(kw, 1)} kW` : name;
    }
    return name;
  }

  protected alerts(): AlertItem[] {
    const out: AlertItem[] = [];
    switch (this.mode()) {
      case 'offline':
        out.push({ icon: mdiWifiOff, tone: 'warn', text: "Home Assistant can't reach the Wall Connector over Wi-Fi. It still charges on its own." });
        break;
      case 'fault': {
        let text =
          'Fault: charging has stopped. The light bar on the unit says why: solid red is an internal fault (turn the breaker off for 5 s); red blinks count the fault: 1 ground fault, 2 poor ground, 3 too hot, 6 overvoltage, 7 car overcurrent.';
        const worst = this.readings()[0];
        if (worst && worst.heat !== 'cool') {
          const { name } = HEAT[worst.role];
          text +=
            worst.heat === 'hot'
              ? ` The ${name} is at ${this.tempText(worst.role)}, so it's most likely 3 blinks, too hot. It starts again once the ${name} is below ${this.clearText(worst.role)}.`
              : ` The ${name} is still warm (${this.tempText(worst.role)}), so it may be 3 blinks, too hot. If so, it starts again once the ${name} is below ${this.clearText(worst.role)}.`;
        }
        out.push({ icon: ICON_WARN, tone: 'error', text });
        break;
      }
      case 'reduced': {
        const r = this.readings();
        const worst = r[0];
        let text: string;
        if (!worst) {
          text = 'Charging at reduced current: the Wall Connector is holding the current down, for example because it or the handle is hot, or it is sharing the circuit with another Wall Connector.';
        } else if (worst.heat === 'hot') {
          const { name } = HEAT[worst.role];
          text = `Charging at reduced current because it's hot: the ${name} is at ${this.tempText(worst.role)}. It holds the current down until the ${name} is below ${this.clearText(worst.role)}, then goes back to full.`;
        } else if (worst.heat === 'warm') {
          const { name } = HEAT[worst.role];
          text = `Charging at reduced current, probably from heat: the ${name} is at ${this.tempText(worst.role)}. After cutting back for heat, it waits for the ${name} to cool below ${this.clearText(worst.role)}.`;
        } else {
          const temps = TEMP_ROLES.filter((role) => r.some((t) => t.role === role))
            .map((role) => `${HEAT[role].name} ${this.tempText(role)}`)
            .join(', ');
          text = `Charging at reduced current, but not from heat (${temps}). It is more likely sharing the circuit with another Wall Connector.`;
        }
        const hot = worst?.heat === 'hot';
        out.push({ icon: hot ? ICON_WARN : ICON_INFO, tone: hot ? 'warn' : 'info', text });
        break;
      }
      case 'waiting':
        out.push({ icon: ICON_INFO, tone: 'info', text: "Plugged in, but the car isn't asking for power, for example while it waits for a scheduled charge." });
        break;
      case 'booting':
        out.push({ icon: ICON_INFO, tone: 'info', text: 'Starting up: every LED lights for a few seconds, then the green ones show the size of its breaker.' });
        break;
    }
    return out;
  }

  /**
   * Two rows of three: the charging (power, session, lifetime), then the
   * unit's health (temperatures, the grid, Wi-Fi).
   */
  protected stats(): StatItem[] {
    const out: StatItem[] = [];
    const kw = this.kw();
    const amps = this.num('current');
    if (this.ent('power')) {
      out.push({
        key: 'power',
        label: 'Power',
        icon: mdiFlash,
        value: this.fmt(kw, kw !== undefined && kw < 10 ? 2 : 1),
        unit: 'kW',
        sub: amps !== undefined ? `${this.fmt(amps, 0)} A` : undefined,
        entity: this.eid('power'),
      });
    }
    if (this.ent('session')) {
      out.push({ key: 'session', label: 'Session', icon: mdiLightningBolt, value: this.fmt(this.kwh('session'), 1), unit: 'kWh', sub: this.plugged() ? 'since plugged in' : 'last session', entity: this.eid('session') });
    }
    if (this.ent('lifetime')) {
      const e = this.kwh('lifetime');
      const mwh = e !== undefined && e >= 10_000;
      out.push({
        key: 'lifetime',
        label: 'Lifetime',
        icon: mdiCarElectric,
        value: this.fmt(mwh ? e / 1000 : e, mwh ? 1 : 0),
        unit: mwh ? 'MWh' : 'kWh',
        entity: this.eid('lifetime'),
      });
    }
    // The handle's temperature, with the PCB's and the MCU's below it. Once one of them is near or
    // past where the Wall Connector backs off, that one leads, amber or red.
    const worst = this.readings()[0];
    const first = worst && worst.heat !== 'cool' ? worst.role : TEMP_ROLES.find((role) => this.ent(role));
    if (first) {
      const others = TEMP_ROLES.filter((role) => role !== first && this.num(role) !== undefined);
      out.push({
        key: 'temperature',
        label: cap1(HEAT[first].name),
        icon: mdiThermometer,
        value: this.fmt(this.num(first), 0),
        unit: this.tempUnit(first),
        sub: others.length ? others.map((role) => `${cap1(HEAT[role].name)} ${this.fmt(this.num(role), 0)}°`).join(' · ') : undefined,
        tone: worst?.role === first ? (worst.heat === 'hot' ? 'error' : worst.heat === 'warm' ? 'warn' : undefined) : undefined,
        entity: this.eid(first),
      });
    }
    if (this.ent('grid_v') || this.ent('grid_hz')) {
      const volts = this.num('grid_v');
      const hz = this.num('grid_hz');
      // Lead with the voltage; with no reading for it (missing or unavailable), with the frequency.
      const byV = volts !== undefined || hz === undefined ? !!this.ent('grid_v') : false;
      out.push({
        key: 'grid',
        label: 'Grid',
        icon: mdiSineWave,
        value: byV ? this.fmt(volts, 0) : this.fmt(hz, 2),
        unit: byV ? 'V' : 'Hz',
        sub: byV && hz !== undefined ? `${this.fmt(hz, 2)} Hz` : undefined,
        entity: this.eid(byV ? 'grid_v' : 'grid_hz'),
      });
    }
    if (this.ent('rssi')) {
      const dbm = this.num('rssi');
      const level = dbm !== undefined ? wifiLevel(dbm) : undefined;
      out.push({
        key: 'wifi',
        label: 'Wi-Fi',
        icon: level?.icon ?? mdiWifiOff,
        value: this.fmt(dbm, 0),
        unit: (this.ent('rssi')?.attributes.unit_of_measurement as string) ?? 'dBm',
        sub: level?.word,
        tone: level?.weak ? 'warn' : undefined,
        entity: this.eid('rssi'),
      });
    }
    return out;
  }

  // ---- stage ---------------------------------------------------------------------------------------

  private view(): WcView {
    return { light: this.light(), dark: this.dark };
  }

  protected renderStage() {
    return renderWallConnector(this.view(), this.uid, glAvailable());
  }

  protected renderOverlay() {
    if (!this.ent('status')) return nothing;
    const m = this.mode();
    const kw = this.kw();
    const amps = this.num('current');
    const session = this.kwh('session');
    const kwhText = (v: number | undefined, what: string) => (v !== undefined ? `${this.fmt(v, 1)} kWh ${what}` : undefined);
    let big: string | ReturnType<typeof html>;
    let cls = '';
    let cap = this.statusText();
    let cap2: string | undefined;
    switch (m) {
      case 'charging':
      case 'reduced':
        big = html`${this.fmt(kw, 1)}<span class="u">kW</span>`;
        cap = m === 'reduced' ? 'Charging · reduced' : 'Charging';
        cap2 = [amps !== undefined ? `${this.fmt(amps, 0)} A` : '', session !== undefined ? `${this.fmt(session, 1)} kWh` : ''].filter(Boolean).join(' · ') || undefined;
        break;
      case 'complete':
        big = 'Charged';
        cap2 = kwhText(session, 'added');
        break;
      case 'plugged':
      case 'waiting':
      case 'connecting':
        big = 'Plugged in';
        break;
      case 'fault':
        big = 'Fault';
        cls = 'fault';
        break;
      case 'booting':
        big = 'Starting';
        break;
      case 'offline':
        big = 'Offline';
        cls = 'dim';
        cap = 'No reports';
        break;
      default:
        big = 'Standby';
        cap2 = session !== undefined ? `Last ${this.fmt(session, 1)} kWh` : undefined;
    }
    return html`<div class="hero left">
      <div class="big ${cls}">${big}</div>
      <div class="cap">${cap}</div>
      ${cap2 ? html`<div class="cap2">${cap2}</div>` : nothing}
    </div>`;
  }

  private paint(q: Quality): void {
    this.stage?.paint({ plugged: this.plugged(), dark: this.dark, faceplate: faceplateFrom(this._config?.faceplate) }, q, this.animationsEnabled);
  }

  protected updated(changed: PropertyValues): void {
    super.updated(changed);
    if (!this.stage) {
      this.stage = new WallConnectorStage(this.renderRoot);
      this.unRestore = onRestore(() => {
        this.stage?.reset();
        this.paint('final');
      });
      const cv = this.renderRoot.querySelector('canvas.wc-obj');
      if (cv && typeof ResizeObserver !== 'undefined') {
        this.ro = new ResizeObserver(() => this.paint('final'));
        this.ro.observe(cv);
      }
    }
    this.paint('final');
  }
}

