// Rear-view Sunset Boost Highway (Mobile-Optimized Scaling & Touch Controls, Realistic Audio, MTK & ADA Education)

document.addEventListener("DOMContentLoaded", () => {
  const chapters = [
    {
      badge: "Boost Ramp 1 of 4 · Swimming",
      title: "Professional Swimming & Olympiads",
      description:
        "Before starting university, I competed as a professional swimmer and won swimming olympiads. Years of structured training in the pool taught me how to stay disciplined every single day, manage race-day pressure, and push through tough challenges.",
      tag: "Checkpoint 1 Saved · Press Enter or button below"
    },
    {
      badge: "Boost Ramp 2 of 4 · Chess",
      title: "3rd Category Rank in Chess",
      description:
        "Alongside sports, I competed in chess and achieved an official 3rd category rank. Playing competitive matches trained me to think several moves ahead, analyze positions calmly, and stay patient when solving complex problems.",
      tag: "Checkpoint 2 Saved · Press Enter or button below"
    },
    {
      badge: "Boost Ramp 3 of 4 · Education",
      title: "MTK School & ADA University",
      description:
        "I graduated from the Heydar Aliyev Modern Educational Complex (MTK) and am currently in my first year studying Electrical and Electronics Engineering at ADA University. Building on my school background, I am developing my engineering foundation and working on practical university projects like this personal portfolio website.",
      tag: "Checkpoint 3 Saved · Press Enter or button below"
    },
    {
      badge: "Boost Ramp 4 of 4 · Cooking",
      title: "Cooking Outside of Classes",
      description:
        "When I step away from studying and screens, I spend time cooking. Preparing meals from scratch is my favorite hands-on hobby—it gives me space to experiment with flavors, timing, and presentation.",
      tag: "Final Ramp Cleared · Press Enter to finish"
    }
  ];

  // =========================================================
  // Built-in Web Audio Synthesizer (Realistic Engine & Multi-Layer Crash Physics)
  // =========================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.muted = false;
      this.engineNodes = null;
      this.exhaustCurve = this.createAsymmetricExhaustCurve(16);
      this.brownNoiseBuffer = null;
      this.whiteNoiseBuffer = null;
      this.debrisNoiseBuffer = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(this.muted ? 0.0001 : 1.0, this.ctx.currentTime);
          this.masterGain.connect(this.ctx.destination);
          this.brownNoiseBuffer = this.buildNoiseBuffer(2.5, "brown");
          this.whiteNoiseBuffer = this.buildNoiseBuffer(2.5, "white");
          this.debrisNoiseBuffer = this.buildNoiseBuffer(1.0, "debris");
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }

    setMuted(muted, shouldResumeEngine = false) {
      this.muted = muted;
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        if (this.ctx.state === "suspended" && !this.muted) {
          this.ctx.resume();
        }
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1.0, now, 0.02);
      }

      if (this.muted) {
        this.stopEngineHum();
      } else if (shouldResumeEngine && !this.engineNodes) {
        this.startEngineHum();
      }
    }

    createAsymmetricExhaustCurve(drive = 16) {
      const samples = 44100;
      const curve = new Float32Array(samples);
      for (let i = 0; i < samples; i++) {
        const x = (i * 2) / samples - 1;
        const shaped = Math.tanh(x * (1.6 + drive * 0.08)) + 0.14 * Math.tanh(x * x * 2.2);
        curve[i] = Math.max(-1, Math.min(1, shaped));
      }
      return curve;
    }

    buildNoiseBuffer(durationSec, mode = "brown") {
      const length = Math.floor(this.ctx.sampleRate * durationSec);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const out = buffer.getChannelData(0);
      let lastOut = 0.0;

      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        if (mode === "brown") {
          lastOut = (lastOut + 0.04 * white) / 1.04;
          out[i] = lastOut * 3.2;
        } else if (mode === "debris") {
          out[i] = Math.random() < 0.028 ? white * (0.4 + Math.random() * 0.6) : 0;
        } else {
          out[i] = white;
        }
      }
      return buffer;
    }

    playStart(initialFreq = 68) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.masterGain) return;

      const now = this.ctx.currentTime;

      const starterOsc = this.ctx.createOscillator();
      const starterFilter = this.ctx.createBiquadFilter();
      const starterGain = this.ctx.createGain();
      starterOsc.type = "sawtooth";
      starterOsc.frequency.setValueAtTime(24, now);
      starterOsc.frequency.linearRampToValueAtTime(34, now + 0.16);

      starterFilter.type = "bandpass";
      starterFilter.frequency.setValueAtTime(260, now);
      starterFilter.Q.value = 2.0;

      starterGain.gain.setValueAtTime(0.001, now);
      starterGain.gain.linearRampToValueAtTime(0.14, now + 0.03);
      starterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

      starterOsc.connect(starterFilter);
      starterFilter.connect(starterGain);
      starterGain.connect(this.masterGain);
      starterOsc.start(now);
      starterOsc.stop(now + 0.18);

      const barkA = this.ctx.createOscillator();
      const barkB = this.ctx.createOscillator();
      const shaper = this.ctx.createWaveShaper();
      const lowpass = this.ctx.createBiquadFilter();
      const barkGain = this.ctx.createGain();

      barkA.type = "sawtooth";
      barkB.type = "sawtooth";

      barkA.frequency.setValueAtTime(52, now + 0.14);
      barkA.frequency.exponentialRampToValueAtTime(162, now + 0.34);
      barkA.frequency.exponentialRampToValueAtTime(initialFreq, now + 0.66);

      barkB.frequency.setValueAtTime(104.5, now + 0.14);
      barkB.frequency.exponentialRampToValueAtTime(325, now + 0.34);
      barkB.frequency.exponentialRampToValueAtTime(initialFreq * 2.005, now + 0.66);

      shaper.curve = this.exhaustCurve;
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(420, now + 0.14);
      lowpass.frequency.exponentialRampToValueAtTime(1450, now + 0.34);
      lowpass.frequency.exponentialRampToValueAtTime(680, now + 0.66);
      lowpass.Q.value = 1.1;

      barkGain.gain.setValueAtTime(0.001, now + 0.14);
      barkGain.gain.linearRampToValueAtTime(0.26, now + 0.28);
      barkGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

      barkA.connect(shaper);
      barkB.connect(shaper);
      shaper.connect(lowpass);
      lowpass.connect(barkGain);
      barkGain.connect(this.masterGain);

      barkA.start(now + 0.14);
      barkB.start(now + 0.14);
      barkA.stop(now + 0.7);
      barkB.stop(now + 0.7);

      this.startEngineHum(initialFreq);
    }

    startEngineHum(initialFreq = 68) {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.masterGain || this.engineNodes) return;

      const now = this.ctx.currentTime;

      const oscBankA = this.ctx.createOscillator();
      const oscBankB = this.ctx.createOscillator();
      const oscOvertone = this.ctx.createOscillator();

      const bankAGain = this.ctx.createGain();
      const bankBGain = this.ctx.createGain();
      const overtoneGain = this.ctx.createGain();

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = this.brownNoiseBuffer;
      noiseSource.loop = true;

      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.setValueAtTime(340, now);
      noiseFilter.Q.value = 0.85;

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.28, now);

      const pulseMod = this.ctx.createOscillator();
      const pulseModDepth = this.ctx.createGain();
      pulseMod.type = "sine";
      pulseMod.frequency.setValueAtTime(initialFreq, now);
      pulseModDepth.gain.setValueAtTime(0.14, now);

      const shaper = this.ctx.createWaveShaper();
      shaper.curve = this.exhaustCurve;

      const chestEq = this.ctx.createBiquadFilter();
      chestEq.type = "peaking";
      chestEq.frequency.setValueAtTime(165, now);
      chestEq.gain.setValueAtTime(6.0, now);
      chestEq.Q.value = 1.0;

      const headerEq = this.ctx.createBiquadFilter();
      headerEq.type = "peaking";
      headerEq.frequency.setValueAtTime(520, now);
      headerEq.gain.setValueAtTime(5.5, now);
      headerEq.Q.value = 1.15;

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(760, now);
      lowpass.Q.value = 1.05;

      const masterEngineGain = this.ctx.createGain();

      oscBankA.type = "sawtooth";
      oscBankB.type = "sawtooth";
      oscOvertone.type = "triangle";

      oscBankA.frequency.setValueAtTime(initialFreq, now);
      oscBankB.frequency.setValueAtTime(initialFreq * 1.006, now);
      oscOvertone.frequency.setValueAtTime(initialFreq * 2.003, now);

      bankAGain.gain.setValueAtTime(0.42, now);
      bankBGain.gain.setValueAtTime(0.38, now);
      overtoneGain.gain.setValueAtTime(0.24, now);

      masterEngineGain.gain.setValueAtTime(0.001, now);
      masterEngineGain.gain.linearRampToValueAtTime(0.22, now + 0.25);

      pulseMod.connect(pulseModDepth);
      pulseModDepth.connect(noiseGain.gain);

      oscBankA.connect(bankAGain);
      oscBankB.connect(bankBGain);
      oscOvertone.connect(overtoneGain);

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);

      bankAGain.connect(shaper);
      bankBGain.connect(shaper);
      overtoneGain.connect(shaper);
      noiseGain.connect(shaper);

      shaper.connect(chestEq);
      chestEq.connect(headerEq);
      headerEq.connect(lowpass);
      lowpass.connect(masterEngineGain);
      masterEngineGain.connect(this.masterGain);

      oscBankA.start(now);
      oscBankB.start(now);
      oscOvertone.start(now);
      noiseSource.start(now);
      pulseMod.start(now);

      this.engineNodes = {
        oscBankA,
        oscBankB,
        oscOvertone,
        noiseSource,
        noiseFilter,
        pulseMod,
        headerEq,
        lowpass,
        masterEngineGain
      };
    }

    setEnginePitch(baseFreq, vol = 0.22, filterFreq = 980, glide = 0.12) {
      if (!this.ctx || !this.engineNodes) return;
      const now = this.ctx.currentTime;
      const n = this.engineNodes;

      n.oscBankA.frequency.setTargetAtTime(baseFreq, now, glide);
      n.oscBankB.frequency.setTargetAtTime(baseFreq * 1.006, now, glide);
      n.oscOvertone.frequency.setTargetAtTime(baseFreq * 2.003, now, glide);
      n.pulseMod.frequency.setTargetAtTime(baseFreq, now, glide);

      n.noiseFilter.frequency.setTargetAtTime(Math.min(1150, Math.max(260, baseFreq * 4.4)), now, glide);
      n.headerEq.frequency.setTargetAtTime(Math.min(780, Math.max(380, baseFreq * 4.2)), now, glide);
      n.lowpass.frequency.setTargetAtTime(filterFreq, now, glide);
      n.masterEngineGain.gain.setTargetAtTime(vol, now, glide);
    }

    playGearShiftPop() {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.masterGain || !this.whiteNoiseBuffer) return;

      const now = this.ctx.currentTime;

      const popNoise = this.ctx.createBufferSource();
      popNoise.buffer = this.whiteNoiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(190, now + 0.09);
      filter.Q.value = 1.4;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

      popNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      popNoise.start(now);
      popNoise.stop(now + 0.1);
    }

    stopEngineHum() {
      if (!this.engineNodes || !this.ctx) return;
      const n = this.engineNodes;
      this.engineNodes = null;
      try {
        const now = this.ctx.currentTime;
        n.masterEngineGain.gain.cancelScheduledValues(now);
        n.masterEngineGain.gain.setTargetAtTime(0.0001, now, 0.04);
        const stopAt = now + 0.14;
        n.oscBankA.stop(stopAt);
        n.oscBankB.stop(stopAt);
        n.oscOvertone.stop(stopAt);
        n.noiseSource.stop(stopAt);
        n.pulseMod.stop(stopAt);
      } catch (_) {
        // Ignore if already stopped
      }
    }

    playBoost() {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.masterGain || !this.whiteNoiseBuffer) return;

      const now = this.ctx.currentTime;

      const turboAir = this.ctx.createBufferSource();
      turboAir.buffer = this.whiteNoiseBuffer;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(850, now);
      bandpass.frequency.exponentialRampToValueAtTime(2650, now + 0.28);
      bandpass.frequency.exponentialRampToValueAtTime(1100, now + 0.62);
      bandpass.Q.value = 2.2;

      const airGain = this.ctx.createGain();
      airGain.gain.setValueAtTime(0.01, now);
      airGain.gain.linearRampToValueAtTime(0.2, now + 0.18);
      airGain.gain.exponentialRampToValueAtTime(0.001, now + 0.64);

      const flutter = this.ctx.createOscillator();
      const flutterGain = this.ctx.createGain();
      flutter.type = "sine";
      flutter.frequency.setValueAtTime(24, now + 0.26);
      flutterGain.gain.setValueAtTime(0.0, now);
      flutterGain.gain.linearRampToValueAtTime(0.07, now + 0.28);
      flutterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);

      flutter.connect(flutterGain);
      flutterGain.connect(airGain.gain);

      turboAir.connect(bandpass);
      bandpass.connect(airGain);
      airGain.connect(this.masterGain);

      turboAir.start(now);
      turboAir.stop(now + 0.66);
      flutter.start(now + 0.24);
      flutter.stop(now + 0.64);
    }

    playNitroIgnition() {
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.masterGain || !this.whiteNoiseBuffer) return;

      const now = this.ctx.currentTime;

      const bangOsc = this.ctx.createOscillator();
      const bangGain = this.ctx.createGain();
      bangOsc.type = "sawtooth";
      bangOsc.frequency.setValueAtTime(110, now);
      bangOsc.frequency.exponentialRampToValueAtTime(34, now + 0.14);
      bangGain.gain.setValueAtTime(0.32, now);
      bangGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      bangOsc.connect(bangGain);
      bangGain.connect(this.masterGain);
      bangOsc.start(now);
      bangOsc.stop(now + 0.18);

      const jetNoise = this.ctx.createBufferSource();
      jetNoise.buffer = this.whiteNoiseBuffer;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(550, now);
      bandpass.frequency.exponentialRampToValueAtTime(1950, now + 0.45);
      bandpass.frequency.exponentialRampToValueAtTime(850, now + 1.6);
      bandpass.Q.value = 1.0;

      const jetGain = this.ctx.createGain();
      jetGain.gain.setValueAtTime(0.01, now);
      jetGain.gain.linearRampToValueAtTime(0.28, now + 0.1);
      jetGain.gain.exponentialRampToValueAtTime(0.001, now + 1.65);

      jetNoise.connect(bandpass);
      bandpass.connect(jetGain);
      jetGain.connect(this.masterGain);
      jetNoise.start(now);
      jetNoise.stop(now + 1.68);
    }

    playCrash() {
      this.stopEngineHum();
      if (this.muted) return;
      this.init();
      if (!this.ctx || !this.masterGain || !this.whiteNoiseBuffer) return;

      const now = this.ctx.currentTime;

      // 1. Tire lock-up screech at barrier impact (0.00s -> 0.14s)
      const screechNoise = this.ctx.createBufferSource();
      screechNoise.buffer = this.whiteNoiseBuffer;

      const screechFilter = this.ctx.createBiquadFilter();
      screechFilter.type = "bandpass";
      screechFilter.frequency.setValueAtTime(2350, now);
      screechFilter.frequency.exponentialRampToValueAtTime(1320, now + 0.14);
      screechFilter.Q.value = 9.0;

      const screechGain = this.ctx.createGain();
      screechGain.gain.setValueAtTime(0.001, now);
      screechGain.gain.linearRampToValueAtTime(0.13, now + 0.018);
      screechGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      screechNoise.connect(screechFilter);
      screechFilter.connect(screechGain);
      screechGain.connect(this.masterGain);
      screechNoise.start(now);
      screechNoise.stop(now + 0.16);

      // 2. Heavy bumper & chassis impact punch (0.015s -> 0.40s)
      const impactOsc = this.ctx.createOscillator();
      const impactSub = this.ctx.createOscillator();
      const impactShaper = this.ctx.createWaveShaper();
      const impactGain = this.ctx.createGain();

      impactOsc.type = "triangle";
      impactSub.type = "sine";

      impactOsc.frequency.setValueAtTime(155, now + 0.015);
      impactOsc.frequency.exponentialRampToValueAtTime(28, now + 0.36);

      impactSub.frequency.setValueAtTime(88, now + 0.015);
      impactSub.frequency.exponentialRampToValueAtTime(22, now + 0.38);

      impactShaper.curve = this.exhaustCurve;

      impactGain.gain.setValueAtTime(0.001, now + 0.015);
      impactGain.gain.linearRampToValueAtTime(0.38, now + 0.028);
      impactGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      impactOsc.connect(impactShaper);
      impactSub.connect(impactShaper);
      impactShaper.connect(impactGain);
      impactGain.connect(this.masterGain);

      impactOsc.start(now + 0.015);
      impactSub.start(now + 0.015);
      impactOsc.stop(now + 0.42);
      impactSub.stop(now + 0.42);

      // 3A. Sheet-metal crumple & metallic clang partials (0.02s -> 0.48s)
      const metalFreqs = [312, 524, 818, 1340];
      const metalShaper = this.ctx.createWaveShaper();
      metalShaper.curve = this.exhaustCurve;

      const metalFilter = this.ctx.createBiquadFilter();
      metalFilter.type = "bandpass";
      metalFilter.frequency.setValueAtTime(920, now + 0.02);
      metalFilter.frequency.exponentialRampToValueAtTime(340, now + 0.46);
      metalFilter.Q.value = 1.4;

      const metalGain = this.ctx.createGain();
      metalGain.gain.setValueAtTime(0.001, now + 0.02);
      metalGain.gain.linearRampToValueAtTime(0.21, now + 0.035);
      metalGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

      metalShaper.connect(metalFilter);
      metalFilter.connect(metalGain);
      metalGain.connect(this.masterGain);

      metalFreqs.forEach((f, idx) => {
        const mOsc = this.ctx.createOscillator();
        mOsc.type = idx % 2 === 0 ? "sawtooth" : "square";
        mOsc.frequency.setValueAtTime(f, now + 0.02);
        mOsc.frequency.exponentialRampToValueAtTime(f * 0.64, now + 0.44);
        mOsc.connect(metalShaper);
        mOsc.start(now + 0.02);
        mOsc.stop(now + 0.48);
      });

      // 3B. Plastic/glass debris scatter across asphalt (0.08s -> 0.72s)
      if (this.debrisNoiseBuffer) {
        const debris = this.ctx.createBufferSource();
        debris.buffer = this.debrisNoiseBuffer;

        const debrisHp = this.ctx.createBiquadFilter();
        debrisHp.type = "highpass";
        debrisHp.frequency.setValueAtTime(1900, now + 0.08);

        const debrisGain = this.ctx.createGain();
        debrisGain.gain.setValueAtTime(0.001, now + 0.08);
        debrisGain.gain.linearRampToValueAtTime(0.24, now + 0.12);
        debrisGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

        debris.connect(debrisHp);
        debrisHp.connect(debrisGain);
        debrisGain.connect(this.masterGain);
        debris.start(now + 0.08);
        debris.stop(now + 0.74);
      }

      // 4A. Engine mechanical choke & stall clunk (0.16s -> 0.78s)
      const stallOsc = this.ctx.createOscillator();
      const stallChop = this.ctx.createOscillator();
      const stallChopGain = this.ctx.createGain();
      const stallFilter = this.ctx.createBiquadFilter();
      const stallGain = this.ctx.createGain();

      stallOsc.type = "sawtooth";
      stallOsc.frequency.setValueAtTime(72, now + 0.16);
      stallOsc.frequency.exponentialRampToValueAtTime(17, now + 0.76);

      stallChop.type = "square";
      stallChop.frequency.setValueAtTime(16, now + 0.16);
      stallChop.frequency.linearRampToValueAtTime(6, now + 0.76);
      stallChopGain.gain.setValueAtTime(0.09, now + 0.16);

      stallFilter.type = "lowpass";
      stallFilter.frequency.setValueAtTime(420, now + 0.16);
      stallFilter.frequency.exponentialRampToValueAtTime(120, now + 0.76);

      stallGain.gain.setValueAtTime(0.001, now + 0.16);
      stallGain.gain.linearRampToValueAtTime(0.18, now + 0.22);
      stallGain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);

      stallChop.connect(stallChopGain);
      stallChopGain.connect(stallGain.gain);

      stallOsc.connect(stallFilter);
      stallFilter.connect(stallGain);
      stallGain.connect(this.masterGain);

      stallOsc.start(now + 0.16);
      stallChop.start(now + 0.16);
      stallOsc.stop(now + 0.8);
      stallChop.stop(now + 0.8);

      // 4B. Pressurized radiator steam hiss matching hood smoke (0.24s -> 1.65s)
      const steamNoise = this.ctx.createBufferSource();
      steamNoise.buffer = this.whiteNoiseBuffer;

      const steamBand = this.ctx.createBiquadFilter();
      steamBand.type = "bandpass";
      steamBand.frequency.setValueAtTime(3400, now + 0.24);
      steamBand.frequency.exponentialRampToValueAtTime(2200, now + 1.62);
      steamBand.Q.value = 2.0;

      const steamGain = this.ctx.createGain();
      steamGain.gain.setValueAtTime(0.001, now + 0.24);
      steamGain.gain.linearRampToValueAtTime(0.11, now + 0.38);
      steamGain.gain.exponentialRampToValueAtTime(0.001, now + 1.65);

      steamNoise.connect(steamBand);
      steamBand.connect(steamGain);
      steamGain.connect(this.masterGain);
      steamNoise.start(now + 0.24);
      steamNoise.stop(now + 1.68);
    }

    playFinale() {
      this.stopEngineHum();
    }
  }

  const sfx = new SoundEngine();

  // =========================================================
  // DOM & Canvas Setup
  // =========================================================
  const canvas = document.getElementById("roadtrip-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const storyPanel = document.querySelector(".story-panel");
  const rampStatusBadge = document.getElementById("ramp-status-badge");
  const popupBadge = document.getElementById("popup-badge");
  const popupTitle = document.getElementById("popup-title");
  const popupDesc = document.getElementById("popup-description");
  const popupTag = document.getElementById("popup-tag");
  const driveStatus = document.getElementById("drive-status");
  const actionBtn = document.getElementById("resume-drive-btn");
  const finaleProjectsLink = document.getElementById("finale-projects-link");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const stopTabs = document.querySelectorAll(".stop-tab");

  let width = 0;
  let height = 0;

  // Keep parent container and canvas tightly synced so no empty frame appears below on mobile
  function resizeCanvas() {
    const parent = canvas.parentElement;
    if (!parent) return;

    if (window.innerWidth <= 560) {
      parent.style.height = "235px";
      parent.style.minHeight = "235px";
    } else if (window.innerWidth <= 860) {
      parent.style.height = "285px";
      parent.style.minHeight = "285px";
    } else {
      parent.style.height = "";
      parent.style.minHeight = "";
    }

    const rect = parent.getBoundingClientRect();
    width = Math.max(240, rect.width);
    height = Math.max(180, rect.height);
    canvas.width = width;
    canvas.height = height;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Game Phases: "ready" | "cruising" | "launching" | "airborne" | "landing" | "finishing" | "sunset_dash" | "finale" | "broken"
  let drivePhase = "ready";
  let phaseTimer = 0;
  let activeChapterIndex = 0;
  let nextRampIndex = 0;
  let lastCheckpointRamp = 0;
  const unlockedChapters = [false, false, false, false];

  let roadScroll = 0;
  let skyTime = 0;
  let segmentDistance = 0;
  let cruiseDriveTime = 0;
  let currentGear = 1;
  let sunsetProgress = 0;
  let carGoneIntoSunset = false;
  let carOffsetX = 0;
  let carJumpHeight = 0;
  let carPitchScale = 1;
  let crashTilt = 0;

  let obstacles = [];
  const keys = { left: false, right: false };
  const particles = [];

  const palms = [
    { z: 0.12, side: -1, heightMult: 1.18, lean: -26, fronds: 7, spread: 1.05 },
    { z: 0.28, side: 1,  heightMult: 0.86, lean: 18,  fronds: 5, spread: 0.9 },
    { z: 0.45, side: -1, heightMult: 0.95, lean: -14, fronds: 6, spread: 1.12 },
    { z: 0.62, side: 1,  heightMult: 1.24, lean: 28,  fronds: 7, spread: 1.0 },
    { z: 0.79, side: -1, heightMult: 1.06, lean: -22, fronds: 6, spread: 0.95 },
    { z: 0.94, side: 1,  heightMult: 0.92, lean: 15,  fronds: 5, spread: 1.08 }
  ];

  function getContinuousEngineTelemetry(timeSec) {
    const gears = [
      { gear: 1, start: 0.0,  dur: 4.2, minFreq: 68,  maxFreq: 146, filterMin: 680,  filterMax: 1320 },
      { gear: 2, start: 4.2,  dur: 5.2, minFreq: 96,  maxFreq: 158, filterMin: 820,  filterMax: 1450 },
      { gear: 3, start: 9.4,  dur: 6.2, minFreq: 112, maxFreq: 168, filterMin: 920,  filterMax: 1560 },
      { gear: 4, start: 15.6, dur: 7.4, minFreq: 124, maxFreq: 176, filterMin: 1020, filterMax: 1650 }
    ];

    for (let i = 0; i < gears.length; i++) {
      const g = gears[i];
      if (timeSec < g.start + g.dur) {
        const rawT = Math.max(0, Math.min(1, (timeSec - g.start) / g.dur));
        const powerT = 1 - Math.pow(1 - rawT, 1.65);
        return {
          gear: g.gear,
          freq: g.minFreq + powerT * (g.maxFreq - g.minFreq),
          filter: g.filterMin + powerT * (g.filterMax - g.filterMin)
        };
      }
    }

    const topT = Math.min(1, (timeSec - 23.0) / 6.0);
    return {
      gear: 5,
      freq: 138 + topT * 42,
      filter: 1140 + topT * 560
    };
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const nextMuted = !sfx.muted;
      const isActivelyDriving =
        drivePhase === "cruising" ||
        drivePhase === "launching" ||
        drivePhase === "airborne" ||
        drivePhase === "landing" ||
        drivePhase === "finishing" ||
        drivePhase === "sunset_dash";

      sfx.setMuted(nextMuted, isActivelyDriving);
      soundToggleBtn.textContent = nextMuted ? "Sound: OFF" : "Sound: ON";
      soundToggleBtn.setAttribute("aria-pressed", String(!nextMuted));
    });
  }

  function isLeftKey(e) {
    return (
      e.code === "ArrowLeft" ||
      e.code === "KeyA" ||
      e.key === "ArrowLeft" ||
      e.key === "a" ||
      e.key === "A" ||
      e.key === "ф" ||
      e.key === "Ф"
    );
  }

  function isRightKey(e) {
    return (
      e.code === "ArrowRight" ||
      e.code === "KeyD" ||
      e.key === "ArrowRight" ||
      e.key === "d" ||
      e.key === "D" ||
      e.key === "в" ||
      e.key === "В"
    );
  }

  function handlePrimaryAction() {
    if (drivePhase === "ready" || drivePhase === "broken") {
      startFromCheckpoint(false);
    } else if (drivePhase === "finale") {
      startFromCheckpoint(true);
    } else if (drivePhase === "airborne") {
      startLanding();
    }
  }

  window.addEventListener("keydown", (e) => {
    if (isLeftKey(e)) {
      if (e.code === "ArrowLeft") e.preventDefault();
      keys.left = true;
    }
    if (isRightKey(e)) {
      if (e.code === "ArrowRight") e.preventDefault();
      keys.right = true;
    }
    if ((e.code === "Enter" || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      handlePrimaryAction();
    }
  });

  window.addEventListener("keyup", (e) => {
    if (isLeftKey(e)) keys.left = false;
    if (isRightKey(e)) keys.right = false;
  });

  window.addEventListener("blur", () => {
    keys.left = false;
    keys.right = false;
  });

  // Responsive Touch & Pointer Steering (hold left/right half OR slide thumb left/right)
  function applySteerFromClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const relX = (clientX - rect.left) / Math.max(1, rect.width);
    if (relX < 0.5) {
      keys.left = true;
      keys.right = false;
    } else {
      keys.right = true;
      keys.left = false;
    }
  }

  canvas.addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
      if (e.touches && e.touches.length > 0) {
        applySteerFromClientX(e.touches[0].clientX);
      }
    },
    { passive: false }
  );

  canvas.addEventListener(
    "touchmove",
    (e) => {
      e.preventDefault();
      if (e.touches && e.touches.length > 0) {
        applySteerFromClientX(e.touches[0].clientX);
      }
    },
    { passive: false }
  );

  canvas.addEventListener("touchend", () => {
    keys.left = false;
    keys.right = false;
  });

  canvas.addEventListener("touchcancel", () => {
    keys.left = false;
    keys.right = false;
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch") return;
    applySteerFromClientX(e.clientX);
  });

  window.addEventListener("pointerup", () => {
    keys.left = false;
    keys.right = false;
  });

  // Slightly wider road proportion on mobile so dodging around center barriers has generous room
  function getRoadHalfWidthAtY(y, horizonY) {
    const isNarrow = width < 580;
    const topHalfW = width * (isNarrow ? 0.068 : 0.055);
    const botHalfW = width * (isNarrow ? 0.45 : 0.39);
    const ratio = Math.max(0, Math.min(1, (y - horizonY) / (height - horizonY)));
    return topHalfW + ratio * (botHalfW - topHalfW);
  }

  function getLaneCenterX(laneOffset, y, horizonY) {
    const roadHalfW = getRoadHalfWidthAtY(y, horizonY);
    const laneSpread = width < 580 ? 0.78 : 0.72;
    return width * 0.5 + laneOffset * (roadHalfW * laneSpread);
  }

  // Proportionally scale car & hitbox down on narrow mobile screens
  function getMobileCarScale(horizonY) {
    const roadY = height * 0.85;
    const roadHalfW = getRoadHalfWidthAtY(roadY, horizonY);
    return Math.min(1, Math.max(0.56, roadHalfW / 185));
  }

  function spawnObstaclesForStretch() {
    obstacles = [];
    const lanes = [-0.62, 0, 0.62];
    const firstLane = lanes[Math.floor(Math.random() * lanes.length)];
    let secondLane = lanes[Math.floor(Math.random() * lanes.length)];
    if (secondLane === firstLane) {
      secondLane = lanes[(lanes.indexOf(firstLane) + 1) % lanes.length];
    }

    obstacles.push({ spawnAt: 0.14, z: 0, lane: firstLane, active: false });
    obstacles.push({ spawnAt: 0.46, z: 0, lane: secondLane, active: false });
  }

  function refreshTabsUI(highlightIdx = -1) {
    stopTabs.forEach((tab, idx) => {
      const isUnlocked = unlockedChapters[idx];
      tab.classList.toggle("locked", !isUnlocked);
      tab.classList.toggle("active", isUnlocked && idx === highlightIdx);
      tab.title = isUnlocked
        ? `Read Chapter ${idx + 1}`
        : `Locked — Reach Boost Ramp ${idx + 1}`;
    });
  }

  function setPanelReadyState() {
    storyPanel.classList.remove("airborne-highlight", "breakdown-highlight", "finale-highlight");
    finaleProjectsLink.classList.add("hidden");
    rampStatusBadge.textContent = "Ready to Drive";
    popupBadge.textContent = "Mission Brief · 4 Boost Ramps";
    popupTitle.textContent = "Reach the First Boost Ramp";
    popupDesc.textContent =
      "My background chapters unlock as you launch off each Boost Ramp. Each ramp also saves a checkpoint, so if you hit a barrier later on, you can restart right from your last checkpoint.";
    popupTag.textContent = "Steer: ← / →, A / D or Tap Left / Right";
    actionBtn.textContent = "Start Drive →";
    actionBtn.classList.remove("hidden");
    driveStatus.textContent = 'Parked at the starting line — Press "Start Drive" or Enter to begin.';
    refreshTabsUI(-1);
  }

  function setPanelCruisingState(rampIdx) {
    storyPanel.classList.remove("airborne-highlight", "breakdown-highlight", "finale-highlight");
    finaleProjectsLink.classList.add("hidden");
    const checkpointLabel = lastCheckpointRamp > 0 ? `Checkpoint ${lastCheckpointRamp} Active · ` : "";
    rampStatusBadge.textContent = `Heading to Boost ${rampIdx + 1}`;
    popupBadge.textContent = `${checkpointLabel}Target: Boost Ramp ${rampIdx + 1} of 4`;
    popupTitle.textContent = `Reach Boost Ramp ${rampIdx + 1} to Unlock`;
    popupDesc.textContent =
      `Steer left or right to dodge the road barriers ahead. Once your car launches off Boost Ramp ${rampIdx + 1}, the next chapter about me will unlock here and save your checkpoint.`;
    popupTag.textContent = "Dodge barriers · Aim for the Boost Ramp";
    actionBtn.classList.add("hidden");
    driveStatus.textContent = `Cruising toward Boost Ramp ${rampIdx + 1}... (Steer Left / Right)`;
    refreshTabsUI(-1);
  }

  function setPanelAirborneChapter(chapterIdx) {
    activeChapterIndex = chapterIdx;
    unlockedChapters[chapterIdx] = true;
    const isFinalRamp = chapterIdx === chapters.length - 1;
    lastCheckpointRamp = isFinalRamp ? chapters.length : chapterIdx + 1;

    const data = chapters[chapterIdx];
    storyPanel.classList.remove("breakdown-highlight", "finale-highlight");
    storyPanel.classList.add("airborne-highlight");
    finaleProjectsLink.classList.add("hidden");

    rampStatusBadge.textContent = isFinalRamp
      ? "Airborne · Final Boost 4!"
      : `Airborne · Checkpoint ${chapterIdx + 1} Saved`;
    popupBadge.textContent = data.badge;
    popupTitle.textContent = data.title;
    popupDesc.textContent = data.description;
    popupTag.textContent = data.tag;
    actionBtn.textContent = isFinalRamp ? "Land at Finish Line →" : "Land & Keep Driving →";
    actionBtn.classList.remove("hidden");
    driveStatus.textContent = isFinalRamp
      ? "Final Boost cleared! Tap the button to cross the Sunset Finish Line."
      : `Mid-Air Boost ${chapterIdx + 1}! Tap the button to land and keep driving.`;
    refreshTabsUI(chapterIdx);
  }

  function showFinaleStoryPanel() {
    storyPanel.classList.remove("airborne-highlight", "breakdown-highlight");
    storyPanel.classList.add("finale-highlight");
    rampStatusBadge.textContent = "Route Complete · 4 / 4";
    popupBadge.textContent = "Sunset Finish Line · All Chapters Unlocked";
    popupTitle.textContent = "Now You Know Azad!";
    popupDesc.textContent =
      "Thanks for driving the Sunset Boost Highway—from competitive swimming and 3rd-category chess to studying at MTK and Electrical & Electronics Engineering at ADA University, plus cooking. You can click numbers 1–4 above anytime to revisit any chapter, or check out my university projects next.";
    popupTag.textContent = "Click 1–4 above to review any chapter";
    actionBtn.textContent = "Drive Again ↻";
    actionBtn.classList.remove("hidden");
    finaleProjectsLink.classList.remove("hidden");
    driveStatus.textContent = "Blue flames ignited — speeding off into the sunset!";
    refreshTabsUI(-1);
  }

  function startSunsetDash() {
    drivePhase = "sunset_dash";
    sunsetProgress = 0;
    carGoneIntoSunset = false;
    sfx.playNitroIgnition();
    sfx.setEnginePitch(196, 0.28, 1850, 0.12);
    showFinaleStoryPanel();
  }

  function completeSunsetFinale() {
    drivePhase = "finale";
    carGoneIntoSunset = true;
    sfx.playFinale();
    driveStatus.textContent = "Route complete! Driven off into the sunset.";
  }

  function triggerBreakdown() {
    drivePhase = "broken";
    crashTilt = carOffsetX >= 0 ? 0.09 : -0.09;
    carJumpHeight = 0;
    carPitchScale = 1;
    sfx.playCrash();

    storyPanel.classList.remove("airborne-highlight", "finale-highlight");
    storyPanel.classList.add("breakdown-highlight");
    finaleProjectsLink.classList.add("hidden");

    if (lastCheckpointRamp > 0) {
      rampStatusBadge.textContent = `Breakdown · Checkpoint ${lastCheckpointRamp} Saved`;
      popupBadge.textContent = "Collision · Hazard Lights Active";
      popupTitle.textContent = "Your Car Hit a Road Barrier!";
      popupDesc.textContent =
        `Your progress is safe at Checkpoint ${lastCheckpointRamp}. Tap Restart below to resume from your last checkpoint and head straight for Boost Ramp ${lastCheckpointRamp + 1}.`;
      popupTag.textContent = `Saved Progress: Chapters 1–${lastCheckpointRamp} Unlocked`;
      actionBtn.textContent = `Restart from Checkpoint ${lastCheckpointRamp} ↻`;
      driveStatus.textContent = `Car damaged! Tap Restart to resume from Checkpoint ${lastCheckpointRamp}.`;
    } else {
      rampStatusBadge.textContent = "Car Broken Down";
      popupBadge.textContent = "Collision · Hazard Lights Active";
      popupTitle.textContent = "Your Car Hit a Road Barrier!";
      popupDesc.textContent =
        "Watch out for the striped road barriers. Steer left or right to pass around them, then launch off Boost Ramp 1 to unlock the first chapter and save your checkpoint.";
      popupTag.textContent = "Tap Restart below to try again";
      actionBtn.textContent = "Restart Drive ↻";
      driveStatus.textContent = "Car damaged! Tap Restart Drive to start over.";
    }

    actionBtn.classList.remove("hidden");
  }

  function startFromCheckpoint(fullReset = false) {
    if (fullReset) {
      lastCheckpointRamp = 0;
      for (let i = 0; i < unlockedChapters.length; i++) unlockedChapters[i] = false;
    }
    nextRampIndex = lastCheckpointRamp;
    activeChapterIndex = lastCheckpointRamp;
    segmentDistance = 0;
    sunsetProgress = 0;
    carGoneIntoSunset = false;
    cruiseDriveTime = lastCheckpointRamp * 5.2;
    const initialTelemetry = getContinuousEngineTelemetry(cruiseDriveTime);
    currentGear = initialTelemetry.gear;
    carOffsetX = 0;
    carJumpHeight = 0;
    carPitchScale = 1;
    crashTilt = 0;
    particles.length = 0;
    spawnObstaclesForStretch();
    drivePhase = "cruising";

    sfx.playStart(initialTelemetry.freq);
    setPanelCruisingState(nextRampIndex);
  }

  function startJump(chapterIdx) {
    activeChapterIndex = chapterIdx;
    drivePhase = "launching";
    phaseTimer = 0;
    obstacles = [];
    sfx.playBoost();

    const currentTelemetry = getContinuousEngineTelemetry(cruiseDriveTime);
    sfx.setEnginePitch(currentTelemetry.freq + 14, 0.16, currentTelemetry.filter + 180, 0.16);
    setPanelAirborneChapter(chapterIdx);
  }

  function startLanding() {
    drivePhase = "landing";
    phaseTimer = 0;
    segmentDistance = 0;
    obstacles = [];

    if (activeChapterIndex === chapters.length - 1) {
      rampStatusBadge.textContent = "Approaching Finish Line";
      driveStatus.textContent = "Approaching the Sunset Finish Line...";
      actionBtn.classList.add("hidden");
    } else {
      nextRampIndex = lastCheckpointRamp;
      spawnObstaclesForStretch();
      const currentTelemetry = getContinuousEngineTelemetry(cruiseDriveTime);
      sfx.setEnginePitch(currentTelemetry.freq, 0.22, currentTelemetry.filter, 0.12);
      setPanelCruisingState(nextRampIndex);
    }
  }

  stopTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.stop);
      if (!unlockedChapters[idx]) return;
      const data = chapters[idx];
      popupBadge.textContent = data.badge;
      popupTitle.textContent = data.title;
      popupDesc.textContent = data.description;
      popupTag.textContent = data.tag;
      refreshTabsUI(idx);
    });
  });

  actionBtn.addEventListener("click", () => {
    actionBtn.blur();
    handlePrimaryAction();
  });

  function drawSkyAndScenery(horizonY) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, "#0b1033");
    skyGrad.addColorStop(0.35, "#471d7c");
    skyGrad.addColorStop(0.7, "#e62e8a");
    skyGrad.addColorStop(1, "#ffaa3b");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, horizonY);

    ctx.save();
    const drift = Math.sin(skyTime * 0.3) * 14;
    ctx.fillStyle = "rgba(255, 110, 166, 0.22)";
    ctx.beginPath();
    ctx.ellipse(width * 0.25 + drift, horizonY * 0.34, width * 0.24, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(width * 0.72 - drift, horizonY * 0.26, width * 0.28, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 185, 80, 0.2)";
    ctx.beginPath();
    ctx.ellipse(width * 0.52 + drift * 0.6, horizonY * 0.56, width * 0.34, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const sunRadius = Math.min(width, height) * 0.17;
    const sunX = width * 0.5;
    const sunY = horizonY - sunRadius * 0.28;

    const sunGrad = ctx.createLinearGradient(0, sunY - sunRadius, 0, sunY + sunRadius);
    sunGrad.addColorStop(0, "#ffe66d");
    sunGrad.addColorStop(0.55, "#ff7b54");
    sunGrad.addColorStop(1, "#e62e8a");

    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fillStyle = sunGrad;
    ctx.shadowColor = "rgba(255, 170, 59, 0.85)";
    ctx.shadowBlur = 34;
    ctx.fill();

    ctx.clip();
    ctx.fillStyle = "rgba(180, 38, 118, 0.42)";
    for (let i = 0; i < 4; i++) {
      const sliceY = sunY + sunRadius * (0.18 + i * 0.18);
      const sliceH = 2 + i * 1.3;
      ctx.fillRect(sunX - sunRadius, sliceY, sunRadius * 2, sliceH);
    }
    ctx.restore();

    ctx.fillStyle = "#19113b";
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(0, horizonY - 22);
    ctx.lineTo(width * 0.14, horizonY - 40);
    ctx.lineTo(width * 0.28, horizonY - 18);
    ctx.lineTo(width * 0.41, horizonY - 29);
    ctx.lineTo(width * 0.5, horizonY - 12);
    ctx.lineTo(width * 0.63, horizonY - 33);
    ctx.lineTo(width * 0.78, horizonY - 20);
    ctx.lineTo(width * 0.91, horizonY - 44);
    ctx.lineTo(width, horizonY - 24);
    ctx.lineTo(width, horizonY);
    ctx.closePath();
    ctx.fill();
  }

  function drawHighway(horizonY) {
    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, height);
    groundGrad.addColorStop(0, "#231345");
    groundGrad.addColorStop(1, "#0b0921");
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, width, height - horizonY);

    ctx.strokeStyle = "rgba(230, 46, 138, 0.14)";
    ctx.lineWidth = 1;
    for (let g = 1; g <= 6; g++) {
      const p = (g / 6) * (g / 6);
      const gy = horizonY + p * (height - horizonY);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }

    const centerX = width * 0.5;
    const topHalfW = getRoadHalfWidthAtY(horizonY, horizonY);
    const botHalfW = getRoadHalfWidthAtY(height, horizonY);

    ctx.beginPath();
    ctx.moveTo(centerX - topHalfW, horizonY);
    ctx.lineTo(centerX + topHalfW, horizonY);
    ctx.lineTo(centerX + botHalfW, height);
    ctx.lineTo(centerX - botHalfW, height);
    ctx.closePath();
    ctx.fillStyle = "#15122e";
    ctx.fill();

    ctx.save();
    ctx.strokeStyle = "#e62e8a";
    ctx.shadowColor = "#e62e8a";
    ctx.shadowBlur = 10;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX - topHalfW, horizonY);
    ctx.lineTo(centerX - botHalfW, height);
    ctx.moveTo(centerX + topHalfW, horizonY);
    ctx.lineTo(centerX + botHalfW, height);
    ctx.stroke();
    ctx.restore();

    const segments = 10;
    for (let i = 0; i < segments; i++) {
      const t1 = ((i + roadScroll) % segments) / segments;
      const t2 = Math.min(1, t1 + 0.045);
      const p1 = t1 * t1;
      const p2 = t2 * t2;

      const y1 = horizonY + p1 * (height - horizonY);
      const y2 = horizonY + p2 * (height - horizonY);

      ctx.strokeStyle = "#ffaa3b";
      ctx.lineWidth = 2 + p1 * 4.5;
      ctx.beginPath();
      ctx.moveTo(centerX, y1);
      ctx.lineTo(centerX, y2);
      ctx.stroke();

      const halfW = getRoadHalfWidthAtY(y1, horizonY);
      const postH = 4 + p1 * 17;
      const postW = 2 + p1 * 3.5;
      const offsetOut = 6 + p1 * 12;

      ctx.fillStyle = "#1e1a42";
      ctx.fillRect(centerX - halfW - offsetOut - postW, y1 - postH, postW, postH);
      ctx.fillRect(centerX + halfW + offsetOut, y1 - postH, postW, postH);

      ctx.fillStyle = "#ffaa3b";
      ctx.fillRect(centerX - halfW - offsetOut - postW, y1 - postH, postW, Math.max(2, postH * 0.28));
      ctx.fillRect(centerX + halfW + offsetOut, y1 - postH, postW, Math.max(2, postH * 0.28));
    }
  }

  function drawPalmTree(x, y, scale, palm) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale * palm.heightMult);

    const topX = palm.lean;
    const topY = -148;

    ctx.strokeStyle = "#09071a";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(palm.lean * 0.35, -74, topX, topY);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 170, 59, 0.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-palm.side * 2, -4);
    ctx.quadraticCurveTo(palm.lean * 0.35 - palm.side * 2, -74, topX - palm.side * 2, topY + 2);
    ctx.stroke();

    ctx.fillStyle = "#09071a";
    for (let f = 0; f < palm.fronds; f++) {
      const t = palm.fronds === 1 ? 0.5 : f / (palm.fronds - 1);
      const angle = (-2.6 + t * 3.5) * palm.spread;
      const frondLen = 26 + (f % 2) * 6;

      ctx.save();
      ctx.translate(topX, topY);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(frondLen, 2, frondLen, 4.5, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  function getObstacleScreenBox(obs, horizonY) {
    const p = obs.z * obs.z;
    const y = horizonY + p * (height * 0.85 - horizonY);
    const roadHalfW = getRoadHalfWidthAtY(y, horizonY);
    const centerX = getLaneCenterX(obs.lane, y, horizonY);
    const widthRatio = width < 580 ? 0.33 : 0.40;
    const obsW = Math.max(12, roadHalfW * widthRatio);
    const obsH = Math.max(6, p * 22);
    return { centerX, y, obsW, obsH, p };
  }

  function drawRoadObstacles(horizonY) {
    obstacles.forEach((obs) => {
      if (!obs.active || obs.z <= 0.02 || obs.z > 1.08) return;

      const { centerX: obsX, y, obsW, obsH, p } = getObstacleScreenBox(obs, horizonY);

      ctx.save();
      ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
      ctx.fillRect(obsX - obsW * 0.52, y - 2, obsW * 1.04, 4);

      ctx.fillStyle = "#ff6363";
      ctx.beginPath();
      ctx.roundRect(obsX - obsW * 0.5, y - obsH, obsW, obsH, 3);
      ctx.fill();

      ctx.fillStyle = "#ffe066";
      ctx.fillRect(obsX - obsW * 0.34, y - obsH * 0.72, obsW * 0.68, obsH * 0.44);

      const blink = Math.sin(skyTime * 10) > 0;
      ctx.fillStyle = blink ? "#ffaa3b" : "#e62e8a";
      ctx.beginPath();
      ctx.arc(obsX, y - obsH - Math.max(2, p * 3), Math.max(2, p * 4), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawBoostRampOrFinish(horizonY) {
    if (
      drivePhase === "ready" ||
      drivePhase === "airborne" ||
      drivePhase === "sunset_dash" ||
      drivePhase === "finale"
    ) {
      return;
    }

    if (drivePhase === "finishing") {
      const progress = Math.min(1.05, segmentDistance / 0.85);
      const p = progress * progress;
      const y = horizonY + p * (height * 0.86 - horizonY);
      const roadHalfW = getRoadHalfWidthAtY(y, horizonY);
      const centerX = width * 0.5;
      const archH = Math.max(28, p * 125);
      const pillarW = Math.max(4, p * 12);

      ctx.save();
      ctx.fillStyle = "#161233";
      ctx.strokeStyle = "#ffaa3b";
      ctx.lineWidth = 2;
      ctx.fillRect(centerX - roadHalfW - pillarW * 0.5, y - archH, pillarW, archH);
      ctx.strokeRect(centerX - roadHalfW - pillarW * 0.5, y - archH, pillarW, archH);

      ctx.fillRect(centerX + roadHalfW - pillarW * 0.5, y - archH, pillarW, archH);
      ctx.strokeRect(centerX + roadHalfW - pillarW * 0.5, y - archH, pillarW, archH);

      const bannerH = Math.max(10, p * 28);
      const bannerGrad = ctx.createLinearGradient(centerX - roadHalfW, 0, centerX + roadHalfW, 0);
      bannerGrad.addColorStop(0, "#5b2691");
      bannerGrad.addColorStop(0.5, "#e62e8a");
      bannerGrad.addColorStop(1, "#ffaa3b");
      ctx.fillStyle = bannerGrad;
      ctx.fillRect(centerX - roadHalfW, y - archH, roadHalfW * 2, bannerH);

      if (p > 0.12) {
        ctx.fillStyle = "#f8f7fc";
        ctx.font = `700 ${Math.round(9 + p * 11)}px "Space Grotesk", sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("SUNSET FINISH", centerX, y - archH + bannerH * 0.7);
      }
      ctx.restore();
      return;
    }

    const rampVisualProgress = (segmentDistance - 0.68) / 0.32;
    if (rampVisualProgress <= 0.02) return;

    const clamped = Math.min(1.05, rampVisualProgress);
    const p = clamped * clamped;
    const yBase = horizonY + p * (height * 0.83 - horizonY);
    const rampDepth = Math.max(8, p * 34);
    const yTop = yBase - rampDepth;

    const halfWBase = getRoadHalfWidthAtY(yBase, horizonY);
    const halfWTop = getRoadHalfWidthAtY(yTop, horizonY);
    const centerX = width * 0.5;

    ctx.save();
    const rampGrad = ctx.createLinearGradient(0, yTop, 0, yBase);
    rampGrad.addColorStop(0, "rgba(255, 170, 59, 0.88)");
    rampGrad.addColorStop(1, "rgba(230, 46, 138, 0.58)");

    ctx.fillStyle = rampGrad;
    ctx.beginPath();
    ctx.moveTo(centerX - halfWTop, yTop);
    ctx.lineTo(centerX + halfWTop, yTop);
    ctx.lineTo(centerX + halfWBase, yBase);
    ctx.lineTo(centerX - halfWBase, yBase);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#ffe066";
    ctx.lineWidth = Math.max(1.5, p * 2.8);
    ctx.stroke();

    if (p > 0.1) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(1.5, p * 3);
      const chevW = halfWBase * 0.28;
      const midY = (yTop + yBase) * 0.52;
      ctx.beginPath();
      ctx.moveTo(centerX - chevW, midY + rampDepth * 0.22);
      ctx.lineTo(centerX, midY - rampDepth * 0.22);
      ctx.lineTo(centerX + chevW, midY + rampDepth * 0.22);
      ctx.stroke();

      ctx.fillStyle = "#f8f7fc";
      ctx.font = `700 ${Math.round(10 + p * 11)}px "Space Grotesk", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(`BOOST 0${nextRampIndex + 1}`, centerX, yTop - 6);
    }

    ctx.restore();
  }

  function getCarPerspectiveState(horizonY) {
    const baseRoadY = height * 0.85;
    const carBaseScale = getMobileCarScale(horizonY);

    if (drivePhase === "sunset_dash") {
      const accelT = sunsetProgress * sunsetProgress * (0.35 + 0.65 * sunsetProgress);
      const depth = Math.max(0, 1 - accelT);
      const p = depth * depth;
      const roadY = horizonY + p * (baseRoadY - horizonY);
      const perspectiveScale = (0.04 + 0.96 * depth) * carBaseScale;
      const alpha = depth < 0.14 ? Math.max(0, depth / 0.14) : 1.0;
      const centerX = getLaneCenterX(carOffsetX, roadY, horizonY);
      return { centerX, roadY, perspectiveScale, alpha };
    }

    const centerX = getLaneCenterX(carOffsetX, baseRoadY, horizonY);
    return { centerX, roadY: baseRoadY, perspectiveScale: carBaseScale, alpha: 1.0 };
  }

  function drawBlueExhaustFlames() {
    const pipes = [-32, 32];
    const pipeY = 21;

    pipes.forEach((pipeX, idx) => {
      const flickerA = Math.sin(skyTime * 58 + idx * 1.9);
      const flickerB = Math.cos(skyTime * 81 + idx * 2.7);
      const flameLen = 30 + flickerA * 6 + flickerB * 4;
      const flameHalfW = 5.4 + flickerB * 0.9;

      ctx.save();
      ctx.translate(pipeX, pipeY);

      const glow = ctx.createRadialGradient(0, 8, 1, 0, 10, flameLen * 0.85);
      glow.addColorStop(0, "rgba(120, 235, 255, 0.75)");
      glow.addColorStop(0.5, "rgba(0, 140, 255, 0.35)");
      glow.addColorStop(1, "rgba(0, 90, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 10, flameLen * 0.85, 0, Math.PI * 2);
      ctx.fill();

      const outerGrad = ctx.createLinearGradient(0, 0, 0, flameLen);
      outerGrad.addColorStop(0, "#38e8ff");
      outerGrad.addColorStop(0.55, "#0077ff");
      outerGrad.addColorStop(1, "rgba(0, 60, 255, 0)");
      ctx.fillStyle = outerGrad;
      ctx.beginPath();
      ctx.moveTo(-flameHalfW, 0);
      ctx.quadraticCurveTo(-flameHalfW * 0.85, flameLen * 0.55, 0, flameLen);
      ctx.quadraticCurveTo(flameHalfW * 0.85, flameLen * 0.55, flameHalfW, 0);
      ctx.closePath();
      ctx.fill();

      const midLen = flameLen * 0.66;
      const midW = flameHalfW * 0.62;
      ctx.fillStyle = "rgba(110, 245, 255, 0.9)";
      ctx.beginPath();
      ctx.moveTo(-midW, 0);
      ctx.quadraticCurveTo(-midW * 0.7, midLen * 0.55, 0, midLen);
      ctx.quadraticCurveTo(midW * 0.7, midLen * 0.55, midW, 0);
      ctx.closePath();
      ctx.fill();

      const coreLen = flameLen * 0.36;
      const coreW = flameHalfW * 0.34;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-coreW, 0);
      ctx.lineTo(0, coreLen);
      ctx.lineTo(coreW, 0);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    });
  }

  function drawRearViewJdmCoupe(horizonY) {
    if (carGoneIntoSunset) return;

    const { centerX, roadY, perspectiveScale, alpha } = getCarPerspectiveState(horizonY);
    if (alpha <= 0.01) return;

    const isStationary = drivePhase === "ready" || drivePhase === "broken";

    const gentleFloat = isStationary
      ? 0
      : drivePhase === "airborne"
        ? Math.sin(skyTime * 2.4) * 3.5
        : Math.sin(skyTime * 3.0) * 0.75 * perspectiveScale;

    const carY = roadY - carJumpHeight + gentleFloat;
    const totalScale = carPitchScale * perspectiveScale;

    ctx.save();
    ctx.globalAlpha = alpha;

    const shadowScale = Math.max(0.05, (1 - carJumpHeight / 170) * perspectiveScale);
    ctx.save();
    ctx.fillStyle = `rgba(0, 0, 0, ${0.62 * Math.min(1, shadowScale)})`;
    ctx.beginPath();
    ctx.ellipse(
      centerX,
      roadY + 28 * perspectiveScale,
      62 * shadowScale,
      11 * shadowScale,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(centerX, carY);
    ctx.rotate(crashTilt);
    ctx.scale(totalScale, totalScale);

    if (carJumpHeight < 25) {
      const glowGrad = ctx.createRadialGradient(0, 22, 4, 0, 22, 60);
      glowGrad.addColorStop(
        0,
        drivePhase === "sunset_dash" ? "rgba(0, 195, 255, 0.45)" : "rgba(255, 42, 95, 0.32)"
      );
      glowGrad.addColorStop(1, "rgba(255, 42, 95, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(-62, 12, 124, 22);
    }

    // Rear Tires
    ctx.fillStyle = "#080914";
    ctx.beginPath();
    ctx.roundRect(-55, 5, 18, 25, 4);
    ctx.roundRect(37, 5, 18, 25, 4);
    ctx.fill();

    ctx.strokeStyle = "#222645";
    ctx.lineWidth = 1.4;
    for (let t = 9; t <= 25; t += 5) {
      ctx.beginPath();
      ctx.moveTo(-52, t);
      ctx.lineTo(-40, t);
      ctx.moveTo(40, t);
      ctx.lineTo(52, t);
      ctx.stroke();
    }

    // Side Mirrors
    ctx.fillStyle = "#3a1b63";
    ctx.beginPath();
    ctx.roundRect(-54, -26, 10, 6, 3);
    ctx.roundRect(44, -26, 10, 6, 3);
    ctx.fill();

    // Fastback Roof
    const roofGrad = ctx.createLinearGradient(0, -45, 0, -13);
    roofGrad.addColorStop(0, "#4b2082");
    roofGrad.addColorStop(1, "#261447");
    ctx.fillStyle = roofGrad;
    ctx.beginPath();
    ctx.moveTo(-33, -45);
    ctx.lineTo(33, -45);
    ctx.lineTo(44, -13);
    ctx.lineTo(-44, -13);
    ctx.closePath();
    ctx.fill();

    // Tinted Rear Glass
    const glassGrad = ctx.createLinearGradient(0, -41, 0, -15);
    glassGrad.addColorStop(0, "#12173d");
    glassGrad.addColorStop(0.55, "#2b1954");
    glassGrad.addColorStop(1, "#69246c");
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.moveTo(-28, -41);
    ctx.lineTo(28, -41);
    ctx.lineTo(37, -16);
    ctx.lineTo(-37, -16);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(255, 170, 59, 0.22)";
    ctx.beginPath();
    ctx.moveTo(-18, -40);
    ctx.lineTo(-7, -40);
    ctx.lineTo(-21, -17);
    ctx.lineTo(-29, -17);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 170, 59, 0.24)";
    ctx.lineWidth = 1;
    for (let d = -36; d <= -19; d += 4) {
      ctx.beginPath();
      ctx.moveTo(-26, d);
      ctx.lineTo(26, d);
      ctx.stroke();
    }

    // JDM Rear Spoiler
    ctx.fillStyle = "#161233";
    ctx.fillRect(-46, -18, 5, 8);
    ctx.fillRect(41, -18, 5, 8);
    const wingGrad = ctx.createLinearGradient(-48, -20, 48, -20);
    wingGrad.addColorStop(0, "#ffaa3b");
    wingGrad.addColorStop(0.5, "#e62e8a");
    wingGrad.addColorStop(1, "#ffaa3b");
    ctx.fillStyle = wingGrad;
    ctx.beginPath();
    ctx.roundRect(-48, -20, 96, 4.5, 2);
    ctx.fill();

    // Rear Quarter Panels & Trunk
    const bodyGrad = ctx.createLinearGradient(-56, -13, 56, 16);
    bodyGrad.addColorStop(0, "#3b1869");
    bodyGrad.addColorStop(0.25, "#78249c");
    bodyGrad.addColorStop(0.5, "#c92a7c");
    bodyGrad.addColorStop(0.75, "#78249c");
    bodyGrad.addColorStop(1, "#3b1869");

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-44, -13);
    ctx.lineTo(44, -13);
    ctx.lineTo(56, 3);
    ctx.lineTo(54, 15);
    ctx.lineTo(-54, 15);
    ctx.lineTo(-56, 3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 209, 102, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-53, 1);
    ctx.lineTo(53, 1);
    ctx.stroke();

    // Smoked Taillight Panel
    ctx.fillStyle = "#120d26";
    ctx.beginPath();
    ctx.roundRect(-49, -7, 98, 12, 3);
    ctx.fill();

    // Taillights
    const hazardBlink = Math.sin(skyTime * 9) > 0;
    ctx.save();
    ctx.shadowColor = drivePhase === "broken" ? "#ffaa3b" : "#ff2a5f";
    ctx.shadowBlur = 12;

    if (drivePhase === "broken") {
      ctx.fillStyle = hazardBlink ? "#ff9f1c" : "#3b2314";
      ctx.fillRect(-46, -5, 22, 8);
      ctx.fillRect(24, -5, 22, 8);
    } else {
      ctx.fillStyle = "#ff2457";
      ctx.fillRect(-46, -5, 10, 8);
      ctx.fillRect(-34, -5, 10, 8);
      ctx.fillStyle = "#ff9f1c";
      ctx.fillRect(-22, -5, 6, 8);

      ctx.fillStyle = "#ff9f1c";
      ctx.fillRect(16, -5, 6, 8);
      ctx.fillStyle = "#ff2457";
      ctx.fillRect(24, -5, 10, 8);
      ctx.fillRect(36, -5, 10, 8);
    }
    ctx.restore();

    // License Plate
    ctx.fillStyle = "#0b091c";
    ctx.fillRect(-15, -6, 30, 10);
    ctx.fillStyle = "#f8f7fc";
    ctx.fillRect(-13, -4, 26, 7);
    ctx.fillStyle = "#0c1133";
    ctx.font = '700 5.5px "Space Grotesk", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("AZAD-01", 0, 1.5);

    // Bumper & Diffuser
    ctx.fillStyle = "#110f29";
    ctx.beginPath();
    ctx.roundRect(-53, 12, 106, 11, 3);
    ctx.fill();

    ctx.strokeStyle = "#2b2659";
    ctx.lineWidth = 1.4;
    for (let f = -18; f <= 18; f += 9) {
      ctx.beginPath();
      ctx.moveTo(f, 15);
      ctx.lineTo(f, 22);
      ctx.stroke();
    }

    // Dual Exhaust Pipes
    ctx.fillStyle = "#9aa0b8";
    ctx.beginPath();
    ctx.arc(-32, 21, 4.5, 0, Math.PI * 2);
    ctx.arc(32, 21, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#070812";
    ctx.beginPath();
    ctx.arc(-32, 21, 2.8, 0, Math.PI * 2);
    ctx.arc(32, 21, 2.8, 0, Math.PI * 2);
    ctx.fill();

    if (drivePhase === "sunset_dash") {
      drawBlueExhaustFlames();
    }

    ctx.restore();
    ctx.restore();
  }

  function updateAndDrawParticles(dt, horizonY) {
    const { centerX: carX, roadY, perspectiveScale, alpha } = getCarPerspectiveState(horizonY);

    if (drivePhase === "broken") {
      if (Math.random() < 0.4) {
        particles.push({
          x: carX + (Math.random() - 0.5) * 24 * perspectiveScale,
          y: roadY - 26 * perspectiveScale,
          vx: (Math.random() - 0.5) * 14 * perspectiveScale,
          vy: (-28 - Math.random() * 16) * perspectiveScale,
          r: (4 + Math.random() * 4) * perspectiveScale,
          alpha: 0.55,
          mode: "smoke"
        });
      }
    } else if (drivePhase === "sunset_dash" && !carGoneIntoSunset && alpha > 0.15) {
      const carY = roadY + 21 * perspectiveScale;
      [-32, 32].forEach((pipeOffset) => {
        if (Math.random() < 0.85) {
          particles.push({
            x: carX + pipeOffset * perspectiveScale + (Math.random() - 0.5) * 5 * perspectiveScale,
            y: carY + 8 * perspectiveScale,
            vx: (Math.random() - 0.5) * 22 * perspectiveScale,
            vy: (48 + Math.random() * 28) * perspectiveScale,
            r: Math.max(1.2, (3.6 + Math.random() * 2.4) * perspectiveScale),
            alpha: 0.85 * alpha,
            mode: "blue_flame"
          });
        }
      });
    } else if (drivePhase !== "ready" && drivePhase !== "finale" && !carGoneIntoSunset) {
      const carY = roadY - carJumpHeight + 21 * perspectiveScale;
      const isBoost = drivePhase === "launching" || drivePhase === "airborne";
      const spawnRate = isBoost ? 0.65 : 0.25;

      if (Math.random() < spawnRate) {
        const side = (Math.random() < 0.5 ? -32 : 32) * perspectiveScale;
        particles.push({
          x: carX + side,
          y: carY,
          vx: (Math.random() - 0.5) * 12 * perspectiveScale,
          vy: (isBoost ? 34 + Math.random() * 18 : 16 + Math.random() * 10) * perspectiveScale,
          r: (isBoost ? 3.5 + Math.random() * 2.5 : 2.5 + Math.random() * 2) * perspectiveScale,
          alpha: isBoost ? 0.65 : 0.3,
          mode: isBoost ? "boost" : "exhaust"
        });
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.r += (pt.mode === "blue_flame" ? 4 : 7) * dt;
      pt.alpha -= (pt.mode === "blue_flame" ? 1.5 : 0.8) * dt;

      if (pt.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      if (pt.mode === "blue_flame") {
        ctx.fillStyle = `rgba(40, 215, 255, ${pt.alpha})`;
      } else if (pt.mode === "boost") {
        ctx.fillStyle = `rgba(255, 170, 59, ${pt.alpha})`;
      } else if (pt.mode === "smoke") {
        ctx.fillStyle = `rgba(120, 115, 145, ${pt.alpha})`;
      } else {
        ctx.fillStyle = `rgba(203, 198, 230, ${pt.alpha})`;
      }

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let lastTime = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const horizonY = height * 0.44;
    const roadY = height * 0.85;
    skyTime += dt;

    const isMoving =
      drivePhase !== "ready" && drivePhase !== "broken" && drivePhase !== "finale";

    if (isMoving) {
      if (drivePhase !== "sunset_dash") {
        const steerSpeed = width < 580 ? 1.95 : 1.65;
        if (keys.left) carOffsetX = Math.max(-0.96, carOffsetX - dt * steerSpeed);
        if (keys.right) carOffsetX = Math.min(0.96, carOffsetX + dt * steerSpeed);
      }

      const speedMult =
        drivePhase === "airborne"
          ? 0.25
          : drivePhase === "sunset_dash"
            ? 2.75
            : 1.05;

      roadScroll += dt * 4.5 * speedMult;
      palms.forEach((palm) => {
        palm.z += dt * 0.46 * speedMult;
        if (palm.z > 1.05) palm.z = 0.02;
      });
    }

    if (drivePhase === "cruising") {
      carJumpHeight = 0;
      carPitchScale = 1;
      segmentDistance += dt * 0.118;
      cruiseDriveTime += dt;

      const telemetry = getContinuousEngineTelemetry(cruiseDriveTime);
      if (telemetry.gear !== currentGear) {
        currentGear = telemetry.gear;
        sfx.playGearShiftPop();
      }
      sfx.setEnginePitch(telemetry.freq, 0.22, telemetry.filter, 0.12);

      const carCenterX = getLaneCenterX(carOffsetX, roadY, horizonY);
      const carHalfW = 46 * getMobileCarScale(horizonY);

      obstacles.forEach((obs) => {
        if (!obs.active && segmentDistance >= obs.spawnAt) {
          obs.active = true;
          obs.z = 0.03;
        }
        if (obs.active) {
          obs.z += dt * 0.44;

          if (obs.z >= 0.91 && obs.z <= 1.03) {
            const { centerX: obsCenterX, obsW } = getObstacleScreenBox(obs, horizonY);
            const obsHalfW = obsW * 0.5;
            if (Math.abs(carCenterX - obsCenterX) < carHalfW + obsHalfW - 4) {
              triggerBreakdown();
            }
          }
        }
      });

      if (drivePhase === "cruising" && segmentDistance >= 1.0) {
        startJump(nextRampIndex);
      }
    } else if (drivePhase === "launching") {
      phaseTimer += dt;
      const t = Math.min(1, phaseTimer / 0.5);
      const easeOut = 1 - Math.pow(1 - t, 3);
      const maxJump = height * 0.24;
      carJumpHeight = easeOut * maxJump;
      carPitchScale = 1 + easeOut * 0.08;

      if (t >= 1) {
        drivePhase = "airborne";
      }
    } else if (drivePhase === "airborne") {
      carJumpHeight = height * 0.24;
      carPitchScale = 1.08;
    } else if (drivePhase === "landing") {
      phaseTimer += dt;
      const t = Math.min(1, phaseTimer / 0.4);
      const easeIn = t * t;
      const maxJump = height * 0.24;
      carJumpHeight = (1 - easeIn) * maxJump;
      carPitchScale = 1 + (1 - easeIn) * 0.08;

      if (t >= 1) {
        carJumpHeight = 0;
        carPitchScale = 1;
        if (activeChapterIndex === chapters.length - 1) {
          drivePhase = "finishing";
          segmentDistance = 0.15;
        } else {
          drivePhase = "cruising";
        }
      }
    } else if (drivePhase === "finishing") {
      carOffsetX *= 0.91;
      segmentDistance += dt * 0.52;

      if (segmentDistance >= 0.85) {
        carOffsetX = 0;
        startSunsetDash();
      }
    } else if (drivePhase === "sunset_dash") {
      sunsetProgress += dt * 0.46;
      const climbPitch = 196 + sunsetProgress * 38;
      const fadeVol = Math.max(0.02, 0.28 * (1 - sunsetProgress * 0.84));
      sfx.setEnginePitch(climbPitch, fadeVol, 1950, 0.1);

      if (sunsetProgress >= 1.0) {
        completeSunsetFinale();
      }
    }

    ctx.clearRect(0, 0, width, height);
    drawSkyAndScenery(horizonY);
    drawHighway(horizonY);

    const sortedPalms = [...palms].sort((a, b) => a.z - b.z);
    sortedPalms.forEach((palm) => {
      const p = palm.z * palm.z;
      const y = horizonY + p * (height - horizonY);
      const roadHalfW = getRoadHalfWidthAtY(y, horizonY);
      const x = width * 0.5 + palm.side * (roadHalfW + 18 + p * 75);
      const scale = 0.18 + p * 1.05;
      drawPalmTree(x, y, scale, palm);
    });

    drawRoadObstacles(horizonY);
    drawBoostRampOrFinish(horizonY);
    updateAndDrawParticles(dt, horizonY);
    drawRearViewJdmCoupe(horizonY);

    requestAnimationFrame(frame);
  }

  setPanelReadyState();
  requestAnimationFrame(frame);
});