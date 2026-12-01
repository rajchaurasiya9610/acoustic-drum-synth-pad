# Acoustic Drum & Synth Pad

A browser-based drum machine and polyphonic synthesizer. Create drum patterns, play notes across selectable scales, and watch the live audio visualizer. All sounds are synthesized in the browser with the Web Audio API; no audio files or build tools are required.

## Controls

- **Drums:** Tap the six drum pads or press `Z`, `X`, `C`, `V`, `B`, or `N`.
- **Synth:** Tap and hold a synth pad, or hold `Q`, `W`, `E`, `R`, `A`, `S`, `D`, or `F` to play notes.
- **Sequencer:** Select or clear steps, choose a pattern preset, adjust the BPM, then press **Play**. Press **Space** to play or pause.
- **Sound:** Adjust master volume, synth waveform, scale, and octave. Switch the visualizer between waveform and spectrum views.

## Run locally

Open `index.html` in a modern browser. The browser may require a user interaction before audio can start.

## Host on GitHub Pages

1. Create a GitHub repository and upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. Open the Pages URL shown by GitHub after deployment.

The project uses relative file paths and does not need a build step or backend.
