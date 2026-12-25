import type { Happening } from "@/lib/drive/drive";

/** Semitones above the first note of a pentatonic scale: any two in a row sound right together. */
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const FIRST_NOTE = 330;
const VOLUME = 0.6;
/** Low enough to stay under the notes. */
const ENGINE_VOLUME = 0.04;

const pitch = (step: number) => FIRST_NOTE * 2 ** (SCALE[step % SCALE.length] / 12);

export type DriveSound = ReturnType<typeof createDriveSound>;

/** The engine and the events of the drive, synthesised so that there is nothing to download. */
export function createDriveSound() {
  const audio = new AudioContext();
  const output = audio.createGain();
  output.gain.value = VOLUME;
  output.connect(audio.destination);

  const noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const samples = noise.getChannelData(0);
  for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;

  const engine = audio.createOscillator();
  engine.type = "sawtooth";
  const muffler = audio.createBiquadFilter();
  muffler.type = "lowpass";
  const engineVolume = audio.createGain();
  engineVolume.gain.value = 0;
  engine.connect(muffler).connect(engineVolume).connect(output);
  engine.start();

  let notes = 0;

  /** A sound that starts at once and dies away. */
  function fade(source: AudioScheduledSourceNode, volume: number, seconds: number, delay = 0) {
    const start = audio.currentTime + delay;
    const envelope = audio.createGain();
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(volume, start + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
    source.connect(envelope).connect(output);
    source.start(start);
    source.stop(start + seconds);
  }

  function note(frequency: number, { volume = 0.26, seconds = 0.45, delay = 0 } = {}) {
    const oscillator = audio.createOscillator();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    fade(oscillator, volume, seconds, delay);
  }

  function burst(volume: number, seconds: number, playbackRate: number) {
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.playbackRate.value = playbackRate;
    fade(source, volume, seconds);
  }

  const chord = (steps: number[], spacing: number, seconds: number) =>
    steps.forEach((step, index) => note(pitch(step), { delay: index * spacing, seconds }));

  return {
    play(happening: Happening) {
      switch (happening.kind) {
        case "stage":
          notes = 0;
          return;
        case "technology":
          return note(pitch(notes++));
        case "gate":
          if (happening.passed) chord(happening.insured ? [5, 7, 8] : [5], 0.07, 0.4);
          return;
        case "flash":
          return burst(0.3, 0.12, 1);
        case "crash":
          note(70, { volume: 0.5, seconds: 0.35 });
          return burst(0.4, 0.4, 0.35);
        case "release":
          return chord([0, 3, 5, 8, 10], 0.09, 0.9);
        case "finish":
          return chord([3, 5, 7, 10], 0.14, 1.1);
      }
    },

    /** Follows the speed of the car, in metres per second. */
    drive(speed: number) {
      const now = audio.currentTime;
      engine.frequency.setTargetAtTime(38 + speed * 1.5, now, 0.08);
      muffler.frequency.setTargetAtTime(160 + speed * 7, now, 0.08);
      engineVolume.gain.setTargetAtTime(speed > 1 ? ENGINE_VOLUME : 0, now, 0.12);
    },

    /** Silences the engine, which would otherwise hold its last note. */
    rest() {
      engineVolume.gain.setTargetAtTime(0, audio.currentTime, 0.05);
    },

    close: () => audio.close(),
  };
}
