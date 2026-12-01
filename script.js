'use strict';

const DRUMS = [
  { id: 'kick', label: 'KICK', key: 'Z', color: '#ff8d70' },
  { id: 'snare', label: 'SNARE', key: 'X', color: '#ffad7c' },
  { id: 'hat', label: 'HI-HAT', key: 'C', color: '#f4cb79' },
  { id: 'clap', label: 'CLAP', key: 'V', color: '#f18eb0' },
  { id: 'tom', label: 'TOM', key: 'B', color: '#b49aff' },
  { id: 'rim', label: 'RIM', key: 'N', color: '#7ac9f2' }
];

const NOTE_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const SCALES = {
  major: [0, 2, 4, 5, 7, 9, 11, 12],
  minor: [0, 2, 3, 5, 7, 8, 10, 12],
  pentatonic: [0, 2, 4, 7, 9, 12, 14, 16],
  blues: [0, 3, 5, 6, 7, 10, 12, 15]
};

const PRESETS = {
  hiphop: {
    kick:  [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    hat:   [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    clap:  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    tom:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
    rim:   [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0]
  },
  four: {
    kick:  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    hat:   [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
    clap:  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    tom:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    rim:   [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1]
  },
  break: {
    kick:  [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0],
    hat:   [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
    clap:  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    tom:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    rim:   [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0]
  },
  half: {
    kick:  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0],
    snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    hat:   [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    clap:  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    tom:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    rim:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0]
  }
};

const elements = {
  audioStatus: document.querySelector('#audioStatus'),
  audioStatusTitle: document.querySelector('#audioStatusTitle'),
  audioStatusText: document.querySelector('#audioStatusText'),
  playButton: document.querySelector('#playButton'),
  playButtonLabel: document.querySelector('#playButtonLabel'),
  stopButton: document.querySelector('#stopButton'),
  bpmSlider: document.querySelector('#bpmSlider'),
  bpmValue: document.querySelector('#bpmValue'),
  volumeSlider: document.querySelector('#volumeSlider'),
  volumeValue: document.querySelector('#volumeValue'),
  waveformSelect: document.querySelector('#waveformSelect'),
  scaleSelect: document.querySelector('#scaleSelect'),
  octaveSelect: document.querySelector('#octaveSelect'),
  presetSelect: document.querySelector('#presetSelect'),
  clearPatternButton: document.querySelector('#clearPatternButton'),
  sequencerGrid: document.querySelector('#sequencerGrid'),
  stepNumbers: document.querySelector('#stepNumbers'),
  visualizer: document.querySelector('#visualizer')
};

let audioContext = null;
let masterGain = null;
let analyser = null;
let noiseBuffer = null;
let currentWaveform = elements.waveformSelect.value;
let visualizerMode = 'wave';
let animationFrame = 0;
let schedulerTimer = null;
let isPlaying = false;
let nextStepTime = 0;
let currentStep = 0;
let stepHighlightTimers = new Set();
let activeSynthVoices = new Map();
const pendingSynthVoices = new Set();
const releasedVoices = new Set();
const heldPointerNotes = new Map();
const pattern = Object.fromEntries(DRUMS.map((drum) => [drum.id, Array(16).fill(false)]));

function setAudioStatus(title, text, active = false) {
  elements.audioStatusTitle.textContent = title;
  elements.audioStatusText.textContent = text;
  elements.audioStatus.classList.toggle('active', active);
}

function createAudioEngine() {
  if (audioContext) return audioContext;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    setAudioStatus('Audio unavailable', 'Use a modern browser with Web Audio support');
    throw new Error('Web Audio API is not supported in this browser.');
  }

  audioContext = new AudioContextClass();
  masterGain = audioContext.createGain();
  analyser = audioContext.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.82;
  masterGain.gain.value = Number(elements.volumeSlider.value) / 100;
  masterGain.connect(analyser);
  analyser.connect(audioContext.destination);
  noiseBuffer = createNoiseBuffer();
  drawVisualizer();
  return audioContext;
}

function createNoiseBuffer() {
  const length = Math.max(1, Math.floor(audioContext.sampleRate * 1.5));
  const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  return buffer;
}

async function ensureAudioReady() {
  const context = createAudioEngine();
  if (context.state === 'suspended') await context.resume();
  setAudioStatus('Audio engine active', 'Synthesized in your browser · ready to play', true);
  return context;
}

function connectVoice(source, destination = masterGain) {
  source.connect(destination);
}

function makeNoise(time, duration, filterType, cutoff, q = 0.7) {
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  source.buffer = noiseBuffer;
  filter.type = filterType;
  filter.frequency.setValueAtTime(cutoff, time);
  filter.Q.setValueAtTime(q, time);
  source.connect(filter);
  return { source, output: filter };
}

function playKick(time = audioContext.currentTime) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(155, time);
  oscillator.frequency.exponentialRampToValueAtTime(43, time + 0.13);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.95, time + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.48);
  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(time);
  oscillator.stop(time + 0.5);
}

function playSnare(time = audioContext.currentTime) {
  const noise = makeNoise(time, 0.23, 'highpass', 1050, 0.75);
  const noiseGain = audioContext.createGain();
  noiseGain.gain.setValueAtTime(0.0001, time);
  noiseGain.gain.exponentialRampToValueAtTime(0.62, time + 0.006);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
  noise.output.connect(noiseGain);
  noiseGain.connect(masterGain);
  noise.source.start(time);
  noise.source.stop(time + 0.22);

  const body = audioContext.createOscillator();
  const bodyGain = audioContext.createGain();
  body.type = 'triangle';
  body.frequency.setValueAtTime(185, time);
  bodyGain.gain.setValueAtTime(0.0001, time);
  bodyGain.gain.exponentialRampToValueAtTime(0.38, time + 0.004);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.105);
  body.connect(bodyGain);
  bodyGain.connect(masterGain);
  body.start(time);
  body.stop(time + 0.12);
}

function playHat(time = audioContext.currentTime) {
  const noise = makeNoise(time, 0.085, 'highpass', 6900, 0.8);
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.34, time + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.075);
  noise.output.connect(gain);
  gain.connect(masterGain);
  noise.source.start(time);
  noise.source.stop(time + 0.09);
}

function playClap(time = audioContext.currentTime) {
  const noise = makeNoise(time, 0.24, 'bandpass', 1450, 0.9);
  const gain = audioContext.createGain();
  const bursts = [0, 0.018, 0.038];
  gain.gain.setValueAtTime(0.0001, time);
  bursts.forEach((offset) => {
    gain.gain.setValueAtTime(0.0001, time + offset);
    gain.gain.linearRampToValueAtTime(0.42, time + offset + 0.004);
    gain.gain.setValueAtTime(0.28, time + offset + 0.009);
  });
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.2);
  noise.output.connect(gain);
  gain.connect(masterGain);
  noise.source.start(time);
  noise.source.stop(time + 0.22);
}

function playTom(time = audioContext.currentTime) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(205, time);
  oscillator.frequency.exponentialRampToValueAtTime(88, time + 0.19);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.58, time + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.34);
  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(time);
  oscillator.stop(time + 0.36);
}

function playRim(time = audioContext.currentTime) {
  const oscillator = audioContext.createOscillator();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(1120, time);
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(680, time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.36, time + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.065);
  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  oscillator.start(time);
  oscillator.stop(time + 0.075);
}

const drumVoices = {
  kick: playKick,
  snare: playSnare,
  hat: playHat,
  clap: playClap,
  tom: playTom,
  rim: playRim
};

function triggerDrum(drumId, time) {
  if (!audioContext || audioContext.state !== 'running') return;
  const voice = drumVoices[drumId];
  if (voice) voice(time ?? audioContext.currentTime);
}

function midiToFrequency(midi) {
  return 440 * (2 ** ((midi - 69) / 12));
}

function noteForIndex(index) {
  const octave = Number(elements.octaveSelect.value);
  const interval = SCALES[elements.scaleSelect.value][index];
  const midi = 12 * (octave + 1) + interval;
  return { midi, frequency: midiToFrequency(midi), name: NOTE_NAMES[midi % 12], octave: Math.floor(midi / 12) - 1 };
}

function updateSynthLabels() {
  document.querySelectorAll('.synth-pad').forEach((pad) => {
    const note = noteForIndex(Number(pad.dataset.noteIndex));
    pad.querySelector('.note-label').textContent = note.name;
    pad.querySelector('.note-octave').textContent = String(note.octave);
    pad.classList.toggle('is-sharp', note.name.includes('♯'));
    pad.setAttribute('aria-label', `${note.name}${note.octave}, keyboard ${pad.dataset.key}`);
  });
}

function startSynthNote(index, voiceId) {
  if (activeSynthVoices.has(voiceId) || pendingSynthVoices.has(voiceId)) return;
  pendingSynthVoices.add(voiceId);
  ensureAudioReady().then(() => {
    pendingSynthVoices.delete(voiceId);
    if (releasedVoices.has(voiceId)) {
      releasedVoices.delete(voiceId);
      return;
    }
    if (activeSynthVoices.has(voiceId)) return;
    const note = noteForIndex(index);
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    oscillator.type = currentWaveform;
    oscillator.frequency.setValueAtTime(note.frequency, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(12000, note.frequency * 12), now);
    filter.Q.setValueAtTime(0.5, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.025);
    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    oscillator.start(now);
    activeSynthVoices.set(voiceId, { oscillator, gain, index });
    const pad = document.querySelector(`.synth-pad[data-note-index="${index}"]`);
    if (pad) pad.classList.add('active');
  }).catch((error) => {
    pendingSynthVoices.delete(voiceId);
    releasedVoices.delete(voiceId);
    console.error(error);
    setAudioStatus('Could not start audio', 'Check browser audio permissions');
  });
}

function stopSynthNote(voiceId) {
  const voice = activeSynthVoices.get(voiceId);
  if (!voice || !audioContext) {
    if (pendingSynthVoices.has(voiceId)) releasedVoices.add(voiceId);
    return;
  }
  const now = audioContext.currentTime;
  voice.gain.gain.cancelScheduledValues(now);
  voice.gain.gain.setTargetAtTime(0.0001, now, 0.075);
  voice.oscillator.stop(now + 0.32);
  activeSynthVoices.delete(voiceId);
  const anotherVoiceForPad = [...activeSynthVoices.values()].some((activeVoice) => activeVoice.index === voice.index);
  if (!anotherVoiceForPad) {
    const pad = document.querySelector(`.synth-pad[data-note-index="${voice.index}"]`);
    if (pad) pad.classList.remove('active');
  }
}

function tapSynthNote(index) {
  const voiceId = `tap-${index}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  startSynthNote(index, voiceId);
  window.setTimeout(() => stopSynthNote(voiceId), 430);
}

function flashDrumPad(drumId) {
  const pad = document.querySelector(`.drum-pad[data-drum="${drumId}"]`);
  if (!pad) return;
  pad.classList.add('active');
  window.setTimeout(() => pad.classList.remove('active'), 110);
}

function handleDrum(drumId, time) {
  ensureAudioReady().then(() => triggerDrum(drumId, time)).catch((error) => {
    console.error(error);
    setAudioStatus('Could not start audio', 'Check browser audio permissions');
  });
  flashDrumPad(drumId);
}

function buildSequencer() {
  elements.stepNumbers.innerHTML = '';
  for (let step = 0; step < 16; step += 1) {
    const number = document.createElement('span');
    number.className = `step-number${step % 4 === 0 ? ' beat-number' : ''}`;
    number.textContent = String(step + 1).padStart(2, '0');
    elements.stepNumbers.append(number);
  }

  DRUMS.forEach((drum, rowIndex) => {
    const label = document.createElement('div');
    label.className = 'track-label';
    label.style.gridRow = String(rowIndex + 2);
    label.style.setProperty('--track-color', drum.color);
    label.innerHTML = `<span class="track-dot"></span><span>${drum.label}</span>`;

    const steps = document.createElement('div');
    steps.className = 'track-steps';
    steps.style.gridRow = String(rowIndex + 2);
    steps.style.setProperty('--track-color', drum.color);

    for (let step = 0; step < 16; step += 1) {
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'step-cell';
      cell.dataset.drum = drum.id;
      cell.dataset.step = String(step);
      cell.setAttribute('aria-label', `${drum.label}, step ${step + 1}, off`);
      cell.setAttribute('aria-pressed', 'false');
      cell.addEventListener('click', () => toggleStep(drum.id, step));
      steps.append(cell);
    }

    elements.sequencerGrid.append(label, steps);
  });
}

function toggleStep(drumId, step) {
  pattern[drumId][step] = !pattern[drumId][step];
  updateStepCell(drumId, step);
  elements.presetSelect.value = 'custom';
}

function updateStepCell(drumId, step) {
  const cell = elements.sequencerGrid.querySelector(`.step-cell[data-drum="${drumId}"][data-step="${step}"]`);
  if (!cell) return;
  const active = pattern[drumId][step];
  cell.classList.toggle('active', active);
  cell.setAttribute('aria-pressed', String(active));
  cell.setAttribute('aria-label', `${drumId.toUpperCase()}, step ${step + 1}, ${active ? 'on' : 'off'}`);
}

function applyPattern(patternName) {
  if (patternName === 'custom') return;
  const preset = PRESETS[patternName];
  if (!preset) return;
  DRUMS.forEach(({ id }) => {
    pattern[id] = preset[id].map(Boolean);
    pattern[id].forEach((_, step) => updateStepCell(id, step));
  });
}

function clearPattern() {
  DRUMS.forEach(({ id }) => {
    pattern[id].fill(false);
    for (let step = 0; step < 16; step += 1) updateStepCell(id, step);
  });
  elements.presetSelect.value = 'custom';
}

function clearPlayhead() {
  document.querySelectorAll('.step-cell.playhead').forEach((cell) => cell.classList.remove('playhead'));
  stepHighlightTimers.forEach((timer) => window.clearTimeout(timer));
  stepHighlightTimers.clear();
}

function scheduleStep(step, time) {
  DRUMS.forEach(({ id }) => {
    if (pattern[id][step]) triggerDrum(id, time);
  });

  const delay = Math.max(0, (time - audioContext.currentTime) * 1000);
  const timer = window.setTimeout(() => {
    document.querySelectorAll('.step-cell.playhead').forEach((cell) => cell.classList.remove('playhead'));
    document.querySelectorAll(`.step-cell[data-step="${step}"]`).forEach((cell) => cell.classList.add('playhead'));
    stepHighlightTimers.delete(timer);
  }, delay);
  stepHighlightTimers.add(timer);
}

function scheduler() {
  if (!audioContext || !isPlaying) return;
  const lookAhead = 0.12;
  while (nextStepTime < audioContext.currentTime + lookAhead) {
    scheduleStep(currentStep, nextStepTime);
    nextStepTime += (60 / Number(elements.bpmSlider.value)) / 4;
    currentStep = (currentStep + 1) % 16;
  }
}

function updateTransportButtons() {
  elements.playButton.classList.toggle('is-playing', isPlaying);
  elements.playButtonLabel.textContent = isPlaying ? 'Pause' : 'Play';
  elements.playButton.setAttribute('aria-label', isPlaying ? 'Pause sequencer' : 'Play sequencer');
  elements.stopButton.disabled = !isPlaying && currentStep === 0;
}

async function startSequencer() {
  await ensureAudioReady();
  if (isPlaying) {
    pauseSequencer();
    return;
  }
  isPlaying = true;
  nextStepTime = audioContext.currentTime + 0.05;
  schedulerTimer = window.setInterval(scheduler, 25);
  scheduler();
  updateTransportButtons();
}

function pauseSequencer() {
  isPlaying = false;
  if (schedulerTimer !== null) window.clearInterval(schedulerTimer);
  schedulerTimer = null;
  updateTransportButtons();
}

function stopSequencer() {
  pauseSequencer();
  currentStep = 0;
  clearPlayhead();
  updateTransportButtons();
}

function setMasterVolume() {
  const volume = Number(elements.volumeSlider.value);
  elements.volumeValue.textContent = `${volume}%`;
  if (masterGain && audioContext) masterGain.gain.setTargetAtTime(volume / 100, audioContext.currentTime, 0.025);
}

function drawVisualizer() {
  if (!analyser) return;
  const canvas = elements.visualizer;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, Math.floor(rect.width * dpr));
  const height = Math.max(1, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, width, height);

  context.strokeStyle = 'rgba(142, 158, 184, 0.085)';
  context.lineWidth = 1 * dpr;
  for (let line = 1; line <= 3; line += 1) {
    const y = (height / 4) * line;
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  for (let line = 1; line < 16; line += 1) {
    const x = (width / 16) * line;
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.strokeStyle = line % 4 === 0 ? 'rgba(142, 158, 184, 0.09)' : 'rgba(142, 158, 184, 0.035)';
    context.stroke();
  }

  if (visualizerMode === 'wave') {
    const data = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(data);
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#ff9b6c');
    gradient.addColorStop(0.5, '#a89aff');
    gradient.addColorStop(1, '#63e0d3');
    context.beginPath();
    const slice = width / data.length;
    for (let i = 0; i < data.length; i += 1) {
      const x = i * slice;
      const y = (data[i] / 255) * height;
      if (i === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.strokeStyle = gradient;
    context.lineWidth = 2 * dpr;
    context.shadowBlur = 10 * dpr;
    context.shadowColor = 'rgba(99, 224, 211, 0.32)';
    context.stroke();
    context.shadowBlur = 0;
  } else {
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    const barCount = 76;
    const gap = 3 * dpr;
    const barWidth = (width - (barCount - 1) * gap) / barCount;
    for (let bar = 0; bar < barCount; bar += 1) {
      const dataIndex = Math.floor((bar / barCount) ** 1.75 * data.length);
      const magnitude = data[dataIndex] / 255;
      const barHeight = Math.max(2 * dpr, magnitude * height * 0.83);
      const x = bar * (barWidth + gap);
      const y = (height - barHeight) / 2;
      const gradient = context.createLinearGradient(0, y + barHeight, 0, y);
      gradient.addColorStop(0, 'rgba(99, 224, 211, 0.48)');
      gradient.addColorStop(1, '#ad9bff');
      context.fillStyle = gradient;
      context.beginPath();
      context.roundRect(x, y, barWidth, barHeight, 2 * dpr);
      context.fill();
    }
  }
  animationFrame = window.requestAnimationFrame(drawVisualizer);
}

function switchVisualizerMode(mode) {
  visualizerMode = mode;
  document.querySelectorAll('.visual-mode').forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function handleKeyboardDown(event) {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName))) return;
  const key = event.key.toUpperCase();

  if (key === ' ' || event.code === 'Space') {
    event.preventDefault();
    if (!isPlaying) startSequencer().catch(console.error);
    else pauseSequencer();
    return;
  }

  const drum = DRUMS.find((item) => item.key === key);
  if (drum) {
    handleDrum(drum.id);
    return;
  }

  const synthPad = document.querySelector(`.synth-pad[data-key="${key}"]`);
  if (synthPad) {
    const index = Number(synthPad.dataset.noteIndex);
    const voiceId = `key-${key}`;
    heldPointerNotes.set(key, voiceId);
    startSynthNote(index, voiceId);
  }
}

function handleKeyboardUp(event) {
  const key = event.key.toUpperCase();
  const voiceId = heldPointerNotes.get(key);
  if (!voiceId) return;
  stopSynthNote(voiceId);
  heldPointerNotes.delete(key);
}

function bindPadInteractions() {
  document.querySelectorAll('.drum-pad').forEach((pad) => {
    pad.addEventListener('click', () => handleDrum(pad.dataset.drum));
  });

  document.querySelectorAll('.synth-pad').forEach((pad) => {
    const index = Number(pad.dataset.noteIndex);
    const pointerVoiceId = `pad-${index}`;
    pad.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      pad.setPointerCapture?.(event.pointerId);
      startSynthNote(index, pointerVoiceId);
    });
    const release = () => stopSynthNote(pointerVoiceId);
    pad.addEventListener('pointerup', release);
    pad.addEventListener('pointercancel', release);
    pad.addEventListener('lostpointercapture', release);
    pad.addEventListener('click', (event) => {
      if (event.detail === 0) tapSynthNote(index);
    });
  });
}

function bindControls() {
  elements.playButton.addEventListener('click', () => startSequencer().catch((error) => {
    console.error(error);
    setAudioStatus('Audio unavailable', 'Check browser audio support and permissions');
  }));
  elements.stopButton.addEventListener('click', stopSequencer);
  elements.bpmSlider.addEventListener('input', () => {
    elements.bpmValue.innerHTML = `${elements.bpmSlider.value} <small>BPM</small>`;
  });
  elements.volumeSlider.addEventListener('input', setMasterVolume);
  elements.waveformSelect.addEventListener('change', () => { currentWaveform = elements.waveformSelect.value; });
  elements.scaleSelect.addEventListener('change', updateSynthLabels);
  elements.octaveSelect.addEventListener('change', updateSynthLabels);
  elements.presetSelect.addEventListener('change', () => applyPattern(elements.presetSelect.value));
  elements.clearPatternButton.addEventListener('click', clearPattern);
  document.querySelectorAll('.visual-mode').forEach((button) => button.addEventListener('click', () => switchVisualizerMode(button.dataset.mode)));
  document.addEventListener('keydown', handleKeyboardDown);
  document.addEventListener('keyup', handleKeyboardUp);
  window.addEventListener('blur', () => {
    heldPointerNotes.forEach((voiceId) => stopSynthNote(voiceId));
    heldPointerNotes.clear();
  });
  window.addEventListener('resize', () => {
    if (analyser) {
      window.cancelAnimationFrame(animationFrame);
      drawVisualizer();
    }
  });
  window.addEventListener('beforeunload', () => {
    if (schedulerTimer !== null) window.clearInterval(schedulerTimer);
    window.cancelAnimationFrame(animationFrame);
    if (audioContext && audioContext.state !== 'closed') audioContext.close();
  });
}

function initialize() {
  buildSequencer();
  applyPattern('hiphop');
  updateSynthLabels();
  setMasterVolume();
  bindPadInteractions();
  bindControls();
  updateTransportButtons();
}

initialize();
