import { PROFILES } from '../engine/AudioEngine.js';
import { THEMES } from '../themes/keycapThemes.js';

const PROFILE_LABELS = { thocky: 'Thocky', clicky: 'Clicky', creamy: 'Creamy' };
const THEME_LABELS = { creamy: 'Ivory', dark: 'Void', pastel: 'Blush', carbon: 'Carbon' };

export default function ControlPanel({ settings, onSettings, onShop, shopOpen }) {
  const profileNames = Object.keys(PROFILES);
  const themeNames = Object.keys(THEMES);

  return (
    <div className={`control-panel${shopOpen ? ' hidden' : ''}`}>

      {/* Switch profile */}
      <div className="cp-section">
        <div className="cp-section-label">Switch</div>
        <div className="cp-pill-group">
          {profileNames.map(p => (
            <button
              key={p}
              className={`cp-pill${settings.profile === p ? ' active' : ''}`}
              onClick={() => { onSettings({ ...settings, profile: p }); onShop(p); }}
              title="Click to hear & shop this profile"
            >
              {PROFILE_LABELS[p] || p}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="cp-section">
        <div className="cp-section-label">Finish</div>
        <div className="cp-pill-group">
          {themeNames.map(t => (
            <button
              key={t}
              className={`cp-pill${settings.theme === t ? ' active' : ''}`}
              onClick={() => onSettings({ ...settings, theme: t })}
            >
              {THEME_LABELS[t] || t}
            </button>
          ))}
        </div>
      </div>

      {/* Volume */}
      <div className="cp-section">
        <div className="cp-section-label">Level</div>
        <div className="cp-volume-row">
          <button
            className="cp-mute-btn"
            onClick={() => onSettings({ ...settings, muted: !settings.muted })}
            title={settings.muted ? 'Unmute' : 'Mute'}
          >
            {settings.muted ? '✕' : '◉'}
          </button>
          <input
            type="range"
            className="cp-slider"
            min={0}
            max={1}
            step={0.01}
            value={settings.muted ? 0 : settings.volume}
            onChange={e => onSettings({ ...settings, volume: parseFloat(e.target.value), muted: false })}
          />
        </div>
      </div>

    </div>
  );
}
