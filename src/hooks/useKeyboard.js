import { useEffect, useRef } from 'react';

// Returns a ref to a Set of currently-pressed key codes.
// Calls onKeyDown(code) / onKeyUp(code) callbacks.
export function useKeyboard({ onKeyDown, onKeyUp }) {
  const pressed = useRef(new Set());
  const cbDown = useRef(onKeyDown);
  const cbUp = useRef(onKeyUp);
  cbDown.current = onKeyDown;
  cbUp.current = onKeyUp;

  useEffect(() => {
    const handleDown = (e) => {
      if (pressed.current.has(e.code)) return; // ignore key repeat
      pressed.current.add(e.code);
      cbDown.current?.(e.code);
    };
    const handleUp = (e) => {
      pressed.current.delete(e.code);
      cbUp.current?.(e.code);
    };
    window.addEventListener('keydown', handleDown);
    window.addEventListener('keyup', handleUp);
    return () => {
      window.removeEventListener('keydown', handleDown);
      window.removeEventListener('keyup', handleUp);
    };
  }, []);

  return pressed;
}
