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
import { msg, t } from '../../i18n';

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
  booting: msg('Booting'),
  charging: msg('Charging'),
  charging_finished: msg('Charging finished'),
  charging_reduced: msg('Charging (reduced)'),
  connected: msg('Vehicle connected'),
  error: msg('Error'),
  negotiating: msg('Negotiating connection'),
  not_connected: msg('Vehicle not connected'),
  ready: msg('Ready to charge'),
  waiting_car: msg('Waiting for car'),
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
const HEAT: Record<TempRole, { hot: number; clear: number }> = {
  handle_temp: { hot: 78, clear: 58 },
  pcb_temp: { hot: 100, clear: 80 },
  mcu_temp: { hot: 85, clear: 65 },
};

/**
 * What the card says about each sensor: its tile's label, its reading in a list, and the alerts'
 * sentences when its heat explains a fault or a reduced current. One sentence per sensor, as the
 * languages it's translated into inflect "the handle" and "the PCB" differently. {temp} is the
 * sensor's reading, {limit} where it has to cool to before the Wall Connector recovers.
 */
const HEAT_TEXT: Record<TempRole, { label: string; reading: string; faultHot: string; faultWarm: string; reducedHot: string; reducedWarm: string }> = {
  handle_temp: {
    label: msg('Handle'),
    reading: msg('handle {temp}'),
    faultHot: msg("The handle is at {temp}, so it's most likely 3 blinks, too hot. It starts again once the handle is below {limit}."),
    faultWarm: msg('The handle is still warm ({temp}), so it may be 3 blinks, too hot. If so, it starts again once the handle is below {limit}.'),
    reducedHot: msg("Charging at reduced current because it's hot: the handle is at {temp}. It holds the current down until the handle is below {limit}, then goes back to full."),
    reducedWarm: msg('Charging at reduced current, probably from heat: the handle is at {temp}. After cutting back for heat, it waits for the handle to cool below {limit}.'),
  },
  pcb_temp: {
    label: msg('PCB'),
    reading: msg('PCB {temp}'),
    faultHot: msg("The PCB is at {temp}, so it's most likely 3 blinks, too hot. It starts again once the PCB is below {limit}."),
    faultWarm: msg('The PCB is still warm ({temp}), so it may be 3 blinks, too hot. If so, it starts again once the PCB is below {limit}.'),
    reducedHot: msg("Charging at reduced current because it's hot: the PCB is at {temp}. It holds the current down until the PCB is below {limit}, then goes back to full."),
    reducedWarm: msg('Charging at reduced current, probably from heat: the PCB is at {temp}. After cutting back for heat, it waits for the PCB to cool below {limit}.'),
  },
  mcu_temp: {
    label: msg('MCU'),
    reading: msg('MCU {temp}'),
    faultHot: msg("The MCU is at {temp}, so it's most likely 3 blinks, too hot. It starts again once the MCU is below {limit}."),
    faultWarm: msg('The MCU is still warm ({temp}), so it may be 3 blinks, too hot. If so, it starts again once the MCU is below {limit}.'),
    reducedHot: msg("Charging at reduced current because it's hot: the MCU is at {temp}. It holds the current down until the MCU is below {limit}, then goes back to full."),
    reducedWarm: msg('Charging at reduced current, probably from heat: the MCU is at {temp}. After cutting back for heat, it waits for the MCU to cool below {limit}.'),
  },
};

type Heat = 'cool' | 'warm' | 'hot';
interface Reading {
  role: TempRole;
  heat: Heat;
  /** °C left before it backs off (negative once past it). */
  margin: number;
}

/** Wi-Fi signal in dBm, in words (in the user's language: called as the card draws), with the icon to match. */
function wifiLevel(dbm: number): { word: string; icon: string; weak: boolean } {
  if (dbm >= -60) return { word: t('strong'), icon: mdiWifiStrength4, weak: false };
  if (dbm >= -70) return { word: t('good'), icon: mdiWifiStrength3, weak: false };
  if (dbm >= -80) return { word: t('fair'), icon: mdiWifiStrength2, weak: false };
  return { word: t('weak'), icon: mdiWifiStrength1, weak: true };
}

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
  protected readonly defaultName = msg('Tesla Universal Wall Connector');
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
    if (!s) return t('Not found');
    const m = this.mode();
    if (m === 'offline') return t('Offline');
    const formatted = this.h?.formatEntityState?.(s);
    const own = STATE_NAMES[s.state];
    const name = formatted && formatted !== s.state ? formatted : own ? t(own) : s.state;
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
        out.push({ icon: mdiWifiOff, tone: 'warn', text: t("Home Assistant can't reach the Wall Connector over Wi-Fi. It still charges on its own.") });
        break;
      case 'fault': {
        let text = t(
          'Fault: charging has stopped. The light bar on the unit says why: solid red is an internal fault (turn the breaker off for 5 s); red blinks count the fault: 1 ground fault, 2 poor ground, 3 too hot, 6 overvoltage, 7 car overcurrent.',
        );
        const worst = this.readings()[0];
        if (worst && worst.heat !== 'cool') {
          const say = HEAT_TEXT[worst.role];
          // Two sentences more, about the sensor nearest to where it backs off.
          text += ` ${t(worst.heat === 'hot' ? say.faultHot : say.faultWarm, { temp: this.tempText(worst.role), limit: this.clearText(worst.role) })}`;
        }
        out.push({ icon: ICON_WARN, tone: 'error', text });
        break;
      }
      case 'reduced': {
        const r = this.readings();
        const worst = r[0];
        let text: string;
        if (!worst) {
          text = t('Charging at reduced current: the Wall Connector is holding the current down, for example because it or the handle is hot, or it is sharing the circuit with another Wall Connector.');
        } else if (worst.heat === 'hot' || worst.heat === 'warm') {
          const say = HEAT_TEXT[worst.role];
          text = t(worst.heat === 'hot' ? say.reducedHot : say.reducedWarm, { temp: this.tempText(worst.role), limit: this.clearText(worst.role) });
        } else {
          const temps = TEMP_ROLES.filter((role) => r.some((x) => x.role === role))
            .map((role) => t(HEAT_TEXT[role].reading, { temp: this.tempText(role) }))
            .join(', ');
          text = t('Charging at reduced current, but not from heat ({temps}). It is more likely sharing the circuit with another Wall Connector.', { temps });
        }
        const hot = worst?.heat === 'hot';
        out.push({ icon: hot ? ICON_WARN : ICON_INFO, tone: hot ? 'warn' : 'info', text });
        break;
      }
      case 'waiting':
        out.push({ icon: ICON_INFO, tone: 'info', text: t("Plugged in, but the car isn't asking for power, for example while it waits for a scheduled charge.") });
        break;
      case 'booting':
        out.push({ icon: ICON_INFO, tone: 'info', text: t('Starting up: every LED lights for a few seconds, then the green ones show the size of its breaker.') });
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
        label: t('Power'),
        icon: mdiFlash,
        value: this.fmt(kw, kw !== undefined && kw < 10 ? 2 : 1),
        unit: 'kW',
        sub: amps !== undefined ? `${this.fmt(amps, 0)} A` : undefined,
        entity: this.eid('power'),
      });
    }
    if (this.ent('session')) {
      out.push({ key: 'session', label: t('Session'), icon: mdiLightningBolt, value: this.fmt(this.kwh('session'), 1), unit: 'kWh', sub: this.plugged() ? t('since plugged in') : t('last session'), entity: this.eid('session') });
    }
    if (this.ent('lifetime')) {
      const e = this.kwh('lifetime');
      const mwh = e !== undefined && e >= 10_000;
      out.push({
        key: 'lifetime',
        label: t('Lifetime'),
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
        label: t(HEAT_TEXT[first].label),
        icon: mdiThermometer,
        value: this.fmt(this.num(first), 0),
        unit: this.tempUnit(first),
        sub: others.length ? others.map((role) => `${t(HEAT_TEXT[role].label)} ${this.fmt(this.num(role), 0)}°`).join(' · ') : undefined,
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
        label: t('Grid'),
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
    let big: string | ReturnType<typeof html>;
    let cls = '';
    let cap = this.statusText();
    let cap2: string | undefined;
    switch (m) {
      case 'charging':
      case 'reduced':
        big = html`${this.fmt(kw, 1)}<span class="u">kW</span>`;
        cap = m === 'reduced' ? t('Charging · reduced') : t('Charging');
        cap2 = [amps !== undefined ? `${this.fmt(amps, 0)} A` : '', session !== undefined ? `${this.fmt(session, 1)} kWh` : ''].filter(Boolean).join(' · ') || undefined;
        break;
      case 'complete':
        big = t('Charged');
        cap2 = session !== undefined ? t('{energy} kWh added', { energy: this.fmt(session, 1) }) : undefined;
        break;
      case 'plugged':
      case 'waiting':
      case 'connecting':
        big = t('Plugged in');
        break;
      case 'fault':
        big = t('Fault');
        cls = 'fault';
        break;
      case 'booting':
        big = t('Starting');
        break;
      case 'offline':
        big = t('Offline');
        cls = 'dim';
        cap = t('No reports');
        break;
      default:
        big = t('Standby');
        cap2 = session !== undefined ? t('Last {energy} kWh', { energy: this.fmt(session, 1) }) : undefined;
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

