import type { EditorSpec } from './shared/editor';
import { LevoitClassic300sCard } from './cards/levoit/card';
import { GoveeH7152Card } from './cards/govee/card';
import { DysonPureCoolCard } from './cards/dyson/card';
import { ReveloMeterCard } from './cards/revelo/card';
import { Ac250GasMeterCard } from './cards/ac250/card';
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
import { XBOX_ACCOUNT_MODEL, XBOX_CONSOLE_MODELS, XboxSeriesXCard } from './cards/xbox/card';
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
      options: [{ value: 'auto', label: 'From the model number' }, ...FINISH_IDS.map((id) => ({ value: id, label: FINISHES[id].name }))],
    },
  },
};
const GE_FINISH_HELP =
  'Read from the model number when left empty: its last two letters, WW White, SN Satin Nickel, RS Sapphire Blue, DG Diamond Gray, DS Carbon Graphite, GN Jade Green.';

export const CARDS: CardDef[] = [
  {
    type: 'levoit-classic-300s-card',
    ctor: LevoitClassic300sCard,
    name: 'Levoit Classic 300S',
    description: 'Animated Levoit Classic 300S humidifier (VeSync integration): live mist, night light, LED display.',
    editor: {
      integrations: ['vesync'],
      roles: [
        { name: 'humidifier', label: 'Humidifier', domain: ['humidifier'] },
        { name: 'humidity', label: 'Humidity sensor', domain: ['sensor'] },
        { name: 'mist_level', label: 'Mist level', domain: ['number'] },
        { name: 'night_light', label: 'Night light', domain: ['select', 'light', 'number'] },
        { name: 'display', label: 'Display switch', domain: ['switch'] },
        { name: 'auto_off', label: 'Auto off switch', domain: ['switch'] },
        { name: 'water_lacks', label: 'Low water sensor', domain: ['binary_sensor'] },
        { name: 'tank_lifted', label: 'Tank lifted sensor', domain: ['binary_sensor'] },
      ],
    },
  },
  {
    type: 'govee-h7152-card',
    ctor: GoveeH7152Card,
    name: 'Govee H7152 Dehumidifier',
    description: 'Animated GoveeLife Smart Dehumidifier Max with pump (Govee cloud integration): airflow, bucket, drain pump.',
    editor: {
      integrations: ['govee', 'goveelife', 'mqtt'],
      roles: [
        { name: 'humidifier', label: 'Dehumidifier', domain: ['humidifier'] },
        { name: 'humidity', label: 'Room humidity sensor', domain: ['sensor'] },
        { name: 'temperature', label: 'Temperature sensor', domain: ['sensor'] },
        { name: 'drain_mode', label: 'Drain mode sensor (pump/tank)', domain: ['sensor'] },
        { name: 'water_full', label: 'Water tank full sensor', domain: ['binary_sensor'] },
        { name: 'clear_alert', label: 'Clear water alert button', domain: ['button'] },
        { name: 'pump_fault', label: 'Pump state (fault) sensor', domain: ['binary_sensor'] },
        { name: 'power', label: 'Power sensor (smart plug, optional)', domain: ['sensor'] },
        { name: 'energy', label: 'Energy sensor (smart plug, optional)', domain: ['sensor'] },
      ],
      extra: [{ name: 'compressor_watts', selector: { number: { min: 20, max: 600, step: 10, unit_of_measurement: 'W', mode: 'box' } } }],
      labels: { compressor_watts: 'Compressor threshold (plug watts)' },
      helpers: { compressor_watts: 'Power draw above this means the compressor is running. Default 150 W.' },
    },
  },
  {
    type: 'dyson-pure-cool-card',
    ctor: DysonPureCoolCard,
    name: 'Dyson Pure Cool Tower (TP04)',
    description: 'Animated Dyson Pure Cool tower purifier fan (hass-dyson): oscillating loop, airflow, live LCD, filters.',
    editor: {
      integrations: ['hass_dyson'],
      roles: [
        { name: 'fan', label: 'Fan', domain: ['fan'] },
        { name: 'pm25', label: 'PM2.5 sensor', domain: ['sensor'] },
        { name: 'pm10', label: 'PM10 sensor', domain: ['sensor'] },
        { name: 'voc', label: 'VOC sensor', domain: ['sensor'] },
        { name: 'no2', label: 'NO₂ sensor', domain: ['sensor'] },
        { name: 'temperature', label: 'Temperature sensor', domain: ['sensor'] },
        { name: 'humidity', label: 'Humidity sensor', domain: ['sensor'] },
        { name: 'aqi_category', label: 'Air quality category sensor', domain: ['sensor'] },
        { name: 'hepa', label: 'HEPA filter life', domain: ['sensor'] },
        { name: 'carbon', label: 'Carbon filter life', domain: ['sensor'] },
        { name: 'night_mode', label: 'Night mode switch', domain: ['switch'] },
        { name: 'monitoring', label: 'Continuous monitoring switch', domain: ['switch'] },
        { name: 'oscillation', label: 'Oscillation select', domain: ['select'] },
        { name: 'sleep_timer', label: 'Sleep timer', domain: ['number'] },
        { name: 'filter_replace', label: 'Filter replacement sensor', domain: ['binary_sensor'] },
        { name: 'aqi', label: "Air quality index (default: the purifier's own, else worked out from PM2.5 and PM10)", domain: ['sensor'] },
        { name: 'dominant_pollutant', label: "Dominant pollutant (the purifier's own)", domain: ['sensor'] },
        { name: 'outdoor_aqi', label: "Outdoor air quality index (default: the purifier's own outdoor reading, else AirNow, WAQI, AirVisual…)", domain: ['sensor'] },
        { name: 'outdoor_pollutant', label: 'Outdoor dominant pollutant', domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white_silver', label: 'White / Silver' },
                { value: 'iron_blue', label: 'Iron / Blue' },
                { value: 'black_nickel', label: 'Black / Nickel' },
              ],
            },
          },
        },
        { name: 'history_hours', selector: { number: { min: 0, max: 72, mode: 'box', unit_of_measurement: 'h' } } },
      ],
      labels: { finish: 'Colour', history_hours: 'Particulate history' },
      helpers: { finish: 'Match the finish of your tower.', history_hours: 'Hours of PM2.5 in the chart (24 by default, 0 hides it).' },
    },
  },
  {
    type: 'revelo-meter-card',
    ctor: ReveloMeterCard,
    name: 'Landis+Gyr Revelo Electric Meter',
    description: 'Animated Revelo smart meter: National Grid usage and billing, live demand and circuits from a Leviton LDATA panel.',
    editor: {
      integrations: ['national_grid_us'],
      roles: [
        { name: 'power', label: 'Live power sensor (default: LDATA grid CT or panel total)', domain: ['sensor'] },
        { name: 'daily', label: 'Energy today sensor (default: LDATA daily consumption)', domain: ['sensor'] },
        { name: 'reading', label: 'Meter register / lifetime kWh sensor', domain: ['sensor'] },
        { name: 'cost_today', label: "Cost today sensor (default: the Energy dashboard's cost for the energy today sensor)", domain: ['sensor'] },
        { name: 'usage_bill', label: 'Last billing usage', domain: ['sensor'] },
        { name: 'cost_bill', label: 'Last billing cost', domain: ['sensor'] },
        { name: 'rate', label: 'Average cost per kWh', domain: ['sensor'] },
        { name: 'bill_amount', label: 'Current bill amount', domain: ['sensor'] },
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
        device: 'National Grid electric meter',
        panel: 'Leviton LDATA panel',
        meter_reading: 'Your meter reading (kWh)',
        meter_reading_date: 'Date of that reading',
        reading_offset: 'Fine adjustment',
        circuits: 'Circuits to list',
        history_days: 'Days of history',
      },
      helpers: {
        meter_reading: 'The number next to "kWh" on the meter display (or "Present reading" on your bill). The card keeps counting from there.',
        reading_offset: 'Optional kWh added on top, if the display drifts from your meter.',
      },
    },
  },
  {
    type: 'ac250-gas-meter-card',
    ctor: Ac250GasMeterCard,
    name: 'American Meter AC-250 Gas Meter',
    description: 'Animated Honeywell / American Meter AC-250: turning pointer index, spinning test dials, National Grid usage and cost, live burner data from ViCare.',
    editor: {
      integrations: ['national_grid_us'],
      roles: [
        { name: 'burner', label: 'Boiler burner sensor (ViCare)', domain: ['binary_sensor'] },
        { name: 'modulation', label: 'Burner modulation (ViCare)', domain: ['sensor'] },
        { name: 'gas_heating_today', label: 'Heating gas today (ViCare)', domain: ['sensor'] },
        { name: 'gas_dhw_today', label: 'Hot water gas today (ViCare)', domain: ['sensor'] },
        { name: 'gas_total_today', label: 'Total gas today (ViCare)', domain: ['sensor'] },
        { name: 'reading', label: 'Meter register sensor (ft³, CCF, m³ or therms)', domain: ['sensor'] },
        { name: 'flow', label: 'Live gas flow sensor (ft³/h)', domain: ['sensor'] },
        { name: 'usage_bill', label: 'Last billing usage', domain: ['sensor'] },
        { name: 'cost_bill', label: 'Last billing cost', domain: ['sensor'] },
        { name: 'rate', label: 'Average cost per therm', domain: ['sensor'] },
      ],
      extra: [
        { name: 'boiler', selector: { device: { filter: [{ integration: 'vicare' }] } } },
        { name: 'boiler_input', selector: { number: { min: 20000, max: 400000, step: 1000, mode: 'box', unit_of_measurement: 'BTU/h' } } },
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
                { value: 'replay', label: 'Replay the day’s gas every minute' },
                { value: 'live', label: 'Real time only' },
              ],
            },
          },
        },
        { name: 'history_days', selector: { number: { min: 0, max: 31, mode: 'box' } } },
      ],
      labels: {
        device: 'National Grid gas meter',
        boiler: 'Viessmann boiler (ViCare)',
        boiler_input: 'Boiler input rating',
        meter_reading: 'Your meter reading (the four dials, CCF)',
        meter_reading_date: 'Date of that reading',
        burners: 'Other gas appliances (without ViCare)',
        burner_cfh: 'Flow per running appliance',
        therm_factor: 'Therm factor (therms per CCF, from your bill)',
        reading_offset: 'Fine adjustment',
        ert: 'Show ERT radio module',
        dial_animation: 'Dial animation',
        history_days: 'Days of history',
      },
      helpers: {
        boiler_input: 'Full-fire input from the boiler rating plate (e.g. 120,000 for a Vitodens 100-W B1HA 120). Used to estimate flow from burner modulation.',
        meter_reading: 'Read the four large dials left to right (or "Present reading" on your bill). The card keeps counting from there.',
        burners: 'Only needed without ViCare: entities that mean gas is burning, e.g. a thermostat that is heating.',
        dial_animation: 'At real speed the dials barely move (the 1,000 dial turns about 17° an hour at 50 ft³/h), so by default they replay the day’s gas once a minute.',
      },
    },
  },
  {
    type: 'samsung-s95b-card',
    ctor: SamsungS95bCard,
    name: 'Samsung S95B QD-OLED TV',
    description: 'Animated Samsung S95BA / S95BD TV (samsungtv, SmartThings or samsungtv_smart): live screen, inputs, volume, remote.',
    editor: {
      integrations: ['samsungtv', 'samsungtv_smart', 'smartthings'],
      roles: [
        { name: 'media', label: 'Media player', domain: ['media_player'] },
        { name: 'remote', label: 'Remote (for the d-pad)', domain: ['remote'] },
        { name: 'picture_mode', label: 'Picture mode select (SmartThings)', domain: ['select'] },
        { name: 'channel', label: 'TV channel sensor (SmartThings)', domain: ['sensor'] },
        { name: 'channel_name', label: 'TV channel / app sensor (SmartThings)', domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'model',
          selector: { select: { mode: 'dropdown', options: [{ value: 'S95BA', label: 'S95BA' }, { value: 'S95BD', label: 'S95BD (with Slim Fit camera)' }] } },
        },
        {
          name: 'size',
          selector: { select: { mode: 'dropdown', options: [{ value: '55', label: '55"' }, { value: '65', label: '65"' }] } },
        },
        { name: 'show_camera', selector: { boolean: {} } },
        { name: 'mac', selector: { text: {} } },
      ],
      labels: { model: 'Model', size: 'Screen size', show_camera: 'Show the Slim Fit camera', mac: 'MAC address for Wake-on-LAN (optional)' },
      helpers: {
        size: 'Read from the model number (QN55… / QN65…) when left empty. The stand is the same on both sizes, so it looks wider under the 55".',
        mac: 'Only needed if the integration cannot turn the TV on and wake_on_lan is set up.',
      },
    },
  },
  {
    type: 'kidde-hd135f-card',
    ctor: KiddeHd135fCard,
    name: 'Kidde HD135F Heat Alarm',
    description:
      'Animated Kidde HD135F 135 °F heat alarm, through a relay module and Z-Wave input, a Zooz ZEN55 signal sensor, a sound listener or a Kidde HomeSafe alarm: LEDs at their real cadence, hot air along the ceiling, guided weekly test.',
    editor: {
      integrations: ['zwave_js', 'kidde', 'kidde_homesafe', 'zha', 'mqtt', 'esphome', 'shelly', 'konnected'],
      roles: [
        { name: 'alarm', label: 'Alarm signal (on = sounding)', domain: ['binary_sensor'] },
        { name: 'temperature', label: 'Temperature near the alarm', domain: ['sensor'] },
        { name: 'power', label: 'AC power sensor (on = powered)', domain: ['binary_sensor'] },
        { name: 'battery', label: 'Bridge battery', domain: ['sensor', 'binary_sensor'] },
        { name: 'battery_low', label: 'Bridge low-battery sensor', domain: ['binary_sensor'] },
        { name: 'test', label: 'Test button (smart alarm)', domain: ['button'] },
        { name: 'hush', label: 'Hush button (smart alarm)', domain: ['button'] },
        { name: 'problem', label: 'Problem sensor', domain: ['binary_sensor'] },
        { name: 'tamper', label: 'Tamper sensor', domain: ['binary_sensor'] },
        { name: 'connectivity', label: 'Bridge connectivity or node status', domain: ['binary_sensor', 'sensor'] },
      ],
      extra: [{ name: 'date_code', selector: { date: {} } }],
      labels: {
        device: 'Device that reports the alarm (relay input, ZEN55 signal sensor, listener or smart alarm)',
        date_code: 'Date code (back of the alarm) or install date',
      },
      helpers: { date_code: 'Kidde says to replace the alarm 10 years after this date. The card shows when that is.' },
    },
  },
  {
    type: 'withings-body-plus-card',
    ctor: WithingsBodyPlusCard,
    name: 'Withings Body+ Scale',
    description: 'Animated Withings Body+ (WBS05) smart scale (Withings integration): the dot-matrix display plays each weigh-in, then body composition, trend, steps and weather.',
    editor: {
      integrations: ['withings'],
      roles: [
        { name: 'weight', label: 'Weight', domain: ['sensor'] },
        { name: 'fat_ratio', label: 'Fat ratio (%)', domain: ['sensor'] },
        { name: 'fat_mass', label: 'Fat mass', domain: ['sensor'] },
        { name: 'fat_free_mass', label: 'Fat-free mass', domain: ['sensor'] },
        { name: 'muscle_mass', label: 'Muscle mass', domain: ['sensor'] },
        { name: 'bone_mass', label: 'Bone mass', domain: ['sensor'] },
        { name: 'hydration', label: 'Hydration (water mass, disabled by default)', domain: ['sensor'] },
        { name: 'height', label: 'Height (for BMI, disabled by default)', domain: ['sensor'] },
        { name: 'steps', label: 'Steps today', domain: ['sensor'] },
        { name: 'step_goal', label: 'Step goal', domain: ['sensor'] },
        { name: 'weight_goal', label: 'Weight goal', domain: ['sensor'] },
        { name: 'battery', label: 'Scale battery', domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: { select: { mode: 'dropdown', options: [{ value: 'black', label: 'Black' }, { value: 'white', label: 'White' }] } },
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
                { value: 'fat', label: 'Fat %' },
                { value: 'water', label: 'Water % (needs the Hydration sensor)' },
                { value: 'bone', label: 'Bone mass' },
                { value: 'muscle', label: 'Muscle mass' },
                { value: 'bmi', label: 'BMI (needs the Height sensor)' },
                { value: 'weather', label: 'Weather (needs a weather entity)' },
                { value: 'trend', label: 'Weight trend' },
                { value: 'steps', label: 'Steps' },
              ],
            },
          },
        },
      ],
      labels: {
        device: 'Body+ scale or Withings account',
        finish: 'Colour',
        shortname: 'Name on the display (3 letters)',
        weather: 'Weather entity (for the Weather screen)',
        screens: 'Screens after the weight',
      },
      helpers: {
        device: 'Either works: the card finds the other one (the measurements live on the account device).',
        shortname: 'Defaults to the first letter of the first name and two of the last, from the Withings account or your Home Assistant user.',
        screens: 'Leave empty for the scale’s default order: fat, water, bone, muscle, weather, trend, steps.',
        stage_tap: 'On this card a tap replays the last weigh-in on the display. Choose Nothing to turn that off (stage_tap: more-info in YAML opens the weight’s details instead).',
      },
    },
  },
  {
    type: 'aqara-water-leak-card',
    ctor: AqaraWaterLeakCard,
    name: 'Aqara Water Leak Sensor',
    description:
      'Animated Aqara Zigbee water leak sensor (SJCGQ11LM, T1, E1) on ZHA, Zigbee2MQTT, HomeKit or Matter: drips, a spreading puddle that dries back, battery and signal.',
    editor: {
      integrations: ['zha', 'mqtt', 'homekit_controller', 'matter'],
      roles: [
        { name: 'leak', label: 'Leak sensor (moisture)', domain: ['binary_sensor'] },
        { name: 'battery', label: 'Battery %', domain: ['sensor'] },
        { name: 'battery_low', label: 'Battery low sensor', domain: ['binary_sensor'] },
        { name: 'voltage', label: 'Battery voltage sensor', domain: ['sensor'] },
        { name: 'temperature', label: 'Device temperature (the sensor’s own)', domain: ['sensor'] },
        { name: 'linkquality', label: 'Link quality (LQI)', domain: ['sensor'] },
        { name: 'rssi', label: 'Signal strength (RSSI)', domain: ['sensor'] },
        { name: 'last_seen', label: 'Last seen sensor', domain: ['sensor'] },
        { name: 'identify', label: 'Identify button', domain: ['button'] },
      ],
      extra: [{ name: 'invert', selector: { boolean: {} } }],
      labels: { invert: 'Wet when the sensor reads off / closed' },
      helpers: {
        invert: 'For a hub bridge that shows the leak sensor as a contact sensor (some Aqara hubs over Matter or HomeKit).',
      },
    },
  },
  {
    type: 'zooz-zac36-card',
    ctor: ZoozZac36Card,
    name: 'Zooz Titan Valve Actuator',
    description:
      'Animated Zooz Titan ZAC36 water valve actuator (Z-Wave JS): the ball-valve lever turning in real time, status LED, leak probe and puddle, freeze frost.',
    editor: {
      integrations: ['zwave_js'],
      roles: [
        { name: 'valve', label: 'Valve switch (or a valve entity)', domain: ['switch', 'valve'] },
        { name: 'position', label: 'Valve position sensor ("On / Open")', domain: ['binary_sensor'] },
        { name: 'leak', label: 'Water leak sensor (wired probe)', domain: ['binary_sensor'] },
        { name: 'temperature', label: 'Air temperature', domain: ['sensor'] },
        { name: 'freeze', label: 'Underheat (freeze) alarm', domain: ['binary_sensor'] },
        { name: 'overheat', label: 'Overheat alarm', domain: ['binary_sensor'] },
        { name: 'jammed', label: 'Valve jammed', domain: ['binary_sensor'] },
        { name: 'mains', label: 'AC mains re-connected', domain: ['binary_sensor'] },
        { name: 'mains_lost', label: 'AC mains disconnected', domain: ['binary_sensor'] },
        { name: 'battery', label: 'Backup battery level', domain: ['sensor'] },
        { name: 'battery_low', label: 'Back-up battery is low', domain: ['binary_sensor'] },
        { name: 'battery_missing', label: 'Back-up battery disconnected', domain: ['binary_sensor'] },
        { name: 'led', label: 'LED brightness (setting 66)', domain: ['number'] },
        { name: 'invert_report', label: 'Invert water valve report (setting 17)', domain: ['select', 'switch'] },
        { name: 'leak_close', label: 'Valve control on leak (setting 51)', domain: ['select', 'switch'] },
      ],
      extra: [
        {
          name: 'invert',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: 'Automatic (setting 17, or learn from "On / Open")' },
                { value: 'off', label: 'Switch on = open' },
                { value: 'on', label: 'Switch on = closed (setting 17 enabled)' },
              ],
            },
          },
        },
        { name: 'freeze_temp', selector: { number: { mode: 'box', step: 0.5 } } },
      ],
      labels: { invert: 'Valve switch polarity', freeze_temp: 'Early freeze warning at' },
      helpers: {
        invert:
          'Setting 17 (Invert Water Valve Report) flips what the switch reports. Only needed when the "On / Open" sensor is disabled and the card shows the valve the wrong way round.',
        freeze_temp:
          "Optional. Warn when the air temperature at the valve drops to this, in its own unit (e.g. 37 for °F), before the Titan's freeze alarm at 32 °F.",
      },
    },
  },
  {
    type: 'nest-protect-card',
    ctor: NestProtectCard,
    name: 'Nest Protect',
    description:
      'Animated Google Nest Protect (2nd gen) smoke and CO alarm (Nest Protect integration): the light ring pulses red, yellow, blue or green as the Protect does, smoke drifts along the ceiling, and its spoken messages.',
    editor: {
      integrations: ['nest_protect', 'starling_home_hub', 'homekit_controller'],
      roles: [
        { name: 'smoke', label: 'Smoke status', domain: ['binary_sensor'] },
        { name: 'co', label: 'CO status', domain: ['binary_sensor'] },
        { name: 'heat', label: 'Heat status', domain: ['binary_sensor'] },
        { name: 'smoke_state', label: 'Smoke alarm state (ok, testing, warning, emergency)', domain: ['sensor'] },
        { name: 'co_state', label: 'CO alarm state (ok, testing, warning, emergency)', domain: ['sensor'] },
        { name: 'hushed', label: 'Alarm hushed', domain: ['binary_sensor'] },
        { name: 'online', label: 'Online', domain: ['binary_sensor'] },
        { name: 'battery', label: 'Battery level', domain: ['sensor'] },
        { name: 'battery_health', label: 'Battery health (on = replace)', domain: ['binary_sensor'] },
        { name: 'line_power', label: 'Line power (wired Protects)', domain: ['binary_sensor'] },
        { name: 'replace_by', label: 'Replace by', domain: ['sensor'] },
        { name: 'co_peak', label: 'CO previous peak', domain: ['sensor'] },
        { name: 'co_level', label: 'CO level now (ppm)', domain: ['sensor'] },
        { name: 'manual_test', label: 'Last manual test (disabled by default)', domain: ['sensor'] },
        { name: 'removed', label: 'Removed from base (disabled by default)', domain: ['binary_sensor'] },
        { name: 'pathlight', label: 'Pathlight switch', domain: ['switch'] },
        { name: 'pathlight_always', label: 'Pathlight always on switch', domain: ['switch'] },
        { name: 'nightly_promise', label: 'Nightly Promise switch', domain: ['switch'] },
        { name: 'heads_up', label: 'Heads-Up switch', domain: ['switch'] },
        { name: 'steam_check', label: 'Steam Check switch', domain: ['switch'] },
        { name: 'brightness', label: 'Night light brightness', domain: ['select'] },
      ],
      labels: { device: 'Nest Protect' },
    },
  },
  {
    type: 'tesla-wall-connector-card',
    ctor: TeslaWallConnectorCard,
    name: 'Tesla Universal Wall Connector',
    description:
      'Animated Tesla Universal Wall Connector (Tesla Wall Connector integration): a ray-traced 3D model on the garage wall, its light bar, the handle in its dock or out to the car, live power and session energy.',
    editor: {
      integrations: ['tesla_wall_connector'],
      roles: [
        { name: 'status', label: 'Status', domain: ['sensor'] },
        { name: 'connected', label: 'Vehicle connected', domain: ['binary_sensor'] },
        { name: 'contactor', label: 'Contactor closed', domain: ['binary_sensor'] },
        { name: 'power', label: 'Total power', domain: ['sensor'] },
        { name: 'session', label: 'Session energy', domain: ['sensor'] },
        { name: 'lifetime', label: 'Lifetime energy', domain: ['sensor'] },
        { name: 'current', label: 'Vehicle current', domain: ['sensor'] },
        { name: 'grid_v', label: 'Grid voltage', domain: ['sensor'] },
        { name: 'grid_hz', label: 'Grid frequency', domain: ['sensor'] },
        { name: 'handle_temp', label: 'Handle temperature', domain: ['sensor'] },
        { name: 'pcb_temp', label: 'PCB temperature', domain: ['sensor'] },
        { name: 'mcu_temp', label: 'MCU temperature', domain: ['sensor'] },
        { name: 'rssi', label: 'Wi-Fi RSSI', domain: ['sensor'] },
      ],
      extra: [
        {
          name: 'faceplate',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white', label: 'White glass (as it comes)' },
                { value: 'midnight_silver', label: 'Midnight Silver Metallic' },
                { value: 'deep_blue', label: 'Deep Blue Metallic' },
                { value: 'red', label: 'Red Multi-Coat' },
                { value: 'black', label: 'Solid Black' },
              ],
            },
          },
        },
      ],
      labels: { device: 'Wall Connector', faceplate: 'Faceplate' },
      helpers: { faceplate: "Tesla's colour-matched glass faceplates, or the white one it comes with." },
    },
  },
  {
    type: 'vitalwalk-apollo-11-card',
    ctor: VitalWalkCard,
    name: 'VitalWalk Apollo 11 Vibe',
    description:
      'Animated VitalWalk Apollo 11 Vibe walking pad, or any Bluetooth FTMS treadmill (FTMS integration): a ray-traced 3D model whose belt runs at the live speed and whose deck tilts to the incline, its console, the walk’s readouts, and start, pause, stop, speed and incline controls.',
    editor: {
      integrations: ['ftms'],
      roles: [
        { name: 'speed', label: 'Speed', domain: ['sensor'] },
        { name: 'incline', label: 'Inclination', domain: ['sensor'] },
        { name: 'distance', label: 'Distance total', domain: ['sensor'] },
        { name: 'elapsed', label: 'Time elapsed', domain: ['sensor'] },
        { name: 'remaining', label: 'Time remaining', domain: ['sensor'] },
        { name: 'energy', label: 'Energy total', domain: ['sensor'] },
        { name: 'energy_hour', label: 'Energy per hour', domain: ['sensor'] },
        { name: 'energy_minute', label: 'Energy per minute', domain: ['sensor'] },
        { name: 'steps', label: 'Step count', domain: ['sensor'] },
        { name: 'heart_rate', label: 'Heart rate', domain: ['sensor'] },
        { name: 'speed_avg', label: 'Speed average', domain: ['sensor'] },
        { name: 'elev_up', label: 'Elevation gain positive', domain: ['sensor'] },
        { name: 'elev_down', label: 'Elevation gain negative', domain: ['sensor'] },
        { name: 'ramp', label: 'Ramp angle', domain: ['sensor'] },
        { name: 'met', label: 'Metabolic equivalent', domain: ['sensor'] },
        { name: 'power', label: 'Power output', domain: ['sensor'] },
        { name: 'force', label: 'Force on belt', domain: ['sensor'] },
        { name: 'status', label: 'Status (training status)', domain: ['sensor'] },
        { name: 'target_speed', label: 'Target speed', domain: ['number'] },
        { name: 'target_incline', label: 'Target inclination', domain: ['number'] },
        { name: 'start', label: 'Start/resume button', domain: ['button'] },
        { name: 'pause', label: 'Pause button', domain: ['button'] },
        { name: 'stop', label: 'Stop button', domain: ['button'] },
        { name: 'reset', label: 'Reset button', domain: ['button'] },
        { name: 'connection', label: 'Connection switch', domain: ['switch'] },
      ],
      extra: [
        {
          name: 'units',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: 'As Home Assistant shows the speed' },
                { value: 'imperial', label: 'mph, miles' },
                { value: 'metric', label: 'km/h, kilometres' },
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
                { value: 'time', label: 'Time' },
                { value: 'distance', label: 'Distance' },
                { value: 'energy', label: 'Calories' },
                { value: 'steps', label: 'Steps' },
                { value: 'heart_rate', label: 'Heart rate' },
                { value: 'pace', label: 'Pace' },
                { value: 'speed_avg', label: 'Average speed' },
                { value: 'elevation', label: 'Elevation gain' },
                { value: 'incline', label: 'Incline' },
                { value: 'met', label: 'Effort (MET)' },
                { value: 'power', label: 'Power and force' },
                { value: 'remaining', label: 'Time remaining' },
              ],
            },
          },
        },
      ],
      labels: { device: 'Treadmill', units: 'Units', readouts: 'Readouts' },
      helpers: {
        units: 'Speed and distance units for the card.',
        readouts: 'Which tiles to show, in order. Leave empty for up to six of what the treadmill reports.',
      },
    },
  },
  {
    type: 'bambu-x1-carbon-card',
    ctor: BambuX1CarbonCard,
    name: 'Bambu Lab X1-Carbon',
    description:
      'Animated Bambu Lab X1-Carbon 3D printer with its AMS units and external spool (Bambu Lab integration): a ray-traced 3D model, straight on, whose bed lowers layer by layer as the print grows in the filament’s colour, the toolhead at work, its door, light and touchscreen, one AMS on top or several in a row, the job’s progress, temperatures and trays, and pause, resume, stop, speed and light controls.',
    editor: {
      integrations: ['bambu_lab'],
      roles: [
        { name: 'status', label: 'Print status', domain: ['sensor'] },
        { name: 'stage', label: 'Current stage', domain: ['sensor'] },
        { name: 'progress', label: 'Print progress', domain: ['sensor'] },
        { name: 'remaining', label: 'Remaining time', domain: ['sensor'] },
        { name: 'end_time', label: 'End time', domain: ['sensor'] },
        { name: 'layer', label: 'Current layer', domain: ['sensor'] },
        { name: 'total_layers', label: 'Total layer count', domain: ['sensor'] },
        { name: 'nozzle', label: 'Nozzle temperature', domain: ['sensor'] },
        { name: 'nozzle_target', label: 'Nozzle target temperature', domain: ['sensor'] },
        { name: 'bed', label: 'Bed temperature', domain: ['sensor'] },
        { name: 'bed_target', label: 'Bed target temperature', domain: ['sensor'] },
        { name: 'chamber', label: 'Chamber temperature', domain: ['sensor'] },
        { name: 'speed', label: 'Speed profile', domain: ['sensor'] },
        { name: 'speed_select', label: 'Printing speed (select)', domain: ['select'] },
        { name: 'task', label: 'Task name', domain: ['sensor'] },
        { name: 'weight', label: 'Print weight', domain: ['sensor'] },
        { name: 'length', label: 'Print length', domain: ['sensor'] },
        { name: 'active_tray', label: 'Active tray', domain: ['sensor'] },
        { name: 'cooling_fan', label: 'Cooling fan', domain: ['fan'] },
        { name: 'aux_fan', label: 'Aux fan', domain: ['fan'] },
        { name: 'chamber_fan', label: 'Chamber fan', domain: ['fan'] },
        { name: 'light', label: 'Chamber light', domain: ['light'] },
        { name: 'pause', label: 'Pause button', domain: ['button'] },
        { name: 'resume', label: 'Resume button', domain: ['button'] },
        { name: 'stop', label: 'Stop button', domain: ['button'] },
        { name: 'door', label: 'Door', domain: ['binary_sensor'] },
        { name: 'hms', label: 'HMS errors', domain: ['binary_sensor'] },
        { name: 'error', label: 'Print error', domain: ['binary_sensor'] },
        { name: 'online', label: 'Online', domain: ['binary_sensor'] },
        { name: 'firmware', label: 'Firmware update', domain: ['binary_sensor'] },
        { name: 'cover', label: 'Cover image', domain: ['image'] },
        { name: 'camera', label: 'Camera', domain: ['camera'] },
      ],
      extra: [
        { name: 'layer_height', selector: { number: { min: 0.04, max: 1, step: 0.01, mode: 'box', unit_of_measurement: 'mm' } } },
        {
          name: 'ams_layout',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'auto', label: 'Automatic: on top with one AMS, in a row with more' },
                { value: 'top', label: 'AMS 1 on top of the printer, any others in a row' },
                { value: 'row', label: 'In a row under the printer' },
                { value: 'none', label: 'Not drawn (trays only)' },
              ],
            },
          },
        },
      ],
      labels: { device: 'Printer', layer_height: 'Layer height', ams_layout: 'AMS units' },
      helpers: {
        layer_height: 'What your prints are sliced at, so the print on the plate stands as tall as the real one. 0.2 mm if empty.',
        ams_layout: 'Where the AMS units are drawn. Two or more can’t all sit on the printer, so by default they stand in a row under it, each with its spools and trays.',
      },
    },
  },
  {
    type: 'elegoo-saturn-4-ultra-card',
    ctor: ElegooSaturnCard,
    name: 'ELEGOO Saturn 4 Ultra 16K',
    description:
      'Animated ELEGOO Saturn 4 Ultra 16K resin 3D printer (Elegoo integration): a ray-traced 3D model, straight on, seen through its smoked cover: the platform rises a layer at a time with the print hanging under it in your resin’s colour, lifting off the film and dropping back as each layer is exposed in violet light; its touchscreen, the job’s progress and time left, the vat’s heating, the UV light’s temperature and the release film’s wear, a day of temperatures, the camera playing on the card, pause, resume and stop, and diagnostics with the printer’s web page and a new address for it.',
    editor: {
      integrations: ['elegoo_printer'],
      roles: [
        { name: 'status', label: 'Print status', domain: ['sensor'] },
        { name: 'machine', label: 'Current status', domain: ['sensor'] },
        { name: 'progress', label: 'Percent complete', domain: ['sensor'] },
        { name: 'remaining', label: 'Remaining print time', domain: ['sensor'] },
        { name: 'elapsed', label: 'Current print time', domain: ['sensor'] },
        { name: 'end_time', label: 'End time', domain: ['sensor'] },
        { name: 'layer', label: 'Current layer', domain: ['sensor'] },
        { name: 'total_layers', label: 'Total layers', domain: ['sensor'] },
        { name: 'file', label: 'File name', domain: ['sensor'] },
        { name: 'error', label: 'Print error', domain: ['sensor'] },
        { name: 'error_reason', label: 'Error status reason', domain: ['sensor'] },
        { name: 'vat_temp', label: 'Vat temperature', domain: ['sensor'] },
        { name: 'vat_target', label: 'Target vat temperature', domain: ['sensor'] },
        { name: 'vat_heating', label: 'Vat heating', domain: ['binary_sensor'] },
        { name: 'uv_temp', label: 'UV LED temperature', domain: ['sensor'] },
        { name: 'film', label: 'Release film', domain: ['sensor'] },
        { name: 'film_max', label: 'Release film max', domain: ['sensor'] },
        { name: 'pause', label: 'Pause button', domain: ['button'] },
        { name: 'resume', label: 'Resume button', domain: ['button'] },
        { name: 'stop', label: 'Stop button', domain: ['button'] },
        { name: 'firmware', label: 'Firmware update', domain: ['binary_sensor', 'update'] },
        { name: 'cover', label: 'Cover image', domain: ['image'] },
        { name: 'camera', label: 'Chamber camera', domain: ['camera'] },
      ],
      extra: [
        { name: 'layer_height', selector: { number: { min: 0.01, max: 0.2, step: 0.005, mode: 'box', unit_of_measurement: 'mm' } } },
        { name: 'resin_color', selector: { color_rgb: {} } },
        { name: 'history_hours', selector: { number: { min: 0, max: 72, mode: 'box', unit_of_measurement: 'h' } } },
        { name: 'live_camera', selector: { boolean: {} } },
      ],
      labels: { device: 'Printer', layer_height: 'Layer height', resin_color: 'Resin colour', history_hours: 'Temperature history', live_camera: 'Camera always on' },
      helpers: {
        layer_height: 'What your prints are sliced at, so the print under the plate is as tall as the real one. 0.05 mm if empty.',
        resin_color: 'The colour the print is drawn in. ELEGOO’s standard grey if empty.',
        history_hours: 'Hours of the vat’s and the UV light’s temperatures in the chart (24 by default, 0 hides it).',
        live_camera: 'Play the camera on the card whenever the card is on screen, not only once you tap Camera. The printer allows few video streams at once (its Video Stream Max sensor says how many).',
      },
    },
  },
  {
    type: 'sonos-one-card',
    ctor: SonosOneCard,
    name: 'Sonos One',
    description:
      'Animated Sonos One or One SL (Sonos integration): a ray-traced 3D model on a sideboard in white or black, its status and microphone lights, what’s playing with its cover, the track’s progress, play, pause, skip, shuffle, repeat and volume, your Sonos favorites, grouping with other rooms, the queue, bass, treble, balance and loudness, a sleep timer, its alarms, its settings and its details.',
    editor: {
      integrations: ['sonos'],
      roles: [
        { name: 'player', label: 'Media player', domain: ['media_player'] },
        { name: 'bass', label: 'Bass', domain: ['number'] },
        { name: 'treble', label: 'Treble', domain: ['number'] },
        { name: 'balance', label: 'Balance', domain: ['number'] },
        { name: 'loudness', label: 'Loudness', domain: ['switch'] },
        { name: 'crossfade', label: 'Crossfade', domain: ['switch'] },
        { name: 'status_light', label: 'Status light', domain: ['switch'] },
        { name: 'touch_controls', label: 'Touch controls', domain: ['switch'] },
        { name: 'microphone', label: 'Microphone', domain: ['binary_sensor'] },
        { name: 'cancel_announcement', label: 'Cancel announcement', domain: ['button'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white', label: 'White' },
                { value: 'black', label: 'Black' },
              ],
            },
          },
        },
      ],
      labels: { device: 'Speaker', finish: 'Colour' },
      helpers: { finish: 'Match your speaker: white (as it’s drawn unless you say) or black.' },
    },
  },
  {
    type: 'sonos-era-300-card',
    ctor: SonosEra300Card,
    name: 'Sonos Era 300',
    description:
      'Animated Sonos Era 300 (Sonos integration): a ray-traced 3D model on a sideboard in white or black, sound spreading round it and rising off its top as it plays, its status and microphone lights, what’s playing with its cover, the track’s progress, play, pause, skip, shuffle, repeat and volume, your Sonos favorites, grouping with other rooms, the queue, bass, treble, balance and loudness, a sleep timer, its alarms, its settings and its details.',
    editor: {
      integrations: ['sonos'],
      roles: [
        { name: 'player', label: 'Media player', domain: ['media_player'] },
        { name: 'bass', label: 'Bass', domain: ['number'] },
        { name: 'treble', label: 'Treble', domain: ['number'] },
        { name: 'balance', label: 'Balance', domain: ['number'] },
        { name: 'loudness', label: 'Loudness', domain: ['switch'] },
        { name: 'crossfade', label: 'Crossfade', domain: ['switch'] },
        { name: 'status_light', label: 'Status light', domain: ['switch'] },
        { name: 'touch_controls', label: 'Touch controls', domain: ['switch'] },
        { name: 'microphone', label: 'Microphone', domain: ['binary_sensor'] },
        { name: 'cancel_announcement', label: 'Cancel announcement', domain: ['button'] },
      ],
      extra: [
        {
          name: 'finish',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: 'white', label: 'White' },
                { value: 'black', label: 'Black' },
              ],
            },
          },
        },
      ],
      labels: { device: 'Speaker', finish: 'Colour' },
      helpers: { finish: 'Match your speaker: white (as it’s drawn unless you say) or black.' },
    },
  },
  {
    type: 'xbox-series-x-card',
    ctor: XboxSeriesXCard,
    name: 'Xbox Series X',
    description:
      'Animated Xbox Series X (Xbox integration): a ray-traced 3D model on a sideboard, its power button lit while it’s on and warm air rising off its vent, what’s running with its art and your progress in it, play, pause, skip, volume and mute, your games and apps to start, a controller and a keyboard, your Xbox network account (presence, Gamerscore, friends, party and its pictures), friends you follow in Home Assistant, its storage and its details.',
    editor: {
      integrations: ['xbox'],
      devices: XBOX_CONSOLE_MODELS.map((model) => ({ integration: 'xbox', model })),
      roles: [
        { name: 'player', label: 'Media player', domain: ['media_player'] },
        { name: 'remote', label: 'Remote', domain: ['remote'] },
        { name: 'online', label: 'Gamer online (binary sensor named after the gamertag)', domain: ['binary_sensor'] },
        { name: 'in_game', label: 'In game', domain: ['binary_sensor'] },
        { name: 'status', label: 'Status', domain: ['sensor'] },
        { name: 'gamerscore', label: 'Gamerscore', domain: ['sensor'] },
        { name: 'now_playing', label: 'Now playing', domain: ['sensor'] },
        { name: 'last_online', label: 'Last online', domain: ['sensor'] },
        { name: 'following', label: 'Following', domain: ['sensor'] },
        { name: 'followers', label: 'Followers', domain: ['sensor'] },
        { name: 'friends', label: 'Friends', domain: ['sensor'] },
        { name: 'in_party', label: 'In party', domain: ['sensor'] },
        { name: 'join_restrictions', label: 'Party join restrictions', domain: ['sensor'] },
      ],
      extra: [{ name: 'account', selector: { device: { filter: [{ integration: 'xbox', model: XBOX_ACCOUNT_MODEL }] } } }],
      labels: { device: 'Console', account: 'Xbox network account' },
      helpers: {
        account: 'Whose presence, Gamerscore and friends the card shows. Empty: the account Home Assistant signed in with.',
      },
    },
  },
  {
    type: 'rachio-3-card',
    ctor: Rachio3Card,
    name: 'Rachio 3',
    description:
      'Animated Rachio 3 smart sprinkler controller (Rachio integration): a ray-traced 3D model on the garage wall, its light bar lit as the controller lights it (the zone watering, paused, rain delay, standby, offline), each zone to water for the time you pick or stop, several zones in a row, the schedules to run now, pause and resume, standby, a 24-hour rain delay, a zone’s moisture level, the rain sensor and the controller’s details.',
    editor: {
      integrations: ['rachio'],
      roles: [
        { name: 'online', label: 'Connectivity', domain: ['binary_sensor'] },
        { name: 'rain', label: 'Rain sensor', domain: ['binary_sensor'] },
        { name: 'standby', label: 'Standby', domain: ['switch'] },
        { name: 'rain_delay', label: 'Rain delay', domain: ['switch'] },
      ],
      extra: [
        {
          name: 'zones',
          selector: {
            select: {
              mode: 'dropdown',
              options: [
                { value: '8', label: '8 zones' },
                { value: '16', label: '16 zones' },
              ],
            },
          },
        },
        { name: 'duration', selector: { number: { min: 1, max: 180, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
      ],
      labels: { device: 'Controller', zones: 'Faceplate', duration: 'Run time' },
      helpers: {
        zones: 'The zone numbers under the light bar: from the controller’s model unless you say.',
        duration: 'How long a zone waters when started from the card, until you pick another time (10 min unless you say).',
      },
    },
  },
  {
    type: 'door-lock-card',
    ctor: DoorLockCard,
    name: 'Door Lock',
    description:
      'Animated smart lock: a Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot) or generic deadbolt rendered in any finish, outside or inside, or your own pictures for each state.',
    editor: DoorLockCardEditor,
  },
  {
    type: 'standing-desk-card',
    ctor: StandingDeskCard,
    name: 'Standing Desk',
    description:
      'A 3D standing desk (UPLIFT V2 frame) that moves with yours: raise, lower, type or drag to a height, and send it to memory presets, through a DeskUp Pro ESPHome controller.',
    editor: StandingDeskCardEditor,
    elements: { [KEYPAD_TYPE]: StandingDeskKeypad },
  },
  {
    type: GARAGE_TYPE,
    ctor: GarageDoorCard,
    name: 'Garage Door',
    description:
      'A garage door that opens, closes and lights up with yours, with Stop, its camera (live view and hold-to-talk), and obstruction, motion and vehicle sensors: ratgdo or Konnected blaQ on ESPHome, MyQ, or any garage door cover.',
    editor: GarageDoorCardEditor,
    // The MyQ integration's own card, which this one replaces.
    aliases: ['myq-door-card'],
  },
  {
    type: WASHER_TYPE,
    ctor: GeWasherCard,
    name: 'GE Front Load Washer',
    description:
      'A ray-traced GE GFW650 front-load smart washer (GE Home / SmartHQ integration) in its finish, seen from the front: the clothes tumbling in the window as it fills, washes, rinses and spins, suds and water, the door locked, open or the load left inside, Tumble Care, its display and lights as the washer shows them, time left, cycle and options, SmartDispense, remote start, Sabbath mode and everything the integration reports.',
    editor: {
      integrations: ['ge_home'],
      roles: [
        { name: 'machine', label: 'Machine state', domain: ['sensor'] },
        { name: 'cycle', label: 'Cycle', domain: ['sensor'] },
        { name: 'sub', label: 'Sub-cycle', domain: ['sensor'] },
        { name: 'remaining', label: 'Time remaining', domain: ['sensor'] },
        { name: 'delay', label: 'Delay time remaining', domain: ['sensor'] },
        { name: 'end', label: 'End of cycle', domain: ['binary_sensor'] },
        { name: 'door', label: 'Door', domain: ['binary_sensor'] },
        { name: 'lock', label: 'Door lock', domain: ['binary_sensor'] },
        { name: 'remote', label: 'Remote start', domain: ['binary_sensor'] },
        { name: 'start', label: 'Start cycle', domain: ['button'] },
        { name: 'soil', label: 'Soil', domain: ['sensor'] },
        { name: 'wash_temp', label: 'Wash temperature', domain: ['sensor'] },
        { name: 'spin', label: 'Spin', domain: ['sensor'] },
        { name: 'rinse', label: 'Rinse', domain: ['sensor'] },
        { name: 'timesaver', label: 'Time Saver', domain: ['binary_sensor'] },
        { name: 'powersteam', label: 'Power Steam', domain: ['binary_sensor'] },
        { name: 'prewash', label: 'PreWash', domain: ['binary_sensor'] },
        { name: 'tumblecare', label: 'Tumble Care', domain: ['binary_sensor'] },
        { name: 'loads_left', label: 'SmartDispense loads left', domain: ['sensor'] },
        { name: 'dispense_tank', label: 'SmartDispense tank', domain: ['sensor'] },
        { name: 'tank', label: 'Bulk tank', domain: ['sensor'] },
        { name: 'tank_selected', label: 'Tank selected', domain: ['sensor'] },
        { name: 'sabbath', label: 'Sabbath mode', domain: ['switch'] },
        { name: 'power', label: 'Power', domain: ['sensor'] },
        { name: 'energy', label: 'Energy', domain: ['sensor'] },
        { name: 'hot_water', label: 'Hot water', domain: ['sensor'] },
        { name: 'cold_water', label: 'Cold water', domain: ['sensor'] },
      ],
      extra: [{ name: 'remind_after', selector: { number: { min: 0, max: 720, step: 5, mode: 'box', unit_of_measurement: 'min' } } }, GE_FINISH],
      labels: { device: 'Washer', remind_after: 'Remind after', finish: 'Finish' },
      helpers: { remind_after: 'How long a finished load can sit before the card warns (30 min unless you say).', finish: GE_FINISH_HELP },
    },
  },
  {
    type: DRYER_TYPE,
    ctor: GeDryerCard,
    name: 'GE Front Load Dryer',
    description:
      'A ray-traced GE GFD65 front-load smart gas dryer (GE Home / SmartHQ integration) in its finish, seen from the front: the clothes tumbling as they dry, steam, cool down, Wrinkle Care, the door open or the load left inside, its display and lights as the dryer shows them, time left, cycle, dryness and heat, a blocked vent, remote start, Sabbath mode and everything the integration reports.',
    editor: {
      integrations: ['ge_home'],
      roles: [
        { name: 'machine', label: 'Machine state', domain: ['sensor'] },
        { name: 'cycle', label: 'Cycle', domain: ['sensor'] },
        { name: 'sub', label: 'Sub-cycle', domain: ['sensor'] },
        { name: 'remaining', label: 'Time remaining', domain: ['sensor'] },
        { name: 'delay', label: 'Delay time remaining', domain: ['sensor'] },
        { name: 'end', label: 'End of cycle', domain: ['binary_sensor'] },
        { name: 'door', label: 'Door', domain: ['binary_sensor'] },
        { name: 'remote', label: 'Remote start', domain: ['binary_sensor'] },
        { name: 'start', label: 'Start cycle', domain: ['button'] },
        { name: 'vent', label: 'Blocked vent', domain: ['binary_sensor'] },
        { name: 'dryness_new', label: 'Dryness', domain: ['sensor'] },
        { name: 'dryness', label: 'Dryness (older models)', domain: ['sensor'] },
        { name: 'dry_temp_new', label: 'Temperature', domain: ['sensor'] },
        { name: 'dry_temp', label: 'Temperature (older models)', domain: ['sensor'] },
        { name: 'wrinkle', label: 'Wrinkle Care', domain: ['sensor'] },
        { name: 'tumble', label: 'Tumble status', domain: ['sensor'] },
        { name: 'ecodry', label: 'EcoDry', domain: ['sensor'] },
        { name: 'sheets', label: 'Dryer sheets', domain: ['sensor'] },
        { name: 'sheet_config', label: 'Dryer sheets a load', domain: ['sensor'] },
        { name: 'washerlink', label: 'Washer Link', domain: ['binary_sensor'] },
        { name: 'level_disabled', label: 'Level sensor disabled', domain: ['binary_sensor'] },
        { name: 'sabbath', label: 'Sabbath mode', domain: ['switch'] },
        { name: 'power', label: 'Power', domain: ['sensor'] },
        { name: 'energy', label: 'Energy', domain: ['sensor'] },
        { name: 'gas', label: 'Gas', domain: ['sensor'] },
      ],
      extra: [{ name: 'remind_after', selector: { number: { min: 0, max: 720, step: 5, mode: 'box', unit_of_measurement: 'min' } } }, GE_FINISH],
      labels: { device: 'Dryer', remind_after: 'Remind after', finish: 'Finish' },
      helpers: { remind_after: 'How long a finished load can sit before the card warns (30 min unless you say).', finish: GE_FINISH_HELP },
    },
  },
];
