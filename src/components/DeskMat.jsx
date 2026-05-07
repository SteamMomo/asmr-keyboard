import * as THREE from 'three';

export default function DeskMat({ theme }) {
  const matColor = theme.deskMat;
  const accentColor = theme.deskMatAccent;

  return (
    <group>
      {/* Main mat surface */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 1]}>
        <planeGeometry args={[22, 14]} />
        <meshStandardMaterial color={matColor} roughness={0.95} metalness={0} />
      </mesh>

      {/* Thin mat rim glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.323, 1]}>
        <planeGeometry args={[22.1, 14.1]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.04} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
