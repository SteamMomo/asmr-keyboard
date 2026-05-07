import { useRef, useEffect, useMemo, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const SCREEN_W = 9.0;
const SCREEN_H = 4.0;
const CANVAS_W = 1800;
const CANVAS_H = 800;
const PADDING = 44;
const LINE_H = 72;
const FONT_SIZE = 42;

// Pre-render the static background (scanlines, vignette, glow) once — never redrawn
function buildBackground() {
  const bg = document.createElement('canvas');
  bg.width = CANVAS_W;
  bg.height = CANVAS_H;
  const ctx = bg.getContext('2d');

  ctx.fillStyle = '#0C0804';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  const bloom = ctx.createRadialGradient(CANVAS_W/2, CANVAS_H/2, 0, CANVAS_W/2, CANVAS_H/2, CANVAS_H * 0.85);
  bloom.addColorStop(0, 'rgba(60,35,5,0.55)');
  bloom.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let y = 0; y < CANVAS_H; y += 3) ctx.fillRect(0, y, CANVAS_W, 1);

  const vg = ctx.createRadialGradient(CANVAS_W/2, CANVAS_H/2, CANVAS_H*0.3, CANVAS_W/2, CANVAS_H/2, CANVAS_H*0.95);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.7)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Header label
  ctx.font = '500 11px "DM Mono", "Courier New", monospace';
  ctx.fillStyle = 'rgba(196,154,60,0.35)';
  ctx.fillText('▸ OUTPUT', PADDING, 26);
  ctx.fillStyle = 'rgba(196,154,60,0.18)';
  ctx.fillRect(PADDING, 36, CANVAS_W - PADDING * 2, 1);

  return bg;
}

export default function Monitor({ textLines, theme }) {
  const linesRef      = useRef(textLines);
  const themeRef      = useRef(theme);
  const lastBlinkRef  = useRef(true);
  linesRef.current    = textLines;
  themeRef.current    = theme;

  const { canvas, texture, bgCanvas } = useMemo(() => {
    const c  = document.createElement('canvas');
    c.width  = CANVAS_W;
    c.height = CANVAS_H;
    const t  = new THREE.CanvasTexture(c);
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    return { canvas: c, texture: t, bgCanvas: buildBackground() };
  }, []);

  const draw = useCallback((blinkOn) => {
    const ctx   = canvas.getContext('2d');
    const lines = linesRef.current;

    // Single GPU blit of pre-rendered background instead of hundreds of canvas ops
    ctx.drawImage(bgCanvas, 0, 0);

    ctx.font      = `${FONT_SIZE}px "DM Mono", "Courier New", monospace`;
    ctx.fillStyle = '#F0D070';

    const maxWidth   = CANVAS_W - PADDING * 2;
    const visualLines = [];
    for (const line of lines) {
      if (line === '') { visualLines.push(''); continue; }
      let current = '';
      for (const ch of line) {
        if (ctx.measureText(current + ch).width > maxWidth) {
          visualLines.push(current);
          current = ch;
        } else {
          current += ch;
        }
      }
      visualLines.push(current);
    }

    const maxVisible = Math.floor((CANVAS_H - 48 - PADDING) / LINE_H);
    const visible    = visualLines.slice(-maxVisible);

    visible.forEach((line, i) => {
      ctx.fillText(line, PADDING, 48 + PADDING + (i + 1) * LINE_H);
    });

    if (blinkOn) {
      const last = visible[visible.length - 1] ?? '';
      const tw   = ctx.measureText(last).width;
      ctx.fillRect(PADDING + tw + 3, 48 + PADDING + visible.length * LINE_H - FONT_SIZE + 5, 4, FONT_SIZE + 6);
    }

    texture.needsUpdate = true;
  }, [canvas, texture, bgCanvas]);

  useEffect(() => { draw(true); }, []);
  useEffect(() => { draw(lastBlinkRef.current); }, [textLines, theme]);

  useFrame(({ clock }) => {
    const blinkOn = Math.floor(clock.elapsedTime / 0.53) % 2 === 0;
    if (blinkOn !== lastBlinkRef.current) {
      lastBlinkRef.current = blinkOn;
      draw(blinkOn);
    }
  });

  const caseColor = theme?.case || '#111';
  const rimColor  = theme?.rim  || '#333';
  const accent    = theme?.legendAccent || '#C8A96E';

  return (
    <group position={[0, 4.2, -7.0]}>
      <RoundedBox args={[SCREEN_W + 0.52, SCREEN_H + 0.48, 0.2]} radius={0.13} smoothness={3} castShadow>
        <meshStandardMaterial color={caseColor} roughness={0.42} metalness={0.38} />
      </RoundedBox>

      <mesh position={[0, 0, 0.1]}>
        <planeGeometry args={[SCREEN_W + 0.1, SCREEN_H + 0.08]} />
        <meshBasicMaterial color={rimColor} transparent opacity={0.25} />
      </mesh>

      <mesh position={[0, 0, 0.115]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0, 0.108]}>
        <planeGeometry args={[SCREEN_W + 0.08, SCREEN_H + 0.08]} />
        <meshBasicMaterial color={accent} transparent opacity={0.04} depthWrite={false} />
      </mesh>

      <mesh position={[0, -(SCREEN_H / 2 + 0.62), -0.06]}>
        <boxGeometry args={[0.24, 1.24, 0.16]} />
        <meshStandardMaterial color={caseColor} roughness={0.42} metalness={0.45} />
      </mesh>

      <mesh position={[0, -(SCREEN_H / 2 + 1.28), -0.22]}>
        <boxGeometry args={[2.4, 0.1, 0.72]} />
        <meshStandardMaterial color={caseColor} roughness={0.38} metalness={0.52} />
      </mesh>
    </group>
  );
}
