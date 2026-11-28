# Animated Appliances for Home Assistant

True-to-life, animated dashboard cards for six specific devices. Each card draws the real product: its shape, materials, display and indicator lights. The drawing moves with the device's live state: mist rising from the humidifier, warm air leaving the dehumidifier, the Dyson loop turning as it oscillates, the meter's test LED pulsing at the actual load, and the TV screen powering on.

![All cards, dark theme](docs/screenshots/showcase-dark.png)

| Card | Device | Integration | What moves |
| --- | --- | --- | --- |
| `custom:levoit-classic-300s-card` | Levoit Classic 300S humidifier | Home Assistant **VeSync** (core) | Mist plume scaled to mist level, bubbles in the tank, LED display, night light glowing through the tank, empty tank and lifted tank |
| `custom:govee-h7152-card` | GoveeLife Smart Dehumidifier Max with pump (H7152) | [Govee Cloud Integration](https://github.com/lasswellt/govee-homeassistant) (`govee`) | Warm exhaust from the top grille, humid air drawn in, condensate in the level window, drain-hose pumping, top panel lights |
| `custom:dyson-pure-cool-card` | Dyson Pure Cool Tower **TP04** (product type 438) | [hass-dyson](https://github.com/cmgrayb/hass-dyson) | The tower turns through its oscillation arc, airflow scales with speed and direction, dust is drawn into the filter in proportion to PM2.5, round LCD cycles its readings |
| `custom:revelo-meter-card` | Landis+Gyr Revelo E360 electric meter | [National Grid US](https://github.com/virtitnerd/ha_nationalgrid) + [Leviton LDATA](https://github.com/rwoldberg/ldata-ha) | Test LED pulses at the true Kh rate, energy-flow arrows on the LCD, display scrolls kWh / kW / V / Hz, live circuits, daily history |
| `custom:ac250-gas-meter-card` | Honeywell / American Meter AC-250 (optional Itron ERT) | National Grid US + Viessmann **ViCare** (core) | Pointer index calibrated to your meter that turns as gas burns and replays the day's use, ½-ft³ and 2-ft³ test dials spin with live burner modulation, daily therms history |
| `custom:samsung-s95b-card` | Samsung S95BA / S95BD QD-OLED | `samsungtv`, `smartthings` or [`samsungtv_smart`](https://github.com/ollo69/ha-samsungtv-smart) | Power-on bloom, app splash or live-TV banner, animated QD-OLED wallpaper whose colours spill onto the wall around the TV, volume and input on-screen displays |

Every card adapts to light and dark themes. A card switches to a side-by-side layout when it is wide, and stops animating while it is off screen or the tab is hidden. It also honours the system's reduce-motion setting.

## Install

### HACS (recommended)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/kedube/ha-animated-appliances` as a **Dashboard**.
2. Install **Animated Appliances**, then reload the browser.

### Manual

1. Copy `dist/ha-animated-appliances.js` to `<config>/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/ha-animated-appliances.js` as a **JavaScript module**.

## Add a card

Edit a dashboard → **Add card** → search for the device name (for example "Levoit"). If the card finds a matching device it binds to it; otherwise the preview shows a simulated device. The visual editor has a device picker and optional entity overrides.

Every card finds its entities from **one device**, using the integration's own entity keys, so renamed entity IDs still work. You only need `entities:` overrides for template or YAML entities.

### Options shared by every card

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
* **Bucket alert:** "Water tank full" is latched by the integration. Once the bucket is emptied, use the card's **clear alert** button.
* **Smart plug:** if the dehumidifier is plugged into a smart plug whose entities share its name (e.g. `sensor.basement_dehumidifier_power`), the card picks it up. It then shows the power draw and uses it to tell *Compressor on* from *Fan only*. Otherwise set `entities.power` / `entities.energy`.
* **Roles:** `humidifier`, `humidity`, `temperature`, `drain_mode`, `water_full`, `clear_alert`, `pump_fault`, `power`, `energy`.

### Dyson Pure Cool Tower (TP04)

```yaml
type: custom:dyson-pure-cool-card
device: 0123456789abcdef0123456789abcdef
finish: white_silver   # or iron_blue, black_nickel
```

* **Finding your device:** hass-dyson names devices after their serial, so a TP04 appears as e.g. *Dyson VS3-US-…* with model **438**.
* **Controls:** Auto / Manual, airflow speed 1–10, oscillation Off / 45° / 90° / 180° / 350°, front vs. diffused airflow, night mode, sleep timer (tap to cycle 30 min → 8 h), and continuous monitoring.
* **Readouts:** PM2.5, PM10, VOC, NO₂, temperature, humidity, and HEPA/carbon filter life. The air-quality category uses Dyson's own colours.
* **Turning animation:** the tower's turning uses the `angle_low`/`angle_high` span hass-dyson reports. The loop is drawn with its real depth, so as it turns you see its side, the seam where the air slots are, and the tunnel through the aperture.
* **Finish:** set `finish` to match your tower: `white_silver` (default), `iron_blue` or `black_nickel`.
* **Sensor units:** VOC and NO₂ are Dyson index values, shown in the units hass-dyson gives them.

### Landis+Gyr Revelo electric meter

```yaml
type: custom:revelo-meter-card
# Both are auto-detected when omitted:
device: <National Grid electric meter device>
panel: <Leviton LDATA panel device>
meter_reading: 45231            # what your meter's kWh display showed…
meter_reading_date: 2026-11-28  # …and on which day
kh: 1.0                # Wh per test-LED pulse
circuits: 6            # circuits listed (0 hides)
history_days: 14
```

* **Live data (LDATA):**
  * Whole-house power comes from the LWHEM grid CT when there is one, otherwise from the panel total (smart breakers only).
  * The panel also provides energy today, leg balance, voltage, frequency, and the busiest circuits by breaker name and slot.
* **Billing and history (National Grid):**
  * Last bill (kWh and $), average rate, the current bill and its due date.
  * Daily usage comes from the integration's long-term statistics. Verified AMI data lags 1–2 days, so the most recent days use its near-real-time interval series.
* **LCD register:** enter one reading from your meter (`meter_reading` + `meter_reading_date`, see [Reading your meters](#reading-your-meters)). The card adds every kWh used since that day, so the display keeps matching the real meter. Without a reading it shows National Grid's running total, which starts wherever their data begins. You can also point `entities.reading` at any lifetime kWh sensor; `reading_offset` remains for fine adjustment.
* **Roles:** `power`, `daily`, `reading` (override only), plus the National Grid sensors `usage_bill`, `cost_bill`, `rate`, `avg_daily`, `bill_amount`.

### American Meter AC-250 gas meter

```yaml
type: custom:ac250-gas-meter-card
device: <National Grid gas meter device>   # auto-detected
boiler: <Viessmann ViCare device>          # auto-detected
boiler_input: 120000           # BTU/h at full fire, from the boiler's rating plate
meter_reading: 4521            # the four big dials, read left to right (CCF)…
meter_reading_date: 2026-11-28 # …and the day you read them
therm_factor: 1.037            # therms per CCF, printed on your bill
ert: true                      # add an Itron ERT radio module over the index (off by default)
dial_animation: replay         # or live (real-time only)
```

* **Live gas use comes from your boiler (Viessmann ViCare).** National Grid only publishes gas use about a day late, with no live feed, so the card uses ViCare for everything live:
  * The **Burner** sensor shows when gas is burning.
  * **Burner modulation** shows how hard it's firing. While the burner runs, the test dials spin at modulation × `boiler_input`, shown as an estimate (≈ ft³/h).
  * **DHW charging** labels hot-water heating.
  * The boiler's **gas consumption today** (heating + hot water) gives today's therms and cost. It also fills in the days National Grid hasn't published yet, shown as lighter bars in the history.
* **Turning dials:** the four pointer dials creep forward in real time as gas burns. At real speed that's hard to see (the 1,000 dial turns about 17° an hour at 50 ft³/h), so once a minute they replay the day's gas: the hands fade, reset to this morning's reading and turn slowly back up to now, with a small caption. Set `dial_animation: live` to keep only the real-time motion. With reduced motion or `animations: false` they just show the reading.
* **Dials:** the four pointer dials show your meter's register. They are calibrated from one reading (`meter_reading` + `meter_reading_date`), and every therm since that day is converted with your `therm_factor`.
* **Without ViCare:** list any entities that mean gas is burning under `burners`, e.g. a thermostat that is heating (`hvac_action: heating`) or a binary sensor that is `on`. Each running one counts as `burner_cfh` ft³/h. A real flow sensor can be given as `entities.flow` (ft³/h or m³/h). With neither, the test dials replay the last reported day's average and say so.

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
| `samsungtv_smart` (HACS) | Running app and title, app logos, picture/sound mode, remote keys, built-in power-on |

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
* **Remote:** the **Remote** chip opens a d-pad, Back, Home, Menu, channel rocker, Info and Tools. It needs a `remote` entity or `samsungtv_smart`.
* **Apps:** `samsungtv_smart` and SmartThings report the running app, which is shown as a full-screen splash in the app's colours (using the integration's logo when it provides one). The built-in `samsungtv` integration can't report the running app, so the card instead offers quick-launch chips for common apps (Netflix, YouTube, Prime Video, Disney+, Max, Hulu, Apple TV, Plex, Spotify) and shows the app briefly when you launch it. To change the list, use `apps: [{ name: Netflix, id: "3201907018807" }, …]`; `apps: []` hides it.
* **Model and size:** the S95BD's Slim Fit camera is drawn automatically when the model number ends in `S95BD…`, and the screen size comes from the model number (`QN55…` or `QN65…`). Both sizes use the same stand, so it looks wider under the 55". Override with `model:`, `size:` or `show_camera:`.
* **Wall glow:** with the TV on, the wall around it picks up the colours at the edge of the picture and drifts with the wallpaper. App screens are still, so their glow is too.

---

## Reading your meters

You only do this once: enter the number and the date in the card editor (**Your meter reading** / **Date of that reading**). From then on, the card adds everything used since that day.

**Electric (Landis+Gyr Revelo).** Every few seconds the display changes between readings. Wait for the one with **kWh** beside the number and write down the whole number. Ignore the small two- or three-digit code at the far left; it's just the screen number. That's your `meter_reading`.

**Gas (American Meter AC-250).** Use the four **large** dials in a row, not the two small "½ FT" / "2 FT" test dials above them.
1. Read the dials **left to right**. Neighbouring dials turn in opposite directions, so follow the numbers, not the direction.
2. If a pointer sits between two numbers, take the **lower** one (between 9 and 0 counts as 9).
3. If a pointer looks exactly on a number, check the dial to its right. If that dial hasn't passed 0 yet, use the lower number.
4. The four digits are your reading in **CCF** (hundreds of cubic feet), e.g. 4‑5‑2‑1 → `4521`.

**Or use your bill.** Your National Grid bill (and the "Billing & usage" pages online) lists a **present reading** and its **read date** for each meter. Use those if the read type is *Actual*.

---

## Try it without Home Assistant

```bash
npm install
npm run build
npm run demo     # open the printed URL
```

The demo page runs every card against a simulated Home Assistant that copies each integration's real entities. All the controls work. `npm run check` does the same in headless Chrome: it opens every card, uses every control and fails on any console error.

## Development

| Command | What it does |
| --- | --- |
| `npm run build` | Bundle `src/` into `dist/ha-animated-appliances.js` |
| `npm run watch` | Rebuild on change |
| `npm run typecheck` | TypeScript, strict |
| `npm test` | Tests for the release-numbering rules |
| `npm run check` | Typecheck + tests + build + headless smoke test of every card |
| `npm run shots -- --card=levoit --theme=dark --width=440 --out=x.png` | Screenshot one card |
| `node scripts/trace.mjs --device=tv --ref=photo.png --out=x.png` | Lay a drawing over its reference product photo to check the outline lines up |

GitHub Actions runs `npm run check` on every push and pull request, and fails if the committed `dist/ha-animated-appliances.js` doesn't match a fresh build (HACS installs that file). A second workflow runs HACS's own repository checks on every push and weekly.

### Releases

Releases are numbered 0.01, 0.02 … 0.99, then 1.00, 1.01 and so on. To publish one:

1. On GitHub, open **Actions → Release → Run workflow** (on `main`).
2. Pick **minor** to add 0.01 (0.99 rolls over to 1.00) or **major** to go to the next whole number (0.37 → 1.00). Optionally add a line of release notes.

The workflow builds and tests the cards with the new number, commits the version and the rebuilt `dist/ha-animated-appliances.js` to `main`, tags the commit (`v0.02`), and publishes a GitHub release with the file attached and the list of changes since the last release. HACS then offers it as an update. The first release is 0.01.

`node scripts/version.mjs next minor` previews the next number without changing anything. npm only accepts three-part versions, so `package.json` stores 0.01 as `0.1.0` and 1.00 as `1.0.0`; the build, tags and releases use the two-digit form. Until the first release it reads 0.00.

Layout: `src/shared/` holds the card base (entity discovery, optimistic updates, animation loop, particle engine, controls), and `src/cards/<device>/` holds each device's `render.ts` (SVG drawing), `card.ts` (logic) and `fixture.ts` (simulated device).

## Notes

* **How the drawings were made:** they are hand-built from product photos, manuals, regulatory filings and spec sheets. No product images are included.
* **Trademarks:** product names and marks belong to their owners. This project isn't affiliated with Levoit, Govee, Dyson, Landis+Gyr, Honeywell, Itron, Samsung, National Grid or Leviton.
* **License:** AGPL-3.0.
