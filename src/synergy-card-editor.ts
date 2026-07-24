/**
 * Synergy Climate Thermostat Card - Visual Editor
 */
import { LitElement, html, css, nothing, type TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { Hass, SynergyCardConfig } from './types';
import { fireEvent } from './helpers';

@customElement('synergy-card-editor')
export class SynergyCardEditor extends LitElement {
  @property({ attribute: false }) public hass!: Hass;
  @state() private _config!: SynergyCardConfig;

  public setConfig(config: SynergyCardConfig): void {
    this._config = { ...config };
  }

  static styles = css`
    .row { display: flex; flex-direction: column; gap: 4px; margin-bottom: 14px; }
    label { font-size: 12px; font-weight: 600; color: var(--secondary-text-color); }
    input[type='text'], input[type='number'], select {
      padding: 8px 10px; border-radius: 6px; font-size: 14px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color, #1c1c1c); color: var(--primary-text-color);
    }
    .switch-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .hint { font-size: 12px; color: var(--secondary-text-color); margin-top: 6px; line-height: 1.5; }
    h4 { margin: 18px 0 10px; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; color: var(--secondary-text-color); }
  `;

  private _update(key: keyof SynergyCardConfig, value: any): void {
    this._config = { ...this._config, [key]: value === '' ? undefined : value };
    fireEvent(this, 'config-changed', { config: this._config });
  }

  private _input(
    label: string, key: keyof SynergyCardConfig, type: 'text' | 'number' = 'text', step?: string
  ): TemplateResult {
    return html`
      <div class="row">
        <label>${label}</label>
        <input type=${type} step=${step ?? nothing}
          .value=${(this._config?.[key] as any) ?? ''}
          @input=${(e: Event) => {
            const raw = (e.target as HTMLInputElement).value;
            this._update(key, type === 'number' ? (raw === '' ? undefined : Number(raw)) : raw);
          }} />
      </div>`;
  }

  private _toggle(label: string, key: keyof SynergyCardConfig): TemplateResult {
    const checked = (this._config?.[key] as boolean | undefined) !== false;
    return html`
      <div class="switch-row">
        <label>${label}</label>
        <input type="checkbox" .checked=${checked}
          @change=${(e: Event) => this._update(key, (e.target as HTMLInputElement).checked)} />
      </div>`;
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) return html``;
    const climateEntities = Object.keys(this.hass.states).filter((e) => e.startsWith('climate.'));
    const selectEntities = Object.keys(this.hass.states).filter(
      (e) => e.startsWith('select.') || e.startsWith('input_select.')
    );
    const sensorEntities = Object.keys(this.hass.states).filter(
      (e) => e.startsWith('sensor.') || e.startsWith('number.') || e.startsWith('input_number.')
    );

    return html`
      <div class="row">
        <label>Climate entity (required)</label>
        <select .value=${this._config.entity ?? ''}
          @change=${(e: Event) => this._update('entity', (e.target as HTMLSelectElement).value)}>
          <option value="">-- select --</option>
          ${climateEntities.map((e) => html`<option value=${e} ?selected=${e === this._config.entity}>${e}</option>`)}
        </select>
      </div>
      ${this._input('Zone name (optional override)', 'name')}
      ${this._input('Subtitle (e.g. Ground Floor)', 'subtitle')}
      ${this._input('Zone icon (e.g. mdi:sofa)', 'icon')}
      ${this._input('Status badge text', 'status_badge')}

      <h4>Temperature</h4>
      ${this._input('Minimum setpoint', 'min_temp', 'number', '0.5')}
      ${this._input('Maximum setpoint', 'max_temp', 'number', '0.5')}
      ${this._input('Step', 'step', 'number', '0.1')}
      ${this._input('Decimals', 'decimals', 'number', '1')}

      <h4>Heating demand</h4>
      <div class="row">
        <label>Demand entity (optional sensor 0-100%)</label>
        <select .value=${this._config.demand_entity ?? ''}
          @change=${(e: Event) => this._update('demand_entity', (e.target as HTMLSelectElement).value)}>
          <option value="">-- none (use climate attribute) --</option>
          ${sensorEntities.map((e) => html`<option value=${e} ?selected=${e === this._config.demand_entity}>${e}</option>`)}
        </select>
      </div>
      ${this._input('Demand attribute on climate entity', 'demand_attribute')}

      <h4>System mode</h4>
      <div class="row">
        <label>System mode entity (select / input_select)</label>
        <select .value=${this._config.system_mode?.entity ?? ''}
          @change=${(e: Event) => {
            const entity = (e.target as HTMLSelectElement).value;
            this._update('system_mode', entity ? { ...(this._config.system_mode ?? {}), entity } : undefined);
          }}>
          <option value="">-- none --</option>
          ${selectEntities.map((e) => html`<option value=${e} ?selected=${e === this._config.system_mode?.entity}>${e}</option>`)}
        </select>
        <div class="hint">The entity's options should include: manual, auto, override (customise option names via YAML).</div>
      </div>

      <h4>Sections</h4>
      ${this._toggle('Show System Mode bar', 'show_system_mode')}
      ${this._toggle('Show Function Mode bar', 'show_function_mode')}
      ${this._toggle('Show Workspace Panel', 'show_workspace')}
      ${this._toggle('Show Comfort Presets', 'show_presets')}
      ${this._toggle('Animations', 'animations')}
      ${this._input('Workspace panel title', 'workspace_title')}

      <div class="hint">
        Workspace tiles and comfort presets are configured via YAML
        (<code>workspace:</code> and <code>presets:</code> lists). See the README for examples.
      </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'synergy-card-editor': SynergyCardEditor;
  }
}
