import { useEffect, useRef } from 'react';
import { AudioEngine } from '../engine/AudioEngine.js';

export function useAudioEngine() {
  const engineRef = useRef(null);

  useEffect(() => {
    engineRef.current = new AudioEngine();
    return () => engineRef.current?.destroy();
  }, []);

  return engineRef;
}
