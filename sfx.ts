import { loadState, saveState } from './storage';

type SoundName = 'tap' | 'fill' | 'done';

const SOUND_FILES: Record<SoundName, string> = {
  tap: '/sounds/tap.wav',
  fill: '/sounds/fill.wav',
  done: '/sounds/done.wav',
};

const players: Partial<Record<SoundName, HTMLAudioElement>> = {};

export function getSoundEnabled(): boolean {
  return loadState().soundEnabled !== false;
}

export function setSoundEnabled(enabled: boolean) {
  saveState({ ...loadState(), soundEnabled: enabled });
}

function getPlayer(name: SoundName): HTMLAudioElement {
  const existing = players[name];
  if (existing) return existing;
  const player = new Audio(SOUND_FILES[name]);
  player.preload = 'auto';
  players[name] = player;
  return player;
}

function play(name: SoundName) {
  if (!getSoundEnabled()) return;
  try {
    const player = getPlayer(name);
    player.currentTime = 0;
    void player.play().catch(() => undefined);
  } catch {
    // Sound is optional; coloring remains usable if audio is blocked.
  }
}

export const sfx = {
  tap: () => play('tap'),
  fill: () => play('fill'),
  done: () => play('done'),
};
