# Animated Appliances for Home Assistant

True-to-life, animated dashboard cards for specific devices. Each card draws the real product: its shape, materials, display and indicator lights. The drawing moves with the device's live state: mist rising from the humidifier, warm air leaving the dehumidifier, the Dyson loop turning as it oscillates, the meter's test LED pulsing at the actual load, the water meter's display counting up with each radio message, the TV screen powering on, the heat alarm's LED flashing, the Nest Protect's light ring pulsing as it warns, the water valve's lever turning, the Wall Connector's light bar streaming as the car charges, the walking pad's belt running at the treadmill's speed, the X1-Carbon's toolhead tracing each layer as its bed drops, the resin printer's platform rising from the vat under the UV light's glow, sound rippling across the sideboard from a Sonos speaker as its status light shows, warm air rising off the Xbox's vent as its logo glows, the sprinkler controller's light bar pulsing over the zone that's watering, the washer's window filling as the wash tumbles through the suds, clothes tumbling in the dryer as its display counts down, the scale's display playing each weigh-in, a puddle spreading round the leak sensor, a standing desk's legs telescoping as it rises, a garage door rolling up as its opener's light comes on, and a lock's thumbturn turning as it locks.

![One card for each appliance, cut to its picture, dark theme](docs/screenshots/showcase-dark.png)

| Card | Device | Integration | What moves |
| --- | --- | --- | --- |
| `custom:levoit-classic-300s-card` | Levoit Classic 300S humidifier | Home Assistant **VeSync** (core) | Mist plume scaled to mist level, bubbles in the tank, LED display, night light glowing through the tank, empty tank and lifted tank |
| `custom:govee-h7152-card` | GoveeLife Smart Dehumidifier Max with pump (H7152) | [Govee Cloud Integration](https://github.com/lasswellt/govee-homeassistant) (`govee`) | Warm exhaust from the top grille, humid air drawn in, condensate in the level window, drain-hose pumping, top panel lights |
| `custom:dyson-pure-cool-card` | Dyson Pure Cool Tower **TP04** (product type 438) | [hass-dyson](https://github.com/cmgrayb/hass-dyson) | The tower turns through its oscillation arc, airflow scales with speed and direction, dust is drawn into the filter in proportion to PM2.5, round LCD cycles its readings |
| `custom:revelo-meter-card` | Landis+Gyr Revelo E360 electric meter | [National Grid US](https://github.com/virtitnerd/ha_nationalgrid) + [Leviton LDATA](https://github.com/rwoldberg/ldata-ha), or the meter's own radio through an [ESP32 SDR Meter Reader](https://github.com/kedube/esp32-sdr-meter) over **MQTT** (core) | Test LED pulses at the true Kh rate, energy-flow arrows on the LCD, display scrolls kWh / kW / V / Hz, live circuits, daily history |
| `custom:ac250-gas-meter-card` | Sensus R-275 under a clear Itron cover, or Honeywell / American Meter AC-250 (optional Itron ERT) | National Grid US + Viessmann **ViCare** (core), or the meter's own radio through an [ESP32 SDR Meter Reader](https://github.com/kedube/esp32-sdr-meter) over **MQTT** (core) | Number wheels (or pointer dials) calibrated to your meter that turn as gas burns and replay the day's use, ½-ft³ and 2-ft³ test dials spin with live burner modulation, daily therms history |
| `custom:neptune-water-meter-card` | Neptune E-Coder water meter register (on a T-10, with an R900 radio) | A software radio (SDR) through an [ESP32 SDR Meter Reader](https://github.com/kedube/esp32-sdr-meter), [rtlamr2mqtt](https://github.com/allangood/rtlamr2mqtt), [amr2mqtt](https://github.com/mdegat01/addon-amr2mqtt) or [rtl_433](https://github.com/merbanan/rtl_433), over **MQTT** (core) | The display wakes, tests its segments and alternates the reading and the flow rate as the real one does; each new reading counts up as the radio's waves pass; the flow arrow, the leak faucet, daily use |
| `custom:samsung-s95b-card` | Samsung S95BA / S95BD QD-OLED | `samsungtv`, `smartthings` or [`samsungtv_smart`](https://github.com/ollo69/ha-samsungtv-smart) | Power-on bloom, app splash or live-TV banner, animated QD-OLED wallpaper whose colours spill onto the wall around the TV, volume and input on-screen displays |
| `custom:kidde-hd135f-card` | Kidde HD135F heat alarm (135 °F, 120 V with 9 V backup) | Whatever reports it: a Zooz ZEN17 input on a Kidde SM120X relay (Z-Wave JS), a Zooz ZEN55 signal sensor, a sound listener, or a [Kidde HomeSafe](https://github.com/tache/homeassistant-kidde) alarm on the same interconnect | Green AC LED, red LED at its real standby and alarm cadence, horn indicator, faint hot air drifting along the ceiling with the temperature, guided weekly test |
| `custom:nest-protect-card` | Google Nest Protect (2nd gen) smoke and CO alarm, wired or battery | [Nest Protect](https://github.com/iMicknl/ha-nest-protect) (`nest_protect`), or a Starling Home Hub through [its own integration](https://github.com/ThomasLomas/ha-starlinghomehub) (`starling_home_hub`) or HomeKit | The light ring pulses red, yellow, blue or green as the Protect's does, smoke drifts along the ceiling, the Protect's spoken message and horn pattern, the wired power light, guided test |
| `custom:withings-body-plus-card` | Withings Body+ (WBS05) smart scale, black or white | Home Assistant **Withings** (core) | The dot-matrix display plays each new weigh-in: backlight up, the weight settling and locking with a blink, your name, then body composition, weight trend, weather and steps screens, and a fade to dark |
| `custom:aqara-water-leak-card` | Aqara Water Leak Sensor (SJCGQ11LM, T1 SJCGQ12LM, E1 SJCGQ13LM) | **ZHA** (core), Zigbee2MQTT, or an Aqara hub through HomeKit or Matter | Drops falling from above, a puddle that spreads from where they land until it surrounds the sensor, ripples, the room and the sensor mirrored in the water, the water receding when it reports dry, the blue LED blinking on Identify |
| `custom:zooz-zac36-card` | Zooz Titan ZAC36 water valve actuator (also the ZAC36 LR) | Home Assistant **Z-Wave JS** (core) | A 3D model of the Titan on its valve: the handle, fork and drive sleeve turn their quarter turn over the real ~6 s with their shadows, the status LED breathes green or yellow while it moves and blinks red on a leak, water drips from the valve's joint into a puddle that mirrors the valve, frost forms on the pipe in a freeze alarm |
| `custom:tesla-wall-connector-card` | Tesla Universal Wall Connector (a Gen 3 works too) | Home Assistant **Tesla Wall Connector** (core) | A 3D model of the unit on a garage wall, with the white faceplate or one of Tesla's colour-matched ones: seen straight on as in Tesla's product photos, the handle in its dock with its cable hanging, or out to the car with the J1772 adapter left in the dock; the light bar in Tesla's codes (green standby, greens streaming while charging, blue while connected, red on a fault); live power and session energy |
| `custom:vitalwalk-apollo-11-card` | VitalWalk Apollo 11 Vibe walking pad (TM12GY), or another FTMS treadmill | [FTMS](https://github.com/michaelw/hassio-ftms) (`ftms`), over Bluetooth | A 3D model of the pad seen from above: the belt runs at the reported speed, the deck tilts to the reported incline as the lift bar swings down under the front, and the console scans its readings; Start, Pause, Stop, target speed and incline through the treadmill's FTMS Control Point |
| `custom:bambu-x1-carbon-card` | Bambu Lab X1-Carbon 3D printer, with its AMS units and external spool | [Bambu Lab](https://github.com/greghesp/ha-bambulab) (`bambu_lab`) | A 3D model seen straight on: the bed drops as a toy (a rocket, a cat, a castle tower or a robot) is printed in the colour of the filament feeding it, as far as the job has got, the toolhead traces walls and infill at the speed profile's pace and probes the plate before the first layer, the door swings open, the chamber light, the touchscreen's job screen; each AMS with its spools wound as full as it reports, on top of the printer or in a row under it, the feeding slot lit; the external spool edge-on on a holder at its side |
| `custom:elegoo-saturn-4-ultra-card` | ELEGOO Saturn 4 Ultra 16K resin 3D printer | [Elegoo Printer](https://github.com/danielcherubini/elegoo-homeassistant) (`elegoo_printer`) | A 3D model seen straight on: behind the smoked cover, each layer's UV exposure glows up from the vat and the platform lifts off the film and drops back, the print hanging from it in your resin's colour and growing layer by layer; the platform waits up high while the vat warms and rises when the print ends; the touchscreen's home and job screens |
| `custom:sonos-one-card` | Sonos One (or One SL), white or black | Home Assistant **Sonos** (core) | A 3D model on a sideboard: rings spread across the wood while it plays, the status light white, green while muted, dark when it's turned off, the microphone's light; the touch panel, grille and wordmark as on the real speaker |
| `custom:sonos-era-300-card` | Sonos Era 300, white or black | Home Assistant **Sonos** (core) | A 3D model on a sideboard: rings spread across the wood and arcs rise off the top from the up-firing drivers while it plays, the status light, the voice light; the domed front with its racetrack grille and the touch panel's groove as on the real speaker |
| `custom:marantz-na6006-card` | Marantz NA6006 network audio player, silver-gold or black | Home Assistant **HEOS** (core) | A 3D model on a sideboard, drawn to look like the real player rather than a cartoon: the brushed panel between its curved cheeks, the black glass window with the display showing what the player shows (the source, the track scrolling when it's long, where it is and the time left, ▶ or ❚❚); what's playing over the wall with its cover; HEOS favorites, inputs, grouping and the queue |
| `custom:xbox-series-x-card` | Xbox Series X (another Xbox works too, drawn as a Series X) | Home Assistant **Xbox** (core) | A 3D model on a sideboard: the Xbox logo on the power button lit while it's on, warm air rising off the top's vent, more of it in a game; the dished vent with the green inside its middle holes as on the real console; what's running beside it, with its art and your progress in it |
| `custom:rachio-3-card` | Rachio 3 smart sprinkler controller, 8 or 16 zones (an earlier Rachio works too, drawn as a Rachio 3) | Home Assistant **Rachio** (core) | A 3D model on the garage wall the Wall Connector hangs on: its light bar lit as the controller lights it, a pulse over the number of the zone that's watering, a light bouncing along it while paused, splashes of light for a rain delay; the zone watering beside it, with how long it's been watering or has left |
| `custom:ge-gfw650-washer-card` | GE 28" front load smart washer GFW650SSNWW (another GE washer works too, drawn as a GFW650) | [GE Home (SmartHQ)](https://github.com/simbaja/ha_gehome) (`ge_home`) | A 3D model in any of GE's finishes, seen straight on: the clothes in the window tumbling as it fills, washes, rinses and spins, the water rising and draining with its suds, the door locked, open, or shut on a load left in it, Tumble Care turning the load now and then; the display counting down with its status and option lights |
| `custom:ge-gfd65-dryer-card` | GE 28" front load smart gas dryer GFD65GSSNWW (another GE dryer works too, drawn as a GFD65) | [GE Home (SmartHQ)](https://github.com/simbaja/ha_gehome) (`ge_home`) | A 3D model in any of GE's finishes, seen straight on: the clothes tumbling as they dry, steam in a steam cycle, the cool down, Wrinkle Care turning the load now and then, the door open or shut on a load left in it; the display counting down, PAUSE, AP for a remote start, Check Vent |
| `custom:standing-desk-card` | UPLIFT V2 2-leg standing desk with a DeskUp Pro (RJ12) controller | Home Assistant **ESPHome** (core), with the [DeskUp Pro firmware](https://github.com/kedube/DeskUp-Pro-Controller-RJ12) | A 3D model of the desk in your desktop's colour and size: the 3-stage legs telescope as it rises, smoothed to the desk's real speed; a copy of UPLIFT's Advanced keypad with its height display and memory presets; a height scale you drag to pick where it stops |
| `custom:garage-door-card` | Any garage door opener: ratgdo or Konnected blaQ, Chamberlain or LiftMaster on MyQ, or any garage door, with its camera | Home Assistant **ESPHome** (core), MyQ (`myq`), or any `cover` | The door, drawn in your door's style and colour, rolls up and down with yours and stops where it does; the garage lights up with the opener's light; Stop, the light, the camera's snapshots and live view with hold-to-talk, and chips for an obstruction, motion and vehicles |
| `custom:door-lock-card` | Level Lock Pro or Lock+, Schlage Encode Plus (Century or Camelot), or any lock as a generic deadbolt | Any `lock` entity: **Matter**, **Schlage** (core), Z-Wave JS… | The thumbturn or key plug turns on a spring and lands with a jolt and a glint, the status ring and the keypad's lock key change colour, a jam shakes; or your own pictures for each state |

Every card adapts to light and dark themes and honours the system's reduce-motion setting (the standing desk has no animation of its own to reduce: it moves only as your desk does). The appliance cards switch to a side-by-side layout when they are wide, and stop animating while they are off screen or the tab is hidden; the door lock card has layouts of its own (vertical, horizontal, compact), and the garage door card a compact one.

## Install

The cards are a single JavaScript file that runs in your browser, so installing them doesn't need a Home Assistant restart. Each card also needs the integration for its device (see the table above).

Using the separate Door Lock Card or Standing Desk Card, or the MyQ integration's door card? They're part of Animated Appliances now: see [Moving from Door Lock Card](#moving-from-door-lock-card), [Moving from Standing Desk Card](#moving-from-standing-desk-card) and [Moving from the MyQ door card](#moving-from-the-myq-door-card).

### From Home Assistant (2026.11 and newer)

Home Assistant 2026.11 replaced HACS with the built-in **Marketplace**. Animated Appliances isn't in the Marketplace catalog, so you add it from its GitHub link. You need to be an administrator, and the first time you add a link, Home Assistant asks you to connect a GitHub account. The connection only reads public information.

[![Open your Home Assistant instance and add this repository to the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=kedube&repository=ha-animated-appliances&category=plugin)

The button above opens your Home Assistant and offers to add the repository, then you continue from step 4. It only works once GitHub is connected; otherwise, start at step 1:

1. Go to **Settings → Marketplace**. The first time, read the notice and select **I understand the risks and agree**.
2. Select **Add from link**. Under **GitHub link**, enter `https://github.com/kedube/ha-animated-appliances`, then select **Add**.
3. If GitHub isn't connected yet, Home Assistant asks you to connect it: select **Connect GitHub**, open the link it shows, enter the code on GitHub and approve. The repository is then added. If you're asked for a **Type**, choose **Dashboard**.
4. Open **Animated Appliances** from the list and select **Install**. Keep the latest version, and select **Install** again.
5. When Home Assistant asks to reload your browser, select **Reload**.

The Marketplace adds the dashboard resource for you, and offers each new release under **Settings → Updates**. To remove the cards, open **Animated Appliances** in the Marketplace and select **⋮ → Uninstall**.

### With HACS (before Home Assistant 2026.11)

1. In HACS, select **⋮** (top right) → **Custom repositories**. Enter `https://github.com/kedube/ha-animated-appliances`, set **Type** to **Dashboard**, and select **Add**.
2. Search HACS for **Animated Appliances**, open it, and select **Download**.
3. Reload your browser.

HACS adds the dashboard resource and offers updates. When you upgrade to Home Assistant 2026.11, the Marketplace takes over the installed cards automatically.

### Manually

1. Download `ha-animated-appliances.js` from the [latest release](https://github.com/kedube/ha-animated-appliances/releases/latest), under **Assets**.
2. Copy it into the `www` folder of your Home Assistant configuration folder (the folder with `configuration.yaml`). If you had to create `www`, restart Home Assistant once.
3. Go to **Settings → Dashboards**, select **⋮** (top right) → **Resources** → **Add resource**. Enter the URL `/local/ha-animated-appliances.js?v=1.00`, choose **JavaScript module**, and select **Create**.
4. Reload your browser.

To update by hand, replace the file and change the `?v=` number in the resource URL (to `?v=0.02`, for example), so browsers load the new copy.

### Resources in YAML

If your dashboard resources are managed in YAML (`resource_mode: yaml`), nothing can add the resource for you. The Marketplace's install dialog shows the entry you need. Add it to `configuration.yaml`, then select **Reload resources** from the **⋮** menu, or restart Home Assistant:

```yaml
lovelace:
  resource_mode: yaml
  resources:
    - url: /local/community/ha-animated-appliances/ha-animated-appliances.js # installed from the Marketplace
      type: module
# Copied by hand instead:       /local/ha-animated-appliances.js
# Installed with HACS (< 2026.11): /hacsfiles/ha-animated-appliances/ha-animated-appliances.js
```

### Check that it loaded

* Your browser's developer console shows `ANIMATED APPLIANCES 1.00` (with the installed version) when a dashboard loads.
* If a card shows **Custom element doesn't exist** or **Custom element not found**, the file isn't loading. Check that it's listed under **Settings → Dashboards → ⋮ → Resources**, then force-reload the page (Ctrl+Shift+R, or ⌘+Shift+R on a Mac). In the Home Assistant phone app, use **Reset frontend cache** in the app's settings (under Companion app → Debugging on iPhone, or Troubleshooting on Android).

## Add a card

1. Open a dashboard and select the pencil (**Edit dashboard**) at the top right.
2. Select **Add card** and search for the device name, for example "Levoit".
3. Pick your device in the card editor, change any options, and select **Save**.

If the card finds a matching device it binds to it; otherwise the preview shows a simulated device. The visual editor has a device picker and optional entity overrides.

Every card finds its entities from **one device**, using the integration's own entity keys, so renamed entity IDs still work. You only need `entities:` overrides for template or YAML entities. Some cards go by other things: the standing desk by the entity IDs its controller's firmware gives them, so renamed ones need overrides; the garage door by the names of the opener's entities (MyQ's by their keys), with its camera also found in the door's area; and the GE washer and dryer by the ends of their entity IDs or by their names (GE Home gives no keys), so an entity needs an override only if you rename both.

### Options shared by every card

The standing desk, garage door and door lock cards have their own sets of options instead; see [Standing desk](#standing-desk-uplift-v2-with-a-deskup-pro-controller), [Garage doors](#garage-doors-ratgdo-konnected-blaq-myq-any-garage-door) and [Door locks](#door-locks-level-lock-pro-schlage-encode-plus-any-lock).

| Option | Default | Description |
| --- | --- | --- |
| `device` | auto | Device registry ID to bind to (the editor fills this in). |
| `entity` | — | Alternatively, the main entity (humidifier, fan, media player…). |
| `name` | device name | Card title. |
| `entities` | — | Per-role overrides, e.g. `{ mist_level: number.bedroom_mist }`. |
| `show_header` / `show_stats` / `show_controls` | `true` | Hide parts of the card. |
| `stage_tap` | `more-info` | What tapping the appliance does: `more-info`, `toggle`, `none`. |
| `animations` | `true` | `false` renders a still image. |
| `layout` | `auto` | `stacked` keeps the appliance above the controls even on wide cards. |
| `demo` | `false` | Use simulated data instead of real entities. |

---

### Levoit Classic 300S

```yaml
type: custom:levoit-classic-300s-card
device: 0123456789abcdef0123456789abcdef
```

* **Controls:** Auto / Sleep / Manual, target humidity, mist level 1–9, night light (Off → Dim → Bright, like the physical button), display, and Auto Off.
* **Display:** the LED panel works like the real one. It shows room humidity, flashes the new target while you adjust it, lights AUTO or the LOW/MED/HIGH bars, and blinks the no-water icon. Sleep mode turns the display off.
* **Roles:** `humidifier`, `humidity`, `mist_level`, `night_light`, `display`, `auto_off`, `water_lacks`, `tank_lifted`.
* **VeSync delay:** VeSync only reports a new target humidity on its next cloud poll (about 1–3 minutes). The card holds your new value until the cloud confirms it.

### Govee H7152 dehumidifier

```yaml
type: custom:govee-h7152-card
device: 0123456789abcdef0123456789abcdef
compressor_watts: 150   # optional; used with a smart-plug power sensor
```

* **Modes:** Auto, Low/Med/High (continuous), Dryer (laundry drying). Target humidity works in 5 % steps. The H7152 only uses the target in Auto, so moving the slider switches the unit to Auto.
* **Room readings:** room humidity, temperature, pump/tank drain mode and pump faults need the Govee **account login** in the integration options. Without it, those entities stay `unknown`.
* **Bucket alert:** "Water tank full" is latched by the integration: Govee reports the bucket full (or pulled out) but never that it was emptied. The card shows how long it has been flagged full, and its **clear alert** button appears whenever the latch is set, even if you point `entities.water_full` at a sensor of your own (say, one that works from the plug's power draw) that disagrees.
* **Smart plug:** if the dehumidifier is plugged into a smart plug whose entities share its name (e.g. `sensor.basement_dehumidifier_power`), the card picks it up. It then shows the power draw and uses it to tell *Compressor on* from *Fan only*. Otherwise set `entities.power` / `entities.energy`.
* **Pump state:** the integration's *Pump state* sensor is a pump **fault** (on = malfunction), not the pump running, and the card treats it that way.
* **Roles:** `humidifier`, `humidity`, `temperature`, `drain_mode`, `water_full`, `water_latch`, `clear_alert`, `pump_fault`, `power`, `energy`.

### Dyson Pure Cool Tower (TP04)

```yaml
type: custom:dyson-pure-cool-card
device: 0123456789abcdef0123456789abcdef
finish: white_silver   # or iron_blue, black_nickel
history_hours: 24      # PM2.5 chart (0 hides it)
entities:              # optional: outdoor air quality is found automatically
  outdoor_aqi: sensor.neighbourhood_air_quality_index
```

* **Finding your device:** hass-dyson names devices after their serial, so a TP04 appears as e.g. *Dyson VS3-US-…* with model **438**.
* **Controls:** Auto / Manual, airflow speed 1–10, oscillation Off / 45° / 90° / 180° / 350°, front vs. diffused airflow, night mode, sleep timer (tap to cycle 30 min → 8 h), and continuous monitoring.
* **Readouts:** AQI, outdoor AQI, PM2.5, PM10, VOC, NO₂, temperature, humidity, and HEPA/carbon filter life. The air-quality category uses Dyson's own colours.
* **AQI:** the purifier's own index when it has one (hass-dyson's *Air Quality Index*), with its own category and *Dominant Pollutant*, which count VOC, NO₂ and formaldehyde as well as particles. Otherwise the card works out the US EPA index (2024 breakpoints) from PM2.5 and PM10, with its category and the pollutant setting it.
* **Outdoor AQI:** the purifier's own outdoor reading first: signed in to the Dyson cloud, hass-dyson adds an *Outdoor AQI* sensor with the reading the MyDyson app shows for the purifier's location. Its category is the one Dyson gives. It has no outdoor pollutant, so none is shown: the purifier's *Dominant Pollutant* is about the air indoors. Otherwise the card looks for an outdoor air-quality integration (AirNow, WAQI, AirVisual, Google Air Quality, OpenWeatherMap, PurpleAir…), with its dominant pollutant when the integration reports one. `entities.outdoor_aqi` and `entities.outdoor_pollutant` pick others.
* **Particulate history:** hourly PM2.5 over the last `history_hours` (24 by default), with the average, from Home Assistant's long-term statistics.
* **Turning animation:** the tower's turning uses the `angle_low`/`angle_high` span hass-dyson reports. The loop is drawn with its real depth, so as it turns you see its side, the seam where the air slots are, and the tunnel through the aperture.
* **Finish:** set `finish` to match your tower: `white_silver` (default), `iron_blue` or `black_nickel`.
* **Sensor units:** VOC and NO₂ are Dyson index values, shown in the units hass-dyson gives them.

### Landis+Gyr Revelo electric meter

```yaml
type: custom:revelo-meter-card
# Both are auto-detected when omitted:
device: <National Grid electric meter device>   # or the meter's own MQTT device, see below
panel: <Leviton LDATA panel device>
meter_reading: 45231            # what your meter's kWh display showed…
meter_reading_date: 2026-11-28  # …and on which day
kh: 1.0                # Wh per test-LED pulse
circuits: 6            # circuits listed (0 hides)
history_days: 14
```

* **Read by radio:** with an [ESP32 SDR Meter Reader](#meters-read-by-radio), the card takes the reading, today's use, the daily chart and the power now from the meter itself. It works with nothing else, or beside National Grid (bills, rate) and LDATA (circuits, measured power).
* **Live data (LDATA):**
  * Whole-house power comes from the LWHEM grid CT when there is one, otherwise from the panel total (smart breakers only).
  * The panel also provides energy today, leg balance, voltage, frequency, and the busiest circuits by breaker name and slot.
* **Cost today:** if the Energy dashboard prices the panel's energy-today sensor, Home Assistant keeps a cost sensor beside it (`sensor.<energy today sensor>_cost`), and the card shows that. Otherwise it estimates today's kWh × the average rate (shown with ≈). `entities.cost_today` points it at any other cost sensor.
* **Billing and history (National Grid):**
  * Last bill (kWh and $), average rate, the current bill and its due date.
  * Daily usage comes from the integration's long-term statistics. Verified AMI data lags 1–2 days, so the most recent days use its near-real-time interval series.
  * **Meters without AMI** (the meter's *Smart Meter* sensor is off) are only read for the bill, so National Grid has no daily or live data for them. The integration imports each bill spread evenly over its days instead, and the card charts those bill by bill (the last 12) rather than as made-up days. The status line gives the next read date, and an *Average day* tile from the last bill stands in for *Today*. With an LDATA panel, the panel still supplies today, live power and the daily chart.
* **LCD register:** enter one reading from your meter (`meter_reading` + `meter_reading_date`, see [Reading your meters](#reading-your-meters)). The card adds every kWh used since that day, so the display keeps matching the real meter. Without a reading it shows National Grid's running total, which starts wherever their data begins. None of this is needed for a meter that's read by radio. You can also point `entities.reading` at any lifetime kWh sensor, which then counts as the meter's own reading; `reading_offset` remains for fine adjustment.
* **Roles:** `power`, `daily`, `reading`, `cost_today`, plus the National Grid sensors `usage_bill`, `cost_bill`, `rate`, `avg_daily`, `bill_amount`.

### Gas meter (Sensus R-275 or American Meter AC-250)

```yaml
type: custom:ac250-gas-meter-card
device: <National Grid gas meter device>   # auto-detected; or the meter's own MQTT device, see below
boiler: <Viessmann ViCare device>          # auto-detected
boiler_input: 120000           # BTU/h at full fire, from the boiler's rating plate
model: r275                    # Sensus R-275 under a clear Itron cover, or ac250: American Meter AC-250
index: counter                 # four number wheels and a printed 00, or dials: four pointer dials
meter_reading: 4521            # the four numbers in the windows, without the printed 00 (CCF)…
meter_reading_date: 2026-11-28 # …and the day you read them
therm_factor: 1.037            # therms per CCF, printed on your bill
# ert: true                    # model: ac250 only: add an Itron ERT radio module over the index
dial_animation: replay         # or live (real-time only)
```

* **Read by radio:** with an [ESP32 SDR Meter Reader](#meters-read-by-radio), the card takes the reading, today's gas, the daily chart and the flow from the meter itself. The wheels then need no `meter_reading`. With ViCare as well, the boiler still says what the gas is for.
* **Otherwise, live gas use comes from your boiler (Viessmann ViCare).** National Grid only publishes gas use about a day late, with no live feed, so the card uses ViCare for everything live:
  * The **Burner** sensor shows when gas is burning.
  * **Burner modulation** shows how hard it's firing. While the burner runs, the test dials spin at modulation × `boiler_input`, shown as an estimate (≈ ft³/h).
  * **DHW charging** labels hot-water heating.
  * The boiler's **gas consumption today** (heating + hot water) gives today's therms and cost. It also fills in the days National Grid hasn't published yet, shown as lighter bars in the history.
* **The meter:** by default the card draws a Sensus R-275 with Itron's clear cover over its index, traced from straight-on photos of an installed one, with the serial number from National Grid on its nameplate. Set `model: ac250` for a Honeywell / American Meter AC-250.
* **Number wheels:** the index shows your meter's register in hundreds of cubic feet (CCF), with the "00" printed after it, as on the meter. It's calibrated from one reading (`meter_reading` + `meter_reading_date`), and every therm since that day is converted with your `therm_factor`. The last wheel rests on each number so you can read it, then rolls over to the next, and a 9 turning to 0 carries the wheel beside it. On the R-275 the index is at its real proportions; on the AC-250 the windows are drawn larger, so you can read them on a card.
* **Replaying the day:** at real speed the index hardly moves (the last number changes about every 2 hours at 50 ft³/h), so once a minute it replays the day's gas: the numbers fade, reset to this morning's reading and roll back up to now, with a small caption. A day with too little gas to turn a wheel isn't replayed. Set `dial_animation: live` to keep only the real-time motion. With reduced motion or `animations: false` it just shows the reading.
* **A meter with pointer dials:** set `index: dials` for four pointer dials instead of the wheels. They're calibrated, creep and replay the day in the same way.
* **A boiler without gas-consumption sensors:** some Viessmann boilers report the burner and its modulation but not the gas they use. The test dials still follow the burner; today's therms aren't known until National Grid publishes them, so at rest the readout and the day tile show the meter's last full day, and the index replays that day.
* **Without ViCare:** list any entities that mean gas is burning under `burners`, e.g. a thermostat that is heating (`hvac_action: heating`) or a binary sensor that is `on`. Each running one counts as `burner_cfh` ft³/h. A real flow sensor can be given as `entities.flow` (ft³/h or m³/h). With neither, the test dials replay the last reported day's average and say so.
* **Meters without AMI:** National Grid only reads them for the bill, so there are no daily therms. The card charts the bills (the last 12) instead of days, the status line gives the next read date, and the readout, an *Average day* tile and the replay use the average day of the last bill. ViCare's gas today, if you have it, still counts towards the index between bills.

### Neptune E-Coder water meter

![Neptune E-Coder card with water running, dark theme](docs/screenshots/neptune-water-meter.png)

```yaml
type: custom:neptune-water-meter-card
device: <your water meter's MQTT device>   # auto-detected
register: auto        # or gallons, cubic_feet, cubic_meters: what's printed under the display
history_days: 14
# multiplier: 0.1     # only if the reading is off by a factor (here, ten times too high)
# reading_offset: 500 # only if it's off by a fixed amount: added to it, in the register's unit
```

* **What you need:** Neptune's R900 radio broadcasts the reading about every 14 seconds, unencrypted, near 915 MHz. A software radio can receive it, and one of these passes it to Home Assistant over MQTT. The card knows how each one names its sensors:
  * **ESP32 SDR Meter Reader** (a small board with an Airspy Mini, no computer): the reading, *ID* and *Last seen*, with the leak and reverse-flow flags in the reading's attributes. See [Meters read by radio](#meters-read-by-radio).
  * **rtlamr2mqtt:** the *Reading* sensor, with the leak and reverse-flow flags in its attributes, and *Last Seen*.
  * **amr2mqtt:** the *Consumption* sensor. The flags and *Last Seen* are sensors that it disables by default. Enable *No Use*, *Back Flow*, *Leak*, *Leak Now* and *Last Seen* on the device's page to see them on the card.
  * **rtl_433** (with its Home Assistant discovery script): the *Consumption Value* sensor only, so no flags. It lists every Neptune meter in range, your neighbours' too. Pick the device whose number matches yours; the card prefers one you've renamed or given an area.
  * **Your own YAML sensors:** set `entity:` to the reading. Sensors named like it are found on their own (`sensor.water_meter_reading` → `sensor.water_meter_leak_now`).

An rtlamr2mqtt setup that gives the card everything:

```yaml
meters:
  - id: 1234567890              # the ID on your meter's radio
    protocol: r900
    name: Water Meter
    format: "#######.#"         # tenths of a gallon
    unit_of_measurement: gal
    device_class: water
    state_class: total_increasing   # daily history that's kept for good, and the Energy dashboard
```

* **Display:** it follows Neptune's reading guide. It wakes dark, lights every segment, shows the reading for 20 seconds, then turns between the flow rate (4 seconds) and the reading (8 seconds). The arrow is lit while water runs, flashes when it's running slowly and points back for reverse flow. The faucet flashes for an intermittent leak and stays lit for a continuous one.
* **The last digit stays dark.** The meter shows nine digits, but its radio sends eight: tenths of a gallon, not hundredths. The card doesn't make up the ninth.
* **Flow is an estimate.** The radio doesn't send the flow rate, so the card works it out from the readings: what the last one added, over the time it took. Neptune's radio takes a new reading from the register every 15 minutes, so expect a 15-minute average that lags behind the tap; the card says how long it covers. If you have a real flow sensor, set `entities.flow`.
* **No flow from large steps.** Some meters only report whole cubic feet, or tens of gallons. One such step says little about the water running now, so above 3.75 gallons a step the card doesn't work out a flow: it shows today's use and the step the meter counts in.
* **Meter ID:** the radio's ID, with when it was last heard, so you can check it against the number on your meter.
* **Meter checks:** the radio also reports a leak in the last 24 hours (*on and off*: water in at least 50 of the 96 quarter hours; *continuous*: in all of them), and, over the last 35 days, how many days had a leak, how many had no use, and any reverse flow. Leaks and reverse flow show as alerts too.
* **Not heard:** when *Last Seen* is more than 6 hours old, or the sensor is unavailable, the card says so. The radio sends day and night, so that points at the receiver, not the meter.
* **Daily use:** today's comes from the recorder's history, earlier days from long-term statistics. Without a `state_class` there are no statistics, and the chart goes back only as far as the recorder keeps history (10 days by default).
* **Units:** a sensor without a unit is taken as the radio's bare count, in tenths of a gallon. For a cubic-foot or cubic-meter register, set `register` (hundredths of a cubic foot, thousandths of a cubic meter). Larger meters count in bigger steps: use `multiplier`. Cubic-foot meters show gallons as well; cubic-meter ones show litres.
* **A reading that's nowhere near your meter's:** some of these radios encode their digits differently. Try `r900bcd` as the protocol in rtlamr2mqtt or amr2mqtt. The two also drop the count's top bits, so a gallon meter past 1,677,721 gallons starts over from zero; set `reading_offset: 1677721.6` to match the display.
* **Roles:** `reading`, `last_seen`, `flow`, `leak_now`, `leak`, `backflow`, `no_use`.

### Samsung S95B (S95BA / S95BD)

```yaml
type: custom:samsung-s95b-card
entity: media_player.living_room_tv
model: S95BD          # S95BD shows the bundled Slim Fit camera
size: 65              # or 55; read from the model number when omitted
mac: aa:bb:cc:dd:ee:ff  # optional, for Wake-on-LAN power-on
```

The card works with any of the three Samsung integrations and combines them when more than one is set up for the same TV:

| Integration | Gives the card |
| --- | --- |
| `samsungtv` (core) | Power, volume, TV/HDMI, remote keys (d-pad) |
| `smartthings` (core) | Input names, sound mode, picture mode, live channel / running app. Needs a SmartThings Personal Plan from October 2026. |
| `samsungtv_smart` (custom integration) | Running app and title, app logos, picture/sound mode, remote keys, built-in power-on |

* **Power-on with the built-in "Samsung Smart TV" integration (`samsungtv`):** it lost its built-in Wake-on-LAN in 2026.10. Either:
  * add the **Wake on LAN** integration (Settings → Devices & services → Add integration → Wake on LAN). The card then wakes the TV itself, using the MAC address the Samsung integration already knows; or
  * add this automation:
    ```yaml
    triggers:
      - trigger: samsungtv.turn_on
        entity_id: media_player.living_room_tv
    actions:
      - action: wake_on_lan.send_magic_packet
        data:
          mac: "aa:bb:cc:dd:ee:ff"   # the TV's MAC (Settings › Devices › the TV)
    ```
  * Either way, on the TV turn on **Settings › General › Network › Expert Settings › Power On with Mobile**, so it listens for the wake packet.
* **Playback:** play/pause, plus previous and next where the integration offers them (core `samsungtv` maps them to channel down and up), sit under the volume. They stay on the card, greyed out while the TV is off. Core `samsungtv` only reports on or off, not playing or paused, so the middle button shows both symbols. If the TV's own media player has no playback, the card uses SmartThings' media player for the same TV, or the remote's play and pause keys.
* **Remote:** the **Remote** chip opens a d-pad, Back, Home, Menu, channel rocker, Info and Tools. It needs a `remote` entity or `samsungtv_smart`.
* **Apps:** `samsungtv_smart` and SmartThings report the running app, which is shown as a full-screen splash in the app's colours (using the integration's logo when it provides one). The built-in `samsungtv` integration can't report the running app, so the card instead offers quick-launch chips for common apps (Netflix, YouTube, Prime Video, Disney+, Max, Hulu, Apple TV, Plex, Spotify) and shows the app briefly when you launch it. To change the list, use `apps: [{ name: Netflix, id: "3201907018807" }, …]`; `apps: []` hides it.
* **Model and size:** the S95BD's Slim Fit camera is drawn automatically when the model number ends in `S95BD…`, and the screen size comes from the model number (`QN55…` or `QN65…`). Both sizes use the same stand, so it looks wider under the 55". Override with `model:`, `size:` or `show_camera:`.
* **Wall glow:** with the TV on, the wall around it picks up the colours at the edge of the picture and drifts with the wallpaper. App screens are still, so their glow is too.

### Kidde HD135F heat alarm

![Kidde HD135F card during a heat alarm, dark theme](docs/screenshots/kidde-hd135f.png)

```yaml
type: custom:kidde-hd135f-card
device: <the device that reports the alarm>   # auto-detected
date_code: 2024-03-15   # optional: date code on the back label, or the install date
entities:               # optional overrides
  temperature: sensor.garage_air_temperature
```

The **HD135F** is Kidde's heat alarm: hardwired 120 V with a 9 V backup battery, sounding at a fixed 135 °F. (There is no Kidde "HD125".) It has no radio, so the card binds to whatever reports it to Home Assistant:

| Route | What Home Assistant sees |
| --- | --- |
| A Kidde **SM120X** relay module on the red interconnect wire, read by a Z-Wave input such as the **Zooz ZEN17** set to *Heat alarm* | `binary_sensor.<device>_overheat_detected` (device class `heat`; Z-Wave JS files it as diagnostic on a relay, and the card still finds it) |
| A **Zooz ZEN55** (or **ZEN55 LR**) DC Signal Sensor wired to the interconnect | `binary_sensor.<device>_smoke_detected` (a heat alarm's signal is the same as a smoke alarm's, so it reports smoke) |
| A sound listener next to an alarm on the same interconnect (**Ecolink FireFighter**, **Ring Smoke & CO Listener**) | `binary_sensor.<device>_smoke_detected` |
| A **Kidde HomeSafe** smart alarm on the same interconnect ([tache/homeassistant-kidde](https://github.com/tache/homeassistant-kidde)) | `binary_sensor.<device>_hardwire_smoke_alarm`, plus its Test and Hush buttons |
| Anything else (ESPHome, Shelly, Konnected, a door sensor's terminal input) | Set `entities.alarm` to a binary sensor that is `on` while the alarm sounds |

* **The drawing:** the face as you see it from below, on its trim ring, traced from Kidde's straight-on photo. The green LED is steady on AC power. The red LED under the TEST lens flashes once every 30–40 s in standby, and about once a second only on the alarm that tripped or is being tested; the others on the interconnect just sound, as the user guide describes. While it is hot, a faint haze of hot air drifts along the ceiling, stronger the hotter it gets.
* **Finding it:** with no `device:` the card picks the most likely bridge: a ZEN16 or ZEN17 heat alarm input first, then a HomeSafe hardwire signal, then a ZEN55 or FireFighter, and any of them named like a heat alarm ("Heat Alarm", "Heat Detector", "Heat Sensor", "HD135F") ahead of the rest. Many other Z-Wave devices also have an *Overheat detected* sensor for their own overheating (water valves such as the Zooz Titan, smart plugs, dimmers), so on anything other than a ZEN16 or ZEN17 it only counts on a device named like a heat alarm. A plain smoke sensor isn't picked on its own either; choose its device in the editor.
* **Which alarm?** Relay modules, signal sensors, listeners and smart alarms can only say that *an* alarm on the interconnect is sounding. The card uses the nearby temperature to judge: 120 °F or more (or no reading) is treated as a heat alarm here; a cool room means another alarm, or a test, set it off. Either way it tells you to check.
* **Temperature:** a room sensor near the alarm, shown against the 135 °F trip point in your units. The card takes one from the bridge device, or finds one in the same area (or named like the bridge, e.g. `sensor.garage_…`); otherwise set `entities.temperature`. It skips a sensor named for a room the alarm isn't in (a *Basement Temperature* in an area called Garage), because in a fire, air from the wrong room would wrongly suggest another alarm went off. It also skips temperatures that measure a device rather than the room: diagnostic entities (an EV charger's MCU, PCB and handle, a network switch's chip) and readings named for electronics, appliances, chargers, water or heating (a boiler's supply, return and hot-water temperatures). A HomeSafe alarm's own temperature isn't used, because it hangs in another room.
* **Testing:** press and hold TEST on the alarm for 5 seconds; every alarm on the interconnect sounds. The card's **Test** chip waits up to 2 minutes for the alarm to reach Home Assistant, then says whether it arrived and reset, which checks the whole chain. With a HomeSafe alarm the chip presses its Test button instead; tap it twice, since it sets off every alarm in the house. Below freezing the TEST button may not work, and the card suggests the hair-dryer test from the manual.
* **Replace by:** set `date_code` to the date code on the back label (or the install date). The card shows the date 10 years later and warns during the last year.
* **Battery and power:** no route reports the HD135F's own 9 V battery (the alarm chirps every 30–40 s when it is low). `battery` is the bridge's battery. `power` is optional (`on` = AC present) and drives the green LED, which is otherwise assumed on.
* **Roles:** `alarm`, `temperature`, `power`, `battery`, `battery_low`, `test`, `hush`, `problem`, `tamper`, `connectivity`.

### Google Nest Protect (2nd gen)

![Nest Protect card during a smoke alarm, dark theme](docs/screenshots/nest-protect.png)

```yaml
type: custom:nest-protect-card
device: <the "Nest Protect (Hallway)" device>   # auto-detected
```

* **Integration:** Google's own Nest integration can't see the Protect (Google's Device Access API has no smoke alarms). Use one of these:
  * The [Nest Protect](https://github.com/iMicknl/ha-nest-protect) custom integration (`nest_protect`). It makes one device per Protect, named *Nest Protect (room)* with model *Topaz-2.x*, and the card finds its entities by the integration's keys.
  * A Starling Home Hub through [its own integration](https://github.com/ThomasLomas/ha-starlinghomehub) (`starling_home_hub`). It names each Protect *Room(your label)*, as in *Hallway(Downstairs Hallway)*. Smoke and CO come through as on or off, so there are no Heads-Up warnings or tests. The card also gets a silenced alarm, the CO level now (shown on the CO tile), the battery's status and whether the Protect is online.
  * A Starling Home Hub through the HomeKit Device integration. This gives only smoke, CO and the battery.
* **The drawing:** traced from Google's straight-on photo, as you see the Protect from below on the ceiling. The face is a 134.6 mm square with 34 mm corners. Its grille of 1,683 holes is in rings of 80, every other ring half a step round, the holes widening outward and shrinking along the rim; laid over the photo, all but one sit on a hole there. Then the 54 mm button with its raised wordmark, the light ring's lens with the two-language warning printed round it, and on wired Protects the green power light at 12 o'clock: steady on line power, one blink a minute on the backup batteries. A 1st-generation Protect (Topaz-1.x) works too, drawn as the 2nd.
* **The light ring** uses the Protect's colours as Google's help and its back label describe them:

  | Ring | When |
  |---|---|
  | Red, pulsing | An emergency, and while it is hushed |
  | Yellow, pulsing | A Heads-Up, and while it is hushed |
  | Yellow, pulsing slowly | The Protect needs attention: low batteries, a failed self-test, replace-by date within 3 months or past, or offline for 48 hours |
  | Blue, pulsing | A manual test (Safety Checkup) |
  | Green, pulsing | For a while after an alarm ends ("The smoke alarm is over in the hallway") |
  | Dark | The rest of the time, as on the Protect |

  Two of the Protect's glows need the room to go dark, which Home Assistant can't see, so the card doesn't draw them: the green Nightly Promise when you turn the lights off, and the white Pathlight when you walk under it in the dark. Google gives no pulse speeds; the card pulses about every two seconds, and every four for attention.
* **Alarms:** in a Heads-Up a light haze of smoke drifts along the ceiling, in a smoke emergency a thick one; carbon monoxide is invisible, so a CO alarm has none. The card shows what the Protect says ("Heads-Up. There's smoke in the hallway. The alarm may sound.", "Emergency. There's carbon monoxide in the hallway. Move to fresh air.") and its horn: three long beeps for smoke, four short for CO. The Protect names the room only if it has one of Nest's standard room names, and the card does the same. With Starling's *Room(your label)* names, it speaks the room before the brackets, the one Nest knows, and shows your label. The integration's *Smoke alarm state* and *CO alarm state* sensors tell a Heads-Up from an emergency; with only the on/off sensors (a Starling hub), every alarm shows as an emergency.
* **Hushing:** press the Protect's button ("Smoke alarm silenced."). A Heads-Up can always be hushed; a smoke emergency only while the smoke isn't too thick. The integration has no hush or test button, so the card can't hush or test the Protect itself.
* **Testing:** the back label says to test weekly: press the button once ("Ready in the hallway. Press to test."), then again for the Safety Checkup, when the ring pulses blue and the horn sounds. The card's **Test** chip waits up to 2 minutes for the test to reach Home Assistant and says whether it did.
* **Settings:** chips turn the Pathlight (and, on wired Protects, *Always on*), the Nightly Promise, Heads-Up and Steam Check on and off, and set the Pathlight's brightness: the integration's configuration entities.
* **Batteries and power:** battery Protects take 6 Energizer Ultimate Lithium AA (L91), wired ones 3 as backup. The card warns when the Protect reports its batteries low or loses line power.
* **Replace by:** 10 years after it was made (on the back label, and the integration's *Replace by* sensor). The card warns from 3 months before, as Google's reminders do. After that the Protect chirps twice a minute.
* **Roles:** `smoke`, `co`, `heat`, `smoke_state`, `co_state`, `hushed`, `online`, `battery`, `battery_health`, `line_power`, `replace_by`, `co_peak` (the Nest Protect integration's previous peak), `co_level` (CO now, from Starling), `manual_test`, `removed`, `pathlight`, `pathlight_always`, `nightly_promise`, `heads_up`, `steam_check`, `brightness`.

### Withings Body+ smart scale (WBS05)

```yaml
type: custom:withings-body-plus-card
device: <the "Body+" device, or your Withings account device>
finish: black            # or white
shortname: Tom           # optional: the three letters on the display
weather: weather.home    # optional: adds the Weather screen
screens: [fat, water, bone, muscle, weather, trend, steps]   # optional: order as in the Withings app
```

* **Devices:** the Withings integration makes one device per Withings user, named after the integration entry ("Withings" unless you renamed it), with the weight and body-composition sensors on it. The scale itself is a separate "Body+" device with only its battery. Pick either one; the card finds the other. For a second person, add a card bound to their account device.
* **The display:** when a new weigh-in reaches Home Assistant, the card plays it on the scale's 128 × 64 dot LCD the way the scale does. The backlight comes up, the weight wanders for a moment and locks with a blink, and your shortname appears. Then each screen shows for about 2½ seconds before the display fades off. **Tap the scale to replay** (`stage_tap: none` turns that off, `stage_tap: more-info` opens the weight's details instead). Between weigh-ins the display is dark, like the real one. With `animations: false` it shows the weight screen as a still picture.
* **When it plays:** Withings pushes new measurements to Home Assistant within about a minute if the integration's webhook works (it needs Home Assistant Cloud or a public HTTPS address). Otherwise the integration polls every 10 minutes, so the display can light up several minutes after you step off. A weigh-in counts as new when the weight or a body-composition value changes. Restarts and unit changes don't count, and neither does a refresh that brings nothing new.
* **Screens** (in the scale's default order; screens without data are skipped):
  * fat %;
  * water %: hydration ÷ weight. It needs the **Hydration** sensor, which Home Assistant disables by default;
  * bone and muscle, in your weight unit;
  * BMI (add `bmi` to `screens`): weight ÷ height². It needs the **Height** sensor, also disabled by default;
  * weather: morning (6–12 h) and afternoon (12–21 h) pictograms and temperatures from the weather entity's forecast, for tomorrow after 7 pm;
  * weight trend: your last 8 weigh-ins and the change since the one before, recovered from Home Assistant's long-term statistics;
  * steps: yesterday's total, as on the scale (from statistics, today's if there are none), with progress toward your step goal.
* **Readouts:** latest weight, the change since the previous weigh-in and when it was. Home Assistant doesn't store weigh-in times, so the card uses the time a new weight arrived, or the hour the statistics show it changing ("~7 AM"). Tiles show body fat, muscle, water, bone, BMI and your weight goal. A low scale battery shows as an alert, and as the blinking battery outline on the display.
* **Units:** whatever the weight sensor is set to show (kg, lb or st). The display rounds like the scale, to 100 g or 0.2 lb.
* **Name:** `shortname` if set. Otherwise it's built the way Withings does it (first letter of the first name, two of the last name) from the account device's name, if you renamed it, or from your Home Assistant user.
* **Withings+:** Home Assistant's documentation says Withings accounts created after 11 October 2026 need a Withings+ subscription for the integration.
* **Roles:** `weight`, `fat_ratio`, `fat_mass`, `fat_free_mass`, `muscle_mass`, `bone_mass`, `hydration`, `height`, `steps`, `step_goal`, `weight_goal`, `battery`.

### Aqara Water Leak Sensor

```yaml
type: custom:aqara-water-leak-card
device: 0123456789abcdef0123456789abcdef
invert: false   # true if a hub bridges it as a contact sensor that reads closed when wet
```

* **Models:** the original SJCGQ11LM (ZHA model `lumi.sensor_wleak.aq1`), the Water Leak Sensor T1 (SJCGQ12LM, `lumi.flood.agl02`) and the E1 (SJCGQ13LM). They share the same 50 × 50 × 15 mm shell, so the drawing is the same.
* **Integrations:** ZHA (manufacturer LUMI), Zigbee2MQTT (Aqara, model SJCGQ11LM), or an Aqara hub through the HomeKit Device or Matter integration. The card finds the leak sensor by its `moisture` device class: in ZHA it has no suffix on pairings since HA 2025.3 (older ones end in `_moisture` or `_ias_zone`), and in Zigbee2MQTT it ends in `_water_leak`.
* **What you see:** when the sensor reports wet, drops fall from above and a puddle spreads from where they land until it surrounds the sensor. A ripple spreads where each drop lands. The water darkens the wood and mirrors the room and the sensor itself. When the sensor reports dry, the drips stop and the water recedes from the sensor first. The sensor trips when water about 0.5 mm deep bridges the two probes underneath, and it clears by itself once they are dry. It has no buzzer; the alarm sounds on your hub or phone.
* **No data isn't dry:** if the sensor is `unavailable` (ZHA marks a silent battery device unavailable after 6 hours) or `unknown`, the card mutes the scene and freezes the water as it was. The readout says Offline and an alert explains why.
* **Readouts:** water state and since when; battery % with the coin-cell voltage and a low-battery alert; the sensor's own device temperature (its chip, not the room); signal (Zigbee2MQTT `linkquality` or ZHA `lqi`/`rssi`, both disabled by default); and last seen. Last seen comes from Zigbee2MQTT's `_last_seen` (if `advanced.last_seen` is on); otherwise it's the newest report among the sensor's entities. The cell is a CR2032, good for about two years.
* **Identify:** with ZHA or HomeKit, the **Identify** chip presses the device's identify button and the blue LED under the drop blinks on the card. A press from elsewhere in Home Assistant shows too.
* **Contact-sensor bridges:** some Aqara hubs bridge the leak sensor over Matter as a contact sensor. If yours reads closed when wet, set `invert: true`.
* **Roles:** `leak`, `battery`, `battery_low`, `voltage`, `temperature`, `linkquality`, `rssi`, `last_seen`, `identify`.

### Zooz Titan valve actuator (ZAC36)

```yaml
type: custom:zooz-zac36-card
device: 0123456789abcdef0123456789abcdef
invert: auto      # optional: off (switch on = open) or on (switch on = closed)
freeze_temp: 37   # optional: early freeze warning, in the temperature sensor's unit
```

* **Valve state:** Z-Wave JS exposes the Titan as a `switch`, not a `valve`, and what "on" means depends on setting 17 (*Invert Water Valve Report*). The card reads the real position from the *On / Open* binary sensor, which setting 17 doesn't affect, and works out from it which way to switch. Without that sensor it uses the setting 17 select if you've enabled it, or `invert:`. A `valve` entity also works, for example one made with the **Change device type of a switch** helper, and the card uses it when the device has one.
* **The picture:** a 3D model of the Titan, its ball valve and the copper line, drawn with WebGL in your browser (one shared GPU context for all cards on the page). It was measured from Zooz's product photos and checked against them and against Zooz's install video. Without WebGL the card still works but shows no picture.
* **Movement:** Home Assistant reports no opening or closing state, so the card turns the handle over about 6 s, the time Zooz's install video shows for a quarter turn. It starts when you press **Open** or **Close**, or when a change the card didn't start is reported. The LED breathes green while opening and yellow while closing.
* **Leaks:** when the wired probe gets wet, the Titan closes the valve by itself (setting 51, on by default), and the card shows it closing straight away. Water drips from the valve's downstream joint into a puddle that spreads round the probe, and the LED blinks red. The Titan won't open again until the alarm is reset at the valve (hold its button until it beeps twice), so **Open** is disabled while the probe is wet.
* **Temperature:** the Titan's freeze alarm (32 °F) frosts the pipe and valve, and the overheat alarm (104 °F) shows an alert. For an earlier warning, set `freeze_temp` (37 for 37 °F, or 3 if your sensor reads °C): once the air at the valve is that cold, the card warns that the pipe is near freezing before the Titan's own alarm goes off.
* **Backup battery:** without the optional ZAC92 battery the level reads 0 %, so the card shows *No backup* rather than an alarm.
* **Optional settings:** Home Assistant disables configuration entities by default. Enable *LED Brightness Level* to get an LED slider (0 turns the LED off). Enable *Invert Water Valve Report* and *Allow Valve Control - Water Leak Detected* if you want the card to read settings 17 and 51.
* **Roles:** `valve`, `position`, `leak`, `temperature`, `freeze`, `overheat`, `jammed`, `mains`, `mains_lost`, `battery`, `battery_low`, `battery_missing`, `led`, `invert_report`, `leak_close`.

### Tesla Universal Wall Connector

![Tesla Universal Wall Connector card in standby, handle docked, dark theme](docs/screenshots/tesla-wall-connector.png)

```yaml
type: custom:tesla-wall-connector-card
device: <the "Tesla Wall Connector" device>   # auto-detected
faceplate: deep_blue   # optional: white (as it comes), midnight_silver, deep_blue, red or black
```

* **Integration:** Home Assistant's own **Tesla Wall Connector** integration, which reads the unit's local API over Wi-Fi every 30 seconds. Its documentation names the Gen 3, but the Universal Wall Connector answers the same API (captures from one, part 1734412, carry the same fields). The card finds the device by the integration and its entities by their keys. A Gen 3 works too; it has the same face and light bar, and the card draws it as the Universal.
* **The picture:** a 3D model drawn with WebGL in your browser (one GPU context shared by every card on the page), seen straight on as in Tesla's product photos, on a garage wall by day or under a lamp at night. It comes from Tesla's datasheet (13.6 × 6.1 × 5.9 in) and installation manual:
  * The faceplate's outline is fitted to the manual's straight-on render, edge within 0.4 mm on average.
  * The depth comes from the datasheet's side view: the face bowed out to 150 mm, the dark body's scooped top that the cable wraps over, and its sloping underside.
  * The egg-shaped dock, the handle and the J1772 adapter come from the manual's renders and Tesla's studio photos.

  Checked against the manual: the model covers 98.9 % of the straight-on render's pixels. Through a camera fitted to the cover render's wordmark and light-bar slot, the unit and handle cover 95 % of its pixels. Without WebGL the card still works but shows no picture.
* **Faceplate:** `faceplate:` picks one of Tesla's colour-matched glass faceplates, or the white one the Wall Connector comes with (the default). The colours are Midnight Silver Metallic, Deep Blue Metallic, Red Multi-Coat and Solid Black, and Tesla's names for them work too. The paint shows under the glass and the metallic ones catch the light. The TESLA wordmark is printed in mid grey on the white glass and is polished silver on the coloured faceplates, as in Tesla's photos. Tesla lists these faceplates for the Gen 3 Wall Connector, whose faceplate has the same outline.
* **The handle:** in its dock, its cable hanging as in Tesla's product renders, until a car is connected. The handle is rigid, like the real one: it runs straight out of the dock and bends down near its tail, 40 mm deep at the dock and slimming to 34 mm, then rounds over into a short boot (the strain relief) a little wider than the cable. Its glossy top panel carries the button and the wordmark, and it comes out of the J1772 adapter's collar, with the adapter's release button above it in the dock. Its shape and pose are fitted to two of the manual's renders at once, each through a camera fitted to the unit's wordmark and light-bar slot; its outline is within 3 to 4 px of theirs (the median). When a car is connected, the handle is out, the cable runs down to the car, and the J1772 adapter stays latched in the dock, showing its socket, as it does when a Tesla takes the handle. The API doesn't say which plug is in use, so the card always shows the adapter in the dock.
* **The light bar** uses the codes in Tesla's manual. Seven LEDs sit behind the slot: five greens, with red at the top and blue in the middle.

  | Light bar | Tesla's manual | The integration's status |
  |---|---|---|
  | Top green | "Standby, waiting to plug in" | Vehicle not connected |
  | Every green, streaming | "Charging in progress" | Charging, Charging (reduced) |
  | Blue, breathing | "Establishing communications with vehicle" | Vehicle connected, Negotiating connection |
  | Blue | Connected, ready, "but vehicle not requesting charge" | Ready to charge, Waiting for car, Charging finished |
  | Red | A fault | Error |
  | All seven | Start-up | Booting |

  Tesla gives no timings and doesn't say which way the greens stream, so the card streams them upward. On a fault the unit shows solid red or a count of red blinks. The integration doesn't say which, so the card shows red and lists the codes.
* **Readouts:** two rows. The charging: power with the car's current, the session's energy, and lifetime energy. The unit's health: the handle's temperature with the PCB's and the MCU's under it, the grid's voltage and frequency, and the Wi-Fi signal. Tap one for its history. While charging, the big figure is the power.
* **Temperatures:** Tesla's manual says only that the Wall Connector cuts the current when it runs warm and stops charging (three red blinks) if the heat keeps rising. The card goes by the thresholds in [Tessie's catalogue](https://stats.tessie.com/alerts/CC_f013_vehConnOT) of the car's charge-port alerts: the handle backs off above 78 °C until it's under 58 °C, the PCB above 100 °C until it's under 80 °C, and the MCU stops charging above 85 °C until it's under 65 °C. Tessie lists these for the 2012–2020 Model S and X, and Tesla hasn't confirmed them. The temperature tile shows the handle until a sensor is between those two levels (it then leads with that sensor, in amber) or past the upper one (in red).
* **Alerts:** a fault, with Tesla's blink codes, and the temperature that points to "too hot" when one does; charging at reduced current, saying whether heat is the reason (and which sensor, and what it has to cool to) or, when everything is cool, that it's more likely sharing the circuit; a car that's plugged in but not asking for power (waiting for a scheduled charge, for example); starting up; and the unit dropping off the network.
* **Roles:** `status`, `connected`, `contactor`, `power`, `session`, `lifetime`, `current`, `grid_v`, `grid_hz`, `handle_temp`, `pcb_temp`, `mcu_temp`, `rssi`.

### VitalWalk Apollo 11 Vibe walking pad

![VitalWalk Apollo 11 Vibe card, walking at 2.0 mph](docs/screenshots/vitalwalk-apollo-11.png)

```yaml
type: custom:vitalwalk-apollo-11-card
device: <the treadmill from the FTMS integration>   # auto-detected
units: auto      # optional: imperial or metric; auto follows Home Assistant's unit system
readouts:        # optional: the tiles under the picture, in order
  - time
  - distance
  - energy
  - steps
```

* **Integration:** [FTMS](https://github.com/michaelw/hassio-ftms) (`ftms`, install it with HACS). It connects to the treadmill over Bluetooth with the Fitness Machine Service (FTMS), the standard that Zwift and Kinomap use. Home Assistant needs Bluetooth within range of the treadmill: an adapter or an ESPHome Bluetooth proxy. When you add the treadmill, the integration asks which sensors to create, and the card uses whichever exist.
* **Does the Vibe speak FTMS?** VitalWalk lists the FitShow, Zwift and Kinomap apps for the Vibe and sells its larger sibling, the Apollo 11 Max, as FTMS. It doesn't say outright that the Vibe uses FTMS. If the integration can't find your treadmill, it doesn't. The card works with any treadmill the integration supports, but it always draws the Vibe.
* **One connection at a time:** the treadmill takes one Bluetooth connection. While Home Assistant holds it, the phone app can't connect, and the other way round. The integration's *Connection* switch lets go of the treadmill, and the card says when it has.
* **The picture:** a 3D model drawn with WebGL in your browser (one GPU context shared by every card on the page), seen from above the pad's right side. It comes from VitalWalk's listing (41.6 × 20.2 × 7.1 in, a 16 × 39.5 in belt) and VitalWalk's product renders. Checked against VitalWalk's photo of the pad beside a desk, through a camera fitted to eight points on the pad: the points line up to 11 px rms on a pad about 1,100 px across. Known differences: the right stabiliser foot is about 20 px off, the space under the rear roller is open where the photo shows it dark, the belt has no sheen, and the speaker bar's shape is simplified. Without WebGL the card still works but shows no picture.
* **Movement:** the belt runs at the reported speed, and speeds up and slows down as the motor does. The four arrows printed on it point the way its top runs, as on the real belt, and go by with its seam, scuffs and grain. The deck tilts about its rear feet to the reported incline (0–15 % on the Vibe), and the lift bar, folded under the motor case at 0 %, swings down under the front to hold it. While you walk, the console scans speed, time, distance, calories and steps every 4 seconds. It blinks while paused.
* **Controls:** they go through the integration to the treadmill's FTMS Control Point.
  * **Start, Pause and Stop**, and the header button, which pauses a walk or resumes it. FTMS doesn't report whether the treadmill is paused or stopped. The card works that out from the belt's speed, the training status if the treadmill reports one, and the last command it sent.
  * **Speed** and **Incline** set the target speed and incline. The integration's speed setting is in km/h whatever your unit system. The card shows mph or km/h, converts, and rounds so the treadmill gets the speed you picked. The ranges come from what the treadmill reports (VitalWalk lists 0.6–3.8 mph and 0–15 % for the Vibe).
  * **Reset** clears the treadmill's counters. It's disabled while you're walking.
  * **Connection** releases the treadmill for another app, or reconnects.
* **Readouts:** up to six tiles of what the treadmill reports: time, distance, calories (and calories per hour), steps, pace and the climb. Heart rate shows only when the treadmill reports one above zero, because a walking pad without grips or a strap sends none. `readouts:` picks your own from `time`, `distance`, `energy`, `steps`, `heart_rate`, `pace`, `speed_avg`, `elevation`, `incline`, `met`, `power` and `remaining`. Tap a tile for its history.
* **Units:** `units: auto` follows Home Assistant's unit system (on a US customary system the integration's sensors already arrive in mph and miles). `imperial` or `metric` sets them yourself.
* **Alerts:** the Connection switch is off; the treadmill is out of reach (switched off or asleep, out of range, or another app has the connection); the treadmill reports the speed is too low or too high for its programme.
* **Roles:** `speed`, `speed_avg`, `incline`, `ramp`, `distance`, `elev_up`, `elev_down`, `energy`, `energy_hour`, `energy_minute`, `heart_rate`, `met`, `elapsed`, `remaining`, `steps`, `force`, `power`, `status`, `target_speed`, `target_incline`, `start`, `pause`, `stop`, `reset`, `connection`.

### Bambu Lab X1-Carbon

![Bambu Lab X1-Carbon card printing, its AMS on top and the external spool at its side, dark theme](docs/screenshots/bambu-x1-carbon.png)

```yaml
type: custom:bambu-x1-carbon-card
device: <the printer from the Bambu Lab integration>   # auto-detected
ams_layout: auto     # optional: top, row or none
print_shape: auto    # optional: rocket, cat, castle, robot or vase
layer_height: 0.2    # optional: the layer height the print was sliced at (mm)
```

* **Integration:** [Bambu Lab](https://github.com/greghesp/ha-bambulab) (`bambu_lab`, install it with HACS), connected through Bambu Cloud or in LAN mode. The integration makes each AMS and the external spool a device of its own, linked to the printer, so you pick only the printer and the card finds the rest. With several printers it picks an X1-Carbon first. Until you rename the printer, the integration names it by its model and serial number (`X1C_00M…`), and the card calls it by the name it has in Bambu Studio instead, where the integration reports one (it does for a printer set up through Bambu Cloud), else *Bambu Lab X1-Carbon*.
* **What comes from Bambu Cloud:** the integration takes the print's weight and length (the Filament tile) and its thumbnail from your cloud print history, so a LAN-mode connection may not have them. Without a thumbnail, the touchscreen shows what's on the plate (below) in the filament's colour. On an X1, the integration's camera needs *LAN Mode Liveview* turned on in the printer's settings.
* **The picture:** a 3D model drawn with WebGL in your browser (one GPU context shared by every card on the page), seen straight on, as in Bambu Lab's product pictures. It comes from Bambu Lab's specifications (389 × 389 × 457 mm, a 256 mm cube to print in), the AMS wiki's drawing (368 × 283 × 224 mm), and Bambu Lab's pictures of the printer, the AMS, the toolhead and the back panel. It was checked against Bambu Lab's straight-on picture of the X1-Carbon through a camera fitted to it. The body's outline, the door's opening, the touchscreen, the handle, the hinge screws and the lettering all sit within 2 px (1.4 mm) of where the picture has them; the picture is 320 px across, and the check enlarges it three times. Known differences:
  * The inside shows through the glass with more contrast than the picture's haze: as bright on average, but with a wider spread.
  * The frame's bottom edge is a plain dark band where the picture has a crease with a lighter bevel under it.
  * The bottom of the door's opening keeps a faint highlight.

  How high the external spool hangs, and how far back, comes from a photo of an X1-Carbon with its spool on a holder at its left side, through a camera fitted to the printer in it (3 px rms): its top 70 mm under the printer's top, its middle 285 mm back from the front. It hangs nearer the printer than the photo's, its inner flange 35 mm off the side panel rather than 83 mm, so that seen straight on it sits close beside the printer, a short stub of its arm showing between them. The model's spool is Bambu Lab's, 67.5 mm wide; the one in the photo is narrower.

  Without WebGL the card still works but shows no picture.
* **What's printing:** Home Assistant knows how far a print has got but not what it is, so the plate shows a toy being printed, in the colour of the filament feeding it, built up as far as the job's percentage: at 43 % the bottom 43 % of it stands on the plate. Each toy keeps its best part for last.
  * **Rocket:** three fins, a porthole and the band under the nose, then the nose.
  * **Cat:** sitting up, its haunches, front paws and curled tail, then its head with its eyes and nose, then its ears.
  * **Castle tower:** a plinth, the courses of stone with an arched door and two arrow slits, the corbels and the parapet, then the battlements.
  * **Robot:** feet, legs, its body with a panel and two buttons, its arms, then the head with its eyes, mouth and ear bolts, then the antenna.

  The job's name picks the toy: one named for a rocket, a cat or kitten, a castle, tower or rook, or a robot or bot gets that one, and any other gets one of the four, always the same for that name. Set `print_shape:` (in the visual editor, **On the plate**) to `rocket`, `cat`, `castle` or `robot` for always that one, or `vase` for the twisted vase the card drew before, which grows with the layers printed instead of the percentage. The toy stands as tall as the print (the layers × `layer_height`, or 90 mm when the layers aren't known), but at least 100 mm so it can be made out; a print taller than the printer allows is scaled to fit.
* **Movement:** the bed drops as the print grows, keeping its top at the nozzle. The toolhead traces the walls and then the infill, across the toy's width where it's printing, at the speed profile's pace: Silent runs at half Standard's, Sport at 1.24 times and Ludicrous at 1.66 times. Before the first layer it steps across the plate while the printer probes it, and wipes over the purge chute at the back left while filament loads or purges. While paused, it parks at the left. The door swings open when the printer reports it open, and the chamber light lights the chamber when it's on. The touchscreen shows the job: the thumbnail, the progress, the layer, the time left and the temperatures.
* **AMS units:** each one is drawn with its four spools in their colours, wound as full as the AMS reports, and an empty slot is bare. The slot feeding the printer is lit, and it blinks while filament loads or unloads. `ams_layout:` says where the units go:
  * `auto` (the default): one AMS sits on top of the printer, as Bambu Lab pictures it. Two or more can't all sit there, so they stand side by side under the printer; on a narrow card, three or four wrap two to a row.
  * `top`: AMS 1 on top, any others in the row under the printer.
  * `row`: every AMS in the row, and the printer on its own.
  * `none`: no AMS drawn.

  Whatever the layout, the trays are listed under the controls, unit by unit with its humidity, its temperature and what it's doing in the integration's words (*Changing filament*, *Filament loaded*), or how long it has left drying its filament: each tray with its colour, its type and how much is left, the one feeding outlined. Tap one for its details. Under each AMS drawn in the row are its humidity and temperature, or what it's doing while it's busy or drying. An AMS HT has one slot: it's listed, not drawn.
* **The external spool:** on a holder close beside the printer's left side, hung edge-on like the spools in an AMS, so you see its filament in the colour the integration reports, wound as full as it reports (mostly full when the printer can't tell). Bambu Lab mounts the holder on the back panel, where the spool would hide behind the printer, so the card draws it on a holder at the side instead. It's drawn while the integration reports a filament on it, and it's listed with the trays.
* **Controls:**
  * **Pause** or **Resume**, and **Stop**, which asks for a second tap within 4 seconds because a stopped print can't be resumed. The header button pauses or resumes too.
  * **Skip objects**, while printing or paused with at least two objects left on the plate, lists them: a repeated name is numbered, and those already skipped are struck through. Above the list is the plate as Bambu Studio drew it for picking (the integration's Pick image, from the print's model file), the objects to print in grey, those picked in red and those skipped faint; tap an object there to pick it too. Pick the ones to stop printing and tap **Skip**, then tap it again within 4 seconds, because the integration's `skip_objects` action can't be undone. The last object left can't be skipped: stop the print instead.
  * **Nozzle target** and **Bed target** set the heaters' targets through the integration, in 5° steps up to what the X1-Carbon allows (300 °C and 110 °C, or the same in °F). Each slider marks the actual temperature; all the way left is off.
  * **Speed** sets the speed profile (Silent, Standard, Sport, Ludicrous) while printing.
  * **Light** switches the chamber light.
  * The fan chips (part cooling, auxiliary, chamber) show each fan's speed; tap one for its dialog.
  * **Camera** turns the camera's feed into Home Assistant on or off (the integration's Camera switch). While it's on, **Live view** opens it, as does tapping the picture.
  * **Load** and **Unload**, while the printer isn't printing (and the integration accepts commands: see the alerts). **Load** turns the trays and the external spool into buttons, and the integration's `load_filament` action loads the one you tap: the printer heats the nozzle for it, and unloads the filament in the extruder first. **Unload** asks for a second tap within 4 seconds, then the integration's `unload_filament` action unloads the filament in the extruder.

  * **Actions** opens the integration's other actions, each only where the integration you have installed has it (its 2.4 releases have no `clear_file_cache`, for one):
    * **Move**: the toolhead across the plate (X and Y) and the bed up and down (Z), 1 or 10 mm a tap, and **Home** for every axis (`move_axis`), while the printer isn't printing.
    * **Extruder**: **Extrude** or **Retract** 10 mm of filament (`extrude_retract`), while the printer isn't printing and once the nozzle is at 170 °C (set **Nozzle target** to heat it). The integration's answer shows under them.
    * **RFID**: read a slot's tag again (`read_rfid`), for each slot with a spool in it, while the printer isn't printing.
    * **Drying**, on an AMS 2 Pro, AMS HT or AMS 3H: pick the temperature (45–65 °C, or up to 85 °C on an AMS HT), the hours (1–24) and whether to turn the spools, then **Start drying** (`start_filament_drying`). While it dries, how long it has left, and **Stop drying**. Some printers' firmware ignores drying started from the network: the integration's 3.0 releases say so, and then you use the printer's screen.
    * **Filament inventory**: **Sync now** fetches your filament inventory from Bambu Cloud again (`force_filament_sync`), where you've turned the integration's inventory on (a device of its own from the 3.0 releases, a sensor on the printer in 2.4).
    * **G-code**: type a line and tap **Send**, then tap it again within 4 seconds (`send_command`). The printer runs it as typed, even mid-print. The card sends the printer no G-code but what you type here.
    * **File cache**: clear the print history (its models and pictures), the timelapses, or both, that the integration keeps in Home Assistant (`clear_file_cache`, from the integration's 3.0 releases), with a second tap within 4 seconds. Nothing on the printer is deleted.
  * **Diagnostics** lists the printer's serial number and each AMS's, its IP address, its Wi-Fi signal (excellent from −50 dBm, good from −60, fair from −70, else weak), developer LAN mode, MQTT encryption, the MQTT connection (local or Bambu Cloud), the SD card, the last model file the integration downloaded, and the name the printer has in Bambu Studio where the card goes by another. **Force refresh** asks the printer to report everything again. Tap one for its entity.

  There's no bed levelling: the integration has no action for it outside starting a print.
* **Readouts:** progress with the layer, the time left with the time it'll be done, the nozzle and the bed with their targets, the chamber, and the filament the print uses (weight and length). Each is in the unit Home Assistant shows its sensor in: the time left in minutes or hours, the filament in grams and metres or in ounces and feet, the temperatures in °C or °F. Tap one for its history.
* **Details:** when the print started; where the job came from (a local or a cloud print) and its G-code file; while the integration downloads the print's model file from the printer (for its picture and its objects), how far it has got; the plate's objects and how many are skipped; the plate type; the nozzle's size (in millimetres, even where Home Assistant shows lengths in inches) and type; whether there's filament in the extruder; the heatbreak fan; the timelapse; the printer's hours in use; and its firmware. Tap one for its entity.
* **Alerts:** the printer is out of reach; HMS errors (up to three, as the integration describes them); a print error; a pause because the filament ran out (or for another reason the printer gives); a failed or stopped print; the door is open during a print; a damp AMS (humidity index 4 or 5 of 5); MQTT encryption on with developer LAN mode off, as the integration's own repair says: it then sets up no controls but the light and refuses every action the printer would carry out, so the card offers none of those (clearing the file cache and syncing the filament inventory still work); a hybrid connection that blocks control (the integration's *Hybrid MQTT control blocked*, which a P1's firmware causes while Bambu Cloud has the printer and the integration connects locally): it blocks setting temperatures, and the card turns off the targets, Move, the extruder and G-code, which all go to the printer as G-code; a firmware update.
* **Roles:** `status`, `stage`, `progress`, `remaining`, `end_time`, `layer`, `total_layers`, `nozzle`, `nozzle_target`, `bed`, `bed_target`, `chamber`, `speed`, `speed_select`, `task`, `weight`, `length`, `active_tray`, `cooling_fan`, `aux_fan`, `chamber_fan`, `light`, `pause`, `resume`, `stop`, `door`, `hms`, `error`, `online`, `firmware`, `cover`, `camera`, `camera_switch`, `nozzle_set`, `bed_set`, `start_time`, `download`, `objects`, `skipped`, `nozzle_type`, `nozzle_size`, `plate`, `extruder`, `heatbreak_fan`, `timelapse`, `usage`, `printer_name`, `print_type`, `gcode_file`, `gcode_downloaded`, `pick_image`, `serial`, `ip`, `wifi`, `lan_mode`, `mqtt_encryption`, `mqtt_mode`, `sdcard`, `refresh`, `hybrid_blocked`, `inventory` (the 2.4 releases' filament inventory). The AMS units (their trays, humidity, temperature, status, serial numbers and drying) and the external spool come from their own devices.

### ELEGOO Saturn 4 Ultra 16K

![ELEGOO Saturn 4 Ultra 16K card printing, light theme](docs/screenshots/elegoo-saturn-4-ultra.png)

```yaml
type: custom:elegoo-saturn-4-ultra-card
device: <the printer from the Elegoo Printer integration>   # auto-detected
resin_color: "#8a8f96"   # optional: the resin's colour, for the print (ELEGOO's standard grey unless set)
layer_height: 0.05       # optional: the layer height the print was sliced at (mm)
history_hours: 24        # optional: hours of temperatures in the chart (0 hides it)
live_camera: false       # optional: true plays the camera on the card whenever it's on screen
```

* **Integration:** [Elegoo Printer](https://github.com/danielcherubini/elegoo-homeassistant) (`elegoo_printer`, install it with HACS). It talks to the printer on your network; it doesn't use ELEGOO's cloud. With several printers the card picks a Saturn 4 Ultra first.
* **The picture:** a 3D model drawn with WebGL in your browser (one GPU context shared by every card on the page), seen straight on, as in ELEGOO's product pictures. It comes from ELEGOO's specifications (327.4 × 329.2 × 548 mm, a build volume of 211.68 × 118.37 × 220 mm) and ELEGOO's pictures: the front from the straight-on one, measured at 1.81 px/mm, and the depth from the three-quarter ones (the front's left part turning back, the black spine between the two parts, the chevron of facets under the base, the base's sides stepping in at the floor, the visor across the cover's top, the latches and grooves inside the cover). It was checked against the straight-on picture through a camera fitted to it. Over a grid of 897 points down the whole printer, its brightness differs from the picture's by 11.7 grey levels (of 255) on average, and by 10.0 over the cover alone. Known differences:
  * The visor's V sits up to 7 px (4 mm) lower than on the picture, and the left side is 3 px inside it.
  * The top of the vat's flange shows as a light band.
  * The wedge under the screen is lighter.
  * The knobs on the vat sit about 4 px higher.
  * The recesses' tapered ends and the vat's spout aren't drawn.
  * The floor under the base is lighter, so the shadow is softer.

  Without WebGL the card still works but shows no picture.
* **Movement:** Home Assistant hears of the printer's lifting and dropping only now and then, so while it prints the card plays each layer itself, about 4 seconds a layer: the UV light glows up from the vat for the exposure, then the platform lifts off the film and drops back. The print hangs upside down from the plate in `resin_color`, as tall as the layers printed so far (the current layer × `layer_height`; a print taller than the printer allows is scaled to fit), and the platform rises with it. Before a print, the platform waits up high while the vat warms and the file is checked, then goes down to the film. Paused, stopped or finished, it rises to the top with the print. The touchscreen shows the printer's own screens: the home tiles while it's idle, and while it prints the job (the thumbnail, or the print in the resin's colour without one), with the progress, the layer and the time left.
* **Controls:** **Pause** or **Resume**, and **Stop**, which asks for a second tap within 4 seconds. The header button pauses or resumes too.
* **Camera:** **Camera** plays the printer's camera on the card, under the printer, through Home Assistant's camera stream; tap it again to stop. With `live_camera: true` it plays whenever the card is on screen. It stops while the card is scrolled away or the browser tab is hidden, and starts again when you come back, because the printer streams to only a few viewers at once (its *Video Stream Max* sensor says how many). If the printer refuses the stream, the card says so and offers **Try again**. Tapping the picture opens the camera's own dialog, except while the camera plays on the card; then it opens the print status, so that the dialog isn't a second viewer.
* **Temperatures:** a chart of the vat's and the UV light's temperatures over the last 24 hours (`history_hours` changes that, up to 72; 0 hides it). It's drawn from Home Assistant's 5-minute statistics, with the values now in its legend. Point at it, or move along it with the arrow keys, to read both at a time.
* **Details:** when the print began, how long it has run and how long it takes in all; the layers left; the firmware; the free storage; whether a USB drive is plugged in. Tap one for its entity.
* **Web interface** opens the printer's own page (the integration's *Printer URL*, else its device's web page) in a new tab.
* **Diagnostics** lists the printer's serial number (its mainboard's id, from the device), its IP and MAC addresses, its web page, whether SDCP (the protocol the printer talks on your network) is connected, the camera's viewers and the cloud's connections (each out of how many the printer allows), and the job's task ID. Under them is the printer's address, for when it gets a new one on your network: type the new address (the printer's screen shows it) and **Update** sends it to the integration's `update_ip`, which reconnects there and says whether it reached the printer. While the printer is out of reach, Diagnostics shows the address the integration was set up with. The integration's other actions (`start_print`, `upload_gcode`, `cleanup_files`) work only on the Centauri Carbon 2, so the card doesn't offer them.
* **Readouts:** progress with the layer, the time left (in whatever unit Home Assistant shows the sensor in) with the time it'll be done, the vat's temperature (and its target, or *Heating* while it warms), the UV light's temperature (and its limit, where you've turned on the integration's *UV LED Temp Max*), and the release film's wear: the layers it has made, as a share of what it's rated for. Tap one for its history. When it isn't printing, the status line says what the printer is busy with, such as an exposure test.
* **Alerts:** the printer is out of reach (and, where the integration has `update_ip`, that a new address goes under Diagnostics); a print error, explained (a corrupt file, one it can't read or doesn't recognise, or one sliced for another printer or another screen); the reason the printer gives for an error; the release film at 90 % of its rated layers (have a new one ready) or past them (replace it); a firmware update, naming the version on offer and the one the printer has.
* **Roles:** `status`, `machine`, `progress`, `remaining`, `elapsed`, `end_time`, `layer`, `total_layers`, `file`, `error`, `error_reason`, `vat_temp`, `vat_target`, `vat_heating`, `uv_temp`, `film`, `film_max`, `pause`, `resume`, `stop`, `firmware`, `cover`, `camera`, `begin_time`, `total_time`, `memory`, `usb`, `sdcp`, `video_conn`, `video_max`, `cloud_conn`, `cloud_max`, `ip`, `mac`, `url`, `task`, `layers_left`, `uv_max`.

### Sonos One and Era 300

![Sonos One card playing, light theme](docs/screenshots/sonos-one.png)

![Sonos Era 300 card, light theme](docs/screenshots/sonos-era-300.png)

```yaml
type: custom:sonos-one-card        # or custom:sonos-era-300-card
device: <the speaker from the Sonos integration>   # auto-detected
finish: white                      # optional: white (the default) or black
```

* **Integration:** Home Assistant **Sonos** (core). The One's card takes a One or One SL, the Era 300's an Era 300; with several, set `device`. Everything goes through Home Assistant, not Sonos's cloud.
* **The picture:** a 3D model drawn with WebGL in your browser, on a sideboard against a wall, lit by day or, in a dark theme, by a lamp. Each comes from Sonos's specifications (the One 161.45 × 119.7 × 119.7 mm; the Era 300 185 × 260 × 160 mm, high × wide × deep, where Sonos's spec sheet swaps the height and the depth) and Sonos's product pictures, measured in pixels. A camera fitted to each picture shows the model covering the same pixels as the speaker in it: the One 99.3 % from the front, 99.3 % from above and 98.2 % from a high three-quarter view; the Era 300 99.7 % from the front, 99.6 % from the side, 99.7 % from above, 99.5 % from the back and 98.9 % from a three-quarter view. The One's wordmark, its band's seam and its grille's first row land within 0.15 mm of the picture's. The grilles are the real ones: the One's staggered slots, the Era 300's holes in racetrack rings on the front and in rows on the shell behind. Where the screen has too few pixels for every hole, they blend into a fine texture rather than shimmer. Known differences: the Era 300's raised SONOS letters aren't raised, and its feet are up to 1 mm off. Without WebGL the card still works but shows no picture.
* **Lights:** the status light is white while the speaker is on, playing or not, as Sonos's is; green while it's muted; dark when you turn it off (the *Status light* switch) or the speaker is offline. The One's microphone light is white while its microphone is on (the One SL has no microphone, and no light). On the Era 300, the light by the voice button is lit while the microphone is on. Sonos lights it only when a voice service is set up too, which Home Assistant can't see. Home Assistant doesn't report the Bluetooth, setup or error colours, so the card doesn't show them.
* **Movement:** rings spread across the sideboard while it plays, stronger the louder it is; on the Era 300, arcs rise off the top too, for its up-firing drivers. Nothing moves while it's paused, idle or muted.
* **Controls:** play and pause, previous and next, seek, shuffle, repeat, volume and mute. The header button plays or pauses.
  * **Favorites** plays one of your Sonos favorites on the speaker's group.
  * **Group** adds rooms to the speaker's group or takes them out (`media_player.join` / `unjoin`), or leaves the group.
  * **Queue** lists the queue (`sonos.get_queue`). Tap a track to play it from there, or **×** to remove it. **Clear the queue** asks for a second tap within 4 seconds.
  * **Sound** sets bass, treble and balance, and turns loudness on or off.
  * **Sleep** stops playing after 15 minutes to 2 hours (`sonos.set_sleep_timer`). Home Assistant can't read a sleep timer back, so the card shows only one set from it.
  * **Alarms** turns the speaker's alarms on and off and sets their time and volume (`sonos.update_alarm`). Make new ones in the Sonos app.
  * **Settings** turns crossfade, the status light and the touch controls on and off, and cancels an announcement.
  * **Details** lists the model, the software version, the IP and MAC addresses, whether the microphone is on, how many Sonos favorites you have, the source, the Sonos ID, and a link to the speaker's own page.
* **Entities to enable:** Home Assistant adds the *Status light* and *Touch controls* switches, the *Cancel announcement* button and the *Sonos favorites* sensor turned off. Enable them on the speaker's device page (**Settings → Devices & services → Sonos**) for the card to use them. Without the *Status light* switch, the card shows the light on.
* **Roles:** `player`, `bass`, `treble`, `balance`, `loudness`, `crossfade`, `status_light`, `touch_controls`, `microphone`, `cancel_announcement`.

### Marantz NA6006

![Marantz NA6006 card playing, light theme](docs/screenshots/marantz-na6006.png)

![Marantz NA6006 card in black, dark theme](docs/screenshots/marantz-na6006-black.png)

```yaml
type: custom:marantz-na6006-card
device: <the player from the HEOS integration>   # auto-detected
finish: silver_gold                # optional: silver_gold (the default; silver works too) or black
```

* **Integration:** Home Assistant **HEOS** (core), which reaches the player on your network. HEOS makes each player a device with one media player, named after the player. The card picks the player whose device says Marantz NA6006, even if you've renamed it; with several, set `device`. Every other HEOS player the integration has (a Denon Home speaker, another Marantz) is a room you can group it with.
* **The picture:** a 3D model drawn with WebGL in your browser, on the same sideboard, against the same wall and in the same light as the Sonos speakers, seen straight on, from where Marantz took its studio photo of the front (1.76 m from it and 5.6° above). Unlike most of the other cards, it's drawn to look like the real player, not a cartoon of it: brushed aluminium on the panel, satin aluminium on the cheeks, the reflections of the room in the glass, the depth of the window it sits in. It comes from the dimension drawing in Marantz's manual (440 wide, 106 tall with its feet, 329 deep, in mm) and Marantz's studio photo of the front, measured in pixels: the brushed panel between the two cheeks that curve forward from the case, the display window with its black glass leaning back over a polished sill, the chrome MARANTZ badge with its line and star, the two rings (the cursor keys round ENTER on the left; play, pause, stop and skip on the right), BACK and INPUT, the USB socket (its plated shell flared at the front, the black tongue across its top), PHONES (a chromed socket in a black rubber grommet), the LEVEL knob (bead blasted, on a domed flange in a well with a polished bevel, its scale of 11 dots round it), the power button on the left cheek, and the turned feet under their dark collars. A camera fitted to the photo shows the model covering the same pixels as the player's top and front (98.2 %), with its feet reaching the same row to within a pixel. 18 points on the front (the rings, the buttons, the sockets, the window's corners, the logo, the printing) land 0.13 mm from the photo's on average and none more than 0.35 mm off. The USB socket, PHONES and LEVEL sit where rectangles and circles fitted to their edges in the photo put them, to 0.05 mm, and the knob's face is as bright against the panel as in the photo (0.65 to its 0.64). The window measures 135.0 × 47.8 mm to the photo's 135.9 × 47.8. The display's lines, the logo and the labels land within 0.7 mm of the photo's and are as wide to within 0.5 mm; the display's strokes are 0.4 to 0.7 mm wide to its 0.4 to 0.75. Without WebGL the card still works but shows no picture.
* **The display:** it shows what the player's own display shows. The source is on top (Music Server, TuneIn, Spotify, the input) and the track is large in the middle, as *Title - Artist*, scrolling when it's too long to fit. Underneath are how far in it is (underlined), ▶ or ❚❚, and the time left. A station or an input shows only its mark, as the player does. With nothing to play, the display shows the player's name.
* **Finish:** silver-gold or black, as Marantz makes it. Home Assistant can't tell which yours is, so set `finish: black` for a black one (in the visual editor, **Finish**). `finish: silver` is the silver-gold too.
* **Controls:** play, pause, previous and next, shuffle and repeat, the volume and mute. A station or an input can't pause, so there the big button stops it. The header button plays or pauses. The bar shows where the track is, but HEOS can't jump to a point in a track, so it can't be dragged.
  * **Favorites** plays one of your HEOS favorites (`media_player.select_source`). Add them in the HEOS app. In a group, a favorite plays on the whole group.
  * **Inputs** plays one of the inputs of any HEOS player: the NA6006's optical, coaxial and analogue ins, or another player's.
  * **Group** adds HEOS players to the player's group or takes them out (`media_player.join` / `unjoin`), or leaves the group. The player leading the group is marked.
  * **Queue** lists the queue (`heos.get_queue`). Tap a track to play it from there, or **×** to remove it (`heos.remove_from_queue`). **Clear the queue** asks for a second tap within 4 seconds.
  * **Details** lists the model, the software version, the source, the serial number and the HEOS player ID.
* **Alerts:** Home Assistant can't reach the player; muted.
* **Known differences:** the display's letters are a narrow typeface, not the player's own dot-matrix one. The top line shows the source where the player shows the codec and bitrate (*AAC 263kbps*), which Home Assistant doesn't report. The power light stays dark, as it is while the player's on: HEOS doesn't report when it's in standby. The antennas on the back are left off, as in Marantz's photos. The labels are a system font stretched to Marantz's widths, not Marantz's own lettering. The polished bevel round LEVEL and the chrome of the sockets reflect the room, its ceiling and the sideboard, where in Marantz's studio photo they reflect grey, and the knob casts a soft shadow that the studio's even light doesn't. The black finish is drawn from a black-and-white photo of the black player, taken from the front right: seen from there, its tones match (the cheeks 0.70 as bright as the panel, to the photo's 0.63), but not its colour.
* **Roles:** `player`.

### Xbox Series X

![Xbox Series X card in a game, light theme](docs/screenshots/xbox-series-x.png)

```yaml
type: custom:xbox-series-x-card
device: <the console from the Xbox integration>    # auto-detected
account: <an account from the Xbox integration>    # optional: the one it signed in with, unless set
```

* **Integration:** Home Assistant **Xbox** (core), signed in with your Microsoft account. It reaches the console through Xbox network, Microsoft's online service, so the console needs remote features on (on the Xbox, **Settings → Devices & connections → Remote features**). The integration makes the console one device (its media player, its remote and its storage) and the account it signed in with another, named after your gamertag (your presence, Gamerscore, friends, party and pictures). You pick the console, and the card finds the account. `account` shows another of the integration's accounts instead, such as a friend you've added to it. With several consoles the card picks a Series X first; another Xbox works too, drawn as a Series X. If the integration has your account but no console (it finds one only with remote features on), the card shows your account alone: *No console*, your status on Xbox network and your gamertag beside the console, your Gamerscore, and the chip with your account. With no console and more than one Microsoft account signed in, it shows the first by gamertag; `account` picks another.
* **The picture:** a 3D model drawn with WebGL in your browser, on the same sideboard, against the same wall and in the same light as the Sonos speakers. It's seen from the front left, from higher than Microsoft's studio photo (27° above rather than 13°), so you see down the vent to the green inside its middle holes. It comes from Microsoft's dimensions (151 × 151 × 301 mm), the CAD drawing on xbox.com and Microsoft's product pictures, measured in pixels: the black tower on its round foot, the top's dished vent of 144 holes, the power button with the Xbox logo, the disc slot and its eject button, the pairing button and the USB port, and XBOX up the left side. A camera fitted to each picture shows the model covering the same pixels as the console in it: 99.99 % in the studio photo from the front left (compared at half size, and its top part only, as a controller stands in front of the rest), 99.7 % in the render of the top from above at an angle, and 98.7 % in the CAD drawing, whose lines' width counts against it. In the photo and the render, the logo and the front's corner land within 2 mm of Microsoft's, and in the photo the eject button too. On the drawing, the model's edges sit within 1.1 mm of its lines (the median along each edge), and every hole, button and port, and the wordmark, lands on its outlines. Over the vent in the render of the top, the model's brightness averages 37 grey levels (of 255) to the render's 35, and the green covers 6.9 % of it to the render's 6.8 %. Known difference: the deepest shadow in the holes is lighter (the darkest tenth at 16 grey levels, to the render's 4). Without WebGL the card still works but shows no picture.
* **Lights and movement:** the Xbox logo on the power button is lit white while the console's on and dark while it's off or asleep, as on the console; after you turn it on from the card, it pulses until the console is up. Warm air rises off the vent while it's on, more of it in a game. The console has no other light that Home Assistant knows of.
* **What's running:** beside the console, the game or app it's running, with its art and its name. In a game, the card adds what you're doing in it (the rich presence in your status) and your progress (the achievements you've earned of the game's total, and its percentage). At the Home screen it shows your gamertag; with the console off, your status on Xbox network, in case you're playing somewhere else.
* **Controls:** the header button turns the console on or off. While it's on:
  * **Play** or **Pause**, **Previous** and **Next**, while something in an app is playing or paused.
  * **Volume down**, **Mute** and **Volume up**. The console doesn't report its volume, or a mute from the controller: Home Assistant knows it's muted only when it muted it.
  * **Games & apps** lists your installed games and apps with their art, from the integration's media browser; tap one to start it. The one running is outlined. **Home** goes to the Home screen, and **Refresh** reads the list again.
  * **Controller** has the d-pad, View, the Xbox button (the guide), Menu and A, B, X and Y, with **Back** and **Home**.
  * **Keyboard** types into the box on the console's screen: a search, a message, a sign-in.
  * **Details** lists the model, the console's name, who's signed in and the console's ID, with **Restart** (tap it again within 4 seconds, since it ends what's running) and **Turn on** or **Turn off**.
* **Your account:** the chip with your gamertag (and *online* or *offline*) opens it: your gamerpic, your real name and location where you share them, your status and your bio; your Gamerscore, friends, followers, who you follow, your party (how many are in it, and whether it's invite-only or joinable) and when you were last online; the game you're in, wherever you're playing it, with its art, genres, developer and publisher, year, age rating, description, achievements, Gamerscore and progress, and the platform; your pictures and the game's (gamerpic, avatar, box art, poster, key art and the rest), each opening with a tap; and the friends you've added to the integration, with their presence. Tap a reading for its entity.
* **Storage:** each of the console's drives, with how much of it is free. Tap one for its history.
* **Readouts:** your Gamerscore, and the console's free space (its drives together, of how much). Tap one for its history.
* **Alerts:** Home Assistant can't reach the console (it's off the network, or remote features are off); no console for your account (turn on remote features); a drive with less than 10 % free; muted.
* **Power mode:** Home Assistant can turn the console on only in the Sleep power mode (on the Xbox, **Settings → General → Power options**). In *Shutdown (energy saving)* the console leaves the network when it's off, and the card can't wake it. Turning it off from the card puts it in whichever mode is set.
* **Game Pass:** the integration's *Subscribed to Xbox Game Pass* sensor is deprecated. It no longer reads anything, and Home Assistant removes it unless an automation or script uses it (until 2027.4), so the card leaves it out.
* **Roles:** `player`, `remote`, `online` (the binary sensor named after the gamertag), `in_game`, `status`, `gamerscore`, `now_playing`, `last_online`, `following`, `followers`, `friends`, `in_party`, `join_restrictions`. The storage sensors, the pictures and your friends' presence are found on their own.

### Rachio 3

![Rachio 3 card watering a zone, light theme](docs/screenshots/rachio-3.png)

```yaml
type: custom:rachio-3-card
device: <the controller from the Rachio integration>    # auto-detected
zones: 16       # optional: the faceplate's zone numbers, 8 or 16 (from the controller's model unless set)
duration: 15    # optional: the minutes a zone waters when started from the card, at first (10 unless set)
```

* **Integration:** Home Assistant **Rachio** (core), set up with an API key from the Rachio web app (**Settings → GET API KEY**). Rachio's cloud tells Home Assistant what changes through a webhook, so Home Assistant has to be reachable from the internet (Home Assistant Cloud does that for you). Each controller is a device: a switch for each zone and each schedule, the *Standby* and *Rain delay* switches, and the *Connectivity* and *Rain* binary sensors. The card finds the controller (not a Rachio smart hose timer), its zones and its schedules on its own. An earlier Rachio (1st or 2nd generation) works too, drawn as a Rachio 3.
* **The picture:** a 3D model drawn with WebGL in your browser, on the garage wall the Tesla Wall Connector hangs on, in the same light. It's seen square on and close up, as you'd stand in front of it. It comes from Rachio's dimensions (231 × 140 mm) and Rachio's pictures of the 8- and 16-zone controllers, measured in pixels: the navy back, the dark seam, the white faceplate with its corners squarer than round arcs, the button in its narrow gap with its dished middle, the logo and the icons round it, the light bar's slot with the zone numbers under it (a 16-zone controller's sit further left, over their terminals), and the crease where the faceplate's two halves meet. A camera fitted to each picture shows the model covering the same pixels as the controller in it: 99.89 % square on (the top 700 of its 1,000 rows, as below them the bottom edge fades into the white backdrop and its shadow) and 99.52 % from the front left. Square on, the button, the bar's ends and the zone numbers land within 0.7 mm of Rachio's. From the front left, the bar's ends and zone 1 land within about 1 mm, the button 1.5 mm off and zone 16 1.9 mm. Without WebGL the card still works but shows no picture.
* **Depth:** Rachio gives it as 1.4 in (36 mm). But its picture from the front left, the only one that shows the sides, fits 27.7 mm much better: 2.4 px off on average over 77 points along the edges and the front's features, where at 36 mm the best is 4.6 px, with features up to 5 mm off. So the model is 27.7 mm deep. If the 1.4 in is right, the rest is out of sight behind.
* **Known differences:** square on, the bar's left end is squared off with a rounded lower corner in Rachio's picture, where the model's is round, and Rachio's zone numbers are in a rounder typeface. From the front left, the button in Rachio's picture catches a crescent of light along its far edge that the model's doesn't, and the model's outline runs a little past the picture's round the corners. The faceplate's grey comes from the garage's light, not Rachio's studio's.
* **Light bar:** it lights as the controller does: blue, breathing slowly, when idle; a bright pulse over the number of the zone that's watering; a light bouncing from end to end while paused; splashes of light for a rain delay (and, on the card, a wet rain sensor); dim and still in standby; white, then blinking amber, when it's lost its Wi-Fi. When you start a zone from the card, a small light marks it until the controller reports it watering, and each command the controller takes flashes the whole bar once, as when the app sends one.
* **Controls:**
  * The header button stops the watering, or resumes it while paused.
  * While a zone waters: **Pause** (for 60 minutes, the integration's default, after which the controller carries on) or **Resume**, and **Stop**, beside the schedule that's running.
  * **Run for** sets how long a zone waters when you start it here: 5, 10, 15, 30 or 60 minutes, or the `duration` you set (up to 3 hours, Rachio's limit).
  * Each zone, with its picture and number and its plant type and shade from the Rachio app, has ▶ to water it, or ■ to stop it. While it waters, it shows how long it's been watering, or how long it has left when the card started it. Tap a zone's picture or name for its switch.
  * **Run several** waters the zones you pick, one after another, each for the time set (Rachio's own sequence).
  * **Schedules** lists the fixed and Flex schedules with their summary and length, and greys one turned off in the Rachio app. **Run now** waters one now, each zone for its own time, whatever the weather.
  * **Moisture** sets a zone's moisture level in Rachio's water balance, which Flex schedules go by (100 % is full). Rachio doesn't report the level back, so the card can't show it.
  * **Standby** turns standby on and off (no schedule runs while it's on), and **Rain delay** a 24-hour rain delay.
  * **Details** lists the model, the controller's name in Rachio, its connectivity, the rain sensor, standby and the rain delay, and its serial number and MAC address, with a link to the Rachio app.
* **Readouts:** the zones (and how many schedules are on), the rain sensor and the rain delay. Tap the rain sensor or the rain delay for its history.
* **Alerts:** the controller offline; standby; a rain delay; the rain sensor wet.
* **What Home Assistant isn't told:** Rachio doesn't tell Home Assistant about what Home Assistant asked for itself. The integration shows a zone it started or stopped at once, but a schedule or several zones started from the card may not show as watering. A pause from the card isn't reported back either, so the card keeps it: Paused, until the pause runs out, you resume or stop, or another zone starts. A pause from the app or the controller's button shows as the zone stopping. And Home Assistant isn't told how long a run lasts, so the time left shows only for zones the card started; for others the card counts the time since they began.
* **1st generation:** a Rachio Iro can't pause, so the card leaves **Pause** out.
* **Roles:** `online` (*Connectivity*), `rain`, `standby`, `rain_delay`. The zones and schedules are found on their own, by their attributes.

### GE front load washer and dryer (GFW650 and GFD65)

![GE washer card washing a load, light theme](docs/screenshots/ge-gfw650-washer.png)

![GE dryer card drying a load, light theme](docs/screenshots/ge-gfd65-dryer.png)

![GE washer card in Sapphire Blue and dryer card in Carbon Graphite, light theme](docs/screenshots/ge-finishes.png)

```yaml
type: custom:ge-gfw650-washer-card      # or custom:ge-gfd65-dryer-card
device: <the washer or dryer from the GE Home integration>   # auto-detected
remind_after: 30    # optional: minutes after a cycle ends before clothes left in the drum become a warning (30 unless set)
finish: sapphire_blue   # optional: GE's finish (read from the model number unless set)
```

Put the two cards side by side, the washer's on the left. The washer stands at the right of its card and the dryer at the left of its, so the pair stand together as in a laundry room, their doors opening outward, with the readouts either side.

* **Integration:** [GE Home (SmartHQ)](https://github.com/simbaja/ha_gehome) (`ge_home`), added through HACS as a custom repository and signed in with your GE Appliances (SmartHQ) account. Each machine is a device ("GE Washer" or "GE Dryer" and its serial number), with entities named after the serial number and what each reads ("… Laundry Machine State", "… Laundry Sub Cycle", "… Laundry Washer Spintime Level"). The card finds them by the ends of their entity IDs or by those names, so renaming either is fine, and uses all of them: the machine state, the cycle and its step, the time left, the delay, the end of the cycle, the door, the washer's door lock, remote start and the Start Cycle button, every option the washer or dryer reports, SmartDispense, the dryer sheets, the dryer's blocked vent, Sabbath mode, the clock, and the energy, water, gas and power used. Another GE washer or dryer works too (not a combination washer-dryer), drawn as these. The cycle and its options are set on the machine or in the SmartHQ app: the integration only reports them, so the card shows them but can't change them.
* **The picture:** a 3D model ray-traced with WebGL in your browser, seen square on, as you'd stand in front of it. Its shape comes from GE's spec sheets (28 × 39¾ × 32 in, 54½ in deep with the door open), GE's CAD models of both machines (for the depths: the front panel's bulge, the console's slope and curve, the door's dome and the glass bowl behind it) and GE's pictures (the front, the console close up, the door open, the drum), measured in pixels (2.544 px a millimetre). Where the CAD and the pictures disagree, the pictures win: the CAD's cabinet stands 31 mm taller than the machines GE photographed. A camera fitted to each of GE's front pictures shows the model covering the same pixels as the machine in it: 99.04 % for the washer and 99.09 % for the dryer. The points checked (the door's centre and edges, the logo, the knob, the pads and the display's corners, and the washer's warranty badge and access door) land on average 1.0 mm from GE's on the washer and 0.6 mm on the dryer, none more than 2 mm off. The console's print is drawn on its curved face in perspective: the cycle names round the knob and their lines, the blue POWER STEAM arc, the badges, the pads' marks and the label on the washer's SmartDispense drawer. GE's CAD and pictures were only measured: none of them is included. Without WebGL the card still works but shows no picture.
* **Finish:** GE makes these machines in several colours, and the last two letters of the model number say which: WW White, SN Satin Nickel, RS Sapphire Blue, DG Diamond Gray, DS Carbon Graphite and GN Jade Green (GFW650SSNWW is the white washer, GFD65GSPNSN the Satin Nickel dryer). The card reads the colour from the model number GE Home reports. To choose it yourself, set `finish` to `white`, `satin_nickel`, `sapphire_blue`, `diamond_gray`, `carbon_graphite` or `jade_green`. As on GE's machines built on this cabinet (the GFW650 and GFD65, the GFW550 and GFD55, the GFW655), the colour covers the front, the sides, the door well and the console. On the coloured machines the console's print is white and the SmartDispense drawer is a dark smoked plastic. The doors, the knob, the display and the badges are the same in every colour. GE's GFW850 and Profile machines come in some of these colours with a black console; the card keeps the GFW650's painted one.
  * **How the colours were matched:** each was measured on GE's front pictures of a machine in it (the GFW650SPNSN and GFD65GSPNSN, the GFW550SPRRS and GFD55GSPRRS, the GFW655SPVDS, the GFW850SPNDG and the PFW955SPWGN), on the front panel, the console and the drawer, against the white machine on GE's pictures of it. The card's renders, seen through the cameras fitted to GE's pictures, stand in the same relation to its white machine: the front panel and the console within a CIEDE2000 difference of 1.1 (Sapphire Blue) to 2.7 (Carbon Graphite) on average, where about 1 is the smallest difference you can see side by side, and the washer's drawer within 0.5. The card's white machine is 1.3 to 2.7 from GE's pictures of it. The hue matches within 0.3 in a* and b*; what's left is lightness. The card's console faces its room's bright ceiling and reads 1 to 3 L* lighter than GE's, and its front panel up to 4 darker. GE's pictures of the Satin Nickel washer and dryer differ from each other by 7 L*, so the card's paint sits between them.
  * **Gloss:** GE lights its pictures in a dark studio. At full gloss in the card's brighter room, a dark paint reflects so much of the ceiling that it turns gray (5.6 to 6.3 from GE's colours), so the coloured paints reflect a quarter as much as the white one does.
  * **Diamond Gray and Jade Green** appear in GE's pictures only with a black console, so their consoles are painted like the front panel, and their drawers' shade is borrowed from the finishes nearest in lightness (Diamond Gray's from Carbon Graphite and Satin Nickel, Jade Green's from Sapphire Blue and Carbon Graphite). GE's pictures were only measured: none of them is included.
* **In the drum:** three lifters a third of a turn apart carry the load up the wall until it falls back across the drum. The washer's are stainless and run in across the back as broad arms to a domed hub, with a ring of holes round them. The dryer's are slate gray baffles turning in front of its still back, which has a dark rib down it, the air inlet's grille and a fitting. They're drawn 160 mm tall where GE's stand 88 mm, so that seen square on they show past the lip, which hides most of GE's. The dryer's opening isn't round: a gray lip with a felt seal runs round it, the lint filter's grille and label lie across its foot, and the opening and the drum sit 30 mm above the door's middle. Each garment is a soft body, and one that lands on a lifter lies over it. In the washer the garments float in the water, and the spin presses them flat round the wall.
  * **Checked against GE's pictures of the doors open,** through cameras fitted to them: the washer's arms are as wide as GE's, their shaded sides within 5 mm 100 and 160 mm from the hub. All 395 of the dryer grille's holes that show land within 2 mm of GE's (half of them within 0.9 mm) and the fitting within 2.1 mm. The rib's centre line runs within 2.5 mm of GE's from where it shows at the top to its end, and its edges, round its bend too, within 3.3 mm down to the middle. The edge of the dryer's door well, as the card draws it, lies within 1.1 mm (rms) of GE's round the top, the lower corners and the foot, and 2 mm at most; beside the strike panel on the left GE's runs about 3 mm further in, and GE's open door hides the right side. The seam round the dryer's latch panel lies within 0.7 mm (rms) of GE's along its outer edge and its top, and 1.8 mm round its bottom; its upright inner edge is drawn 2 mm further out, to keep it clear of the gray lip, and its screws are within 1 mm. The dryer's open door was fitted to GE's picture of it: the door's near edge lies within 2.1 mm (rms) of GE's, 3.4 mm at most; the seam between its liner and its shell within 1.8 mm (rms), but 8 mm out at the very top; the gap between the shell and the rim within 1.4 mm (rms) down to the lower third, and up to 5.5 mm out at the foot; the glass bowl's outline within about 3.5 mm; and the catch, the covers either side of it and the shell's seams within 1.5 mm of GE's height. The washer's open door was fitted to GE's picture of it the same way: the door's near edge lies within 1 mm (rms) of GE's, 2.4 mm at most; the line between the chrome ring and the liner within 0.8 mm (rms); the liner's hump against the cabinet within 1.3 mm (rms), 2.1 mm at most; the glass bowl's outline within 1.9 mm (rms) down its side, 4.2 mm at most, and 1 mm (rms) along its bottom; and the latch's plate, screws and hook within about 3 mm. The seam round the washer's latch panel lies within 0.5 mm (rms) of GE's, 1.2 mm at most. Through GE's front picture of the washer shut, the dark face round the window is as dark as GE's (56 of 255 against 54). Through GE's front picture of the dryer shut, the circle round the window lies within about 3.5 mm of GE's, and the dark face round it is about as dark (66 of 255 against 60, at the middle of the readings), though it catches the card's bright room on the right, up to 92.
  * **Washer:** load size detection turns the drum slowly. Filling, the water rises over about a minute while the load turns now and then. Washing, the drum turns about 11 seconds one way at 48 rpm, pauses, then turns the other way, through the water and its suds. The rinse thins the suds and the drain lowers the water. The spin starts slowly to spread the load, then climbs to GE's top speed, 1,300 rpm. With Tumble Care on, the load turns now and then from 10 minutes after the end for up to 8 hours, until the door opens, as GE's manual describes. UltraFresh Vent turns the empty drum now and then.
  * **Dryer:** the drum turns one way at 50 rpm. The clothes look damp early in the cycle and dry by the end. A steam cycle's Mist Steam fills the drum with steam, then comes the cool down. Wrinkle Care turns the load now and then for the hour after the cycle (GE's no-heat tumbling).
  * **Clothes left inside:** when a cycle ends and the door stays shut, the clothes stay in the drum and the card says how long they've waited. That holds after the machine switches itself off (End of Cycle goes out with it) and after Home Assistant restarts, because the card reads Home Assistant's history for when the last cycle ended and whether the door has opened since. Open the door and the load shows while you unload. Shut it again and the drum is empty. Without the history, the card goes by the states alone: once the machine is off, nothing says what's inside, so the drum is shown empty.
  * **The door** swings open on its hinge (the washer's on the left, the dryer's on the right), and the drum light stays on for five minutes, as on the machines. Open, its back is drawn from GE's CAD and pictures: the dark gray liner with the clear glass bowl standing out of it, the washer's latch hook on its steel plate and the dryer's small steel catch between two flush covers, the liner's seams, screws and vent slots, and in the glass a reflection of the machine's front. The washer's door curves back toward its top, and its liner rises in a broad hump to the bowl, built out round the latch on the free edge; the bowl narrows to an end shaped in an S, shallow at the top and deep at the bottom. The dryer's liner is flat and slopes out to a seam, where a dark shell flares to the rim, its edge beveled in chrome; its bowl is set high, narrows toward its slanted end, and holds a dark cup, open at the back, that the window looks through. In each door well is the panel the latch closes on, let into the wall: the washer's with the black slot its hook goes into, the dryer's with its strike between two screws. The open door lets the room's light into the well, and its shadow moves with it across the cabinet, the wall and the floor. Shut, the dryer's window shows the drum through the cup, the face round it dark, as on the machine.
* **The display:** laid out from GE's close-up pictures of each console, and showing what GE's manuals say it shows:
  * the time left counting down (H:MM), with the washer's Fill, Wash, Rinse and Spin lights or the dryer's Sense, Drying, Damp and Cool lit as the cycle goes;
  * the settings lit in their columns (the washer's Soil, Temp and Spin; the dryer's dryness, Temp, and the time on Timed Dry), and the bar under each option pad that's on;
  * at the end, the washer scrolls "End" and blinks Venting while UltraFresh Vent can run; the dryer shows :00, with Check Filter for 15 seconds;
  * paused, the washer's time blinks, and its Door light blinks while the door unlocks; the dryer scrolls "PAUSE";
  * a delayed start counts down, or shows "AP" when armed for a remote start;
  * in standby, the cycle's time, and on the washer, in turn, how many loads of detergent SmartDispense has left;
  * Check Vent while the dryer's vent is blocked, Tank Low when the SmartDispense tank is low, the Wi-Fi light (blinking while it pairs or is offline), and dark when it's off.

  The knob points at the cycle, and the power and Start pads light (Start blinks while paused). On cards wider than 400 px, a larger copy of the display sits beside the machine, fading while the door is open.
* **Controls:**
  * **Start** (the header button, and a button above the chips) starts the cycle that's set, while remote start is on. It asks first: tap it, then tap again within 4 seconds ("Tap again to start …"). To turn remote start on, press Delay Wash (or Delay Dry) on the machine until the display shows AP, then press Start.
  * **Sabbath** turns Sabbath mode on and off.
  * **Details** lists everything the integration reports: the cycle, the options, SmartDispense or the dryer sheets, the machine (door, lock, remote start, vent, Sabbath mode, clock), the energy, water and gas used (with what this cycle, or the last one, used), and the model, finish, serial number and software. Tap one to open its entity.
* **Readouts:** the time left and when the cycle ends, with a bar for how far through it is (or the delay, "Ready" for a remote start, or when it finished and how long ago); the cycle and its step; the door (open, locked or closed, with "clothes inside" or "unloading"); the washer's detergent (loads left), or its wash temperature and spin; the dryer's sheets, or its dryness and heat. GE Home doesn't give a cycle's length, so the bar is worked out from the time left and how long the cycle has run, which comes from Home Assistant's history with any pauses left out. Without the history it counts from the machine state's last change, so after a pause or a Home Assistant restart the bar starts short. Under the bar is what the cycle has used so far, and after the cycle what it used: the rise in GE Home's energy, water and gas totals since the cycle began, in your Home Assistant's units (litres and cubic metres, or gallons and cubic feet). Totals that haven't moved are left out.
* **Alerts:** offline; Check Vent (the dryer's vent blocked); a drain timeout (the washer couldn't pump its water out); clothes waiting since the cycle ended, even once the machine has switched itself off (a warning after `remind_after` minutes); the SmartDispense tank low; remote start on; Sabbath mode on.
* **History:** the card asks Home Assistant's recorder (on by default) for the last three days of the machine state, the cycle and the door, asking again as they change, and for the energy, water and gas totals since the cycle began. If the recorder leaves these entities out, everything else still works.
* **Known differences:** the knob's chrome is duller than in GE's pictures and its dark skirt looks a little larger; the SmartDispense drawer is simplified; GE's coloured paints are metallic, with a sheen that brightens toward the top of the front in GE's pictures, where the card's are plain; the dryer's baffles stand almost twice as tall as GE's (above), and the one baffle end GE's picture of the dryer open shows is light gray, where the card's baffles are the dark slate of GE's pictures of the part; below the middle of the dryer's back, GE's rib has broader shaded walls, about 15 mm wider than the card's, though their dark middles match; with the door open, the door well (and the latch panel in it) is darker toward the top than in GE's pictures, which are lit from the front, where the card's room is lit from above; the washer's gasket opening is about 8 mm smaller all round than GE's, so less of the drum's back shows; the open doors stand about 59½ in (the washer's) and 58½ in (the dryer's) deep, where GE's spec sheets say 54½, because that's where GE's pictures of them open put them; the small molded pocket at the top of the dryer door's shell isn't drawn, and its rim's chrome and the bowl reflect the card's bright room, where GE's reflect a dark studio; the washer's hinge, which shows through the bowl in GE's picture, isn't drawn; seen edge on, the washer door's chrome ring is light where GE's picture, lit in a dark studio, shows it dark; the glass doesn't bend what's seen through it (the dark its thick bowl shows in GE's picture of the washer open is painted on); garments are smooth shapes, without seams or prints; and through the shut door the drum is about twice as bright as in GE's pictures, so the load shows.
* **Roles:** each is found by the end of its entity ID (`…_laundry_machine_state`) or its name.
  * Both: `machine` (*Laundry Machine State*), `cycle`, `sub` (*Laundry Sub Cycle*), `remaining`, `delay`, `end` (*Laundry End Of Cycle*), `door`, `remote` (*Laundry Remote Status*), `start` (the *Start Cycle* button), `sabbath`, `clock`, `energy`, `energy_wh`, `power`, `hot_water`, `cold_water`, `gas`, `gas_type`, `demand`.
  * Washer: `lock`, `soil`, `wash_temp`, `spin`, `rinse`, `timesaver`, `powersteam`, `prewash`, `tumblecare`, `tank`, `tank_selected`, `loads_left`, `dispense_tank`.
  * Dryer: `vent`, `dryness`, `dryness_new`, `dry_temp`, `dry_temp_new`, `tumble`, `wrinkle` (*Extended Tumble Option Selection*), `washerlink`, `level_disabled`, `sheet_config`, `sheets`, `ecodry`.

### Standing desk (UPLIFT V2 with a DeskUp Pro controller)

![Standing desk card: a bamboo desktop on a black UPLIFT V2 frame, with the height scale and the keypad, light theme](docs/screenshots/standing-desk.png)

```yaml
type: custom:standing-desk-card
device: <the DeskUp Pro from the ESPHome integration>    # auto-detected
presets: 4
desktop_color: bamboo
frame_color: black
```

This card was the separate Standing Desk Card. It keeps its name (`custom:standing-desk-card`) and its options, so cards made with Standing Desk Card work unchanged. It has its own options instead of the ones the other cards share; `device`, `name`, `entities` and `demo` work as they do there.

* **Controller:** a DeskUp Pro (RJ12) running the [DeskUp Pro firmware](https://github.com/kedube/DeskUp-Pro-Controller-RJ12), added to Home Assistant through the **ESPHome** integration. Without `device`, the card takes the first DeskUp Pro it finds.
* **The picture:** a 3D model drawn with WebGL in your browser, following UPLIFT's published V2 2-leg frame and keypad spec sheets. The 3-stage legs telescope as the desk rises, and between Home Assistant's updates the movement is smoothed to the desk's real speed. Without WebGL the keypad still works, but the 3D view is hidden.
* **Your desk:** desktop presets (bamboo, walnut, oak and more) or any colour with a laminate, wood-grain or bamboo surface, at your desktop's width, depth and thickness; the frame in black, white, gray, industrial or any colour.
* **The keypad:** a copy of UPLIFT's Advanced keypad: the live height display, ▲ and ▼, 2, 3 or 4 memory presets to match your controller, and M.
* **Exact heights:** drag the height scale beside the desk and an outline shows where the desktop will stop, or tap the display and type a height.
* **Units:** inches or centimetres, following Home Assistant's unit system unless `unit` is set.

| Option | Default | Description |
| --- | --- | --- |
| `device` | first DeskUp Pro found | Device ID of the controller. |
| `presets` | `4` | Memory presets your controller supports: `2`, `3` or `4`. |
| `name` | — | Title shown above the desk. |
| `unit` | `auto` | `auto` (follows Home Assistant's unit system), `in` or `cm`. |
| `desktop_color` | `bamboo` | `bamboo`, `dark-bamboo`, `walnut`, `dark-walnut`, `oak`, `maple`, `rubberwood`, `cherry`, `white`, `gray`, `black`, or a hex color in quotes, such as `"#2f5d50"`. Without quotes, YAML reads `#` as the start of a comment and the card shows an error. |
| `desktop_finish` | from the preset | Surface for hex colors: `laminate`, `wood` or `bamboo`. |
| `desktop_width` | `60` | Width in inches, or with a unit: `"152cm"`. |
| `desktop_depth` | `30` | Depth in inches, or with a unit. Depths under 27″ use UPLIFT's shorter feet. |
| `desktop_thickness` | `1` | Thickness in inches, or with a unit. |
| `frame_color` | `black` | `black`, `white`, `gray`, `industrial`, or a hex color in quotes. |
| `frame_finish` | from the preset | `powder` (powder coat) or `metallic`. |
| `keypad_color` | `black` | `black`, `white` or `gray`. |
| `keypad_side` | `right` | Which end of the desk the keypad is mounted on: `left` or `right`. |
| `show_scale` | `true` | Show the draggable height scale. |
| `allow_preset_save` | `true` | Allow saving presets with M. Turn it off to stop presets from being overwritten from the dashboard. |
| `show_idle` | `false` | Show the controller's idle timer under the keypad. |
| `hold_repeat_ms` | `250` | How often a nudge is sent while ▲/▼ is held. |
| `entities` | — | Per-role entity overrides (below). |
| `demo` | `false` | A simulated DeskUp Pro instead of a real one. The card picker shows one when there's no desk yet. |

The card finds the controller's entities by the entity IDs the DeskUp Pro firmware gives them, such as `number.deskup_pro_controller_desk_height`: any device name in front works, as long as the end is the firmware's. If you renamed any entity IDs, map them under `entities`:

```yaml
type: custom:standing-desk-card
entities:
  height: number.my_desk_target
  stop: button.my_desk_halt
```

| Role | DeskUp Pro entity |
| --- | --- |
| `height` | Desk Height (number; this is how exact heights are set) |
| `height_sensor` | Desk Height (sensor; used if the number is missing) |
| `status` | Desk Status (Raising / Lowering / Idle) |
| `nudge_up`, `nudge_down`, `stop` | Desk Nudge Up, Desk Nudge Down, Desk Stop |
| `min_height`, `max_height` | Min Height, Max Height (these set the scale's range) |
| `preset_1` … `preset_4` | Desk M1 … Desk M4 |
| `save_preset_1` … `save_preset_4` | Set Desk M1 … Set Desk M4 |
| `preset_1_height` … `preset_4_height` | Desk M1 Height … Desk M4 Height |
| `idle_time` | Idle Time |

| Control | What it does |
| --- | --- |
| ▲ / ▼ tap | Nudges the desk (about 1 cm). |
| ▲ / ▼ hold | Keeps sending nudges, then Stop when you let go. If the connection drops mid-hold, the nudges stop arriving and the desk stops by itself. A hold also ends if the desk goes offline, the browser window loses focus, or it lasts 20 seconds. |
| 1–4 | Moves to that memory preset. |
| M, then 1–4 | Saves the current height to that preset (within 4 seconds). The display shows `S-` and then `S-1`, like the real keypad. |
| Any key while the desk is moving to a preset or target | Stops the desk. |
| Tap the display | Type a height and press **Go**. |
| Drag (or tap) the height scale | Pick a height. An outline shows where the desktop will stop, and the desk moves when you let go. With the keyboard, focus the scale, use the arrow keys, Page Up/Down or Home/End (lowest/highest), then press Enter. |
| Numbered markers on the scale | Show where your presets are. Tap one to go there. |

* **Set the travel range.** The scale runs between the controller's **Min Height** and **Max Height** settings, kept within the Desk Height number's own limits (Home Assistant rejects heights outside them). For an UPLIFT V2 with a 1″ desktop, the physical range is 25.3–50.9″ (64.3–129.3 cm).
* **Presets only nudge the desk?** UPLIFT control boxes can be set to Constant-Touch memory mode, where a preset only moves the desk while the button is held. Switch to One-Touch mode using UPLIFT's [control box programming guide](https://checkout.upliftdesk.com/content/Programming-UPLIFT-Control-Box-R01.pdf).
* **Height off by a millimetre or two?** Adjust **Offset Up by** and **Offset Down by** in the controller's configuration.

#### Moving from Standing Desk Card

Standing Desk Card is now part of Animated Appliances, and new versions come out here.

1. Install Animated Appliances ([above](#install)).
2. Remove Standing Desk Card: in the Marketplace or HACS open **Standing Desk Card** and select **Uninstall**, or, if you copied it by hand, delete its entry (`/local/standing-desk-card.js`) under **Settings → Dashboards → ⋮ → Resources**.
3. Reload your browser.

Your cards keep working as they are. If both are still installed, the one that loads first is used and the browser console says that `custom:standing-desk-card` is already defined.

### Garage doors (ratgdo, Konnected blaQ, MyQ, any garage door)

![Garage door cards: a ratgdo door 40 % open with its light on, a MyQ carriage-house door in walnut, and a compact card, dark theme](docs/screenshots/garage-door.png)

```yaml
# ratgdo or Konnected blaQ on ESPHome. The light, the remote lock, the sensors
# and the camera in the same area are found on their own.
type: custom:garage-door-card
entity: cover.garage_door
```

```yaml
# A MyQ door, drawn as a double carriage-house door in walnut, that moves only after a second tap
type: custom:garage-door-card
entity: cover.detached_garage
confirm: true
appearance:
  width: double
  style: carriage
  color: walnut
  windows: arched
  trim: charcoal
```

```yaml
# Compact row for a dashboard sidebar, with another camera and no light button
type: custom:garage-door-card
entity: cover.shop_door
compact: true
camera: camera.driveway
light: none
```

This card was the MyQ integration's dashboard door card, made to work with any garage door. It takes the door's `cover` and finds the rest from the cover's device: the opener's light, the remote lockout, the obstruction, motion and vehicle sensors, the cycle count and a camera. It has its own options instead of the ones the other cards share.

* **Openers:**
  * **ratgdo** on its ESPHome firmware: *Light*, *Lock remotes*, *Obstruction*, *Motion*, *Motor*, *Button* and *Openings*; a ratgdo32 disco's *Vehicle detected*, *Vehicle arriving* and *Vehicle leaving*; and *Query status*, which **Check now** presses.
  * **Konnected blaQ** (GDO blaQ) on its ESPHome firmware: *Garage Light*, *Lock*, *Obstruction*, *Motion*, *Motor*, *Wall Button* and *Garage Openings*.
  * **MyQ** (Chamberlain and LiftMaster openers, through the MyQ integration): *Disable remotes* (or *Remotes disabled* where it can't be changed), *Fault*, *Safety sensor alignment* (as the obstruction), *Backup battery*, *Door cycles*, and the MyQ camera linked to the opener. MyQ says when a door stopped partway but not how far, so the card draws it partly open and says *Partly open*.
  * **Any other garage door or gate** (a `cover` from Tailwind, Meross, a Shelly, a template…): the card finds a light, a lock and sensors on the same device by their names. Name anything else under `entities`.
* **The picture:** your door: single or double width; raised panel, long panel, shaker, carriage house, farmhouse, flush, plank or full-view glass; painted, aluminum or wood-look colours, or any colour; windows, glass, decorative handles and hinges, and trim. Set it in the card editor's **Customize** section, with a preview you can open and light. The door rolls up and down as yours does and stops where it does, at the position the opener reports when it reports one (ratgdo and blaQ do), and the garage behind it lights up while the opener's light is on.
* **Controls:** **Open** and **Close**. While a door that can stop is moving, **Stop** takes the place of the button for the way it's going. A door stopped partway can still open the rest of the way. The bulb button turns the opener's light on and off. With `confirm: true`, Open and Close move the door only after a second tap within 4 seconds; Stop never waits.
* **Status:** the state (*Opening*, *40% open*, *Partly open*…), and how long the door has been open or when it last changed. After `open_warning` minutes open (30 unless set), the door gets an amber outline.
* **Chips:** *Obstruction*, *Remotes disabled*, a fault (with MyQ's fault codes), the backup battery (amber when MyQ reports it bad or disconnected), *Vehicle arriving*, *Vehicle leaving* or *Vehicle parked*, and *Motion*, each while it applies. Tap one for its entity.
* **Camera:** a camera on the opener's own device, one linked to it (MyQ links its cameras to their opener), or else the only camera in the door's area. Name another with `camera`, or set `camera: none`. The camera button on the picture swaps the door for the camera's snapshots, every 10 seconds (30 for a MyQ camera, whose cloud caches them) or every `camera_refresh` seconds, and **Live** plays its live video in Home Assistant's own player. The card remembers, in each browser, which view you left each door on. When a door stops moving, a fresh snapshot pops up in the corner of the picture for 20 seconds, so you can see where it ended up; tap it for the camera. Snapshots load only while the card is on screen.
* **Talk:** with `talk: true`, or on its own for a MyQ camera with *Enable microphone* and *Mute microphone* buttons, the live view gets **Hold to talk**: hold it and speak, up to 30 seconds a press. It needs a camera whose live view uses WebRTC and takes sound back, Home Assistant opened over HTTPS, and your permission to use the microphone.
* **Details:** each entity the card found, with its state (tap one to open it), and **Recent activity**: the door's changes over the last 7 days from the logbook, with what moved it when Home Assistant knows. **Check now** asks the opener for its state (ratgdo's *Query status*) or has the integration read it again. ESPHome and other integrations that push their state have nothing to read again, so it's left out for them unless there's a query button.
* **Compact:** `compact: true` makes a short row, with the door beside its controls. It shows only the button the door needs next (with Stop while a door that can stop is moving), and the camera button beside the name opens Home Assistant's camera dialog.
* **Simulated door:** with no garage door in Home Assistant, the card picker shows a simulated ratgdo with its camera (`demo: true`); `demo: myq` simulates a MyQ opener.

| Option | Default | Description |
| --- | --- | --- |
| `entity` | **required** | A `cover.*` entity. Or use `device` (a device registry ID) and the card takes that device's garage door. |
| `name` | device name | Card title. |
| `camera` | auto | A `camera.*` entity, or `none` for no camera. |
| `light` | auto | A `light` or `switch` for the bulb button to turn on and off, or `none` for no button. |
| `talk` | auto | `true` adds **Hold to talk** to the camera's live view, `false` leaves it out. On by default only for MyQ cameras that talk. |
| `compact` | `false` | A short row, with the door beside its controls. |
| `confirm` | `false` | Open and Close move the door only after a second tap. |
| `open_warning` | `30` | Minutes before an open door gets an amber outline; `0` turns it off. |
| `camera_refresh` | `10` (MyQ: `30`) | Seconds between camera snapshots. |
| `appearance` | a white raised-panel door | The door's look (below). The card editor's **Customize** section sets it. |
| `entities` | — | Per-role overrides (below). `none` leaves a role out. |
| `demo` | `false` | A simulated door: `true` for a ratgdo with its camera, `myq` for a MyQ opener. |

`appearance` keys, all optional:

| Key | Default | Values |
| --- | --- | --- |
| `width` | `single` | `single`, `double`. |
| `style` | `traditional` | `traditional` (raised panel), `long_panel`, `shaker`, `carriage` (carriage house), `farmhouse`, `modern` (flush), `plank`, `glass` (full-view glass). |
| `color` | `white` | Painted: `white`, `almond`, `sandstone`, `clay`, `gray`, `charcoal`, `black`, `brown`, `bronze`, `green`, `navy`, `red`. Metal: `aluminum`. Wood look: `light_oak`, `cedar`, `walnut`, `mahogany`, `espresso`, `driftwood`. Or a hex color in quotes, such as `"#7a8590"`. |
| `windows` | `none` | `none`, `plain`, `grid` or `arched` on the panel styles; `none`, `plain` or `side` on `modern` and `plank`. A full-view glass door is all window. |
| `glass` | `tinted` | `tinted`, `clear`, `frosted`. |
| `hardware` | `true` | Decorative handles and hinges, on `carriage` and `farmhouse` doors. |
| `trim` | `white` | One of the painted colors, or a hex color in quotes. |

**Roles** for `entities`: `light`, `remotes` (a lock, locked while the remotes are off, or a switch, on while they're off), `remotes_state` (a binary sensor that only shows it), `obstruction`, `motion`, `motor`, `wall_button`, `openings`, `fault`, `battery_backup`, `vehicle`, `vehicle_arriving`, `vehicle_leaving`, `query` (a button that asks the opener for its state), `talk_on` and `talk_off` (buttons pressed before and after talking), `camera`. The cover is the card's own `entity`.

```yaml
type: custom:garage-door-card
entity: cover.garage_door
entities:
  obstruction: binary_sensor.garage_photo_eye
  motion: none
```

#### Moving from the MyQ door card

The MyQ integration's dashboard door card is this card now. The integration itself (the sign-in, the door's entities and the cameras) isn't part of Animated Appliances: MyQ doors still need it.

1. Install Animated Appliances ([above](#install)).
2. In each card, change `type: custom:myq-door-card` to `type: custom:garage-door-card`. `entity` and `compact` work as they are.
3. Set each door's look again in the card editor's **Customize** section. The MyQ card kept it in the integration, shared by every viewer; this card keeps it in the card's `appearance`.
4. The integration's **Confirm before opening or closing** and **Highlight doors left open** settings are now each card's `confirm` and `open_warning`.

While the MyQ integration is installed, it loads its own door card on every page, so `custom:myq-door-card` stays its card: that's why step 2 changes the type. Animated Appliances takes that name only when nothing else has it.

Talking through a MyQ camera built into an opener (a TC camera) went through the integration's speaker, which this card doesn't use: its live view works, without **Hold to talk**. The integration's live view card (`custom:myq-live-card`) isn't part of Animated Appliances.

### Door locks (Level Lock Pro, Schlage Encode Plus, any lock)

![Door lock cards: Level Lock Pro and Schlage Encode Plus, dark theme](docs/screenshots/door-lock.png)

```yaml
# Level Lock Pro (via Matter). The battery sensor is found automatically.
type: custom:door-lock-card
entity: lock.front_door
lock_type: level_lock_pro
view: interior
finish: matte_black
```

```yaml
# Schlage Encode Plus, Century style, with buttons and confirm-before-unlock
type: custom:door-lock-card
entity: lock.back_door
lock_type: schlage_encode_plus
lock_style: century
finish: satin_nickel
show_buttons: true
confirm: unlock
last_changed_format: both
```

```yaml
# Compact row for a dashboard sidebar
type: custom:door-lock-card
entity: lock.garage_entry
lock_type: schlage_encode_plus
lock_style: camelot
finish: aged_bronze
layout: compact
```

This card was the separate [Door Lock Card](https://github.com/kedube/ha-door-lock-card) and works with any `lock` entity. It keeps its own name (`custom:door-lock-card`), options and theme variables, so cards made with Door Lock Card work unchanged. It doesn't use the options shared by the other cards, except `device`, `demo` and `animations: false`.

* **Models:** the **Level Lock Pro** and **Level Lock+**, the **Schlage Encode Plus** (Century and Camelot styles) and a generic deadbolt (round or square), each from outside (exterior) or inside (interior). The Lock Pro and Lock+ look the same, so the card draws them the same; `lock_type` only changes the name the editor shows. Without `lock_type` the card goes by the lock's device: Level → Level Lock Pro (Lock+ when the device's model says Lock+), Schlage → Encode Plus, anything else → the generic deadbolt.
* **Rendered, not drawn:** each lock is modelled on the manufacturer's product photos (the Level's sloped bezel, glass face and grip-bar knob; the Schlage's bevelled plate, outlined keypad and tapered lever) and lit by a small studio rig. Brushed nickel, polished brass and matte black each reflect light the way the material does. Nothing is a picture file, so the lock stays sharp at any size.
* **Made to be touched:** the thumbturn or key plug turns on a spring and lands with a small jolt, a ring of light and a glint. The lock gives a little under your finger, and on a computer the highlights follow your pointer. The Schlage keypad wakes when you reach for it and flashes when the lock confirms.
* **Status:** a fine glowing ring, and the lock key on the Schlage keypad, take the state's colour. While a lock is locking or unlocking, a marching ring and a pulsing keypad show it's working; a jammed lock shakes. The state's name comes from Home Assistant's own translations.
* **Instant feedback:** the lock starts turning the moment you tap, even for cloud locks that take a few seconds to report back. With `confirm`, the card asks "Tap again to unlock" (or lock) first.
* **Battery:** found on the lock's device (or set `battery_entity`). It turns amber when the battery is getting low and red when it's low.
* **Last changed:** relative time ("5 minutes ago"), clock time, or both, followed by `changed_by` (for example "keypad - Guest") when the integration reports it.
* **Layouts:** vertical, horizontal and compact.
* **Simulated lock:** with no lock in Home Assistant, the card picker shows a simulated one (`demo: true`).

| Option | Default | Description |
| --- | --- | --- |
| `entity` | **required** | A `lock.*` entity. Or use `device` (a device registry ID) and the card takes that device's lock. |
| `name` | friendly name | Card title. |
| `lock_type` | auto | `level_lock_pro`, `level_lock_plus`, `schlage_encode_plus` or `deadbolt`. |
| `lock_style` | first style | Schlage: `century`, `camelot`. Deadbolt: `round`, `square`. Level: `round`. |
| `view` | per model | `exterior` (outside of the door) or `interior` (inside, with the thumbturn). Level and deadbolt default to `interior`; Schlage defaults to `exterior` (keypad). |
| `finish` | per model | `matte_black`, `satin_nickel`, `satin_chrome`, `bright_chrome`, `aged_bronze`, `polished_brass`, `satin_brass`, `black_stainless`, `white`, `custom`. |
| `color` | | Custom finish color (`"#2060a0"`, `[32, 96, 160]` or any CSS color). Setting it implies `finish: custom`. |
| `layout` | `vertical` | `vertical`, `horizontal` or `compact`. |
| `art_size` | 190 / 150 / 60 | Lock height in px (vertical / horizontal / compact). |
| `show_indicator` | `true` | Glowing status ring around the lock. |
| `show_name` | `true` | Show the card title. |
| `show_status` | `true` | Show the lock state ("Locked", "Unlocking…"). |
| `show_battery` | `true` | Show the battery chip (hidden if no battery is found). |
| `battery_entity` | auto | Battery `sensor` (percent) or `binary_sensor` (low/OK). |
| `battery_low_threshold` | `20` | At or below this % the chip turns red. Up to twice this value it's amber. |
| `show_last_changed` | `true` | Show when the state last changed. |
| `last_changed_format` | `relative` | `relative` ("5 minutes ago"), `absolute` ("3:42 PM") or `both`. |
| `show_changed_by` | `true` | Add the lock's `changed_by` attribute when it has one. |
| `show_buttons` | `false` | Lock / Unlock buttons (plus Open if the lock supports it). |
| `confirm` | `none` | `none`, `unlock`, `lock` or `both`. Requires a second tap within 4 s. |
| `code` | | Code sent with lock/unlock calls, for locks that need one. |
| `animation_duration` | `700` | How long the lock takes to turn, in ms. `0` turns the lock at once. |
| `animations` | `true` | `false` draws a still picture: the lock turns at once and nothing pulses, marches or shakes. |
| `tap_action` | `toggle` | Any [standard action](https://www.home-assistant.io/dashboards/actions/). `toggle` locks or unlocks. |
| `hold_action` | `more-info` | Standard action. |
| `double_tap_action` | `none` | Standard action. |
| `locked_color` / `unlocked_color` / `pending_color` / `jammed_color` / `unavailable_color` | theme | Status colors. They default to Home Assistant's lock state colors. |
| `images` | | Pictures for each state (see below). |
| `image_transition` | `fade` | `fade`, `slide`, `zoom`, `flip` or `none`. |
| `image_fit` | `contain` | `contain`, `cover`, `fill` or `scale-down`. |
| `demo` | `false` | Show a simulated lock instead of a real one. |

Door Lock Card's first version drew the door, frame and sliding bolt too. `show_door`, `door_side`, `door_color` and `frame_color` are no longer used; you can leave them in your YAML (they are ignored) or delete them.

#### Your own pictures

Put your files in `config/www/` (served as `/local/…`) and list one per state:

```yaml
type: custom:door-lock-card
entity: lock.front_door
images:
  locked: /local/locks/front-locked.png
  unlocked: /local/locks/front-unlocked.png
  locking: /local/locks/front-locking.gif     # optional
  unlocking: /local/locks/front-unlocking.mp4 # optional, videos work too
  jammed: /local/locks/front-jammed.png       # optional
image_transition: flip
```

* Only `locked` and `unlocked` are needed. A state without a picture uses the nearest one: `locking` uses `locked` (with a pulse), `unlocking` and `open` use `unlocked`, and `jammed` uses `unlocked` (with a shake). States that can have a picture: `locked`, `unlocked`, `locking`, `unlocking`, `jammed`, `open`, `opening`, `unavailable`.
* **Videos** (`.mp4`, `.webm`, `.mov`) play muted. In the in-between states they loop; in the final states they play once and stop on the last frame. A short clip of your own lock turning works well.
* **Animated GIFs** and animated SVGs play as normal.
* Pictures replace the built-in lock. The name, status, battery and last changed still show as usual.

#### Level and Schlage

* **Level Lock Pro** and **Level Lock+** on the **Matter** integration: Matter locks report `locking` and `unlocking`, which the card animates directly. The battery is a separate sensor on the same device, which the card finds on its own.
* **Schlage Encode Plus** through the **Schlage** cloud integration reports the new state a few seconds after a command. The card shows "Locking…" or "Unlocking…" straight away and finishes the turn when Home Assistant confirms. If the lock never reports a change, the pending state clears after 30 s. Errors from the lock (a jam or a timeout, for example) appear on the card for a few seconds.
* `last_changed` comes from Home Assistant, so it resets when Home Assistant restarts unless the integration restores the state.

#### Theming

Every color is a CSS custom property, so themes and [card-mod](https://github.com/thomasloven/lovelace-card-mod) can change them:

```yaml
card_mod:
  style: |
    :host {
      --dlc-locked: #00bfa5;
      --dlc-unlocked: #ff7043;
      --dlc-duration: 500ms;
    }
```

Available: `--dlc-locked`, `--dlc-unlocked`, `--dlc-pending`, `--dlc-jammed`, `--dlc-unavailable`, `--dlc-duration`. With the system's reduce-motion setting on, the card stops looping, pulsing and shaking but keeps the short transitions.

#### Moving from Door Lock Card

Door Lock Card is now part of Animated Appliances, and new versions come out here.

1. Install Animated Appliances ([above](#install)).
2. Remove Door Lock Card: in the Marketplace or HACS open **Door Lock Card** and select **Uninstall**, or, if you copied it by hand, delete its entry (`/local/door-lock-card.js`) under **Settings → Dashboards → ⋮ → Resources**.
3. Reload your browser.

Your cards keep working as they are. If both are still installed, the one that loads first is used and the browser console says that `custom:door-lock-card` is already defined.

---

## Languages

The cards use the language set in your Home Assistant profile. They're translated into Home Assistant's eight most used languages: English, German (Deutsch), French (Français), Dutch (Nederlands), Spanish (Español), Simplified Chinese (简体中文), Italian (Italiano) and Polish (Polski). A regional variant uses its language's translation, so `de-CH` gets German and `es-419` Spanish. Traditional Chinese (`zh-Hant`, `zh-HK`) gets the Simplified Chinese translation, and any other language gets English. The garage door card keeps the 14 languages it brought from the MyQ integration's card.

**What's translated:** everything a card writes itself: its status line, readouts, alerts, buttons, menus and details, the card editor, and the card picker's names and descriptions. The cards follow your language as soon as you change it.

**What stays as it is:**
* Text that's part of the device as drawn. The appliances are drawn as they're sold, with English labels, so a printed panel, a button legend or the device's own screen stays in English.
* Brand, product and feature names, such as SmartDispense, Tumble Care, AMS and Gamerscore.
* What your integrations report: cycle and program names, track and game titles, and the device's own error messages.

Dates, times and numbers are written your language's way (a decimal comma in German, for example), except on an appliance's own screen, which shows them as the device does.

**How the eight were picked:** Home Assistant doesn't publish which languages its users choose. Its opt-in analytics do publish installations by country ([analytics.home-assistant.io](https://analytics.home-assistant.io/): 759,003 installations in December 2026). Give each country its main language, and split Belgium, Switzerland, Canada, Luxembourg and Finland by how many people speak each of their languages. That puts English first (30%), then German (22%), French (7.3%), Dutch (6.8%), Spanish (4.4%), Simplified Chinese (3.7%), Italian (3.4%) and Polish (2.5%). Next come Portuguese (2.4%, Brazil and Portugal together, which Home Assistant translates separately), Russian (2.2%) and Swedish (2.0%).

**Corrections are welcome.** The translations were made by machine and haven't been checked by native speakers yet. Each language is one file, `src/i18n/<language>.ts`, which maps the cards' English to that language. `node scripts/i18n.mjs` lists what each language is missing or has wrong, and `npm test` fails until every language has every text. To add English to a card, mark it as `src/i18n/index.ts` describes: `t('…')` where it's shown, `tn('{n} zone', '{n} zones', n)` for a count, and `msg('…')` in a table built when the file loads.

---

## Reading your meters

A meter that's [read by radio](#meters-read-by-radio) needs none of this: its reading arrives by itself.

Otherwise, for the electric and gas meters, you only do this once: enter the number and the date in the card editor (**Your meter reading** / **Date of that reading**). From then on, the card adds everything used since that day.

**Electric (Landis+Gyr Revelo).** Every few seconds the display changes between readings. Wait for the one with **kWh** beside the number and write down the whole number. Ignore the small two- or three-digit code at the far left; it's just the screen number. That's your `meter_reading`.

**Gas.** If your meter has **number wheels**, write down the four numbers in the windows and leave out the "00" printed after them, e.g. 4‑5‑2‑1‑00 → `4521`. If a wheel is between two numbers, take the lower one.

If it has **pointer dials**, set `index: dials` and use the four **large** dials in a row, not the two small "½ FT" / "2 FT" test dials.
1. Read the dials **left to right**. Neighbouring dials turn in opposite directions, so follow the numbers, not the direction.
2. If a pointer sits between two numbers, take the **lower** one (between 9 and 0 counts as 9).
3. If a pointer looks exactly on a number, check the dial to its right. If that dial hasn't passed 0 yet, use the lower number.
4. The four digits are your reading in **CCF** (hundreds of cubic feet), e.g. 4‑5‑2‑1 → `4521`.

**Water (Neptune E-Coder).** Nothing to enter: the radio sends the register itself. To compare the two, lift the meter's lid and shine a light on the solar panel; the display wakes and shows the reading.

**Or use your bill.** Your National Grid bill (and the "Billing & usage" pages online) lists a **present reading** and its **read date** for each meter. Use those if the read type is *Actual*.

### Meters read by radio

Many electric, gas and water meters broadcast their reading. The [ESP32 SDR Meter Reader](https://github.com/kedube/esp32-sdr-meter) receives it and publishes each meter to Home Assistant over MQTT, and the three meter cards use it:

| Card | Finds by itself | Shows from the reading |
| --- | --- | --- |
| Electric | the board's electric meter | register, today, yesterday (when there are no bills to show), daily chart, power now (≈), meter ID |
| Gas | the board's gas meter | number wheels, today, yesterday, daily chart, flow now (≈), meter ID |
| Water | the board's water meter | display, today, yesterday, average day, daily chart, flow now (≈), leak flags, meter ID |

* **Setting it up:** add your meters on the board's web page, then add the card. Nothing needs to be entered. Set the right unit on that page: the cards take kWh, Wh or MWh; ft³, CCF or m³ of gas; and gallons, ft³, CCF, m³ or litres of water.
* **Versions:** from 0.4.0 on, the board gives each meter a device of its own, named as on its page. Older versions, with every meter on the *SDR Meter Reader* device, work too.
* **More than one meter of a kind:** the card takes the first. To choose, set `device:` to the meter's device, or `entities.reading` to its sensor.
* **Meter ID:** the *Meter ID* tile has the ID the radio sends and when it was last heard. Without a meter number from National Grid, the nameplate drawn on the electric and gas meters carries it too.
* **Live use is an estimate.** The radio sends only the running total, so the power or flow is what the last few readings add, over the time they took (about five minutes, or less when the pace changes). It's marked ≈ or ~, with the time it covers, and lags a few minutes behind. Power measured by an LDATA panel, or a sensor of your own (`entities.power`, `entities.flow`), is shown instead when there is one.
* **Large steps:** a meter that counts in steps of more than 0.2 kWh, 10 ft³ of gas or 3.75 gallons of water can't tell what's being used now. The card then shows today's use and the step, and makes no guess.
* **Days before the meter was added:** those come from National Grid, the panel or the boiler if you have them. The heading over the chart says which.
* **Not heard:** the card says so when a meter hasn't been heard for 6 hours, or its sensor is unavailable.
* **Other programs:** a gas or electric meter from another program over MQTT, such as rtlamr2mqtt, works when you set `device:` to it, if its sensor has the *gas* or *energy* device class and a *total* state class.

---

## Try it without Home Assistant

```bash
npm install
npm run build
npm run demo     # open the printed URL
```

The demo page runs every card against a simulated Home Assistant that copies each integration's real entities. All the controls work. Its language menu (or `?lang=de` in the address) switches the cards' language. `npm run check` does the same in headless Chrome: it opens every card, uses every control and fails on any console error.

## Development

| Command | What it does |
| --- | --- |
| `npm run build` | Bundle `src/` into `dist/ha-animated-appliances.js` |
| `npm run watch` | Rebuild on change |
| `npm run typecheck` | TypeScript, strict |
| `npm test` | Unit tests (`test/`): the standing desk's entities, keypad, scale, units and editor; the garage door's entity discovery; the GE washer and dryer's entities, states, display and history (with the demo's day); the water meter's display, flags, flow and discovery; the gas meter's number wheels; the meters read by radio: finding them, their IDs, their steps and the use worked out from them; the translations, which must cover every English text in every language; and the release-numbering rules |
| `npm run check` | Typecheck + tests + build + headless smoke test of every card |
| `node scripts/i18n.mjs` | What each language's translation is missing, has left over or has wrong (`--catalog out.json` lists every English text with where it's used) |
| `npm run shots -- --card=levoit --theme=dark --width=440 --out=x.png` | Screenshot one card |
| `node scripts/trace.mjs --device=tv --ref=photo.png --out=x.png` | Lay a drawing over its reference product photo to check the outline lines up |

GitHub Actions runs `npm run check` on every push and pull request, and fails if the committed `dist/ha-animated-appliances.js` doesn't match a fresh build (the Marketplace and HACS install that file). A second workflow runs HACS's repository checks, which the Marketplace catalog uses too, on every push and weekly.

### Releases

Releases are numbered 1.00, 1.01 … 1.99, then 2.00, 2.01 and so on, with no "v" in front. To publish one:

1. On GitHub, open **Actions → Release → Run workflow** (on `main`).
2. Pick **minor** to add 0.01 (1.99 rolls over to 2.00) or **major** to go to the next whole number (1.37 → 2.00). Optionally add a line of release notes.

The workflow builds and tests the cards with the new number, commits the version and the rebuilt `dist/ha-animated-appliances.js` to `main`, tags the commit (`1.01`), and publishes a GitHub release with the file attached and the list of changes since the last release. The Marketplace (or HACS, before Home Assistant 2026.11) then offers it as an update. The first release under this numbering is 1.00; the one before it was `v0.01`.

`node scripts/version.mjs next minor` previews the next number without changing anything. npm only accepts three-part versions, so `package.json` stores 1.00 as `1.0.0` and 1.07 as `1.7.0`; the build, tags and releases use the two-digit form.

Layout: `src/shared/` holds the card base (entity discovery, optimistic updates, animation loop, particle engine, controls), `src/i18n/` the translations, and `src/cards/<device>/` holds each device's `render.ts` (SVG drawing), `card.ts` (logic) and `fixture.ts` (simulated device). The door lock card in `src/cards/lock/` is its own element, carried over from Door Lock Card, with its own `editor.ts`; its `render.ts` renders each lock pixel by pixel into a canvas. The standing desk (`src/cards/desk/`) and the garage door (`src/cards/garage/`) are their own elements too, with their own editors, carried over from Standing Desk Card and the MyQ integration's door card. The desk is a three.js model (`scene/`) with a Lit keypad. The garage door's `scene.ts` draws the door as layered SVG images, `discovery.ts` finds the opener's entities, `camera.ts` shows the camera and talks through it, and `i18n/` holds its strings in 14 languages. The Zooz valve, the Tesla Wall Connector, the VitalWalk walking pad, the two 3D printers, the Sonos speakers, the Xbox and the Rachio are 3D models ray-marched on the GPU (`gl.ts`, sharing `src/shared/space.ts` and `src/shared/gl-scene.ts`), with a `model.ts` of their measurements. The speakers and the Xbox share their room (the sideboard, the wall and the light) through `src/shared/room-glsl.ts`, and the Wall Connector and the Rachio their garage through `src/shared/garage-glsl.ts`. The GE washer and dryer (`src/cards/ge-laundry/`) share one card: `discovery.ts` finds the integration's entities, `state.ts` works out what the machine is doing, `history.ts` reads Home Assistant's history (the runs, the door's openings, what a cycle used), `display.ts` draws its display, `finish.ts` holds GE's finishes and reads them from the model number, `motion.ts` turns the drum and `tumble.ts` moves the load in it, and `gl.ts` ray-traces each machine in four layers (the room, the drum and its load, the cabinet, the door) that `stage.ts` puts together, with `render.ts` printing the console's markings over them in perspective.

## Notes

* **How the drawings were made:** they are hand-built from product photos, manuals, regulatory filings and spec sheets. No product images are included.
* **Trademarks:** product names and marks belong to their owners. This project isn't affiliated with Levoit, Govee, Dyson, Landis+Gyr, Honeywell, Sensus (Xylem), Itron, Neptune Technology Group, Samsung, National Grid, Leviton, Kidde, Google (Nest), Zooz, Withings, Aqara, Tesla, VitalWalk, Bambu Lab, ELEGOO, Sonos, Microsoft (Xbox), Rachio, GE Appliances (a Haier company) or General Electric, Level Home, Allegion (Schlage), UPLIFT Desk, SmartHomeGuys (DeskUp), the Chamberlain Group (Chamberlain, LiftMaster, MyQ), ratgdo or Konnected. The standing desk uses no UPLIFT artwork or logos.
* **License:** AGPL-3.0. The release file bundles three.js (MIT), Lit (BSD-3-Clause) and Material Design Icons (`@mdi/js`, Pictogrammers Free License); their licences are in [THIRD-PARTY-LICENSES.md](THIRD-PARTY-LICENSES.md), which is attached to each release too.
