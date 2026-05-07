import { RoundedBox } from '@react-three/drei';

export default function KeyboardBody({ theme }) {
  const caseW = 19.8;
  const caseD = 7.2;
  const caseH = 1.1;

  // Case rim sits at y=0.20 in keyboard-group space — halfway up the keycap (0.01→0.39)
  // so only the top half of each key is visible above the case walls.
  const groupY = 0.20 - caseH / 2;   // -0.35
  const plateY = caseH / 2 - 0.18;   // 0.37 → plate at y≈0.02 in keyboard-group space
  const rimY   = caseH / 2;           // 0.55 → flush with case top

  const footY = -(caseH / 2) - 0.04;

  return (
    <group position={[0, groupY, 0.375]}>
      {/* Case body */}
      <RoundedBox args={[caseW, caseH, caseD]} radius={0.18} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color={theme.case} roughness={0.55} metalness={0.15} />
      </RoundedBox>

      {/* Plate — at the top of the case interior */}
      <RoundedBox args={[caseW - 0.3, 0.1, caseD - 0.3]} radius={0.08} smoothness={3} receiveShadow position={[0, plateY, 0]}>
        <meshStandardMaterial color={theme.plate} roughness={0.4} metalness={0.25} />
      </RoundedBox>

      {/* Top rim highlight */}
      <mesh position={[0, rimY, 0]}>
        <boxGeometry args={[caseW - 0.1, 0.015, caseD - 0.1]} />
        <meshStandardMaterial color={theme.rim} roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Rubber feet — four corners */}
      {[[-9.2, -3.0], [9.2, -3.0], [-9.2, 3.0], [9.2, 3.0]].map(([fx, fz], i) => (
        <mesh key={`foot-${i}`} position={[fx, footY, fz]}>
          <cylinderGeometry args={[0.22, 0.24, 0.08, 10]} />
          <meshStandardMaterial color="#0D0D0D" roughness={0.98} metalness={0} />
        </mesh>
      ))}

      {/* USB-C port recess — back edge center */}
      <mesh position={[0, rimY - 0.1, -(caseD / 2) + 0.01]}>
        <boxGeometry args={[0.38, 0.16, 0.06]} />
        <meshStandardMaterial color="#060606" roughness={0.7} metalness={0.4} />
      </mesh>
    </group>
  );
}
