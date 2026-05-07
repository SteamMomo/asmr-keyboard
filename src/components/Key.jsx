import { memo, useRef } from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import { CENTER_X, CENTER_Z, ROW_Z, KEY_GAP, KEY_HEIGHT } from '../data/keyboardLayout.js';

const ROW_PROFILE = [
  { tilt: 0 },
  { tilt: 0 },
  { tilt: 0 },
  { tilt: 0 },
  { tilt: 0 },
  { tilt: 0 },
];

const Key = memo(function Key({ keyData, theme, springRef, onPress, onRelease }) {
  const wx = keyData.x + keyData.w / 2 - CENTER_X;
  const wz = ROW_Z[keyData.row] - CENTER_Z;
  const kw = keyData.w - KEY_GAP;
  const kd = 1 - KEY_GAP;

  const profile = ROW_PROFILE[keyData.row] ?? ROW_PROFILE[3];
  const isModifier  = keyData.w > 1.1;
  const isSponsored = keyData.sponsored === true;

  const capColor    = isSponsored ? theme.sponsorKey : isModifier ? theme.modifierKeycap : theme.keycap;
  const legendColor = isSponsored ? '#0a0a0f' : theme.legend;
  const capY        = KEY_HEIGHT / 2 + 0.01;

  const pointerPressed = useRef(false);
  const handleDown  = (e) => { e.stopPropagation(); pointerPressed.current = true; onPress?.(keyData.code); };
  const handleUp    = (e) => { e.stopPropagation(); if (pointerPressed.current) { pointerPressed.current = false; onRelease?.(keyData.code); } };
  const handleLeave = ()  => { if (pointerPressed.current) { pointerPressed.current = false; onRelease?.(keyData.code); } };

  return (
    <group
      ref={springRef}
      position={[wx, 0, wz]}
      onPointerDown={handleDown}
      onPointerUp={handleUp}
      onPointerLeave={handleLeave}
      onPointerEnter={() => { document.body.style.cursor = 'pointer'; }}
      onPointerOut={()   => { document.body.style.cursor = 'default'; }}
    >
      {/* Switch stem — only rendered for visible keys, no shadow needed */}
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[kw * 0.6, 0.22, kd * 0.6]} />
        <meshStandardMaterial color={theme.plate} roughness={0.5} metalness={0.1} />
      </mesh>

      <RoundedBox
        args={[kw, KEY_HEIGHT, kd]}
        radius={0.07}
        smoothness={2}
        position={[0, capY, 0]}
        rotation={[profile.tilt, 0, 0]}
        castShadow
      >
        <meshStandardMaterial
          color={capColor}
          roughness={isSponsored ? 0.15 : 0.42}
          metalness={isSponsored ? 0.4 : 0.05}
        />
      </RoundedBox>

      {/* Legend */}
      {keyData.label && (
        <Text
          position={[0, KEY_HEIGHT + 0.024, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={Math.min(0.22, kw * 0.28)}
          color={legendColor}
          anchorX="center"
          anchorY="middle"
          maxWidth={kw * 0.85}
          lineHeight={1}
          renderOrder={1}
          depthOffset={-1}
        >
          {isSponsored ? '★' : keyData.label}
        </Text>
      )}
    </group>
  );
});

export default Key;
