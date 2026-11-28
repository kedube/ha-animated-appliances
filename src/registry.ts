import type { EditorSpec } from './shared/editor';
import { LevoitClassic300sCard } from './cards/levoit/card';
import { GoveeH7152Card } from './cards/govee/card';
import { DysonPureCoolCard } from './cards/dyson/card';
import { ReveloMeterCard } from './cards/revelo/card';
import { Ac250GasMeterCard } from './cards/ac250/card';
import { SamsungS95bCard } from './cards/samsung/card';

export interface CardDef {
  type: string;
  ctor: CustomElementConstructor;
  name: string;
  description: string;
  editor: EditorSpec;
}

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
      ],
      labels: { finish: 'Colour' },
      helpers: { finish: 'Match the finish of your tower.' },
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
];
