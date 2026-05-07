import { useState, useRef, useCallback, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import KeyboardScene from './components/KeyboardScene.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import PostEffects from './components/PostEffects.jsx';
import ShopPanel from './components/ShopPanel.jsx';
import { THEMES, DEFAULT_THEME } from './themes/keycapThemes.js';

const DEFAULT_SETTINGS = {
  profile: 'thocky',
  theme: DEFAULT_THEME,
  volume: 0.75,
  muted: false,
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [keyCount, setKeyCount]   = useState(0);
  const [loaded, setLoaded]       = useState(false);
  const [textLines, setTextLines] = useState(['']);
  const [shopOpen, setShopOpen]       = useState(false);
  const [shopProfile, setShopProfile] = useState('thocky');

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // Capture typed text (e.key gives the actual character)
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter') {
        setTextLines(prev => [...prev, '']);
      } else if (e.key === 'Backspace') {
        setTextLines(prev => {
          const lines = [...prev];
          const last = lines[lines.length - 1];
          if (last.length > 0) {
            lines[lines.length - 1] = last.slice(0, -1);
          } else if (lines.length > 1) {
            lines.pop();
          }
          return lines;
        });
      } else if (e.key === 'Escape') {
        setTextLines(['']);
      } else if (e.key.length === 1) {
        setTextLines(prev => {
          const lines = [...prev];
          lines[lines.length - 1] += e.key;
          return lines;
        });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleKeyPress = useCallback(() => setKeyCount(c => c + 1), []);

  const theme = THEMES[settings.theme] || THEMES[DEFAULT_THEME];

  return (
    <>
      {!loaded && (
        <div className="loading-screen">
          <div className="loading-title">ASMR Keys</div>
          <div className="loading-sub">Initialising workshop</div>
          <div className="loading-bar"><div className="loading-bar-fill" /></div>
        </div>
      )}

      {/* Brand mark */}
      <div className="brand">
        <span className="brand-name">ASMR Keys</span>
        <span className="brand-sub">Artisan Mechanical</span>
      </div>

      {/* Sponsor */}
      <a
        className="sponsor-badge"
        href="mailto:advertise@asmrkeys.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="sp-accent">◈ Sponsor</span> · Your brand here
      </a>

      {/* HUD */}
      <div className="hud-overlay">
        <div className="hud-stat">
          <div className="hud-stat-value">{keyCount.toLocaleString()}</div>
          <div className="hud-stat-label">Keystrokes</div>
        </div>
        <div className="hud-stat">
          <div className="hud-stat-value" style={{ fontSize: 14, letterSpacing: '0.08em', marginTop: 2 }}>
            {settings.profile}
          </div>
          <div className="hud-stat-label">Profile</div>
        </div>
      </div>

      <Canvas
        camera={{ position: [0, 10, 14], fov: 42 }}
        shadows
        dpr={[1, 1.2]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#090603']} />
        <fog attach="fog" args={['#090603', 24, 42]} />

        <Suspense fallback={null}>
          <KeyboardScene
            theme={theme}
            settings={settings}
            onKeyPress={handleKeyPress}
            textLines={textLines}
            loaded={loaded}
          />
          <PostEffects />
        </Suspense>
      </Canvas>

      <ControlPanel
        settings={settings}
        onSettings={setSettings}
        onShop={(profile) => { setShopProfile(profile); setShopOpen(true); }}
        shopOpen={shopOpen}
      />

      <ShopPanel
        visible={shopOpen}
        onClose={() => setShopOpen(false)}
        activeProfile={shopProfile}
      />
    </>
  );
}
