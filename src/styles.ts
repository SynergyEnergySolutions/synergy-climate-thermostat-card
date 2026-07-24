/**
 * Synergy Climate Thermostat Card - Styles
 * All colours are theme-aware CSS variables with dark defaults from the
 * approved Synergy Climate design mock-ups.
 */
import { css } from 'lit';

export const cardStyles = css`
  :host {
    --syn-bg: var(--synergy-bg, #0d1117);
    --syn-panel: var(--synergy-panel, rgba(255, 255, 255, 0.04));
    --syn-panel-border: var(--synergy-panel-border, rgba(255, 255, 255, 0.08));
    --syn-text: var(--synergy-text, #e8edf3);
    --syn-text-dim: var(--synergy-text-dim, #8ea0b5);
    --syn-primary: var(--synergy-primary, #ff8c3b);
    --syn-accent: var(--synergy-accent, #3fa9f5);
    --syn-active: var(--synergy-active-button, rgba(255, 140, 59, 0.16));
    --syn-inactive: var(--synergy-inactive-button, rgba(255, 255, 255, 0.05));
    --syn-warning: var(--synergy-warning, #ffb74d);
    --syn-error: var(--synergy-error, #ff5252);
    --syn-heat: var(--synergy-heat, #ff5722);
    --syn-cool: var(--synergy-cool, #2196f3);
    --syn-radius: var(--synergy-radius, 14px);
    display: block;
  }

  ha-card {
    background: var(--syn-bg);
    color: var(--syn-text);
    border-radius: var(--syn-radius);
    overflow: hidden;
    padding: 16px 16px 20px;
    font-family: var(--paper-font-body1_-_font-family, 'Roboto', sans-serif);
    -webkit-tap-highlight-color: transparent;
  }

  /* ---------- Header ---------- */
  .header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
    min-height: 32px;
  }
  .header .zone-icon { --mdc-icon-size: 24px; color: var(--syn-primary); flex: none; }
  .header .titles { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .header .zone-name {
    font-size: 20px; font-weight: 600; letter-spacing: 0.2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .header .subtitle { font-size: 12.5px; color: var(--syn-text-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .header .badge {
    font-size: 11px; font-weight: 600; letter-spacing: 0.6px; text-transform: uppercase;
    padding: 3px 10px; border-radius: 20px;
    background: var(--syn-active); color: var(--syn-primary);
    border: 1px solid var(--syn-panel-border); flex: none;
  }

  /* ---------- Dial ---------- */
  .dial-wrap { display: flex; justify-content: center; padding: 8px 0 4px; }
  .dial { position: relative; width: min(320px, 82vw); aspect-ratio: 1; }
  .dial svg { width: 100%; height: 100%; display: block; touch-action: none; }
  .dial .handle { cursor: grab; }
  .dial .handle:active { cursor: grabbing; }
  .dial-center {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    align-items: center; justify-content: center; pointer-events: none; text-align: center;
  }
  .dial-center .activity {
    display: flex; flex-direction: column; align-items: center; gap: 0;
    font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
    color: var(--syn-text-dim); margin-bottom: 2px;
  }
  .dial-center .activity ha-icon { --mdc-icon-size: 22px; }
  .dial-center .activity.heating { color: var(--syn-heat); }
  .dial-center .activity.cooling { color: var(--syn-cool); }
  .dial-center .activity.heating ha-icon { animation: syn-pulse 1.6s ease-in-out infinite; }
  .dial-center .activity.cooling ha-icon { animation: syn-pulse 1.6s ease-in-out infinite; }
  :host([data-animations='off']) .dial-center .activity ha-icon { animation: none; }
  @keyframes syn-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
  .dial-center .current {
    font-size: 56px; font-weight: 700; line-height: 1; letter-spacing: -1px;
    display: flex; align-items: flex-start; justify-content: center;
  }
  .dial-center .current .deg { font-size: 22px; font-weight: 400; margin-top: 6px; color: var(--syn-text-dim); }
  .dial-center .current-label { font-size: 12px; color: var(--syn-text-dim); margin-top: 2px; }
  .dial-center .target-label { font-size: 12px; color: var(--syn-text-dim); margin-top: 10px; }
  .dial-center .target { font-size: 26px; font-weight: 700; color: var(--syn-primary); line-height: 1.1; }
  .dial-center .demand-label { font-size: 12px; color: var(--syn-text-dim); margin-top: 10px; }
  .dial-center .demand { font-size: 18px; font-weight: 700; color: var(--syn-primary); }
  .dial-center .unavailable { font-size: 18px; font-weight: 600; color: var(--syn-error); }

  .stepper {
    position: absolute; top: 50%; transform: translateY(-50%);
    width: 44px; height: 44px; border-radius: 50%;
    background: var(--syn-panel); border: 1px solid var(--syn-panel-border);
    color: var(--syn-text); display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: background 0.15s ease, transform 0.1s ease;
    z-index: 2;
  }
  .stepper:hover { background: rgba(255, 255, 255, 0.1); }
  .stepper:active { transform: translateY(-50%) scale(0.92); }
  .stepper.minus { left: 6%; }
  .stepper.plus { right: 6%; }
  .stepper:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }
  .stepper ha-icon { --mdc-icon-size: 22px; }

  /* ---------- Mode bars ---------- */
  .mode-bar {
    display: flex; align-items: center; gap: 8px;
    background: var(--syn-panel); border: 1px solid var(--syn-panel-border);
    border-radius: 12px; padding: 8px 10px; margin-top: 12px;
  }
  .mode-bar .bar-label {
    display: flex; align-items: center; gap: 8px; flex: none;
    font-size: 12px; font-weight: 600; letter-spacing: 1px; color: var(--syn-text);
    min-width: 118px;
  }
  .mode-bar .bar-label ha-icon { --mdc-icon-size: 22px; }
  .mode-bar .segments { display: flex; gap: 6px; flex: 1; }
  .seg {
    flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
    padding: 9px 4px; border-radius: 9px; border: 1px solid transparent;
    background: var(--syn-inactive); color: var(--syn-text-dim);
    font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.08s ease;
  }
  .seg:active { transform: scale(0.96); }
  .seg ha-icon { --mdc-icon-size: 18px; }
  .seg:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }
  .seg.active { background: var(--syn-active); color: var(--seg-color, var(--syn-primary)); border-color: var(--seg-color, var(--syn-primary)); }
  .seg.active ha-icon { color: var(--seg-color, var(--syn-primary)); }
  .seg.disabled { opacity: 0.35; pointer-events: none; }

  /* ---------- Workspace panel ---------- */
  .workspace {
    margin-top: 14px; background: var(--syn-panel);
    border: 1px solid var(--syn-panel-border); border-radius: 12px; padding: 12px;
  }
  .workspace .ws-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
  .workspace .ws-head ha-icon { --mdc-icon-size: 20px; color: var(--syn-accent); }
  .workspace .ws-title { font-size: 12px; font-weight: 700; letter-spacing: 1px; flex: 1; }
  .ws-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  @media (max-width: 420px) { .ws-grid { grid-template-columns: repeat(2, 1fr); } }
  .tile {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 4px; padding: 12px 6px; border-radius: 10px; text-align: center;
    background: rgba(255, 255, 255, 0.03); border: 1px solid var(--syn-panel-border);
    min-height: 78px; transition: background 0.15s ease, transform 0.08s ease;
  }
  .tile ha-icon { --mdc-icon-size: 26px; color: var(--tile-color, var(--syn-text-dim)); }
  .tile .t-label { font-size: 11px; color: var(--syn-text-dim); line-height: 1.2; }
  .tile .t-value { font-size: 15px; font-weight: 600; color: var(--tile-color, var(--syn-text)); line-height: 1.2; word-break: break-word; }
  .tile.action, .tile.navigation { cursor: pointer; }
  .tile.action:active, .tile.navigation:active { transform: scale(0.95); }
  .tile.action:focus-visible, .tile.navigation:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }
  .tile.executing { opacity: 0.6; }
  .tile.executing ha-icon { animation: syn-spin 1s linear infinite; }
  @keyframes syn-spin { to { transform: rotate(360deg); } }

  /* ---------- Presets ---------- */
  .presets { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-top: 14px; }
  .preset {
    display: flex; flex-direction: column; align-items: center; gap: 5px;
    padding: 10px 4px; border-radius: 10px; cursor: pointer;
    background: var(--syn-inactive); border: 1px solid transparent;
    color: var(--syn-text-dim); font-size: 12px; font-weight: 600;
    transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.08s ease;
  }
  .preset:active { transform: scale(0.95); }
  .preset ha-icon { --mdc-icon-size: 24px; color: var(--preset-color, var(--syn-text-dim)); }
  .preset.active { background: var(--syn-active); color: var(--syn-text); border-color: var(--preset-color, var(--syn-primary)); }
  .preset:focus-visible { outline: 2px solid var(--syn-accent); outline-offset: 2px; }

  /* ---------- Light theme adaptation ---------- */
  :host-context(body:not(.dark)) ha-card,
  ha-card.light {
    --syn-bg: var(--synergy-bg, #f5f7fa);
    --syn-panel: var(--synergy-panel, rgba(0, 0, 0, 0.03));
    --syn-panel-border: var(--synergy-panel-border, rgba(0, 0, 0, 0.1));
    --syn-text: var(--synergy-text, #1c2733);
    --syn-text-dim: var(--synergy-text-dim, #5d6d7e);
    --syn-inactive: var(--synergy-inactive-button, rgba(0, 0, 0, 0.05));
  }

  @media (max-width: 360px) {
    .dial-center .current { font-size: 44px; }
    .mode-bar .bar-label { min-width: 0; }
    .mode-bar .bar-label span { display: none; }
  }
`;
