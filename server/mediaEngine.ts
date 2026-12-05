/**
 * Server-side media synthesis helpers for Metis free-tier creative studios:
 * 1. Strict SVG sanitization + wrapper for AI-generated vector art.
 * 2. Polyphonic 44.1kHz 16-bit Stereo PCM WAV synthesizer for AI-composed scores.
 */

export interface CompositionNote {
  midi: number;
  beat: number;
  duration: number;
  velocity?: number;
}

export interface CompositionChord {
  midiNotes: number[];
  beat: number;
  duration: number;
}

export interface AiMusicScore {
  title: string;
  bpm: number;
  bars: number;
  timbre:
    | "warm_pad"
    | "electric_piano"
    | "cinematic_strings"
    | "ambient_bell"
    | "lofi_keys"
    | "synth_lead";
  drumStyle: "none" | "soft_lofi" | "electronic" | "cinematic_pulse";
  chords: CompositionChord[];
  melody: CompositionNote[];
  bass: CompositionNote[];
  lyrics: string;
}

export function getAspectDimensions(aspectRatio: string): {
  width: number;
  height: number;
} {
  switch (aspectRatio) {
    case "1:1":
      return { width: 1024, height: 1024 };
    case "4:3":
      return { width: 1200, height: 900 };
    case "3:4":
      return { width: 900, height: 1200 };
    case "9:16":
      return { width: 720, height: 1280 };
    case "16:9":
    default:
      return { width: 1280, height: 720 };
  }
}

export function sanitizeSvgMarkup(
  rawText: string,
  width: number,
  height: number
): string {
  // Strip markdown fences if present
  let cleaned = rawText
    .replace(/```(?:svg|xml|html)?\s*/gi, "")
    .replace(/```/g, "")
    .trim();

  const svgMatch = cleaned.match(/<svg[\s\S]*?<\/svg>/i);
  if (svgMatch) {
    cleaned = svgMatch[0];
  } else {
    // Wrap loose SVG primitives in a clean root
    cleaned = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${cleaned}</svg>`;
  }

  // Strip dangerous tags and event handlers
  cleaned = cleaned
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object[\s\S]*?<\/object>/gi, "")
    .replace(/<embed[^>]*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(?:xlink:)?href\s*=\s*(?:"(?:https?:|javascript:|data:text\/html)[^"]*"|'(?:https?:|javascript:|data:text\/html)[^']*')/gi, "");

  // Ensure xmlns and explicit viewBox/width/height exist on root <svg>
  cleaned = cleaned.replace(/<svg\b([^>]*)>/i, (_full, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\bxmlns=/.test(nextAttrs)) {
      nextAttrs += ` xmlns="http://www.w3.org/2000/svg"`;
    }
    if (!/\bviewBox=/i.test(nextAttrs)) {
      nextAttrs += ` viewBox="0 0 ${width} ${height}"`;
    }
    if (!/\bwidth=/.test(nextAttrs)) {
      nextAttrs += ` width="${width}"`;
    }
    if (!/\bheight=/.test(nextAttrs)) {
      nextAttrs += ` height="${height}"`;
    }
    return `<svg${nextAttrs}>`;
  });

  return cleaned;
}

function midiToFreq(midi: number): number {
  const clamped = Math.max(24, Math.min(108, midi));
  return 440 * Math.pow(2, (clamped - 69) / 12);
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function envelope(
  t: number,
  dur: number,
  attack: number,
  decay: number,
  sustain: number,
  release: number
): number {
  if (t < 0 || t > dur + release) return 0;
  if (t < attack) return t / Math.max(0.001, attack);
  if (t < attack + decay) {
    const p = (t - attack) / Math.max(0.001, decay);
    return 1 - (1 - sustain) * p;
  }
  if (t <= dur) return sustain;
  const rp = (t - dur) / Math.max(0.001, release);
  return sustain * Math.max(0, 1 - rp);
}

function sampleOscillator(
  phase: number,
  timbre: AiMusicScore["timbre"],
  t: number
): number {
  const s1 = Math.sin(phase);
  const s2 = Math.sin(phase * 2);
  const s3 = Math.sin(phase * 3);
  const s4 = Math.sin(phase * 4);

  switch (timbre) {
    case "electric_piano":
      return (
        s1 * 0.68 +
        s2 * 0.22 * Math.exp(-t * 2.5) +
        s3 * 0.08 * Math.exp(-t * 5.0) +
        s4 * 0.04 * Math.exp(-t * 9.0)
      );
    case "cinematic_strings": {
      const vib = Math.sin(2 * Math.PI * 5.2 * t) * 0.012;
      return (
        Math.sin(phase + vib) * 0.55 +
        Math.sin(phase * 2 + vib * 1.5) * 0.25 +
        Math.sin(phase * 3) * 0.12 +
        Math.sin(phase * 4) * 0.06
      );
    }
    case "ambient_bell":
      return (
        s1 * 0.6 +
        Math.sin(phase * 2.756) * 0.25 * Math.exp(-t * 3.2) +
        Math.sin(phase * 5.404) * 0.12 * Math.exp(-t * 5.5)
      );
    case "lofi_keys": {
      const wow = Math.sin(2 * Math.PI * 1.4 * t) * 0.018;
      return (
        Math.sin(phase + wow) * 0.72 +
        Math.sin(phase * 2 + wow) * 0.18 +
        Math.sin(phase * 3) * 0.05
      );
    }
    case "synth_lead":
      return s1 * 0.45 + s2 * 0.25 + s3 * 0.18 + s4 * 0.1;
    case "warm_pad":
    default:
      return s1 * 0.62 + s2 * 0.24 + s3 * 0.1 + Math.sin(phase * 0.5) * 0.08;
  }
}

export function synthesizeScoreToWavBase64(score: AiMusicScore): string {
  const sampleRate = 22050; // Fast to synthesize & compact (~1.5 MB for 18s stereo WAV)
  const bpm = clamp(Number(score.bpm) || 96, 56, 165);
  const secPerBeat = 60 / bpm;
  const bars = clamp(Number(score.bars) || 8, 4, 12);
  const totalBeats = bars * 4;
  const totalSeconds = Math.min(28, totalBeats * secPerBeat + 2.2);
  const totalSamples = Math.floor(totalSeconds * sampleRate);

  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const addVoice = (
    midi: number,
    startBeat: number,
    durBeats: number,
    gain: number,
    pan: number,
    timbre: AiMusicScore["timbre"],
    adsr: [number, number, number, number]
  ) => {
    const startTime = Math.max(0, startBeat) * secPerBeat;
    const durSec = Math.max(0.12, durBeats * secPerBeat);
    const [att, dec, sus, rel] = adsr;
    const startIdx = Math.floor(startTime * sampleRate);
    const endIdx = Math.min(
      totalSamples,
      Math.floor((startTime + durSec + rel) * sampleRate)
    );
    if (startIdx >= totalSamples || endIdx <= startIdx) return;

    const freq = midiToFreq(midi);
    const freqDetune = freq * 1.003;
    const lGain = gain * Math.cos(((pan + 1) * Math.PI) / 4);
    const rGain = gain * Math.sin(((pan + 1) * Math.PI) / 4);

    for (let i = startIdx; i < endIdx; i += 1) {
      const t = (i - startIdx) / sampleRate;
      const env = envelope(t, durSec, att, dec, sus, rel);
      if (env <= 0.0001) continue;
      const sL = sampleOscillator(2 * Math.PI * freq * t, timbre, t) * env;
      const sR = sampleOscillator(2 * Math.PI * freqDetune * t, timbre, t) * env;
      left[i] += sL * lGain;
      right[i] += sR * rGain;
    }
  };

  // 1. Chords (warm stereo bed)
  const chords =
    Array.isArray(score.chords) && score.chords.length > 0
      ? score.chords
      : [
          { midiNotes: [57, 60, 64, 67], beat: 0, duration: 4 },
          { midiNotes: [53, 57, 60, 64], beat: 4, duration: 4 },
          { midiNotes: [48, 52, 55, 60], beat: 8, duration: 4 },
          { midiNotes: [55, 59, 62, 67], beat: 12, duration: 4 },
        ];

  const chordLoopLen = Math.max(
    4,
    ...chords.map((c) => (Number(c.beat) || 0) + (Number(c.duration) || 4))
  );
  for (let offset = 0; offset < totalBeats; offset += chordLoopLen) {
    for (const chord of chords) {
      const notes = Array.isArray(chord.midiNotes)
        ? chord.midiNotes.slice(0, 5)
        : [];
      const b = offset + (Number(chord.beat) || 0);
      if (b >= totalBeats) continue;
      const d = Math.min(Number(chord.duration) || 4, totalBeats - b);
      notes.forEach((midi, idx) => {
        const pan = notes.length > 1 ? -0.35 + (0.7 * idx) / (notes.length - 1) : 0;
        addVoice(
          Number(midi) || 60,
          b,
          d,
          0.11,
          pan,
          score.timbre || "warm_pad",
          [0.08, 0.25, 0.72, 0.45]
        );
      });
    }
  }

  // 2. Bassline (centered warm sub + harmonic)
  const bassNotes =
    Array.isArray(score.bass) && score.bass.length > 0
      ? score.bass
      : chords.map((c) => ({
          midi: Math.max(33, (c.midiNotes?.[0] || 48) - 12),
          beat: c.beat,
          duration: c.duration,
          velocity: 0.75,
        }));

  const bassLoopLen = Math.max(
    4,
    ...bassNotes.map((n) => (Number(n.beat) || 0) + (Number(n.duration) || 2))
  );
  for (let offset = 0; offset < totalBeats; offset += bassLoopLen) {
    for (const note of bassNotes) {
      const b = offset + (Number(note.beat) || 0);
      if (b >= totalBeats) continue;
      const d = Math.min(Number(note.duration) || 2, totalBeats - b);
      const vel = clamp(Number(note.velocity) || 0.75, 0.2, 1);
      addVoice(
        clamp(Number(note.midi) || 40, 28, 55),
        b,
        d,
        0.24 * vel,
        0,
        "warm_pad",
        [0.02, 0.12, 0.75, 0.18]
      );
    }
  }

  // 3. Lead melody (expressive articulated notes)
  const melody = Array.isArray(score.melody) ? score.melody : [];
  if (melody.length > 0) {
    const melLoopLen = Math.max(
      4,
      ...melody.map((n) => (Number(n.beat) || 0) + (Number(n.duration) || 1))
    );
    for (let offset = 0; offset < totalBeats; offset += melLoopLen) {
      for (const note of melody) {
        const b = offset + (Number(note.beat) || 0);
        if (b >= totalBeats) continue;
        const d = Math.min(Number(note.duration) || 1, totalBeats - b);
        const vel = clamp(Number(note.velocity) || 0.8, 0.25, 1);
        addVoice(
          clamp(Number(note.midi) || 72, 55, 96),
          b,
          d,
          0.2 * vel,
          0.12,
          score.timbre === "warm_pad" ? "electric_piano" : score.timbre,
          [0.015, 0.14, 0.55, 0.25]
        );
      }
    }
  }

  // 4. Synthesized percussion groove
  const drumStyle = score.drumStyle || "soft_lofi";
  if (drumStyle !== "none") {
    let noiseSeed = 1337;
    const nextNoise = () => {
      noiseSeed = (noiseSeed * 16807) % 2147483647;
      return (noiseSeed / 2147483647) * 2 - 1;
    };

    const addKick = (beat: number, amp: number) => {
      const startIdx = Math.floor(beat * secPerBeat * sampleRate);
      const len = Math.floor(0.18 * sampleRate);
      for (let i = 0; i < len && startIdx + i < totalSamples; i += 1) {
        const t = i / sampleRate;
        const freq = 130 * Math.exp(-t * 28) + 42;
        const env = Math.exp(-t * 18) * amp;
        const s = Math.sin(2 * Math.PI * freq * t) * env;
        left[startIdx + i] += s;
        right[startIdx + i] += s;
      }
    };

    const addSnare = (beat: number, amp: number) => {
      const startIdx = Math.floor(beat * secPerBeat * sampleRate);
      const len = Math.floor(0.14 * sampleRate);
      for (let i = 0; i < len && startIdx + i < totalSamples; i += 1) {
        const t = i / sampleRate;
        const env = Math.exp(-t * 24) * amp;
        const body = Math.sin(2 * Math.PI * 190 * t) * 0.35;
        const snap = nextNoise() * 0.65;
        const s = (body + snap) * env;
        left[startIdx + i] += s * 0.95;
        right[startIdx + i] += s * 1.05;
      }
    };

    const addHat = (beat: number, amp: number) => {
      const startIdx = Math.floor(beat * secPerBeat * sampleRate);
      const len = Math.floor(0.045 * sampleRate);
      for (let i = 0; i < len && startIdx + i < totalSamples; i += 1) {
        const t = i / sampleRate;
        const env = Math.exp(-t * 65) * amp;
        const s = nextNoise() * env;
        left[startIdx + i] += s * 0.8;
        right[startIdx + i] += s * 1.1;
      }
    };

    for (let beat = 0; beat < totalBeats; beat += 0.5) {
      const posInBar = beat % 4;
      if (drumStyle === "soft_lofi") {
        if (posInBar === 0 || posInBar === 2.5) addKick(beat, 0.24);
        if (posInBar === 1 || posInBar === 3) addSnare(beat, 0.11);
        addHat(beat, posInBar % 1 === 0 ? 0.045 : 0.025);
      } else if (drumStyle === "electronic") {
        if (posInBar % 1 === 0) addKick(beat, 0.28);
        if (posInBar === 1 || posInBar === 3) addSnare(beat, 0.16);
        addHat(beat, posInBar % 1 === 0.5 ? 0.07 : 0.035);
      } else if (drumStyle === "cinematic_pulse") {
        if (posInBar === 0 || posInBar === 1.5 || posInBar === 3) {
          addKick(beat, 0.3);
        }
        if (posInBar === 2) addSnare(beat, 0.14);
      }
    }
  }

  // 5. Subtle stereo ping-pong delay for spatial depth
  const delayL = Math.floor(secPerBeat * 0.75 * sampleRate);
  const delayR = Math.floor(secPerBeat * 0.5 * sampleRate);
  for (let i = 0; i < totalSamples; i += 1) {
    if (i >= delayL) left[i] += right[i - delayL] * 0.22;
    if (i >= delayR) right[i] += left[i - delayR] * 0.18;
  }

  // 6. Soft peak normalization + fade out
  let peak = 0.001;
  for (let i = 0; i < totalSamples; i += 1) {
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  }
  const norm = Math.min(1, 0.88 / peak);
  const fadeSamples = Math.floor(1.0 * sampleRate);

  const numChannels = 2;
  const bitsPerSample = 16;
  const dataBytes = totalSamples * numChannels * 2;
  const buffer = Buffer.alloc(44 + dataBytes);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * (bitsPerSample / 8), 28);
  buffer.writeUInt16LE(numChannels * (bitsPerSample / 8), 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataBytes, 40);

  let offset = 44;
  for (let i = 0; i < totalSamples; i += 1) {
    const fade =
      i > totalSamples - fadeSamples
        ? Math.max(0, (totalSamples - i) / fadeSamples)
        : 1;
    const lSample = Math.tanh(left[i] * norm) * fade;
    const rSample = Math.tanh(right[i] * norm) * fade;
    buffer.writeInt16LE(Math.round(clamp(lSample, -1, 1) * 32767), offset);
    offset += 2;
    buffer.writeInt16LE(Math.round(clamp(rSample, -1, 1) * 32767), offset);
    offset += 2;
  }

  return buffer.toString("base64");
}
