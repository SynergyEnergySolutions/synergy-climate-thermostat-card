/**
 * Synergy Climate Thermostat Card - Helpers
 */
import type { Hass, HassEntityState } from './types';

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Round to a given number of decimals, avoiding float noise. */
export function round(value: number, decimals = 1): number {
  const f = Math.pow(10, decimals);
  return Math.round(value * f) / f;
}

/** Format a number with fixed decimals. */
export function formatNumber(value: number, decimals = 1): string {
  return value.toFixed(decimals);
}

/** Safely get an entity state object. */
export function getState(hass: Hass, entityId?: string): HassEntityState | undefined {
  if (!entityId) return undefined;
  return hass.states[entityId];
}

/** Is the entity unavailable/unknown? */
export function isUnavailable(state?: HassEntityState): boolean {
  return !state || state.state === 'unavailable' || state.state === 'unknown';
}

/** Parse a numeric state, returning undefined when not numeric. */
export function numericState(state?: HassEntityState): number | undefined {
  if (!state) return undefined;
  const n = Number(state.state);
  return Number.isFinite(n) ? n : undefined;
}

/** Convert polar coordinates to cartesian (SVG). */
export function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

/** Describe an SVG arc path between two angles. */
export function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

/** Map a climate hvac_action/state to a friendly activity label. */
export function activityLabel(action?: string): string {
  switch (action) {
    case 'heating': return 'Heating';
    case 'cooling': return 'Cooling';
    case 'drying': return 'Drying';
    case 'fan': return 'Fan';
    case 'idle': return 'Idle';
    case 'off': return 'Off';
    case 'preheating': return 'Preheating';
    case 'defrosting': return 'Defrosting';
    default: return 'Idle';
  }
}

/** Default icon per preset key. */
export function presetIcon(key: string): string {
  switch (key.toLowerCase()) {
    case 'home': return 'mdi:home';
    case 'away': return 'mdi:briefcase-outline';
    case 'sleep': return 'mdi:weather-night';
    case 'boost': return 'mdi:rocket-launch';
    case 'eco': return 'mdi:leaf';
    case 'comfort': return 'mdi:sofa';
    case 'activity': return 'mdi:run';
    case 'none': return 'mdi:power';
    default: return 'mdi:star-circle-outline';
  }
}

/** Default accent colour per preset key. */
export function presetColor(key: string): string {
  switch (key.toLowerCase()) {
    case 'home': return '#ff8c3b';
    case 'away': return '#3fa9f5';
    case 'sleep': return '#c26cf0';
    case 'boost': return '#ff4d4d';
    case 'eco': return '#4caf50';
    case 'comfort': return '#ffb74d';
    default: return '#8ea0b5';
  }
}

/** Navigate within Home Assistant. */
export function navigate(path: string): void {
  history.pushState(null, '', path);
  window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
}

/** Fire a lovelace config-changed style event helper. */
export function fireEvent(node: HTMLElement, type: string, detail?: Record<string, any>): void {
  const event = new CustomEvent(type, { detail, bubbles: true, composed: true, cancelable: false });
  node.dispatchEvent(event);
}
