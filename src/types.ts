/**
 * Synergy Climate Thermostat Card - Type Definitions
 */

/** Minimal Home Assistant frontend typings (avoids depending on home-assistant-frontend). */
export interface HassEntityState {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface Hass {
  states: Record<string, HassEntityState>;
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, any>,
    target?: Record<string, any>
  ) => Promise<any>;
  themes?: { darkMode?: boolean };
  language?: string;
}

/** A single Workspace Panel tile. */
export interface WorkspaceTile {
  /** Tile kind: 'sensor' (information), 'action' (service call) or 'navigation'. */
  type: 'sensor' | 'action' | 'navigation';
  /** Entity id (required for sensor tiles; optional source of state for action tiles). */
  entity?: string;
  /** Material Design icon, e.g. mdi:thermometer. */
  icon?: string;
  /** Tile label. */
  label?: string;
  /** Optional unit override for sensor tiles. */
  unit?: string;
  /** Accent colour (hex/css) for the icon; defaults to automatic. */
  color?: string;
  /** Service to call for action tiles, e.g. climate.turn_off or script.boost_all. */
  service?: string;
  /** Extra service data for action tiles. */
  service_data?: Record<string, any>;
  /** Target entity/entities for action tiles (defaults to tile entity or card entity). */
  target?: string;
  /** Navigation path for navigation tiles, e.g. /lovelace/plant. */
  path?: string;
  /** Number of decimal places for sensor values. */
  decimals?: number;
}

/** A comfort preset definition. */
export interface PresetConfig {
  /** Preset key sent to the climate entity (e.g. home, away, sleep, boost, eco, none, activity). */
  preset: string;
  label?: string;
  icon?: string;
  color?: string;
}

/** System Mode mapping. Modes map onto a select entity, input_select, or custom service. */
export interface SystemModeConfig {
  /** select or input_select entity whose option represents the system mode. */
  entity?: string;
  /** Labels/icons/colours per mode key (manual | auto | override). */
  manual?: { label?: string; icon?: string; color?: string; option?: string };
  auto?: { label?: string; icon?: string; color?: string; option?: string };
  override?: { label?: string; icon?: string; color?: string; option?: string };
}

export interface SynergyCardConfig {
  type: string;
  /** Required climate entity. */
  entity: string;
  /** Zone name override (defaults to entity friendly name). */
  name?: string;
  /** Optional sub-label shown under the zone name (e.g. "Ground Floor"). */
  subtitle?: string;
  /** Optional zone icon. */
  icon?: string;
  /** Entity providing heating demand % (optional; falls back to attribute). */
  demand_entity?: string;
  /** Attribute on the climate entity holding demand % (default: heating_demand). */
  demand_attribute?: string;
  min_temp?: number;
  max_temp?: number;
  /** Setpoint step (default 0.5). */
  step?: number;
  /** Temperature display decimals (default 1). */
  decimals?: number;
  system_mode?: SystemModeConfig;
  /** Up to 8 workspace tiles. */
  workspace?: WorkspaceTile[];
  /** Comfort presets (default: home, away, sleep, boost, eco). */
  presets?: PresetConfig[];
  /** Show/hide sections. */
  show_system_mode?: boolean;
  show_function_mode?: boolean;
  show_workspace?: boolean;
  show_presets?: boolean;
  /** Workspace section title (default: "Workspace Panel"). */
  workspace_title?: string;
  /** Disable animations. */
  animations?: boolean;
  /** Optional status badge text in header. */
  status_badge?: string;
}
