import fs from 'node:fs';
import path from 'node:path';

const sampleRate = 44100;
const outputDir = path.resolve('assets/audio');

function clamp(value, min = -1, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function envelope(t, duration, attack = 0.015, release = 0.08) {
  if (t < attack) {
    return t / attack;
  }

  if (t > duration - release) {
    return Math.max(0, (duration - t) / release);
  }

  return 1;
}

function wave(type, phase) {
  const cycle = phase % 1;

  if (type === 'square') {
    return cycle < 0.5 ? 1 : -1;
  }

  if (type === 'triangle') {
    return 1 - 4 * Math.abs(Math.round(cycle - 0.25) - (cycle - 0.25));
  }

  if (type === 'saw') {
    return 2 * cycle - 1;
  }

  return Math.sin(phase * Math.PI * 2);
}

function tone({ start, duration, frequency, gain, type = 'sine', slideTo, attack, release }) {
  return (time) => {
    if (time < start || time > start + duration) {
      return 0;
    }

    const localTime = time - start;
    const progress = localTime / duration;
    const currentFrequency = slideTo ? frequency + (slideTo - frequency) * progress : frequency;
    const phase = localTime * currentFrequency;

    return wave(type, phase) * gain * envelope(localTime, duration, attack, release);
  };
}

function noise({ start, duration, gain, slide = 'down' }) {
  return (time) => {
    if (time < start || time > start + duration) {
      return 0;
    }

    const localTime = time - start;
    const progress = localTime / duration;
    const shapedGain = slide === 'up' ? progress : 1 - progress;

    return (Math.random() * 2 - 1) * gain * shapedGain * envelope(localTime, duration, 0.01, 0.06);
  };
}

function render({ duration, layers }) {
  const sampleCount = Math.ceil(duration * sampleRate);
  const samples = new Float32Array(sampleCount);

  for (let index = 0; index < sampleCount; index += 1) {
    const time = index / sampleRate;
    const value = layers.reduce((sum, layer) => sum + layer(time), 0);
    samples[index] = clamp(value * 0.82);
  }

  return samples;
}

function writeWav(filePath, samples) {
  const bytesPerSample = 2;
  const dataSize = samples.length * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * bytesPerSample, 28);
  buffer.writeUInt16LE(bytesPerSample, 32);
  buffer.writeUInt16LE(8 * bytesPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  samples.forEach((sample, index) => {
    buffer.writeInt16LE(Math.round(clamp(sample) * 32767), 44 + index * bytesPerSample);
  });

  fs.writeFileSync(filePath, buffer);
}

const sounds = {
  'result_success_bach_gaye.wav': {
    duration: 0.86,
    layers: [
      tone({ start: 0.0, duration: 0.16, frequency: 130, slideTo: 82, gain: 0.48, type: 'sine', release: 0.12 }),
      tone({ start: 0.08, duration: 0.18, frequency: 660, gain: 0.22, type: 'triangle' }),
      tone({ start: 0.2, duration: 0.22, frequency: 880, gain: 0.24, type: 'triangle' }),
      tone({ start: 0.38, duration: 0.28, frequency: 1320, gain: 0.2, type: 'triangle' }),
      noise({ start: 0.1, duration: 0.5, gain: 0.035, slide: 'down' }),
    ],
  },
  'result_fail_pakde_gaye.wav': {
    duration: 0.78,
    layers: [
      tone({ start: 0.0, duration: 0.2, frequency: 740, slideTo: 180, gain: 0.28, type: 'saw', release: 0.12 }),
      noise({ start: 0.0, duration: 0.24, gain: 0.16, slide: 'down' }),
      tone({ start: 0.24, duration: 0.2, frequency: 115, slideTo: 62, gain: 0.55, type: 'sine', release: 0.14 }),
      tone({ start: 0.38, duration: 0.22, frequency: 92, slideTo: 50, gain: 0.35, type: 'triangle', release: 0.14 }),
    ],
  },
  'result_twist_flip.wav': {
    duration: 1.18,
    layers: [
      tone({ start: 0.0, duration: 0.14, frequency: 660, gain: 0.18, type: 'triangle' }),
      tone({ start: 0.13, duration: 0.16, frequency: 920, gain: 0.18, type: 'triangle' }),
      noise({ start: 0.38, duration: 0.28, gain: 0.2, slide: 'up' }),
      tone({ start: 0.42, duration: 0.24, frequency: 980, slideTo: 180, gain: 0.24, type: 'saw', release: 0.12 }),
      tone({ start: 0.7, duration: 0.22, frequency: 128, slideTo: 56, gain: 0.55, type: 'sine', release: 0.15 }),
      tone({ start: 0.84, duration: 0.2, frequency: 72, slideTo: 46, gain: 0.36, type: 'triangle', release: 0.16 }),
    ],
  },
};

fs.mkdirSync(outputDir, { recursive: true });

for (const [filename, sound] of Object.entries(sounds)) {
  const filePath = path.join(outputDir, filename);
  writeWav(filePath, render(sound));
  console.log(`Generated ${filePath}`);
}
