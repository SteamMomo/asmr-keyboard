import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function SceneLighting({ theme }) {
  const rimRef = useRef();

  useFrame(({ clock }) => {
    if (rimRef.current) {
      rimRef.current.intensity = 0.4 + Math.sin(clock.elapsedTime * 0.3) * 0.06;
    }
  });

  return (
    <>
      {/* Key fill — soft top-front */}
      <directionalLight position={[0, 12, 8]} intensity={1.4} castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={40}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={10}
        shadow-camera-bottom={-6}
      />
      {/* Warm side fill — left */}
      <directionalLight position={[-10, 5, 4]} intensity={0.5} color="#FFD090" />
      {/* Subtle right fill for key depth */}
      <directionalLight position={[10, 4, 2]} intensity={0.22} color="#FFE8C0" />
      {/* Cool back rim */}
      <directionalLight ref={rimRef} position={[4, 3, -10]} intensity={0.45} color="#90C8FF" />
      {/* Ambient base */}
      <ambientLight intensity={0.18} />
      {/* Ground fill — subtle bounce */}
      <hemisphereLight skyColor="#1A1A2E" groundColor="#0A0A0A" intensity={0.25} />
    </>
  );
}
