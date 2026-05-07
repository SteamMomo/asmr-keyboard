export const STIFFNESS = 400;
export const DAMPING = 28;
export const PRESS_TRAVEL = 0.14;
export const RELEASE_TARGET = 0;

export function createSpringState() {
  return { pos: 0, vel: 0, target: 0 };
}

// Integrate one spring step. dt in seconds. Returns updated state.
export function stepSpring(state, dt) {
  const clamped = Math.min(dt, 0.033); // cap at 33ms to avoid explosions on tab switch
  const force = -STIFFNESS * (state.pos - state.target) - DAMPING * state.vel;
  state.vel += force * clamped;
  state.pos += state.vel * clamped;
  // Snap to rest
  if (Math.abs(state.pos - state.target) < 0.0005 && Math.abs(state.vel) < 0.005) {
    state.pos = state.target;
    state.vel = 0;
  }
  return state;
}
