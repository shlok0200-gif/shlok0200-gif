let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || typeof AudioContext === 'undefined') return null;
  audioContext ??= new AudioContext();
  if (audioContext.state === 'suspended') void audioContext.resume();
  return audioContext;
}

function tone(
  context: AudioContext,
  frequency: number,
  duration: number,
  start: number,
  type: OscillatorType,
  volume: number,
  endFrequency?: number,
) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function playPop() {
  const context = getAudioContext();
  if (!context) return;
  const start = context.currentTime;
  tone(context, 520, 0.12, start, 'sine', 0.16, 150);
  tone(context, 190, 0.08, start + 0.015, 'triangle', 0.1, 90);
}

export function playMeow() {
  const context = getAudioContext();
  if (!context) return;
  const start = context.currentTime;
  tone(context, 390, 0.16, start, 'triangle', 0.13, 690);
  tone(context, 690, 0.16, start + 0.14, 'triangle', 0.12, 470);
  tone(context, 470, 0.14, start + 0.28, 'sine', 0.08, 330);
}

export function playBark() {
  const context = getAudioContext();
  if (!context) return;
  const start = context.currentTime;
  tone(context, 180, 0.1, start, 'square', 0.13, 115);
  tone(context, 230, 0.09, start + 0.12, 'square', 0.11, 145);
  tone(context, 150, 0.12, start + 0.23, 'triangle', 0.09, 90);
}
