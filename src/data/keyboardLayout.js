// TKL layout. x = left edge in key-units, w = width in key-units, row = 0-based row index.
// CENTER_X = 9.75, so worldX = x + w/2 - 9.75

export const ROWS = [
  // Row 0 — Function row
  [
    { code: 'Escape',      label: 'Esc',  x: 0,    w: 1,    row: 0 },
    { code: 'F1',          label: 'F1',   x: 2,    w: 1,    row: 0 },
    { code: 'F2',          label: 'F2',   x: 3,    w: 1,    row: 0 },
    { code: 'F3',          label: 'F3',   x: 4,    w: 1,    row: 0 },
    { code: 'F4',          label: 'F4',   x: 5,    w: 1,    row: 0 },
    { code: 'F5',          label: 'F5',   x: 6.5,  w: 1,    row: 0 },
    { code: 'F6',          label: 'F6',   x: 7.5,  w: 1,    row: 0 },
    { code: 'F7',          label: 'F7',   x: 8.5,  w: 1,    row: 0 },
    { code: 'F8',          label: 'F8',   x: 9.5,  w: 1,    row: 0 },
    { code: 'F9',          label: 'F9',   x: 11,   w: 1,    row: 0 },
    { code: 'F10',         label: 'F10',  x: 12,   w: 1,    row: 0 },
    { code: 'F11',         label: 'F11',  x: 13,   w: 1,    row: 0 },
    { code: 'F12',         label: 'F12',  x: 14,   w: 1,    row: 0 },
    { code: 'PrintScreen', label: 'PrtSc',x: 15.5, w: 1,    row: 0 },
    { code: 'ScrollLock',  label: 'ScrLk',x: 16.5, w: 1,    row: 0, sponsored: true },
    { code: 'Pause',       label: 'Pause',x: 17.5, w: 1,    row: 0 },
  ],
  // Row 1 — Number row
  [
    { code: 'Backquote',    label: '`',  x: 0,    w: 1,    row: 1 },
    { code: 'Digit1',       label: '1',  x: 1,    w: 1,    row: 1 },
    { code: 'Digit2',       label: '2',  x: 2,    w: 1,    row: 1 },
    { code: 'Digit3',       label: '3',  x: 3,    w: 1,    row: 1 },
    { code: 'Digit4',       label: '4',  x: 4,    w: 1,    row: 1 },
    { code: 'Digit5',       label: '5',  x: 5,    w: 1,    row: 1 },
    { code: 'Digit6',       label: '6',  x: 6,    w: 1,    row: 1 },
    { code: 'Digit7',       label: '7',  x: 7,    w: 1,    row: 1 },
    { code: 'Digit8',       label: '8',  x: 8,    w: 1,    row: 1 },
    { code: 'Digit9',       label: '9',  x: 9,    w: 1,    row: 1 },
    { code: 'Digit0',       label: '0',  x: 10,   w: 1,    row: 1 },
    { code: 'Minus',        label: '-',  x: 11,   w: 1,    row: 1 },
    { code: 'Equal',        label: '=',  x: 12,   w: 1,    row: 1 },
    { code: 'Backspace',    label: '⌫', x: 13,   w: 2,    row: 1 },
    { code: 'Insert',       label: 'Ins',x: 15.5, w: 1,    row: 1 },
    { code: 'Home',         label: 'Home',x: 16.5,w: 1,    row: 1 },
    { code: 'PageUp',       label: 'PgUp',x: 17.5,w: 1,    row: 1 },
  ],
  // Row 2 — QWERTY row
  [
    { code: 'Tab',          label: 'Tab',x: 0,    w: 1.5,  row: 2 },
    { code: 'KeyQ',         label: 'Q',  x: 1.5,  w: 1,    row: 2 },
    { code: 'KeyW',         label: 'W',  x: 2.5,  w: 1,    row: 2 },
    { code: 'KeyE',         label: 'E',  x: 3.5,  w: 1,    row: 2 },
    { code: 'KeyR',         label: 'R',  x: 4.5,  w: 1,    row: 2 },
    { code: 'KeyT',         label: 'T',  x: 5.5,  w: 1,    row: 2 },
    { code: 'KeyY',         label: 'Y',  x: 6.5,  w: 1,    row: 2 },
    { code: 'KeyU',         label: 'U',  x: 7.5,  w: 1,    row: 2 },
    { code: 'KeyI',         label: 'I',  x: 8.5,  w: 1,    row: 2 },
    { code: 'KeyO',         label: 'O',  x: 9.5,  w: 1,    row: 2 },
    { code: 'KeyP',         label: 'P',  x: 10.5, w: 1,    row: 2 },
    { code: 'BracketLeft',  label: '[',  x: 11.5, w: 1,    row: 2 },
    { code: 'BracketRight', label: ']',  x: 12.5, w: 1,    row: 2 },
    { code: 'Backslash',    label: '\\', x: 13.5, w: 1.5,  row: 2 },
    { code: 'Delete',       label: 'Del',x: 15.5, w: 1,    row: 2 },
    { code: 'End',          label: 'End',x: 16.5, w: 1,    row: 2 },
    { code: 'PageDown',     label: 'PgDn',x: 17.5,w: 1,    row: 2 },
  ],
  // Row 3 — Home row
  [
    { code: 'CapsLock',     label: 'Caps',x: 0,   w: 1.75, row: 3 },
    { code: 'KeyA',         label: 'A',  x: 1.75, w: 1,    row: 3 },
    { code: 'KeyS',         label: 'S',  x: 2.75, w: 1,    row: 3 },
    { code: 'KeyD',         label: 'D',  x: 3.75, w: 1,    row: 3 },
    { code: 'KeyF',         label: 'F',  x: 4.75, w: 1,    row: 3 },
    { code: 'KeyG',         label: 'G',  x: 5.75, w: 1,    row: 3 },
    { code: 'KeyH',         label: 'H',  x: 6.75, w: 1,    row: 3 },
    { code: 'KeyJ',         label: 'J',  x: 7.75, w: 1,    row: 3 },
    { code: 'KeyK',         label: 'K',  x: 8.75, w: 1,    row: 3 },
    { code: 'KeyL',         label: 'L',  x: 9.75, w: 1,    row: 3 },
    { code: 'Semicolon',    label: ';',  x: 10.75,w: 1,    row: 3 },
    { code: 'Quote',        label: "'",  x: 11.75,w: 1,    row: 3 },
    { code: 'Enter',        label: 'Enter',x: 12.75,w: 2.25,row: 3 },
  ],
  // Row 4 — Shift row
  [
    { code: 'ShiftLeft',    label: 'Shift',x: 0,  w: 2.25, row: 4 },
    { code: 'KeyZ',         label: 'Z',  x: 2.25, w: 1,    row: 4 },
    { code: 'KeyX',         label: 'X',  x: 3.25, w: 1,    row: 4 },
    { code: 'KeyC',         label: 'C',  x: 4.25, w: 1,    row: 4 },
    { code: 'KeyV',         label: 'V',  x: 5.25, w: 1,    row: 4 },
    { code: 'KeyB',         label: 'B',  x: 6.25, w: 1,    row: 4 },
    { code: 'KeyN',         label: 'N',  x: 7.25, w: 1,    row: 4 },
    { code: 'KeyM',         label: 'M',  x: 8.25, w: 1,    row: 4 },
    { code: 'Comma',        label: ',',  x: 9.25, w: 1,    row: 4 },
    { code: 'Period',       label: '.',  x: 10.25,w: 1,    row: 4 },
    { code: 'Slash',        label: '/',  x: 11.25,w: 1,    row: 4 },
    { code: 'ShiftRight',   label: 'Shift',x: 12.25,w: 2.75,row: 4 },
    { code: 'ArrowUp',      label: '^',  x: 16.5, w: 1,    row: 4 },
  ],
  // Row 5 — Spacebar row
  [
    { code: 'ControlLeft',  label: 'Ctrl',x: 0,   w: 1.25, row: 5 },
    { code: 'MetaLeft',     label: '⊞',  x: 1.25, w: 1.25, row: 5 },
    { code: 'AltLeft',      label: 'Alt', x: 2.5,  w: 1.25, row: 5 },
    { code: 'Space',        label: '',    x: 3.75, w: 6.25, row: 5 },
    { code: 'AltRight',     label: 'Alt', x: 10,   w: 1.25, row: 5 },
    { code: 'MetaRight',    label: '⊞',  x: 11.25,w: 1.25, row: 5 },
    { code: 'ContextMenu',  label: '☰',  x: 12.5, w: 1.25, row: 5 },
    { code: 'ControlRight', label: 'Ctrl',x: 13.75,w: 1.25, row: 5 },
    { code: 'ArrowLeft',    label: '<',  x: 15.5, w: 1,    row: 5 },
    { code: 'ArrowDown',    label: 'v',  x: 16.5, w: 1,    row: 5 },
    { code: 'ArrowRight',   label: '>',  x: 17.5, w: 1,    row: 5 },
  ],
];

// Flatten all keys into a single array
export const ALL_KEYS = ROWS.flat();

export const CENTER_X = 9.25;
export const CENTER_Z = 0.375;
export const ROW_Z = [-2.25, -1.25, 0, 1.0, 2.0, 3.0];
export const KEY_UNIT = 1.0;   // world units per key-unit
export const KEY_HEIGHT = 0.38;
export const KEY_GAP = 0.07;
