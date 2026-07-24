# Synergy Climate Thermostat Card

A premium thermostat card for Home Assistant — the flagship interface of the Synergy Climate ecosystem. Distributed through [HACS](https://hacs.xyz) as a standalone Lovelace card with no third-party card dependencies.

![Version](https://img.shields.io/badge/version-1.0.0-orange)

## Features

- **Interactive thermostat dial** — 270° gradient arc (cool blue → warm orange → hot red), drag or tap to set the target, ± steppers, live current-temperature tick, activity indicator (Heating / Cooling / Idle) and heating demand %
- **System Mode selector** — Manual / Auto / Override, bound to a `select` or `input_select` entity
- **Function Mode selector** — On/Off / Heating / Cooling mapped to the climate entity's HVAC modes (unsupported modes are automatically disabled)
- **Workspace Panel** — configurable grid (up to 8 tiles) of information tiles, quick-action tiles (any HA service) and navigation tiles
- **Comfort Presets** — Home / Away / Sleep / Boost / Eco (fully customisable, filtered to presets your climate entity supports)
- **Theme-aware** — all colours via CSS variables, automatic light/dark adaptation
- **Visual editor** — configure the essentials from the Lovelace UI
- **Responsive** — phones, tablets, desktops and kiosk displays
- **Accessible** — keyboard navigation, ARIA roles, focus indicators

## Installation (HACS)

1. In HACS → **Frontend**, open the three-dot menu → **Custom repositories**.
2. Add this repository's URL with category **Lovelace**.
3. Install **Synergy Climate Thermostat Card** and reload your browser.
4. Add a card: `type: custom:synergy-climate-thermostat-card`.

## Quick start

```yaml
type: custom:synergy-climate-thermostat-card
entity: climate.living_room
name: Living Room
subtitle: Ground Floor
```

## Full example

```yaml
type: custom:synergy-climate-thermostat-card
entity: climate.living_room
name: Living Room
subtitle: Ground Floor
icon: mdi:sofa
status_badge: Schedule Active
min_temp: 10
max_temp: 28
step: 0.5
decimals: 1
demand_entity: sensor.living_room_heat_demand
system_mode:
  entity: select.living_room_system_mode
  manual: { option: Manual, icon: mdi:hand-back-right-outline, color: "#ff8c3b" }
  auto: { option: Auto, icon: mdi:clock-outline, color: "#4caf50" }
  override: { option: Override, icon: mdi:cog-outline, color: "#3fa9f5" }
workspace_title: Workspace Panel
workspace:
  - type: sensor
    entity: sensor.flow_temperature
    icon: mdi:thermometer-high
    label: Flow Temp.
    color: "#ff5252"
  - type: sensor
    entity: sensor.return_temperature
    icon: mdi:thermometer-low
    label: Return Temp.
    color: "#3fa9f5"
  - type: sensor
    entity: binary_sensor.heating_pump
    icon: mdi:pump
    label: Pump Status
    color: "#4caf50"
  - type: sensor
    entity: sensor.heat_pump_power
    icon: mdi:lightning-bolt
    label: Power
    color: "#ff8c3b"
  - type: sensor
    entity: sensor.outdoor_temperature
    icon: mdi:weather-partly-cloudy
    label: Outside Temp.
  - type: action
    icon: mdi:power
    label: All Off
    service: climate.turn_off
    target: climate.living_room
    color: "#ff5252"
  - type: action
    icon: mdi:restart
    label: Restart Engine
    service: script.restart_climate_engine
  - type: navigation
    icon: mdi:view-dashboard
    label: Plant
    path: /lovelace/plant
presets:
  - { preset: home }
  - { preset: away }
  - { preset: sleep }
  - { preset: boost }
  - { preset: eco }
```

## Configuration reference

| Option | Type | Default | Description |
|---|---|---|---|
| `entity` | string | **required** | A `climate.*` entity |
| `name` | string | entity name | Zone name override |
| `subtitle` | string | – | Sub-label under the zone name |
| `icon` | string | – | Zone icon in the header |
| `status_badge` | string | – | Small badge in the header |
| `min_temp` / `max_temp` | number | entity limits | Setpoint limits |
| `step` | number | `0.5` | Setpoint step |
| `decimals` | number | `1` | Display decimals |
| `demand_entity` | string | – | Sensor with heating demand (0–100%) |
| `demand_attribute` | string | `heating_demand` | Climate attribute fallback for demand |
| `system_mode.entity` | string | – | `select`/`input_select` holding Manual/Auto/Override |
| `workspace` | list | – | Up to 8 tiles: `sensor`, `action`, `navigation` |
| `presets` | list | home/away/sleep/boost/eco | Comfort presets (filtered to supported ones) |
| `workspace_title` | string | `Workspace Panel` | Workspace section title |
| `show_system_mode` | boolean | `true` | Toggle the System Mode bar |
| `show_function_mode` | boolean | `true` | Toggle the Function Mode bar |
| `show_workspace` | boolean | `true` | Toggle the Workspace Panel |
| `show_presets` | boolean | `true` | Toggle the preset row |
| `animations` | boolean | `true` | Enable/disable subtle animations |

### Workspace tile types

- **sensor** — `entity`, `icon`, `label`, `unit`, `decimals`, `color`
- **action** — `service` (e.g. `script.boost_all`), optional `target`, `service_data`, `icon`, `label`, `color`
- **navigation** — `path` (e.g. `/lovelace/plant`), `icon`, `label`

## Theming (CSS variables)

```yaml
# example theme overrides in your HA theme
synergy-bg: "#0d1117"
synergy-primary: "#ff8c3b"
synergy-accent: "#3fa9f5"
synergy-heat: "#ff5722"
synergy-cool: "#2196f3"
synergy-radius: 14px
```

Supported variables: `synergy-bg`, `synergy-panel`, `synergy-panel-border`, `synergy-text`, `synergy-text-dim`, `synergy-primary`, `synergy-accent`, `synergy-active-button`, `synergy-inactive-button`, `synergy-warning`, `synergy-error`, `synergy-heat`, `synergy-cool`, `synergy-radius`.

## Development

```bash
npm install
npm run build      # bundles to dist/synergy-climate-thermostat-card.js
npm run typecheck  # TypeScript strict mode
```

## License

MIT
