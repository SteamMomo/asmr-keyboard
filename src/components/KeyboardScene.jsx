import { useRef, useMemo, useCallback, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ALL_KEYS, CENTER_X, CENTER_Z, ROW_Z } from '../data/keyboardLayout.js';
import { createSpringState, stepSpring, PRESS_TRAVEL } from '../engine/springPhysics.js';
import { useKeyboard } from '../hooks/useKeyboard.js';
import { useAudioEngine } from '../hooks/useAudioEngine.js';
import SceneLighting from './SceneLighting.jsx';
import DeskMat from './DeskMat.jsx';
import KeyboardBody from './KeyboardBody.jsx';
import Key from './Key.jsx';
import Monitor from './Monitor.jsx';

const GLOW_POOL = 8;

const INTRO_DURATION = 2.4; // seconds
const easeInOutCubic = (t) => t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;

export default function KeyboardScene({ theme, settings, onKeyPress, textLines, loaded }) {
  const audioRef = useAudioEngine();
  const orbitRef = useRef();
  const introRef = useRef({ active: false, progress: 0 });

  useEffect(() => {
    if (loaded) {
      introRef.current.active = true;
      introRef.current.progress = 0;
      if (orbitRef.current) orbitRef.current.enabled = false;
    }
  }, [loaded]);

  // Spring state + world-position per key
  const keyStateMap   = useRef(new Map());
  const keyPositions  = useRef(new Map());

  useMemo(() => {
    keyStateMap.current.clear();
    keyPositions.current.clear();
    for (const key of ALL_KEYS) {
      keyStateMap.current.set(key.code, {
        spring:   createSpringState(),
        groupRef: { current: null },
      });
      keyPositions.current.set(key.code, {
        x: key.x + key.w / 2 - CENTER_X,
        z: ROW_Z[key.row] - CENTER_Z,
      });
    }
  }, []);

  // Glow pool — 8 point lights reused round-robin
  const glowRefs = useRef(Array.from({ length: GLOW_POOL }, () => ({ current: null })));
  const glowIntensities = useRef(new Float32Array(GLOW_POOL));
  const glowIndexRef = useRef(0);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.setProfile(settings.profile);
    audioRef.current.setVolume(settings.volume);
    audioRef.current.setEnabled(!settings.muted);
  }, [settings.profile, settings.volume, settings.muted]);

  const handleKeyDown = useCallback((code) => {
    const entry = keyStateMap.current.get(code);
    if (!entry) return;
    entry.spring.target = PRESS_TRAVEL;
    audioRef.current?.playKeyDown(code);
    onKeyPress?.(code);

    // Spawn a glow light at this key's world position
    const pos = keyPositions.current.get(code);
    if (pos) {
      const idx = glowIndexRef.current % GLOW_POOL;
      glowIndexRef.current++;
      glowIntensities.current[idx] = 3.5;
      const light = glowRefs.current[idx].current;
      if (light) {
        light.position.set(pos.x, 0.65, pos.z);
        light.intensity = 3.5;
      }
    }
  }, []);

  const handleKeyUp = useCallback((code) => {
    const entry = keyStateMap.current.get(code);
    if (!entry) return;
    entry.spring.target = 0;
    audioRef.current?.playKeyUp(code);
  }, []);

  useKeyboard({ onKeyDown: handleKeyDown, onKeyUp: handleKeyUp });

  useFrame(({ camera }, delta) => {
    // Intro cinematic: rotate 180° + pan down + zoom in
    const intro = introRef.current;
    if (intro.active) {
      intro.progress = Math.min(1, intro.progress + delta / INTRO_DURATION);
      const t = easeInOutCubic(intro.progress);

      const angle  = Math.PI * (1 - t);   // π  → 0    rotate behind→front
      const radius = 26 - 12 * t;          // 26 → 14   zoom in
      const height = 20 - 10 * t;          // 20 → 10   pan down

      camera.position.set(Math.sin(angle) * radius, height, Math.cos(angle) * radius);
      camera.lookAt(0, 0, 0.5);

      if (intro.progress >= 1) {
        intro.active = false;
        if (orbitRef.current) orbitRef.current.enabled = true;
      }
    }

    // Spring physics — skip keys already at rest (pos=0, vel=0, target=0)
    for (const [, entry] of keyStateMap.current) {
      const { spring, groupRef } = entry;
      if (spring.pos === 0 && spring.vel === 0 && spring.target === 0) continue;
      stepSpring(spring, delta);
      if (groupRef.current) groupRef.current.position.y = -spring.pos;
    }

    // Decay glow lights — skip pool slots already dark
    for (let i = 0; i < GLOW_POOL; i++) {
      const iv = glowIntensities.current[i];
      if (iv === 0) continue;
      if (iv > 0.02) {
        glowIntensities.current[i] = iv * 0.84;
        const light = glowRefs.current[i].current;
        if (light) light.intensity = glowIntensities.current[i];
      } else {
        glowIntensities.current[i] = 0;
        const light = glowRefs.current[i].current;
        if (light) light.intensity = 0;
      }
    }
  });

  const glowColor = theme.legendAccent || '#C8A96E';

  return (
    <>
      <SceneLighting theme={theme} />
      <DeskMat theme={theme} />

      {/* Keyboard group — tilted ~7° so monitor/back side is lifted */}
      <group rotation={[0.13, 0, 0]} position={[0, 0.12, 0.6]}>
        <KeyboardBody theme={theme} />

        {ALL_KEYS.map(key => {
          const entry = keyStateMap.current.get(key.code);
          return (
            <Key
              key={key.code}
              keyData={key}
              theme={theme}
              springRef={entry.groupRef}
              onPress={handleKeyDown}
              onRelease={handleKeyUp}
            />
          );
        })}

        {/* Glow lights live inside the tilted group so positions match keys */}
        {glowRefs.current.map((ref, i) => (
          <pointLight
            key={`glow-${i}`}
            ref={ref}
            intensity={0}
            distance={3.5}
            decay={2}
            color={glowColor}
            castShadow={false}
          />
        ))}
      </group>

      <Monitor textLines={textLines} theme={theme} />

      <OrbitControls
        ref={orbitRef}
        enablePan={false}
        enableZoom={true}
        minDistance={6}
        maxDistance={22}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={0.18}
        target={[0, 0, 0.5]}
        makeDefault
      />
    </>
  );
}
