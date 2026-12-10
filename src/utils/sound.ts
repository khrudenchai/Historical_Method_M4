// Web Audio API Synthesis Module + Thai Speech Narration Helper
// Zero external audio files required. Works smoothly across Chrome, Edge, Safari iOS, and Android.

let sharedAudioCtx: AudioContext | null = null;
let isMutedState = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

export async function resumeAudioContext(): Promise<AudioContext | null> {
  const ctx = getAudioContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Ignore autoplay restriction errors before user gesture
    }
  }
  return ctx;
}

export function setSoundMuted(muted: boolean): void {
  isMutedState = muted;
  if (muted) {
    stopSpeaking();
  }
}

export function getSoundMuted(): boolean {
  return isMutedState;
}

/**
 * เสียงวิงซ์ (Sparkle/Chime) โทนสูงใสๆ ไล่ระดับเสียงขึ้นแบบสดใสและฟังเพลิน
 * ความยาวประมาณ 0.45 - 0.55 วินาที
 */
export async function playCorrectSound(): Promise<void> {
  if (isMutedState) return;
  const ctx = await resumeAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Bright ascending major arpeggio sparkle: C6 -> E6 -> G6 -> C7
  const notes = [
    { freq: 1046.5, start: 0.0, duration: 0.22, gain: 0.11 },
    { freq: 1318.51, start: 0.08, duration: 0.24, gain: 0.12 },
    { freq: 1567.98, start: 0.16, duration: 0.26, gain: 0.12 },
    { freq: 2093.0, start: 0.24, duration: 0.31, gain: 0.13 },
  ];

  notes.forEach(({ freq, start, duration, gain }) => {
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + start);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now + start);

    gainNode.gain.setValueAtTime(0.0001, now + start);
    gainNode.gain.linearRampToValueAtTime(gain, now + start + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);

    harmonicGain.gain.setValueAtTime(0.0001, now + start);
    harmonicGain.gain.linearRampToValueAtTime(gain * 0.22, now + start + 0.012);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration * 0.7);

    osc.connect(gainNode);
    harmonic.connect(harmonicGain);
    gainNode.connect(ctx.destination);
    harmonicGain.connect(ctx.destination);

    osc.start(now + start);
    osc.stop(now + start + duration + 0.02);
    harmonic.start(now + start);
    harmonic.stop(now + start + duration + 0.02);
  });
}

/**
 * เสียงทุ้มสั้นๆ นุ่มๆ แบบซอฟต์ๆ ความยาวประมาณ 0.25 วินาที
 * ไม่แหลมบาดหูและไม่ฟังดูน่ากลัวหรือกดดันนักเรียน
 */
export async function playWrongSound(): Promise<void> {
  if (isMutedState) return;
  const ctx = await resumeAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.25;

  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gainNode = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(215, now);
  osc.frequency.exponentialRampToValueAtTime(155, now + duration);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(520, now);

  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.linearRampToValueAtTime(0.14, now + 0.025);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * เสียงคลิกเบาๆ นุ่มนวลสำหรับปุ่มโต้ตอบและ Flash Card
 */
export async function playClickSound(): Promise<void> {
  if (isMutedState) return;
  const ctx = await resumeAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(680, now);
  osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);

  gainNode.gain.setValueAtTime(0.05, now);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.055);
}

/**
 * เสียงเฉลิมฉลองเมื่อจบแบบทดสอบเก็บคะแนน
 */
export async function playCelebrationSound(): Promise<void> {
  if (isMutedState) return;
  const ctx = await resumeAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const chord = [
    { freq: 523.25, start: 0.0, dur: 0.35 },
    { freq: 659.25, start: 0.09, dur: 0.35 },
    { freq: 783.99, start: 0.18, dur: 0.4 },
    { freq: 1046.5, start: 0.27, dur: 0.55 },
  ];

  chord.forEach(({ freq, start, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + start);
    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.linearRampToValueAtTime(0.11, now + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.03);
  });
}

// Thai Speech Synthesis Helper
export function speakThai(
  text: string,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  if (isMutedState) {
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'th-TH';
  utterance.rate = 0.96;
  utterance.pitch = 1.02;

  const voices = window.speechSynthesis.getVoices();
  const thaiVoice = voices.find((v) => v.lang.toLowerCase().includes('th'));
  if (thaiVoice) {
    utterance.voice = thaiVoice;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  try {
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
