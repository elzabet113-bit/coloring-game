let ctx: AudioContext | null = null;

function getCtx() {
  if (!ctx) {
    const AudioContextClass = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) throw new Error('AudioContext unavailable');
    ctx = new AudioContextClass();
  }
  return ctx;
}

function beep(freq: number, duration: number, type: OscillatorType = 'sine', gain = 0.1) {
  try {
    const c = getCtx();
    if (c.state === 'suspended') void c.resume();
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + duration);
  } catch {
    // Sound is optional; coloring remains usable if audio is blocked.
  }
}

export const sfx = {
  tap: () => beep(600, 0.05, 'sine', 0.05),
  fill: () => beep(880, 0.08, 'triangle', 0.08),
  done: () => {
    beep(523, 0.1, 'sine', 0.1);
    window.setTimeout(() => beep(659, 0.1, 'sine', 0.1), 100);
    window.setTimeout(() => beep(784, 0.2, 'sine', 0.1), 200);
  }
};