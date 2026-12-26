import type { EditorSpec } from './shared/editor';
import { msg } from './i18n';
import { LevoitClassic300sCard } from './cards/levoit/card';
import { GoveeH7152Card } from './cards/govee/card';
import { DysonPureCoolCard } from './cards/dyson/card';
import { ReveloMeterCard } from './cards/revelo/card';
import { Ac250GasMeterCard } from './cards/ac250/card';
import { NeptuneWaterMeterCard } from './cards/neptune/card';
import { SamsungS95bCard } from './cards/samsung/card';
import { KiddeHd135fCard } from './cards/kidde/card';
import { WithingsBodyPlusCard } from './cards/withings/card';
import { AqaraWaterLeakCard } from './cards/aqara/card';
import { ZoozZac36Card } from './cards/zooz/card';
import { NestProtectCard } from './cards/nest/card';
import { TeslaWallConnectorCard } from './cards/tesla/card';
import { VitalWalkCard } from './cards/vitalwalk/card';
import { BambuX1CarbonCard } from './cards/bambu/card';
import { ElegooSaturnCard } from './cards/elegoo/card';
import { SonosEra300Card, SonosOneCard } from './cards/sonos/card';
import { MarantzNa6006Card } from './cards/marantz/card';
import { XboxSeriesXCard } from './cards/xbox/card';
import { XBOX_ACCOUNT_MODEL, XBOX_CONSOLE_MODELS } from './cards/xbox/discovery';
import { Rachio3Card } from './cards/rachio/card';
import { DoorLockCard } from './cards/lock/card';
import { DoorLockCardEditor } from './cards/lock/editor';
import { KEYPAD_TYPE, StandingDeskCard } from './cards/desk/card';
import { StandingDeskCardEditor } from './cards/desk/editor';
import { StandingDeskKeypad } from './cards/desk/keypad-element';
import { CARD_TYPE as GARAGE_TYPE, GarageDoorCard } from './cards/garage/card';
import { GarageDoorCardEditor } from './cards/garage/editor';
import { DRYER_TYPE, GeDryerCard, GeWasherCard, WASHER_TYPE } from './cards/ge-laundry/card';
import { FINISHES, FINISH_IDS } from './cards/ge-laundry/finish';

export interface CardDef {
  type: string;
  ctor: CustomElementConstructor;
  name: string;
  description: string;
  /** The shared device editor's spec, or a card's own editor element. */
  editor: EditorSpec | CustomElementConstructor;
  /** Other elements the card draws with (the desk's keypad). */
  elements?: Record<string, CustomElementConstructor>;
  /** Older names the card also answers to, left out of the card picker. */
  aliases?: string[];
}

/** The GE washer's and dryer's finish: from the model number, or one of GE's. */
const GE_FINISH = {
  name: 'finish',
  selector: {
    select: {
      mode: 'dropdown',
      options: [{ value: 'auto', label: msg('From the model number') }, ...FINISH_IDS.map((id) => ({ value: id, label: FINISHES[id].name }))],
    },
  },
};
const GE_FINISH_HELP =
  msg('Read from the model number when left empty: its last two letters, WW White, SN Satin Nickel, RS Sapphire Blue, DG Diamond Gray, DS Carbon Graphite, GN Jade Green.');

export const CARDS: CardDef[] = [
  {
    type: 'levoit-classic-300s-card',
    ctor: LevoitClassic300sCard,
    name: msg('Levoit Classic 300S'),
    description: msg('Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.'),
    editor: {
      integrations: ['vesync'],
      roles: [
        { name: 'humidifier', label: msg('Humidifier'), domain: ['humidifier'] },
        { name: 'humidity', label: msg('Humidity sensor'), domain: ['sensor'] },
        { name: 'mist_level', label: msg('Mist level'), domain: ['number'] },
        { name: 'night_light', label: msg('Night light'), domain: ['select', 'light', 'number'] },
        { name: 'display', label: msg('Display switch'), domain: ['switch'] },
        { name: 'auto_off', label: msg('Auto off switch'), domain: ['switch'] },
        { name: 'water_lacks', label: msg('Low water sensor'), domain: ['binary_sensor'] },
        { name: 'tank_lifted', label: msg('Tank lifted sensor'), domain: ['binary_sensor'] },
      ],
    },
  },
  {
    type: 'govee-h7152-card',
    ctor: GoveeH7152Card,
    name: msg('Govee H7152 Dehumidifier'),
    description: msg('Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.'),
    editor: {
      integrations: ['govee', 'goveelife', 'mqtt'],
      roles: [
        { name: 'humidifier', label: msg('Dehumidifier'), domain: ['humidifier'] },
        { name: 'humidity', label: msg('Room humidity sensor'), domain: ['sensor'] },
        { name: 'temperature', label: msg('Temperature sensor'), domain: ['sensor'] },
        { name: 'drain_mode', label: msg('Drain mode sensor (pump/tank)'), domain: ['sensor'] },
        { name: 'water_full', label: msg('Water tank full sensor'), domain: ['binary_sensor'] },
        { name: 'clear_alert', label: msg('Clear water alert button'), domain: ['button'] },
        { name: 'pump_fault', label: msg('Pump state (fault) sensor'), domain: ['binary_sensor'] },
        { name: 'power', label: msg('Power sensor (smart plug, optional)'), domain: ['sensor'] },
        { name: 'energy', label: msg('Energy sensor (smart plug, optional)'), domain: ['sensor'] },
      ],
      extra: [{ name: 'compressor_watts', selector: { number: { min: 20, max: 600, step: 10, unit_of_measurement: 'W', mode: 'box' } } }],
      labels: { compressor_watts: msg('Compressor threshold (plug watts)') },
      helpers: { compressor_watts: msg('Power draw above this means the compressor is running. Default 150 W.') },
    },
  },
  {
    type: 'dyson-pure-cool-card',
    ctor: DysonPureCoolCard,
    name: msg('Dyson Pure Cool Tower (TP04)'),
    description: msg('Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.'),
    editor: {
      integrations: ['hass_dyson'],
      roles: [
        { name: 'fan', label: msg('Fan'), domain: ['fan'] },
        { name: 'pm25', label: msg('PM2.5 sensor'), domain: ['sensor'] },
        { name: 'pm10', label: msg('PM10 sensor'), domain: ['sensor'] },
        { name: 'voc', label: msg('VOC sensor'), domain: ['sensor'] },
        { name: 'no2', label: msg('NO₂ sensor'), domain: ['sensor'] },
        { name: 'temperature', label: msg('Temperature sensor'), domain: ['sensor'] },
        { name: 'humidity', label: msg('Humidity sensor'), domain: ['sensor'] },
        { name: 'aqi_category', label: msg('Air quality category sensor'), domain: ['sensor'] },
        { name: 'hepa', label: msg('HEPA filter life'), domain: ['sensor'] },
        { name: 'carbon', label: msg('Carbon filter life'), domain: ['sensor'] },
        { name: 'night_mode', label: msg('Night mode switch'), domain: ['switch'] },
        { name: 'monitoring', label: msg('Continuous monitoring switch'), domain: ['switch'] },
        { name: 'oscillation', label: msg('Oscillation select'), domain: ['select'] },
        { name: 'sleep_timer', label: msg('Sleep timer'), domain: ['number'] },
        { name: 'filter_replace', label: msg('Filter replacement sensor'), domain: ['binary_sensor'] },
        { name: 'aqi', label: msg("Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)"), domain: ['sensor'] },
        { name: 'dominant_pollutant', label: msg("Dominant pollutant (the purifier's own)"), domain: ['sensor'] },
        { name: 'outdoor_aqi', label: msg("Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual…)"), domain: ['sensor'] },
        { name: 'outdoor_pollutant', label: msg('Outdoor dominant pollutant'), domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white_silver', label: msg('White / Silver') },
                { value: 'iron_blue', label: msg('Iron / Blue') },
                { value: 'black_nickel', label: msg('Black / Nickel') },
              ],
            },
          },
        },
        { name: 'history_hours', selector: { number: { min: 0, max: 72, mode: 'box', unit_of_measurement: 'h' } } },
      ],
      labels: { finish: msg('Colour'), history_hours: msg('Particulate history') },
      helpers: { finish: msg('Match the finish of your tower.'), history_hours: msg('Hours of PM2.5 in the chart (24 by default, 0 hides it).') },
    },
  },
  {
    type: 'revelo-meter-card',
    ctor: ReveloMeterCard,
    name: msg('Landis+Gyr Revelo Electric Meter'),
    description: msg('Animated Revelo smart meter: its live reading from an SDR meter reader, National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.'),
    editor: {
      integrations: ['national_grid_us', 'mqtt'],
      roles: [
        { name: 'power', label: msg('Live power sensor (default: LDATA grid CT or panel total)'), domain: ['sensor'] },
        { name: 'daily', label: msg('Energy today sensor (default: LDATA daily consumption)'), domain: ['sensor'] },
        { name: 'reading', label: msg('Meter register / lifetime kWh sensor'), domain: ['sensor'] },
        { name: 'cost_today', label: msg("Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)"), domain: ['sensor'] },
        { name: 'usage_bill', label: msg('Last billing usage'), domain: ['sensor'] },
        { name: 'cost_bill', label: msg('Last billing cost'), domain: ['sensor'] },
        { name: 'rate', label: msg('Average cost per kWh'), domain: ['sensor'] },
        { name: 'bill_amount', label: msg('Current bill amount'), domain: ['sensor'] },
      ],
      extra: [
        { name: 'panel', selector: { device: { filter: [{ integration: 'ldata' }] } } },
        { name: 'meter_reading', selector: { number: { mode: 'box', step: 1, min: 0, unit_of_measurement: 'kWh' } } },
        { name: 'meter_reading_date', selector: { date: {} } },
        { name: 'reading_offset', selector: { number: { mode: 'box', step: 0.1, unit_of_measurement: 'kWh' } } },
        { name: 'circuits', selector: { number: { min: 0, max: 20, mode: 'box' } } },
        { name: 'history_days', selector: { number: { min: 0, max: 31, mode: 'box' } } },
      ],
      labels: {
        device: msg('Electric meter (National Grid or MQTT)'),
        panel: msg('Leviton LDATA panel'),
        meter_reading: msg('Your meter reading (kWh)'),
        meter_reading_date: msg('Date of that reading'),
        reading_offset: msg('Fine adjustment'),
        circuits: msg('Circuits to list'),
        history_days: msg('Days of history'),
      },
      helpers: {
        device: msg('National Grid’s meter, or the one your SDR meter reader publishes. The card finds both and uses them together, so pick one only if it chose the wrong one.'),
        meter_reading: msg('The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.'),
        reading_offset: msg('Optional kWh added on top, if the display drifts from your meter.'),
      },
    },
  },
  {
    type: 'ac250-gas-meter-card',
    ctor: Ac250GasMeterCard,
    name: msg('Sensus R-275 / American Meter AC-250 Gas Meter'),
    description: msg('Animated Sensus R-275 or Honeywell / American Meter AC-250: number wheels that turn as gas burns, spinning test dials, its live reading from an SDR meter reader, National Grid usage and cost, live burner data from ViCare.'),
    editor: {
      integrations: ['national_grid_us', 'mqtt'],
      roles: [
        { name: 'burner', label: msg('Boiler burner sensor (ViCare)'), domain: ['binary_sensor'] },
        { name: 'modulation', label: msg('Burner modulation (ViCare)'), domain: ['sensor'] },
        { name: 'gas_heating_today', label: msg('Heating gas today (ViCare)'), domain: ['sensor'] },
        { name: 'gas_dhw_today', label: msg('Hot water gas today (ViCare)'), domain: ['sensor'] },
        { name: 'gas_total_today', label: msg('Total gas today (ViCare)'), domain: ['sensor'] },
        { name: 'reading', label: msg('Meter register sensor (ft³, CCF, m³ or therms)'), domain: ['sensor'] },
        { name: 'flow', label: msg('Live gas flow sensor (ft³/h)'), domain: ['sensor'] },
        { name: 'usage_bill', label: msg('Last billing usage'), domain: ['sensor'] },
        { name: 'cost_bill', label: msg('Last billing cost'), domain: ['sensor'] },
        { name: 'rate', label: msg('Average cost per therm'), domain: ['sensor'] },
      ],
      extra: [
        { name: 'boiler', selector: { device: { filter: [{ integration: 'vicare' }] } } },
        { name: 'boiler_input', selector: { number: { min: 20000, max: 400000, step: 1000, mode: 'box', unit_of_measurement: 'BTU/h' } } },
        {
          name: 'model',
          selector: {
            select: { mode: 'dropdown', options: [{ value: 'r275', label: 'Sensus R-275' }, { value: 'ac250', label: 'American Meter AC-250' }] },
          },
        },
        {
          name: 'index',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'counter', label: msg('Number wheels') },
                { value: 'dials', label: msg('Four pointer dials') },
              ],
            },
          },
        },
        { name: 'meter_reading', selector: { number: { mode: 'box', step: 1, min: 0, unit_of_measurement: 'CCF' } } },
        { name: 'meter_reading_date', selector: { date: {} } },
        { name: 'therm_factor', selector: { number: { min: 0.9, max: 1.2, step: 0.001, mode: 'box' } } },
        { name: 'burners', selector: { entity: { multiple: true, domain: ['climate', 'water_heater', 'binary_sensor', 'switch', 'input_boolean'] } } },
        { name: 'burner_cfh', selector: { number: { min: 5, max: 250, mode: 'box', unit_of_measurement: 'ft³/h' } } },
        { name: 'reading_offset', selector: { number: { mode: 'box', step: 1, unit_of_measurement: 'CCF' } } },
        { name: 'ert', selector: { boolean: {} } },
        {
          name: 'dial_animation',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'replay', label: msg('Replay the day’s gas every minute') },
                { value: 'live', label: msg('Real time only') },
              ],
            },
          },
        },
        { name: 'history_days', selector: { number: { min: 0, max: 31, mode: 'box' } } },
      ],
      labels: {
        device: msg('Gas meter (National Grid or MQTT)'),
        boiler: msg('Viessmann boiler (ViCare)'),
        boiler_input: msg('Boiler input rating'),
        model: msg('Model'),
        index: msg('How the meter reads'),
        meter_reading: msg('Your meter reading (CCF)'),
        meter_reading_date: msg('Date of that reading'),
        burners: msg('Other gas appliances (without ViCare)'),
        burner_cfh: msg('Flow per running appliance'),
        therm_factor: msg('Therm factor (therms per CCF, from your bill)'),
        reading_offset: msg('Fine adjustment'),
        ert: msg('Show the ERT radio module (AC-250)'),
        dial_animation: msg('Counter or dial animation'),
        history_days: msg('Days of history'),
      },
      helpers: {
        device: msg('National Grid’s meter, or the one your SDR meter reader publishes. The card finds both and uses them together, so pick one only if it chose the wrong one.'),
        boiler_input: msg('Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.'),
        meter_reading: msg('The four numbers in the windows, without the printed 00 (on a dial meter, the four large dials left to right), or "Present reading" on your bill. The card keeps counting from there.'),
        burners: msg('Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.'),
        dial_animation: msg('At real speed the counter or dials barely move (the last number changes about every 2 hours at 50 ft³/h), so by default they replay the day’s gas once a minute.'),
      },
    },
  },
  {
    type: 'neptune-water-meter-card',
    ctor: NeptuneWaterMeterCard,
    name: msg('Neptune E-Coder Water Meter'),
    description: msg('Animated Neptune E-Coder register, read by a software radio (SDR): the display wakes, tests itself and counts up with each reading, with the flow, daily use, and leak and reverse-flow warnings.'),
    editor: {
      integrations: ['mqtt'],
      roles: [
        { name: 'reading', label: msg('Meter reading sensor'), domain: ['sensor'] },
        { name: 'last_seen', label: msg('Last seen (when the radio was last heard)'), domain: ['sensor'] },
        { name: 'flow', label: msg('Flow rate sensor (gal/min or L/min), if you have one'), domain: ['sensor'] },
        { name: 'leak_now', label: msg('Leak in the last 24 hours (LeakNow)'), domain: ['sensor', 'binary_sensor'] },
        { name: 'leak', label: msg('Days with a leak (Leak)'), domain: ['sensor', 'binary_sensor'] },
        { name: 'backflow', label: msg('Reverse flow (BackFlow)'), domain: ['sensor', 'binary_sensor'] },
        { name: 'no_use', label: msg('Days without use (NoUse)'), domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'register',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: msg('From the reading’s unit') },
                { value: 'gallons', label: msg('Gallons') },
                { value: 'cubic_feet', label: msg('Cubic feet') },
                { value: 'cubic_meters', label: msg('Cubic meters') },
              ],
            },
          },
        },
        { name: 'multiplier', selector: { number: { mode: 'box', min: 0, step: 'any' } } },
        { name: 'reading_offset', selector: { number: { mode: 'box', step: 'any' } } },
        { name: 'history_days', selector: { number: { min: 0, max: 31, mode: 'box' } } },
      ],
      labels: {
        device: msg('Water meter (MQTT device)'),
        register: msg('What the register counts in'),
        multiplier: msg('Reading multiplier'),
        reading_offset: msg('Fine adjustment'),
        history_days: msg('Days of history'),
      },
      helpers: {
        device: msg('The meter as the ESP32 SDR Meter Reader, rtlamr2mqtt, amr2mqtt or rtl_433 publishes it. rtl_433 lists every Neptune meter in range, so check that the ID is the one on yours.'),
        register: msg('It’s printed under the meter’s display.'),
        multiplier: msg('Only if the reading is off by a factor. A sensor without a unit is taken as the radio’s bare count, in tenths of a gallon.'),
        reading_offset: msg('Added to the reading, in the register’s unit, so that it matches the meter’s display.'),
      },
    },
  },
  {
    type: 'samsung-s95b-card',
    ctor: SamsungS95bCard,
    name: msg('Samsung S95B QD-OLED TV'),
    description: msg('Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.'),
    editor: {
      integrations: ['samsungtv', 'samsungtv_smart', 'smartthings'],
      roles: [
        { name: 'media', label: msg('Media player'), domain: ['media_player'] },
        { name: 'remote', label: msg('Remote (for the d-pad)'), domain: ['remote'] },
        { name: 'picture_mode', label: msg('Picture mode select (SmartThings)'), domain: ['select'] },
        { name: 'channel', label: msg('TV channel sensor (SmartThings)'), domain: ['sensor'] },
        { name: 'channel_name', label: msg('TV channel / app sensor (SmartThings)'), domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'model',
          selector: { select: { mode: 'dropdown', options: [{ value: 'S95BA', label: 'S95BA' }, { value: 'S95BD', label: msg('S95BD (with Slim Fit camera)') }] } },
        },
        {
          name: 'size',
          selector: { select: { mode: 'dropdown', options: [{ value: '55', label: '55"' }, { value: '65', label: '65"' }] } },
        },
        { name: 'show_camera', selector: { boolean: {} } },
        { name: 'mac', selector: { text: {} } },
      ],
      labels: { model: msg('Model'), size: msg('Screen size'), show_camera: msg('Show the Slim Fit camera'), mac: msg('MAC address for Wake-on-LAN (optional)') },
      helpers: {
        size: msg('Read from the model number (QN55… / QN65…) when left empty. The stand is the same on both sizes, so it looks wider under the 55".'),
        mac: msg('Only needed if the integration cannot turn the TV on and wake_on_lan is set up.'),
      },
    },
  },
  {
    type: 'kidde-hd135f-card',
    ctor: KiddeHd135fCard,
    name: msg('Kidde HD135F Heat Alarm'),
    description:
      msg('Animated Kidde HD135F 135 °F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.'),
    editor: {
      integrations: ['zwave_js', 'kidde', 'kidde_homesafe', 'zha', 'mqtt', 'esphome', 'shelly', 'konnected'],
      roles: [
        { name: 'alarm', label: msg('Alarm signal (on = sounding)'), domain: ['binary_sensor'] },
        { name: 'temperature', label: msg('Temperature near the alarm'), domain: ['sensor'] },
        { name: 'power', label: msg('AC power sensor (on = powered)'), domain: ['binary_sensor'] },
        { name: 'battery', label: msg('Bridge battery'), domain: ['sensor', 'binary_sensor'] },
        { name: 'battery_low', label: msg('Bridge low-battery sensor'), domain: ['binary_sensor'] },
        { name: 'test', label: msg('Test button (smart alarm)'), domain: ['button'] },
        { name: 'hush', label: msg('Hush button (smart alarm)'), domain: ['button'] },
        { name: 'problem', label: msg('Problem sensor'), domain: ['binary_sensor'] },
        { name: 'tamper', label: msg('Tamper sensor'), domain: ['binary_sensor'] },
        { name: 'connectivity', label: msg('Bridge connectivity or node status'), domain: ['binary_sensor', 'sensor'] },
      ],
      extra: [{ name: 'date_code', selector: { date: {} } }],
      labels: {
        device: msg('Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)'),
        date_code: msg('Date code (back of the alarm) or install date'),
      },
      helpers: { date_code: msg('Kidde says to replace the alarm 10 years after this date. The card shows when that is.') },
    },
  },
  {
    type: 'withings-body-plus-card',
    ctor: WithingsBodyPlusCard,
    name: msg('Withings Body+ Scale'),
    description: msg('Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.'),
    editor: {
      integrations: ['withings'],
      roles: [
        { name: 'weight', label: msg('Weight'), domain: ['sensor'] },
        { name: 'fat_ratio', label: msg('Fat ratio (%)'), domain: ['sensor'] },
        { name: 'fat_mass', label: msg('Fat mass'), domain: ['sensor'] },
        { name: 'fat_free_mass', label: msg('Fat-free mass'), domain: ['sensor'] },
        { name: 'muscle_mass', label: msg('Muscle mass'), domain: ['sensor'] },
        { name: 'bone_mass', label: msg('Bone mass'), domain: ['sensor'] },
        { name: 'hydration', label: msg('Hydration (water mass, disabled by default)'), domain: ['sensor'] },
        { name: 'height', label: msg('Height (for BMI, disabled by default)'), domain: ['sensor'] },
        { name: 'steps', label: msg('Steps today'), domain: ['sensor'] },
        { name: 'step_goal', label: msg('Step goal'), domain: ['sensor'] },
        { name: 'weight_goal', label: msg('Weight goal'), domain: ['sensor'] },
        { name: 'battery', label: msg('Scale battery'), domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: { select: { mode: 'dropdown', options: [{ value: 'black', label: msg('Black') }, { value: 'white', label: msg('White') }] } },
        },
        { name: 'shortname', selector: { text: {} } },
        { name: 'weather', selector: { entity: { domain: ['weather'] } } },
        {
          name: 'screens',
          selector: {
            select: {
              multiple: true,
              mode: 'list',
              options: [
                { value: 'fat', label: msg('Fat %') },
                { value: 'water', label: msg('Water % (needs the Hydration sensor)') },
                { value: 'bone', label: msg('Bone mass') },
                { value: 'muscle', label: msg('Muscle mass') },
                { value: 'bmi', label: msg('BMI (needs the Height sensor)') },
                { value: 'weather', label: msg('Weather (needs a weather entity)') },
                { value: 'trend', label: msg('Weight trend') },
                { value: 'steps', label: msg('Steps') },
              ],
            },
          },
        },
      ],
      labels: {
        device: msg('Body+ scale or Withings account'),
        finish: msg('Colour'),
        shortname: msg('Name on the display (3 letters)'),
        weather: msg('Weather entity (for the Weather screen)'),
        screens: msg('Screens after the weight'),
      },
      helpers: {
        device: msg('Either works: the card finds the other one (the measurements live on the account device).'),
        shortname: msg('Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.'),
        screens: msg('Leave empty for the scale’s default order: fat, water, bone, muscle, weather, trend, steps.'),
        stage_tap: msg('On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight’s details instead).'),
      },
    },
  },
  {
    type: 'aqara-water-leak-card',
    ctor: AqaraWaterLeakCard,
    name: msg('Aqara Water Leak Sensor'),
    description:
      msg('Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.'),
    editor: {
      integrations: ['zha', 'mqtt', 'homekit_controller', 'matter'],
      roles: [
        { name: 'leak', label: msg('Leak sensor (moisture)'), domain: ['binary_sensor'] },
        { name: 'battery', label: msg('Battery %'), domain: ['sensor'] },
        { name: 'battery_low', label: msg('Battery low sensor'), domain: ['binary_sensor'] },
        { name: 'voltage', label: msg('Battery voltage sensor'), domain: ['sensor'] },
        { name: 'temperature', label: msg('Device temperature (the sensor’s own)'), domain: ['sensor'] },
        { name: 'linkquality', label: msg('Link quality (LQI)'), domain: ['sensor'] },
        { name: 'rssi', label: msg('Signal strength (RSSI)'), domain: ['sensor'] },
        { name: 'last_seen', label: msg('Last seen sensor'), domain: ['sensor'] },
        { name: 'identify', label: msg('Identify button'), domain: ['button'] },
      ],
      extra: [{ name: 'invert', selector: { boolean: {} } }],
      labels: { invert: msg('Wet when the sensor reads off / closed') },
      helpers: {
        invert: msg('For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit).'),
      },
    },
  },
  {
    type: 'zooz-zac36-card',
    ctor: ZoozZac36Card,
    name: msg('Zooz Titan Valve Actuator'),
    description:
      msg('Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.'),
    editor: {
      integrations: ['zwave_js'],
      roles: [
        { name: 'valve', label: msg('Valve switch (or a valve entity)'), domain: ['switch', 'valve'] },
        { name: 'position', label: msg('Valve position sensor ("On / Open")'), domain: ['binary_sensor'] },
        { name: 'leak', label: msg('Water leak sensor (wired probe)'), domain: ['binary_sensor'] },
        { name: 'temperature', label: msg('Air temperature'), domain: ['sensor'] },
        { name: 'freeze', label: msg('Underheat (freeze) alarm'), domain: ['binary_sensor'] },
        { name: 'overheat', label: msg('Overheat alarm'), domain: ['binary_sensor'] },
        { name: 'jammed', label: msg('Valve jammed'), domain: ['binary_sensor'] },
        { name: 'mains', label: msg('AC mains re-connected'), domain: ['binary_sensor'] },
        { name: 'mains_lost', label: msg('AC mains disconnected'), domain: ['binary_sensor'] },
        { name: 'battery', label: msg('Backup battery level'), domain: ['sensor'] },
        { name: 'battery_low', label: msg('Back-up battery is low'), domain: ['binary_sensor'] },
        { name: 'battery_missing', label: msg('Back-up battery disconnected'), domain: ['binary_sensor'] },
        { name: 'led', label: msg('LED brightness (setting 66)'), domain: ['number'] },
        { name: 'invert_report', label: msg('Invert water valve report (setting 17)'), domain: ['select', 'switch'] },
        { name: 'leak_close', label: msg('Valve control on leak (setting 51)'), domain: ['select', 'switch'] },
      ],
      extra: [
        {
          name: 'invert',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: msg('Automatic (setting 17, or learn from "On / Open")') },
                { value: 'off', label: msg('Switch on = open') },
                { value: 'on', label: msg('Switch on = closed (setting 17 enabled)') },
              ],
            },
          },
        },
        { name: 'freeze_temp', selector: { number: { mode: 'box', step: 0.5 } } },
      ],
      labels: { invert: msg('Valve switch polarity'), freeze_temp: msg('Early freeze warning at') },
      helpers: {
        invert:
          msg('Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.'),
        freeze_temp:
          msg("Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for °F), before the Titan's freeze alarm at 32 °F."),
      },
    },
  },
  {
    type: 'nest-protect-card',
    ctor: NestProtectCard,
    name: msg('Nest Protect'),
    description:
      msg('Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.'),
    editor: {
      integrations: ['nest_protect', 'starling_home_hub', 'homekit_controller'],
      roles: [
        { name: 'smoke', label: msg('Smoke status'), domain: ['binary_sensor'] },
        { name: 'co', label: msg('CO status'), domain: ['binary_sensor'] },
        { name: 'heat', label: msg('Heat status'), domain: ['binary_sensor'] },
        { name: 'smoke_state', label: msg('Smoke alarm state (ok, testing, warning, emergency)'), domain: ['sensor'] },
        { name: 'co_state', label: msg('CO alarm state (ok, testing, warning, emergency)'), domain: ['sensor'] },
        { name: 'hushed', label: msg('Alarm hushed'), domain: ['binary_sensor'] },
        { name: 'online', label: msg('Online'), domain: ['binary_sensor'] },
        { name: 'battery', label: msg('Battery level'), domain: ['sensor'] },
        { name: 'battery_health', label: msg('Battery health (on = replace)'), domain: ['binary_sensor'] },
        { name: 'line_power', label: msg('Line power (wired Protects)'), domain: ['binary_sensor'] },
        { name: 'replace_by', label: msg('Replace by'), domain: ['sensor'] },
        { name: 'co_peak', label: msg('CO previous peak'), domain: ['sensor'] },
        { name: 'co_level', label: msg('CO level now (ppm)'), domain: ['sensor'] },
        { name: 'manual_test', label: msg('Last manual test (disabled by default)'), domain: ['sensor'] },
        { name: 'removed', label: msg('Removed from base (disabled by default)'), domain: ['binary_sensor'] },
        { name: 'pathlight', label: msg('Pathlight switch'), domain: ['switch'] },
        { name: 'pathlight_always', label: msg('Pathlight always on switch'), domain: ['switch'] },
        { name: 'nightly_promise', label: msg('Nightly Promise switch'), domain: ['switch'] },
        { name: 'heads_up', label: msg('Heads-Up switch'), domain: ['switch'] },
        { name: 'steam_check', label: msg('Steam Check switch'), domain: ['switch'] },
        { name: 'brightness', label: msg('Night light brightness'), domain: ['select'] },
      ],
      labels: { device: msg('Nest Protect') },
    },
  },
  {
    type: 'tesla-wall-connector-card',
    ctor: TeslaWallConnectorCard,
    name: msg('Tesla Universal Wall Connector'),
    description:
      msg('Animated Tesla Universal Wall Connector (Tesla Wall Connector integration): a ray-traced 3D model on the garage wall, its light bar, the handle in its dock or out to the car, live power and session energy.'),
    editor: {
      integrations: ['tesla_wall_connector'],
      roles: [
        { name: 'status', label: msg('Status'), domain: ['sensor'] },
        { name: 'connected', label: msg('Vehicle connected'), domain: ['binary_sensor'] },
        { name: 'contactor', label: msg('Contactor closed'), domain: ['binary_sensor'] },
        { name: 'power', label: msg('Total power'), domain: ['sensor'] },
        { name: 'session', label: msg('Session energy'), domain: ['sensor'] },
        { name: 'lifetime', label: msg('Lifetime energy'), domain: ['sensor'] },
        { name: 'current', label: msg('Vehicle current'), domain: ['sensor'] },
        { name: 'grid_v', label: msg('Grid voltage'), domain: ['sensor'] },
        { name: 'grid_hz', label: msg('Grid frequency'), domain: ['sensor'] },
        { name: 'handle_temp', label: msg('Handle temperature'), domain: ['sensor'] },
        { name: 'pcb_temp', label: msg('PCB temperature'), domain: ['sensor'] },
        { name: 'mcu_temp', label: msg('MCU temperature'), domain: ['sensor'] },
        { name: 'rssi', label: msg('Wi-Fi RSSI'), domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'faceplate',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white', label: msg('White glass (as it comes)') },
                { value: 'midnight_silver', label: msg('Midnight Silver Metallic') },
                { value: 'deep_blue', label: msg('Deep Blue Metallic') },
                { value: 'red', label: msg('Red Multi-Coat') },
                { value: 'black', label: msg('Solid Black') },
              ],
            },
          },
        },
      ],
      labels: { device: msg('Wall Connector'), faceplate: msg('Faceplate') },
      helpers: { faceplate: msg("Tesla's colour-matched glass faceplates, or the white one it comes with.") },
    },
  },
  {
    type: 'vitalwalk-apollo-11-card',
    ctor: VitalWalkCard,
    name: msg('VitalWalk Apollo 11 Vibe'),
    description:
      msg('Animated VitalWalk Apollo 11 Vibe walking pad, or any Bluetooth FTMS treadmill (FTMS integration): a ray-traced 3D model whose belt runs at the live speed and whose deck tilts to the incline, its console, the walk’s readouts, and start, pause, stop, speed and incline controls.'),
    editor: {
      integrations: ['ftms'],
      roles: [
        { name: 'speed', label: msg('Speed'), domain: ['sensor'] },
        { name: 'incline', label: msg('Inclination'), domain: ['sensor'] },
        { name: 'distance', label: msg('Distance total'), domain: ['sensor'] },
        { name: 'elapsed', label: msg('Time elapsed'), domain: ['sensor'] },
        { name: 'remaining', label: msg('Time remaining'), domain: ['sensor'] },
        { name: 'energy', label: msg('Energy total'), domain: ['sensor'] },
        { name: 'energy_hour', label: msg('Energy per hour'), domain: ['sensor'] },
        { name: 'energy_minute', label: msg('Energy per minute'), domain: ['sensor'] },
        { name: 'steps', label: msg('Step count'), domain: ['sensor'] },
        { name: 'heart_rate', label: msg('Heart rate'), domain: ['sensor'] },
        { name: 'speed_avg', label: msg('Speed average'), domain: ['sensor'] },
        { name: 'elev_up', label: msg('Elevation gain positive'), domain: ['sensor'] },
        { name: 'elev_down', label: msg('Elevation gain negative'), domain: ['sensor'] },
        { name: 'ramp', label: msg('Ramp angle'), domain: ['sensor'] },
        { name: 'met', label: msg('Metabolic equivalent'), domain: ['sensor'] },
        { name: 'power', label: msg('Power output'), domain: ['sensor'] },
        { name: 'force', label: msg('Force on belt'), domain: ['sensor'] },
        { name: 'status', label: msg('Status (training status)'), domain: ['sensor'] },
        { name: 'target_speed', label: msg('Target speed'), domain: ['number'] },
        { name: 'target_incline', label: msg('Target inclination'), domain: ['number'] },
        { name: 'start', label: msg('Start/resume button'), domain: ['button'] },
        { name: 'pause', label: msg('Pause button'), domain: ['button'] },
        { name: 'stop', label: msg('Stop button'), domain: ['button'] },
        { name: 'reset', label: msg('Reset button'), domain: ['button'] },
        { name: 'connection', label: msg('Connection switch'), domain: ['switch'] },
      ],
      extra: [
        {
          name: 'units',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: msg('As Home Assistant shows the speed') },
                { value: 'imperial', label: msg('mph, miles') },
                { value: 'metric', label: msg('km/h, kilometres') },
              ],
            },
          },
        },
        {
          name: 'readouts',
          selector: {
            select: {
              multiple: true,
              mode: 'list',
              options: [
                { value: 'time', label: msg('Time') },
                { value: 'distance', label: msg('Distance') },
                { value: 'energy', label: msg('Calories') },
                { value: 'steps', label: msg('Steps') },
                { value: 'heart_rate', label: msg('Heart rate') },
                { value: 'pace', label: msg('Pace') },
                { value: 'speed_avg', label: msg('Average speed') },
                { value: 'elevation', label: msg('Elevation gain') },
                { value: 'incline', label: msg('Incline') },
                { value: 'met', label: msg('Effort (MET)') },
                { value: 'power', label: msg('Power and force') },
                { value: 'remaining', label: msg('Time remaining') },
              ],
            },
          },
        },
      ],
      labels: { device: msg('Treadmill'), units: msg('Units'), readouts: msg('Readouts') },
      helpers: {
        units: msg('Speed and distance units for the card.'),
        readouts: msg('Which tiles to show, in order. Leave empty for up to six of what the treadmill reports.'),
      },
    },
  },
  {
    type: 'bambu-x1-carbon-card',
    ctor: BambuX1CarbonCard,
    name: msg('Bambu Lab X1-Carbon'),
    description:
      msg('Animated Bambu Lab X1-Carbon 3D printer with its AMS units and external spool (Bambu Lab integration): a ray-traced 3D model, straight on, whose bed lowers layer by layer as the print grows in the filament’s colour, the toolhead at work, its door, light and touchscreen, one AMS on top or several in a row, the job’s progress, temperatures and trays, and pause, resume, stop, speed and light controls.'),
    editor: {
      integrations: ['bambu_lab'],
      roles: [
        { name: 'status', label: msg('Print status'), domain: ['sensor'] },
        { name: 'stage', label: msg('Current stage'), domain: ['sensor'] },
        { name: 'progress', label: msg('Print progress'), domain: ['sensor'] },
        { name: 'remaining', label: msg('Remaining time'), domain: ['sensor'] },
        { name: 'end_time', label: msg('End time'), domain: ['sensor'] },
        { name: 'layer', label: msg('Current layer'), domain: ['sensor'] },
        { name: 'total_layers', label: msg('Total layer count'), domain: ['sensor'] },
        { name: 'nozzle', label: msg('Nozzle temperature'), domain: ['sensor'] },
        { name: 'nozzle_target', label: msg('Nozzle target temperature'), domain: ['sensor'] },
        { name: 'bed', label: msg('Bed temperature'), domain: ['sensor'] },
        { name: 'bed_target', label: msg('Bed target temperature'), domain: ['sensor'] },
        { name: 'chamber', label: msg('Chamber temperature'), domain: ['sensor'] },
        { name: 'speed', label: msg('Speed profile'), domain: ['sensor'] },
        { name: 'speed_select', label: msg('Printing speed (select)'), domain: ['select'] },
        { name: 'task', label: msg('Task name'), domain: ['sensor'] },
        { name: 'weight', label: msg('Print weight'), domain: ['sensor'] },
        { name: 'length', label: msg('Print length'), domain: ['sensor'] },
        { name: 'active_tray', label: msg('Active tray'), domain: ['sensor'] },
        { name: 'cooling_fan', label: msg('Cooling fan'), domain: ['fan'] },
        { name: 'aux_fan', label: msg('Aux fan'), domain: ['fan'] },
        { name: 'chamber_fan', label: msg('Chamber fan'), domain: ['fan'] },
        { name: 'light', label: msg('Chamber light'), domain: ['light'] },
        { name: 'pause', label: msg('Pause button'), domain: ['button'] },
        { name: 'resume', label: msg('Resume button'), domain: ['button'] },
        { name: 'stop', label: msg('Stop button'), domain: ['button'] },
        { name: 'door', label: msg('Door'), domain: ['binary_sensor'] },
        { name: 'hms', label: msg('HMS errors'), domain: ['binary_sensor'] },
        { name: 'error', label: msg('Print error'), domain: ['binary_sensor'] },
        { name: 'online', label: msg('Online'), domain: ['binary_sensor'] },
        { name: 'firmware', label: msg('Firmware update'), domain: ['binary_sensor'] },
        { name: 'cover', label: msg('Cover image'), domain: ['image'] },
        { name: 'camera', label: msg('Camera'), domain: ['camera'] },
      ],
      extra: [
        {
          name: 'print_shape',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: msg('A toy for each job: a rocket, cat, castle or robot') },
                { value: 'rocket', label: msg('Rocket') },
                { value: 'cat', label: msg('Cat') },
                { value: 'castle', label: msg('Castle tower') },
                { value: 'robot', label: msg('Robot') },
                { value: 'vase', label: msg('Twisted vase') },
              ],
            },
          },
        },
        { name: 'layer_height', selector: { number: { min: 0.04, max: 1, step: 0.01, mode: 'box', unit_of_measurement: 'mm' } } },
        {
          name: 'ams_layout',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: msg('Automatic: on top with one AMS, in a row with more') },
                { value: 'top', label: msg('AMS 1 on top of the printer, any others in a row') },
                { value: 'row', label: msg('In a row under the printer') },
                { value: 'none', label: msg('Not drawn (trays only)') },
              ],
            },
          },
        },
      ],
      labels: { device: msg('Printer'), print_shape: msg('On the plate'), layer_height: msg('Layer height'), ams_layout: msg('AMS units') },
      helpers: {
        print_shape: msg('Home Assistant can’t tell what you’re printing, so the plate shows a toy built up as far as the job has got. A job named for one (“rocket”, “cat”…) gets that one.'),
        layer_height: msg('What your prints are sliced at, so what’s on the plate stands as tall as the real print (a toy at least 100 mm). 0.2 mm if empty.'),
        ams_layout: msg('Where the AMS units are drawn. Two or more can’t all sit on the printer, so by default they stand in a row under it, each with its spools and trays.'),
      },
    },
  },
  {
    type: 'elegoo-saturn-4-ultra-card',
    ctor: ElegooSaturnCard,
    name: msg('ELEGOO Saturn 4 Ultra 16K'),
    description:
      msg('Animated ELEGOO Saturn 4 Ultra 16K resin 3D printer (Elegoo integration): a ray-traced 3D model, straight on, seen through its smoked cover: the platform rises a layer at a time with the print hanging under it in your resin’s colour, lifting off the film and dropping back as each layer is exposed in violet light; its touchscreen, the job’s progress and time left, the vat’s heating, the UV light’s temperature and the release film’s wear, a day of temperatures, the camera playing on the card, pause, resume and stop, and diagnostics with the printer’s web page and a new address for it.'),
    editor: {
      integrations: ['elegoo_printer'],
      roles: [
        { name: 'status', label: msg('Print status'), domain: ['sensor'] },
        { name: 'machine', label: msg('Current status'), domain: ['sensor'] },
        { name: 'progress', label: msg('Percent complete'), domain: ['sensor'] },
        { name: 'remaining', label: msg('Remaining print time'), domain: ['sensor'] },
        { name: 'elapsed', label: msg('Current print time'), domain: ['sensor'] },
        { name: 'end_time', label: msg('End time'), domain: ['sensor'] },
        { name: 'layer', label: msg('Current layer'), domain: ['sensor'] },
        { name: 'total_layers', label: msg('Total layers'), domain: ['sensor'] },
        { name: 'file', label: msg('File name'), domain: ['sensor'] },
        { name: 'error', label: msg('Print error'), domain: ['sensor'] },
        { name: 'error_reason', label: msg('Error status reason'), domain: ['sensor'] },
        { name: 'vat_temp', label: msg('Vat temperature'), domain: ['sensor'] },
        { name: 'vat_target', label: msg('Target vat temperature'), domain: ['sensor'] },
        { name: 'vat_heating', label: msg('Vat heating'), domain: ['binary_sensor'] },
        { name: 'uv_temp', label: msg('UV LED temperature'), domain: ['sensor'] },
        { name: 'film', label: msg('Release film'), domain: ['sensor'] },
        { name: 'film_max', label: msg('Release film max'), domain: ['sensor'] },
        { name: 'pause', label: msg('Pause button'), domain: ['button'] },
        { name: 'resume', label: msg('Resume button'), domain: ['button'] },
        { name: 'stop', label: msg('Stop button'), domain: ['button'] },
        { name: 'firmware', label: msg('Firmware update'), domain: ['binary_sensor', 'update'] },
        { name: 'cover', label: msg('Cover image'), domain: ['image'] },
        { name: 'camera', label: msg('Chamber camera'), domain: ['camera'] },
      ],
      extra: [
        { name: 'layer_height', selector: { number: { min: 0.01, max: 0.2, step: 0.005, mode: 'box', unit_of_measurement: 'mm' } } },
        { name: 'resin_color', selector: { color_rgb: {} } },
        { name: 'history_hours', selector: { number: { min: 0, max: 72, mode: 'box', unit_of_measurement: 'h' } } },
        { name: 'live_camera', selector: { boolean: {} } },
      ],
      labels: { device: msg('Printer'), layer_height: msg('Layer height'), resin_color: msg('Resin colour'), history_hours: msg('Temperature history'), live_camera: msg('Camera always on') },
      helpers: {
        layer_height: msg('What your prints are sliced at, so the print under the plate is as tall as the real one. 0.05 mm if empty.'),
        resin_color: msg('The colour the print is drawn in. ELEGOO’s standard grey if empty.'),
        history_hours: msg('Hours of the vat’s and the UV light’s temperatures in the chart (24 by default, 0 hides it).'),
        live_camera: msg('Play the camera on the card whenever the card is on screen, not only once you tap Camera. The printer allows few video streams at once (its Video Stream Max sensor says how many).'),
      },
    },
  },
  {
    type: 'sonos-one-card',
    ctor: SonosOneCard,
    name: msg('Sonos One'),
    description:
      msg('Animated Sonos One or One SL (Sonos integration): a ray-traced 3D model on a sideboard in white or black, its status and microphone lights, what’s playing with its cover, the track’s progress, play, pause, skip, shuffle, repeat and volume, your Sonos favorites, grouping with other rooms, the queue, bass, treble, balance and loudness, a sleep timer, its alarms, its settings and its details.'),
    editor: {
      integrations: ['sonos'],
      roles: [
        { name: 'player', label: msg('Media player'), domain: ['media_player'] },
        { name: 'bass', label: msg('Bass'), domain: ['number'] },
        { name: 'treble', label: msg('Treble'), domain: ['number'] },
        { name: 'balance', label: msg('Balance'), domain: ['number'] },
        { name: 'loudness', label: msg('Loudness'), domain: ['switch'] },
        { name: 'crossfade', label: msg('Crossfade'), domain: ['switch'] },
        { name: 'status_light', label: msg('Status light'), domain: ['switch'] },
        { name: 'touch_controls', label: msg('Touch controls'), domain: ['switch'] },
        { name: 'microphone', label: msg('Microphone'), domain: ['binary_sensor'] },
        { name: 'cancel_announcement', label: msg('Cancel announcement'), domain: ['button'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white', label: msg('White') },
                { value: 'black', label: msg('Black') },
              ],
            },
          },
        },
      ],
      labels: { device: msg('Speaker'), finish: msg('Colour') },
      helpers: { finish: msg('Match your speaker: white (as it’s drawn unless you say) or black.') },
    },
  },
  {
    type: 'sonos-era-300-card',
    ctor: SonosEra300Card,
    name: msg('Sonos Era 300'),
    description:
      msg('Animated Sonos Era 300 (Sonos integration): a ray-traced 3D model on a sideboard in white or black, sound spreading round it and rising off its top as it plays, its status and microphone lights, what’s playing with its cover, the track’s progress, play, pause, skip, shuffle, repeat and volume, your Sonos favorites, grouping with other rooms, the queue, bass, treble, balance and loudness, a sleep timer, its alarms, its settings and its details.'),
    editor: {
      integrations: ['sonos'],
      roles: [
        { name: 'player', label: msg('Media player'), domain: ['media_player'] },
        { name: 'bass', label: msg('Bass'), domain: ['number'] },
        { name: 'treble', label: msg('Treble'), domain: ['number'] },
        { name: 'balance', label: msg('Balance'), domain: ['number'] },
        { name: 'loudness', label: msg('Loudness'), domain: ['switch'] },
        { name: 'crossfade', label: msg('Crossfade'), domain: ['switch'] },
        { name: 'status_light', label: msg('Status light'), domain: ['switch'] },
        { name: 'touch_controls', label: msg('Touch controls'), domain: ['switch'] },
        { name: 'microphone', label: msg('Microphone'), domain: ['binary_sensor'] },
        { name: 'cancel_announcement', label: msg('Cancel announcement'), domain: ['button'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white', label: msg('White') },
                { value: 'black', label: msg('Black') },
              ],
            },
          },
        },
      ],
      labels: { device: msg('Speaker'), finish: msg('Colour') },
      helpers: { finish: msg('Match your speaker: white (as it’s drawn unless you say) or black.') },
    },
  },
  {
    type: 'marantz-na6006-card',
    ctor: MarantzNa6006Card,
    name: msg('Marantz NA6006'),
    description:
      msg('Animated Marantz NA6006 (HEOS integration): a ray-traced 3D model on a sideboard in silver-gold or black, its display showing what’s playing as the player does, the cover, the track’s progress, play, pause, skip, shuffle, repeat and volume, your HEOS favorites and every HEOS player’s inputs, grouping with other HEOS players, the queue and its details.'),
    editor: {
      integrations: ['heos'],
      devices: [{ integration: 'heos', manufacturer: 'Marantz', model: 'NA6006' }],
      roles: [{ name: 'player', label: msg('Media player'), domain: ['media_player'] }],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'silver_gold', label: msg('Silver-gold') },
                { value: 'black', label: msg('Black') },
              ],
            },
          },
        },
      ],
      labels: { device: msg('Player'), finish: msg('Finish') },
      helpers: { finish: msg('Match your player: silver-gold (as it’s drawn unless you say) or black.') },
    },
  },
  {
    type: 'xbox-series-x-card',
    ctor: XboxSeriesXCard,
    name: msg('Xbox Series X'),
    description:
      msg('Animated Xbox Series X (Xbox integration): a ray-traced 3D model on a sideboard, its power button lit while it’s on and warm air rising off its vent, what’s running with its art and your progress in it, play, pause, skip, volume and mute, your games and apps to start, a controller and a keyboard, your Xbox network account (presence, Gamerscore, friends, party and its pictures), friends you follow in Home Assistant, its storage and its details.'),
    editor: {
      integrations: ['xbox'],
      devices: XBOX_CONSOLE_MODELS.map((model) => ({ integration: 'xbox', model })),
      roles: [
        { name: 'player', label: msg('Media player'), domain: ['media_player'] },
        { name: 'remote', label: msg('Remote'), domain: ['remote'] },
        { name: 'online', label: msg('Gamer online (binary sensor named after the gamertag)'), domain: ['binary_sensor'] },
        { name: 'in_game', label: msg('In game'), domain: ['binary_sensor'] },
        { name: 'status', label: msg('Status'), domain: ['sensor'] },
        { name: 'gamerscore', label: msg('Gamerscore'), domain: ['sensor'] },
        { name: 'now_playing', label: msg('Now playing'), domain: ['sensor'] },
        { name: 'last_online', label: msg('Last online'), domain: ['sensor'] },
        { name: 'following', label: msg('Following'), domain: ['sensor'] },
        { name: 'followers', label: msg('Followers'), domain: ['sensor'] },
        { name: 'friends', label: msg('Friends'), domain: ['sensor'] },
        { name: 'in_party', label: msg('In party'), domain: ['sensor'] },
        { name: 'join_restrictions', label: msg('Party join restrictions'), domain: ['sensor'] },
      ],
      extra: [{ name: 'account', selector: { device: { filter: [{ integration: 'xbox', model: XBOX_ACCOUNT_MODEL }] } } }],
      labels: { device: msg('Console'), account: msg('Xbox network account') },
      helpers: {
        account: msg('Whose presence, Gamerscore and friends the card shows. Empty: the account Home Assistant signed in with.'),
      },
    },
  },
  {
    type: 'rachio-3-card',
    ctor: Rachio3Card,
    name: msg('Rachio 3'),
    description:
      msg('Animated Rachio 3 smart sprinkler controller (Rachio integration): a ray-traced 3D model on the garage wall, its light bar lit as the controller lights it (the zone watering, paused, rain delay, standby, offline), each zone to water for the time you pick or stop, several zones in a row, the schedules to run now, pause and resume, standby, a 24-hour rain delay, a zone’s moisture level, the rain sensor and the controller’s details.'),
    editor: {
      integrations: ['rachio'],
      roles: [
        { name: 'online', label: msg('Connectivity'), domain: ['binary_sensor'] },
        { name: 'rain', label: msg('Rain sensor'), domain: ['binary_sensor'] },
        { name: 'standby', label: msg('Standby'), domain: ['switch'] },
        { name: 'rain_delay', label: msg('Rain delay'), domain: ['switch'] },
      ],
      extra: [
        {
          name: 'zones',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: '8', label: msg('8 zones') },
                { value: '16', label: msg('16 zones') },
              ],
            },
          },
        },
        { name: 'duration', selector: { number: { min: 1, max: 180, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
      ],
      labels: { device: msg('Controller'), zones: msg('Faceplate'), duration: msg('Run time') },
      helpers: {
        zones: msg('The zone numbers under the light bar: from the controller’s model unless you say.'),
        duration: msg('How long a zone waters when started from the card, until you pick another time (10 min unless you say).'),
      },
    },
  },
  {
    type: 'door-lock-card',
    ctor: DoorLockCard,
    name: msg('Door Lock'),
    description:
      msg('Animated smart lock: a Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.'),
    editor: DoorLockCardEditor,
  },
  {
    type: 'standing-desk-card',
    ctor: StandingDeskCard,
    name: msg('Standing Desk'),
    description:
      msg('A 3D standing desk (UPLIFT V2 frame) that moves with yours: raise, lower, type or drag to a height, and send it to memory presets, through a DeskUp Pro ESPHome controller.'),
    editor: StandingDeskCardEditor,
    elements: { [KEYPAD_TYPE]: StandingDeskKeypad },
  },
  {
    type: GARAGE_TYPE,
    ctor: GarageDoorCard,
    name: msg('Garage Door'),
    description:
      msg('A garage door that opens, closes and lights up with yours, with Stop, its camera (live view and hold-to-talk), and obstruction, motion and vehicle sensors: ratgdo or Konnected blaQ on ESPHome, MyQ, or any garage door cover.'),
    editor: GarageDoorCardEditor,
    // The MyQ integration's own card, which this one replaces.
    aliases: ['myq-door-card'],
  },
  {
    type: WASHER_TYPE,
    ctor: GeWasherCard,
    name: msg('GE Front Load Washer'),
    description:
      msg('A ray-traced GE GFW650 front-load smart washer (GE Home / SmartHQ integration) in its finish, seen from the front: the clothes tumbling in the window as it fills, washes, rinses and spins, suds and water, the door locked, open or the load left inside, Tumble Care, its display and lights as the washer shows them, time left, cycle and options, SmartDispense, remote start, Sabbath mode and everything the integration reports.'),
    editor: {
      integrations: ['ge_home'],
      roles: [
        { name: 'machine', label: msg('Machine state'), domain: ['sensor'] },
        { name: 'cycle', label: msg('Cycle'), domain: ['sensor'] },
        { name: 'sub', label: msg('Sub-cycle'), domain: ['sensor'] },
        { name: 'remaining', label: msg('Time remaining'), domain: ['sensor'] },
        { name: 'delay', label: msg('Delay time remaining'), domain: ['sensor'] },
        { name: 'end', label: msg('End of cycle'), domain: ['binary_sensor'] },
        { name: 'door', label: msg('Door'), domain: ['binary_sensor'] },
        { name: 'lock', label: msg('Door lock'), domain: ['binary_sensor'] },
        { name: 'remote', label: msg('Remote start'), domain: ['binary_sensor'] },
        { name: 'start', label: msg('Start cycle'), domain: ['button'] },
        { name: 'soil', label: msg('Soil'), domain: ['sensor'] },
        { name: 'wash_temp', label: msg('Wash temperature'), domain: ['sensor'] },
        { name: 'spin', label: msg('Spin'), domain: ['sensor'] },
        { name: 'rinse', label: msg('Rinse'), domain: ['sensor'] },
        { name: 'timesaver', label: msg('Time Saver'), domain: ['binary_sensor'] },
        { name: 'powersteam', label: msg('Power Steam'), domain: ['binary_sensor'] },
        { name: 'prewash', label: msg('PreWash'), domain: ['binary_sensor'] },
        { name: 'tumblecare', label: msg('Tumble Care'), domain: ['binary_sensor'] },
        { name: 'loads_left', label: msg('SmartDispense loads left'), domain: ['sensor'] },
        { name: 'dispense_tank', label: msg('SmartDispense tank'), domain: ['sensor'] },
        { name: 'tank', label: msg('Bulk tank'), domain: ['sensor'] },
        { name: 'tank_selected', label: msg('Tank selected'), domain: ['sensor'] },
        { name: 'sabbath', label: msg('Sabbath mode'), domain: ['switch'] },
        { name: 'power', label: msg('Power'), domain: ['sensor'] },
        { name: 'energy', label: msg('Energy'), domain: ['sensor'] },
        { name: 'hot_water', label: msg('Hot water'), domain: ['sensor'] },
        { name: 'cold_water', label: msg('Cold water'), domain: ['sensor'] },
      ],
      extra: [{ name: 'remind_after', selector: { number: { min: 0, max: 720, step: 5, mode: 'box', unit_of_measurement: 'min' } } }, GE_FINISH],
      labels: { device: msg('Washer'), remind_after: msg('Remind after'), finish: msg('Finish') },
      helpers: { remind_after: msg('How long a finished load can sit before the card warns (30 min unless you say).'), finish: GE_FINISH_HELP },
    },
  },
  {
    type: DRYER_TYPE,
    ctor: GeDryerCard,
    name: msg('GE Front Load Dryer'),
    description:
      msg('A ray-traced GE GFD65 front-load smart gas dryer (GE Home / SmartHQ integration) in its finish, seen from the front: the clothes tumbling as they dry, steam, cool down, Wrinkle Care, the door open or the load left inside, its display and lights as the dryer shows them, time left, cycle, dryness and heat, a blocked vent, remote start, Sabbath mode and everything the integration reports.'),
    editor: {
      integrations: ['ge_home'],
      roles: [
        { name: 'machine', label: msg('Machine state'), domain: ['sensor'] },
        { name: 'cycle', label: msg('Cycle'), domain: ['sensor'] },
        { name: 'sub', label: msg('Sub-cycle'), domain: ['sensor'] },
        { name: 'remaining', label: msg('Time remaining'), domain: ['sensor'] },
        { name: 'delay', label: msg('Delay time remaining'), domain: ['sensor'] },
        { name: 'end', label: msg('End of cycle'), domain: ['binary_sensor'] },
        { name: 'door', label: msg('Door'), domain: ['binary_sensor'] },
        { name: 'remote', label: msg('Remote start'), domain: ['binary_sensor'] },
        { name: 'start', label: msg('Start cycle'), domain: ['button'] },
        { name: 'vent', label: msg('Blocked vent'), domain: ['binary_sensor'] },
        { name: 'dryness_new', label: msg('Dryness'), domain: ['sensor'] },
        { name: 'dryness', label: msg('Dryness (older models)'), domain: ['sensor'] },
        { name: 'dry_temp_new', label: msg('Temperature'), domain: ['sensor'] },
        { name: 'dry_temp', label: msg('Temperature (older models)'), domain: ['sensor'] },
        { name: 'wrinkle', label: msg('Wrinkle Care'), domain: ['sensor'] },
        { name: 'tumble', label: msg('Tumble status'), domain: ['sensor'] },
        { name: 'ecodry', label: msg('EcoDry'), domain: ['sensor'] },
        { name: 'sheets', label: msg('Dryer sheets'), domain: ['sensor'] },
        { name: 'sheet_config', label: msg('Dryer sheets a load'), domain: ['sensor'] },
        { name: 'washerlink', label: msg('Washer Link'), domain: ['binary_sensor'] },
        { name: 'level_disabled', label: msg('Level sensor disabled'), domain: ['binary_sensor'] },
        { name: 'sabbath', label: msg('Sabbath mode'), domain: ['switch'] },
        { name: 'power', label: msg('Power'), domain: ['sensor'] },
        { name: 'energy', label: msg('Energy'), domain: ['sensor'] },
        { name: 'gas', label: msg('Gas'), domain: ['sensor'] },
      ],
      extra: [{ name: 'remind_after', selector: { number: { min: 0, max: 720, step: 5, mode: 'box', unit_of_measurement: 'min' } } }, GE_FINISH],
      labels: { device: msg('Dryer'), remind_after: msg('Remind after'), finish: msg('Finish') },
      helpers: { remind_after: msg('How long a finished load can sit before the card warns (30 min unless you say).'), finish: GE_FINISH_HELP },
    },
  },
];
