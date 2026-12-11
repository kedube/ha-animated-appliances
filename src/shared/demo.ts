import type {
  DeviceRegistryEntry,
  EntityRegistryDisplayEntry,
  HassEntity,
  HomeAssistant,
} from '../ha-types';

/**
 * A simulated Home Assistant used for the card-picker preview, `demo: true`
 * cards and the standalone demo page. Fixtures mimic the real integrations'
 * entities so the same discovery and service-call code paths are exercised.
 */
export interface DemoEntity {
  entity_id: string;
  state: string;
  attributes?: Record<string, any>;
  reg?: Partial<EntityRegistryDisplayEntry>;
}

export interface DemoCtx {
  get(entityId: string): HassEntity | undefined;
  set(entityId: string, state?: string, attributes?: Record<string, any>): void;
  /** Seconds since the simulation started. */
  time: number;
  /** Make a state look as if it has held for `ms` (the demo's hours passing in seconds). */
  backdate?(entityId: string, ms: number): void;
}

export interface DemoFixture {
  device: DeviceRegistryEntry;
  /** Additional devices (accounts, panels, breakers…). */
  extraDevices?: DeviceRegistryEntry[];
  platform: string;
  entities: DemoEntity[];
  /** The integration's actions by domain, as Home Assistant lists them (a card offers one only if it's there). */
  services?: Record<string, string[]>;
  /**
   * Apply a service call. Return true if handled, or `{ response }` for an action that answers (the
   * caller gets it when it asks for the response). Throw to fail it, as the integration would.
   */
  service?(ctx: DemoCtx, domain: string, service: string, data: Record<string, any>): boolean | void | { response: unknown };
  /** Advance the simulation by dt seconds. */
  tick?(ctx: DemoCtx, dt: number): void;
  /** Answer websocket calls (e.g. recorder statistics). */
  ws?(ctx: DemoCtx, msg: Record<string, any>): unknown;
}

type Listener = (snap: HomeAssistant) => void;

export class DemoHass {
  states: Record<string, HassEntity> = {};
  entities: Record<string, EntityRegistryDisplayEntry> = {};
  devices: Record<string, DeviceRegistryEntry> = {};
  services: Record<string, Record<string, unknown>> = {};
  darkMode = false;
  /** The simulated user's language: the browser's, unless the demo page picks one. */
  language = (typeof navigator !== 'undefined' && navigator.language) || 'en-US';
  private fixtures: DemoFixture[] = [];
  private owners = new Map<string, DemoFixture>();
  private listeners = new Set<Listener>();
  private timer?: ReturnType<typeof setInterval>;
  private t0 = Date.now();
  private snap?: HomeAssistant;

  add(fx: DemoFixture): this {
    this.fixtures.push(fx);
    this.devices = { ...this.devices, [fx.device.id]: fx.device };
    for (const d of fx.extraDevices ?? []) this.devices[d.id] = d;
    for (const [domain, list] of Object.entries(fx.services ?? {}))
      this.services = { ...this.services, [domain]: { ...this.services[domain], ...Object.fromEntries(list.map((s) => [s, {}])) } };
    const ents = { ...this.entities };
    const states = { ...this.states };
    const now = new Date().toISOString();
    for (const e of fx.entities) {
      ents[e.entity_id] = {
        entity_id: e.entity_id,
        device_id: fx.device.id,
        platform: fx.platform,
        has_entity_name: true,
        ...e.reg,
      };
      states[e.entity_id] = {
        entity_id: e.entity_id,
        state: e.state,
        attributes: e.attributes ?? {},
        last_changed: now,
        last_updated: now,
      };
      this.owners.set(e.entity_id, fx);
    }
    this.entities = ents;
    this.states = states;
    this.snap = undefined;
    return this;
  }

  private ctx(): DemoCtx {
    return {
      get: (id) => this.states[id],
      set: (id, state, attributes) => this.set(id, state, attributes),
      time: (Date.now() - this.t0) / 1000,
      backdate: (id, ms) => this.backdate(id, ms),
    };
  }

  set(entityId: string, state?: string, attributes?: Record<string, any>): void {
    const prev = this.states[entityId];
    if (!prev) return;
    const nextState = state ?? prev.state;
    const nextAttrs = attributes ? { ...prev.attributes, ...attributes } : prev.attributes;
    if (nextState === prev.state && nextAttrs === prev.attributes) return;
    const now = new Date().toISOString();
    this.states = {
      ...this.states,
      [entityId]: {
        ...prev,
        state: nextState,
        attributes: nextAttrs,
        last_updated: now,
        last_changed: nextState !== prev.state ? now : prev.last_changed,
      },
    };
    this.snap = undefined;
    this.queueEmit();
  }

  /** Make an entity's state look as if it has held for `ms` (an outage that began two days ago). */
  backdate(entityId: string, ms: number): void {
    const prev = this.states[entityId];
    if (!prev) return;
    const at = new Date(Date.now() - ms).toISOString();
    this.states = { ...this.states, [entityId]: { ...prev, last_changed: at, last_updated: at } };
    this.snap = undefined;
    this.queueEmit();
  }

  private emitQueued = false;
  private queueEmit(): void {
    if (this.emitQueued) return;
    this.emitQueued = true;
    queueMicrotask(() => {
      this.emitQueued = false;
      const s = this.snapshot();
      for (const l of this.listeners) l(s);
    });
  }

  setDarkMode(dark: boolean): void {
    this.darkMode = dark;
    this.snap = undefined;
    this.queueEmit();
  }

  setLanguage(language: string): void {
    this.language = language;
    this.snap = undefined;
    this.queueEmit();
  }

  snapshot(): HomeAssistant {
    if (this.snap) return this.snap;
    this.snap = {
      states: this.states,
      entities: this.entities,
      devices: this.devices,
      services: this.services,
      config: {
        unit_system: { temperature: '°F', length: 'mi', volume: 'gal', mass: 'lb' },
        currency: 'USD',
        // The fixtures' statistics start at the browser's midnight, so the demo lives in the browser's zone.
        time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        version: 'demo',
      },
      locale: { language: this.language },
      language: this.language,
      themes: { darkMode: this.darkMode },
      callService: (domain, service, data = {}, target, notifyOnError, returnResponse) => this.callService(domain, service, data, target, notifyOnError, returnResponse),
      callWS: <T>(msg: Record<string, unknown>) => this.callWS<T>(msg),
    };
    return this.snap;
  }

  async callService(
    domain: string,
    service: string,
    data: Record<string, any> = {},
    target?: { entity_id?: string | string[] },
    _notifyOnError?: boolean,
    returnResponse?: boolean,
  ): Promise<unknown> {
    const ids = ([] as string[]).concat(data.entity_id ?? target?.entity_id ?? []);
    const handled = new Set<DemoFixture>();
    let response: unknown;
    const run = (fx: DemoFixture, d: Record<string, any>) => {
      const r = fx.service?.(this.ctx(), domain, service, d);
      if (r && typeof r === 'object') response = r.response;
    };
    for (const id of ids) {
      const fx = this.owners.get(id);
      if (!fx || handled.has(fx)) continue;
      handled.add(fx);
      await new Promise((r) => setTimeout(r, 120)); // feel like a network round trip
      // the fixture's own entities among them, in order (Rachio's start_multiple_zone_schedule runs them all)
      const mine = ids.filter((i) => this.owners.get(i) === fx);
      run(fx, { ...data, entity_id: id, ...(mine.length > 1 ? { entity_ids: mine } : {}) });
    }
    // an integration's action that names a device (a printer, its AMS…) instead of an entity
    if (!ids.length) {
      for (const dev of ([] as string[]).concat(data.device_id ?? [])) {
        const fx = this.fixtures.find((f) => f.device.id === dev || f.extraDevices?.some((d) => d.id === dev));
        if (!fx || handled.has(fx)) continue;
        handled.add(fx);
        await new Promise((r) => setTimeout(r, 120));
        run(fx, { ...data, device_id: dev });
      }
    }
    // one that names the integration's config entry (Elegoo's update_ip)
    if (!ids.length && typeof data.entry_id === 'string') {
      const fx = this.fixtures.find((f) => f.device.config_entries?.includes(data.entry_id) || f.device.primary_config_entry === data.entry_id);
      if (fx && !handled.has(fx)) {
        handled.add(fx);
        await new Promise((r) => setTimeout(r, 120));
        run(fx, data);
      }
    }
    // one that names none of them (Rachio's pause_watering names its controller): the integration's own
    if (!ids.length && data.device_id === undefined && data.entry_id === undefined) {
      for (const fx of this.fixtures) {
        if (fx.platform !== domain || handled.has(fx)) continue;
        handled.add(fx);
        await new Promise((r) => setTimeout(r, 120));
        run(fx, data);
      }
    }
    // as Home Assistant answers: the action's response only when asked for
    return returnResponse ? { context: { id: 'demo' }, response } : undefined;
  }

  async callWS<T>(msg: Record<string, unknown>): Promise<T> {
    for (const fx of this.fixtures) {
      const r = fx.ws?.(this.ctx(), msg as Record<string, any>);
      if (r !== undefined) return r as T;
    }
    return {} as T;
  }

  /** When true, the simulation stops advancing (states stay as set). */
  frozen = false;

  /** Advance every fixture's simulation once. */
  step(dt = 1): void {
    const ctx = this.ctx();
    for (const fx of this.fixtures) fx.tick?.(ctx, dt);
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    if (!this.timer) {
      let last = Date.now();
      this.timer = setInterval(() => {
        const now = Date.now();
        const dt = (now - last) / 1000;
        last = now;
        if (!this.frozen) this.step(dt);
      }, 1000);
    }
    fn(this.snapshot());
    return () => {
      this.listeners.delete(fn);
      if (!this.listeners.size && this.timer) {
        clearInterval(this.timer);
        this.timer = undefined;
      }
    };
  }
}

export function demoDevice(
  id: string,
  manufacturer: string,
  model: string,
  name: string,
  extra: Partial<DeviceRegistryEntry> = {},
): DeviceRegistryEntry {
  return {
    id,
    name,
    name_by_user: null,
    manufacturer,
    model,
    model_id: null,
    sw_version: null,
    hw_version: null,
    serial_number: null,
    area_id: null,
    via_device_id: null,
    ...extra,
  };
}

/** Move `value` toward `target` by at most `rate * dt`. */
export function approach(value: number, target: number, rate: number, dt: number): number {
  const d = target - value;
  const step = rate * dt;
  return Math.abs(d) <= step ? target : value + Math.sign(d) * step;
}
