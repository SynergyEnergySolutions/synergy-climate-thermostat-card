/**
 * Synergy Climate Thermostat Card v1.0
 * Premium thermostat card for Home Assistant, distributed via HACS.
 */
import { LitElement, html, nothing, svg, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { Hass, SynergyCardConfig, WorkspaceTile, PresetConfig } from './types';
import {
  clamp, round, formatNumber, getState, isUnavailable, numericState,
  polarToCartesian, describeArc, activityLabel, presetIcon, presetColor, navigate,
} from './helpers';
import { cardStyles } from './styles';
import './synergy-card-editor';

const CARD_TAG = 'synergy-climate-thermostat-card';

/** Dial geometry: 270° arc from -225° to +45° (gap at the bottom). */
const DIAL_START = -225;
const DIAL_SWEEP = 270;

const DEFAULT_PRESETS: PresetConfig[] = [
  { preset: 'home' },
  { preset: 'away' },
  { preset: 'sleep' },
  { preset: 'boost' },
  { preset: 'eco' },
];

const SYSTEM_MODES = [
  { key: 'manual', label: 'Manual', icon: 'mdi:hand-back-right-outline', color: '#ff8c3b' },
  { key: 'auto', label: 'Auto', icon: 'mdi:clock-outline', color: '#4caf50' },
  { key: 'override', label: 'Override', icon: 'mdi:cog-outline', color: '#3fa9f5' },
] as const;

const FUNCTION_MODES = [
  { key: 'off', hvac: 'off', label: 'On / Off', icon: 'mdi:power', color: '#4caf50' },
  { key: 'heat', hvac: 'heat', label: 'Heating', icon: 'mdi:fire', color: '#ff8c3b' },
  { key: 'cool', hvac: 'cool', label: 'Cooling', icon: 'mdi:snowflake', color: '#3fa9f5' },
] as const;

@customElement(CARD_TAG)
export class SynergyClimateThermostatCard extends LitElement {
  @property({ attribute: false }) public hass!: Hass;
  @state() private _config!: SynergyCardConfig;
  @state() private _dragging = false;
  @state() private _executingTile: number | null = null;

  static styles = cardStyles;

  static getConfigElement(): HTMLElement {
    return document.createElement('synergy-card-editor');
  }

  static getStubConfig(hass: Hass): Partial<SynergyCardConfig> {
    const climate = Object.keys(hass?.states ?? {}).find((e) => e.startsWith('climate.'));
    return { entity: climate ?? 'climate.living_room' };
  }

  public setConfig(config: SynergyCardConfig): void {
    if (!config || !config.entity) {
      throw new Error('Synergy Thermostat Card: "entity" (a climate entity) is required.');
    }
    if (!config.entity.startsWith('climate.')) {
      throw new Error('Synergy Thermostat Card: "entity" must be a climate.* entity.');
    }
    this._config = {
      step: 0.5,
      decimals: 1,
      animations: true,
      show_system_mode: true,
      show_function_mode: true,
      show_workspace: true,
      show_presets: true,
      ...config,
    };
    this.toggleAttribute('data-animations', true);
    if (this._config.animations === false) {
      this.setAttribute('data-animations', 'off');
    } else {
      this.removeAttribute('data-animations');
    }
  }

  public getCardSize(): number {
    return 8;
  }

  /* ------------------------------------------------- derived state */

  private get _climate() {
    return getState(this.hass, this._config.entity);
  }

  private get _min(): number {
    return this._config.min_temp ?? this._climate?.attributes?.min_temp ?? 5;
  }

  private get _max(): number {
    return this._config.max_temp ?? this._climate?.attributes?.max_temp ?? 35;
  }

  private get _target(): number | undefined {
    const t = this._climate?.attributes?.temperature;
    return typeof t === 'number' ? t : undefined;
  }

  private get _current(): number | undefined {
    const c = this._climate?.attributes?.current_temperature;
    return typeof c === 'number' ? c : undefined;
  }

  private get _demand(): number | undefined {
    const fromEntity = numericState(getState(this.hass, this._config.demand_entity));
    if (fromEntity !== undefined) return clamp(fromEntity, 0, 100);
    const attr = this._climate?.attributes?.[this._config.demand_attribute ?? 'heating_demand'];
    const n = Number(attr);
    return Number.isFinite(n) ? clamp(n, 0, 100) : undefined;
  }

  /* ------------------------------------------------- actions */

  private _setTemperature(value: number): void {
    const v = clamp(round(value, 2), this._min, this._max);
    this.hass.callService('climate', 'set_temperature', {
      entity_id: this._config.entity,
      temperature: v,
    }).catch(() => { /* handled silently; HA shows its own error toast */ });
  }

  private _step(delta: number): void {
    const cur = this._target;
    if (cur === undefined) return;
    this._setTemperature(cur + delta * (this._config.step ?? 0.5));
  }

  private _setHvacMode(mode: string): void {
    this.hass.callService('climate', 'set_hvac_mode', {
      entity_id: this._config.entity,
      hvac_mode: mode,
    }).catch(() => undefined);
  }

  private _setPreset(preset: string): void {
    this.hass.callService('climate', 'set_preset_mode', {
      entity_id: this._config.entity,
      preset_mode: preset,
    }).catch(() => undefined);
  }

  private _setSystemMode(key: string, option: string): void {
    const entity = this._config.system_mode?.entity;
    if (!entity) return;
    const domain = entity.split('.')[0];
    const service = domain === 'select' || domain === 'input_select' ? 'select_option' : 'turn_on';
    this.hass.callService(domain, service, {
      entity_id: entity,
      ...(service === 'select_option' ? { option } : {}),
    }).catch(() => undefined);
  }

  private async _runTile(tile: WorkspaceTile, index: number): Promise<void> {
    if (tile.type === 'navigation' && tile.path) {
      navigate(tile.path);
      return;
    }
    if (tile.type !== 'action' || !tile.service) return;
    const [domain, service] = tile.service.split('.');
    if (!domain || !service) return;
    this._executingTile = index;
    try {
      const data: Record<string, any> = { ...(tile.service_data ?? {}) };
      const target = tile.target ?? tile.entity;
      if (target && !data.entity_id) data.entity_id = target;
      await this.hass.callService(domain, service, data);
    } catch {
      /* HA surfaces its own error feedback */
    } finally {
      this._executingTile = null;
    }
  }

  /* ------------------------------------------------- dial drag */

  private _angleFromPointer(ev: PointerEvent): number {
    const svgEl = (ev.currentTarget as SVGSVGElement);
    const rect = svgEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = ev.clientX - cx;
    const dy = ev.clientY - cy;
    // SVG angle where 0° = up, clockwise positive
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (angle > 180) angle -= 360;
    return angle;
  }

  private _pointerToTemp(ev: PointerEvent): number {
    const angle = clamp(this._angleFromPointer(ev), DIAL_START, DIAL_START + DIAL_SWEEP);
    const ratio = (angle - DIAL_START) / DIAL_SWEEP;
    const raw = this._min + ratio * (this._max - this._min);
    const step = this._config.step ?? 0.5;
    return clamp(Math.round(raw / step) * step, this._min, this._max);
  }

  private _onDialPointerDown = (ev: PointerEvent): void => {
    if (isUnavailable(this._climate)) return;
    this._dragging = true;
    (ev.currentTarget as SVGSVGElement).setPointerCapture(ev.pointerId);
    this._setTemperature(this._pointerToTemp(ev));
  };

  private _onDialPointerMove = (ev: PointerEvent): void => {
    if (!this._dragging) return;
    this._setTemperature(this._pointerToTemp(ev));
  };

  private _onDialPointerUp = (ev: PointerEvent): void => {
    this._dragging = false;
    try { (ev.currentTarget as SVGSVGElement).releasePointerCapture(ev.pointerId); } catch { /* noop */ }
  };

  /* ------------------------------------------------- render */

  private _renderHeader(): TemplateResult {
    const name = this._config.name ?? this._climate?.attributes?.friendly_name ?? 'Thermostat';
    return html`
      <div class="header">
        ${this._config.icon ? html`<ha-icon class="zone-icon" .icon=${this._config.icon}></ha-icon>` : nothing}
        <div class="titles">
          <div class="zone-name" title=${name}>${name}</div>
          ${this._config.subtitle ? html`<div class="subtitle">${this._config.subtitle}</div>` : nothing}
        </div>
        ${this._config.status_badge ? html`<div class="badge">${this._config.status_badge}</div>` : nothing}
      </div>`;
  }

  private _renderDial(): TemplateResult {
    const unavailable = isUnavailable(this._climate);
    const current = this._current;
    const target = this._target;
    const demand = this._demand;
    const action: string = this._climate?.attributes?.hvac_action ?? this._climate?.state ?? 'off';
    const activity = activityLabel(action);
    const activityClass = action === 'heating' || action === 'preheating' ? 'heating'
      : action === 'cooling' ? 'cooling' : '';
    const activityIcon = activityClass === 'heating' ? 'mdi:fire'
      : activityClass === 'cooling' ? 'mdi:snowflake' : 'mdi:power-sleep';
    const decimals = this._config.decimals ?? 1;

    // geometry
    const C = 160; const R = 140; const RT = 126;
    const min = this._min; const max = this._max;
    const ratio = target !== undefined ? clamp((target - min) / (max - min), 0, 1) : 0;
    const targetAngle = DIAL_START + ratio * DIAL_SWEEP;
    const currentRatio = current !== undefined ? clamp((current - min) / (max - min), 0, 1) : 0;
    const currentAngle = DIAL_START + currentRatio * DIAL_SWEEP;
    const handle = polarToCartesian(C, C, R, targetAngle);
    const curTickOuter = polarToCartesian(C, C, RT + 8, currentAngle);
    const curTickInner = polarToCartesian(C, C, RT - 8, currentAngle);

    return html`
      <div class="dial-wrap">
        <div class="dial">
          <svg viewBox="0 0 320 320" role="slider"
               aria-label="Target temperature"
               aria-valuemin=${min} aria-valuemax=${max}
               aria-valuenow=${target ?? 0}
               @pointerdown=${this._onDialPointerDown}
               @pointermove=${this._onDialPointerMove}
               @pointerup=${this._onDialPointerUp}
               @pointercancel=${this._onDialPointerUp}>
            <defs>
              <linearGradient id="synGrad" gradientUnits="userSpaceOnUse"
                x1=${polarToCartesian(C, C, R, DIAL_START).x} y1=${polarToCartesian(C, C, R, DIAL_START).y}
                x2=${polarToCartesian(C, C, R, DIAL_START + DIAL_SWEEP).x} y2=${polarToCartesian(C, C, R, DIAL_START + DIAL_SWEEP).y}>
                <stop offset="0%" stop-color="#2196f3"/>
                <stop offset="55%" stop-color="#ff8c3b"/>
                <stop offset="100%" stop-color="#ff3d2e"/>
              </linearGradient>
            </defs>
            ${svg`
              <path d=${describeArc(C, C, R, DIAL_START, DIAL_START + DIAL_SWEEP)}
                fill="none" stroke="rgba(128,128,128,0.18)" stroke-width="14" stroke-linecap="round"/>
              <path d=${describeArc(C, C, R, DIAL_START, Math.max(targetAngle, DIAL_START + 0.01))}
                fill="none" stroke="url(#synGrad)" stroke-width="14" stroke-linecap="round"/>
              <line x1=${curTickInner.x} y1=${curTickInner.y} x2=${curTickOuter.x} y2=${curTickOuter.y}
                stroke="var(--syn-text-dim, #8ea0b5)" stroke-width="3" stroke-linecap="round"/>
              <circle class="handle" cx=${handle.x} cy=${handle.y} r="15"
                fill="#ffffff" stroke="rgba(0,0,0,0.25)" stroke-width="1.5"/>
            `}
          </svg>

          <div class="dial-center">
            ${unavailable
              ? html`<div class="unavailable">Unavailable</div>`
              : html`
                <div class="activity ${activityClass}">
                  <ha-icon .icon=${activityIcon}></ha-icon>
                  <span>${activity}</span>
                </div>
                <div class="current">
                  ${current !== undefined ? formatNumber(current, decimals) : '--'}<span class="deg">°</span>
                </div>
                <div class="current-label">Current Temperature</div>
                <div class="target-label">Target Temperature</div>
                <div class="target">${target !== undefined ? formatNumber(target, decimals) : '--'}°</div>
                ${demand !== undefined
                  ? html`<div class="demand-label">Heating Demand</div><div class="demand">${Math.round(demand)}%</div>`
                  : nothing}
              `}
          </div>

          <button class="stepper minus" aria-label="Decrease temperature"
            ?disabled=${unavailable} @click=${() => this._step(-1)}>
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <button class="stepper plus" aria-label="Increase temperature"
            ?disabled=${unavailable} @click=${() => this._step(1)}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>
      </div>`;
  }

  private _renderSystemMode(): TemplateResult | typeof nothing {
    if (this._config.show_system_mode === false) return nothing;
    const smEntity = this._config.system_mode?.entity;
    const smState = getState(this.hass, smEntity)?.state?.toLowerCase() ?? '';
    return html`
      <div class="mode-bar" role="radiogroup" aria-label="System mode">
        <div class="bar-label"><ha-icon icon="mdi:clock-outline" style="color:#4caf50"></ha-icon><span>SYSTEM MODE</span></div>
        <div class="segments">
          ${SYSTEM_MODES.map((m) => {
            const over = this._config.system_mode?.[m.key as 'manual' | 'auto' | 'override'];
            const option = (over?.option ?? m.key).toLowerCase();
            const active = smEntity ? smState === option : false;
            return html`
              <button class="seg ${active ? 'active' : ''} ${smEntity ? '' : 'disabled'}"
                role="radio" aria-checked=${active}
                style="--seg-color: ${over?.color ?? m.color}"
                @click=${() => this._setSystemMode(m.key, over?.option ?? m.key)}>
                <ha-icon .icon=${over?.icon ?? m.icon}></ha-icon>${over?.label ?? m.label}
              </button>`;
          })}
        </div>
      </div>`;
  }

  private _renderFunctionMode(): TemplateResult | typeof nothing {
    if (this._config.show_function_mode === false) return nothing;
    const state = this._climate;
    const hvacModes: string[] = state?.attributes?.hvac_modes ?? ['off', 'heat', 'cool'];
    const current = state?.state ?? 'off';
    return html`
      <div class="mode-bar" role="radiogroup" aria-label="Function mode">
        <div class="bar-label"><ha-icon icon="mdi:fire" style="color:#ff8c3b"></ha-icon><span>FUNCTION MODE</span></div>
        <div class="segments">
          ${FUNCTION_MODES.map((m) => {
            const supported = hvacModes.includes(m.hvac);
            const active = current === m.hvac;
            return html`
              <button class="seg ${active ? 'active' : ''} ${supported ? '' : 'disabled'}"
                role="radio" aria-checked=${active}
                style="--seg-color: ${m.color}"
                @click=${() => this._setHvacMode(m.hvac)}>
                <ha-icon .icon=${m.icon}></ha-icon>${m.label}
              </button>`;
          })}
        </div>
      </div>`;
  }

  private _renderWorkspace(): TemplateResult | typeof nothing {
    if (this._config.show_workspace === false) return nothing;
    const tiles = (this._config.workspace ?? []).slice(0, 8);
    if (tiles.length === 0) return nothing;
    return html`
      <div class="workspace">
        <div class="ws-head">
          <ha-icon icon="mdi:chart-bar"></ha-icon>
          <div class="ws-title">${this._config.workspace_title ?? 'WORKSPACE PANEL'}</div>
        </div>
        <div class="ws-grid">
          ${tiles.map((tile, i) => this._renderTile(tile, i))}
        </div>
      </div>`;
  }

  private _renderTile(tile: WorkspaceTile, index: number): TemplateResult {
    const state = getState(this.hass, tile.entity);
    const executing = this._executingTile === index;
    let value: string = '';
    if (tile.type === 'sensor') {
      if (isUnavailable(state)) {
        value = '--';
      } else if (state) {
        const n = Number(state.state);
        const unit = tile.unit ?? state.attributes?.unit_of_measurement ?? '';
        value = Number.isFinite(n)
          ? `${formatNumber(n, tile.decimals ?? 1)}${unit ? ' ' + unit : ''}`
          : state.state;
      } else {
        value = '--';
      }
    } else {
      value = tile.type === 'navigation' ? 'Open' : '';
      if (tile.type === 'action' && state && !isUnavailable(state)) value = state.state;
    }
    const interactive = tile.type === 'action' || tile.type === 'navigation';
    return html`
      <div class="tile ${tile.type} ${executing ? 'executing' : ''}"
        style="--tile-color: ${tile.color ?? 'var(--syn-text)'}"
        role=${interactive ? 'button' : 'group'}
        tabindex=${interactive ? '0' : nothing}
        aria-label=${tile.label ?? tile.entity ?? 'tile'}
        @click=${interactive ? () => this._runTile(tile, index) : nothing}
        @keydown=${interactive
          ? (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this._runTile(tile, index); } }
          : nothing}>
        <ha-icon .icon=${tile.icon ?? state?.attributes?.icon ?? 'mdi:information-outline'}
          style=${tile.color ? `color:${tile.color}` : ''}></ha-icon>
        ${tile.label ? html`<div class="t-label">${tile.label}</div>` : nothing}
        ${value ? html`<div class="t-value">${value}</div>` : nothing}
      </div>`;
  }

  private _renderPresets(): TemplateResult | typeof nothing {
    if (this._config.show_presets === false) return nothing;
    const supported: string[] = this._climate?.attributes?.preset_modes ?? [];
    const presets = this._config.presets ?? DEFAULT_PRESETS;
    const active = (this._climate?.attributes?.preset_mode ?? '').toLowerCase();
    const visible = presets.filter((p) => supported.length === 0 || supported.includes(p.preset));
    if (visible.length === 0) return nothing;
    return html`
      <div class="presets" role="radiogroup" aria-label="Comfort presets"
        style="grid-template-columns: repeat(${Math.min(visible.length, 5)}, 1fr)">
        ${visible.map((p) => {
          const key = p.preset.toLowerCase();
          return html`
            <button class="preset ${active === key ? 'active' : ''}"
              role="radio" aria-checked=${active === key}
              style="--preset-color: ${p.color ?? presetColor(key)}"
              @click=${() => this._setPreset(p.preset)}>
              <ha-icon .icon=${p.icon ?? presetIcon(key)}></ha-icon>
              ${p.label ?? key.charAt(0).toUpperCase() + key.slice(1)}
            </button>`;
        })}
      </div>`;
  }

  protected render(): TemplateResult {
    if (!this._config || !this.hass) return html``;
    return html`
      <ha-card>
        ${this._renderHeader()}
        ${this._renderDial()}
        ${this._renderSystemMode()}
        ${this._renderFunctionMode()}
        ${this._renderWorkspace()}
        ${this._renderPresets()}
      </ha-card>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'synergy-climate-thermostat-card': SynergyClimateThermostatCard;
  }
}

(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: CARD_TAG,
  name: 'Synergy Climate Thermostat Card',
  description: 'Premium climate control interface with interactive dial, modes, workspace panel and comfort presets.',
  preview: true,
  documentationURL: 'https://github.com/synergy-climate/synergy-climate-thermostat-card',
});

console.info(
  '%c SYNERGY-CLIMATE-THERMOSTAT-CARD %c v1.0.0 ',
  'color: white; background: #ff8c3b; font-weight: 700;',
  'color: #ff8c3b; background: #1c2733; font-weight: 700;'
);
