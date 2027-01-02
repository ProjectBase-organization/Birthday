/**
 * ============================================================================
 *  EDITORIAL LUXURY MAGAZINE ("SPECIAL EDITION") — INTERACTIVITY (script.js)
 *  Zero build step required. Works seamlessly with data.js & canvas-confetti.
 * ============================================================================
 */
(() => {
  "use strict";

  const config = window.BIRTHDAY_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MAGAZINE_PALETTE = ["#3a1924", "#a93f60", "#c9869b", "#d9a86c", "#f3cad8"];

  /* ==========================================================================
     CONFETTI & CELEBRATION HELPERS
     ========================================================================== */
  function fireConfetti(options = {}) {
    if (prefersReducedMotion || typeof window.confetti !== "function") return;
    window.confetti({
      particleCount: 72,
      spread: 74,
      origin: { y: 0.6 },
      colors: MAGAZINE_PALETTE,
      ...options
    });
  }

  function fireCelebrationBurst() {
    if (prefersReducedMotion || typeof window.confetti !== "function") return;
    fireConfetti({ particleCount: 85, spread: 84, origin: { x: 0.5, y: 0.52 } });
    setTimeout(() => {
      fireConfetti({ particleCount: 50, angle: 60, spread: 60, origin: { x: 0.08, y: 0.65 } });
      fireConfetti({ particleCount: 50, angle: 120, spread: 60, origin: { x: 0.92, y: 0.65 } });
    }, 240);
  }

  function fireGrandFireworks() {
    if (prefersReducedMotion || typeof window.confetti !== "function") return;
    const spots = [
      { x: 0.24, y: 0.36 },
      { x: 0.76, y: 0.34 },
      { x: 0.5, y: 0.26 },
      { x: 0.36, y: 0.48 },
      { x: 0.64, y: 0.44 }
    ];
    spots.forEach((origin, i) => {
      setTimeout(() => {
        fireConfetti({
          particleCount: 50,
          spread: 360,
          startVelocity: 24,
          ticks: 76,
          gravity: 0.72,
          scalar: 0.92,
          origin
        });
      }, i * 240);
    });
  }

  /* ==========================================================================
     SILK ROSE PETALS, CHAMPAGNE BOKEH & STARDUST CURSOR CANVAS
     ========================================================================== */
  class MagicParticleCanvas {
    constructor(canvasEl) {
      this.canvas = canvasEl;
      this.ctx = canvasEl ? canvasEl.getContext("2d") : null;
      this.petals = [];
      this.sparkles = [];
      this.balloons = [];
      this.hearts = [];
      this.balloonLoop = false;
      this.running = false;
      this.rafId = null;
      this.lastTrailTime = 0;

      if (!this.canvas || !this.ctx || prefersReducedMotion) return;

      this.resize();
      window.addEventListener("resize", () => {
        this.resize();
        this.initPetals();
      });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.stop();
        else this.start();
      });

      this.initPetals();
      this.bindPointerEffects();
      this.start();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    initPetals() {
      const count = window.innerWidth < 640 ? 16 : 26;
      this.petals = [];
      for (let i = 0; i < count; i++) {
        this.petals.push(this.createPetal(true));
      }
    }

    createPetal(randomY = false) {
      const isBokeh = Math.random() < 0.38;
      const palette = ["#d89aaf", "#c9869b", "#e8c4cf", "#d9a86c", "#f3d6df"];
      return {
        isBokeh,
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -24,
        size: isBokeh ? 8 + Math.random() * 14 : 4.5 + Math.random() * 5.5,
        speedY: isBokeh ? 0.16 + Math.random() * 0.25 : 0.35 + Math.random() * 0.55,
        swayAmp: 0.25 + Math.random() * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.01 + Math.random() * 0.016,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.022,
        opacity: isBokeh ? 0.09 + Math.random() * 0.1 : 0.2 + Math.random() * 0.28,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    }

    bindPointerEffects() {
      window.addEventListener(
        "pointermove",
        (e) => {
          const now = performance.now();
          if (now - this.lastTrailTime < 44) return;
          this.lastTrailTime = now;
          this.spawnSparkle(e.clientX, e.clientY, 1, false);
        },
        { passive: true }
      );

      // Tap anywhere on empty background to release a constellation of rose-gold stars
      window.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button, a, video, input, .candle, .envelope-shell, .reel-screen, .wish-card")) return;
        this.spawnSparkle(e.clientX, e.clientY, 10, true);
      });
    }

    spawnSparkle(x, y, count = 14, burst = true) {
      if (!this.ctx || prefersReducedMotion) return;
      for (let i = 0; i < count; i++) {
        if (this.sparkles.length > 120) this.sparkles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1 + Math.random() * 3.1 : 0.22 + Math.random() * 0.85;
        this.sparkles.push({
          x: x + (Math.random() - 0.5) * (burst ? 12 : 6),
          y: y + (Math.random() - 0.5) * (burst ? 12 : 6),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.55 : 0.28),
          size: burst ? 3.2 + Math.random() * 4.2 : 2.2 + Math.random() * 2.8,
          life: 1,
          decay: burst ? 0.02 + Math.random() * 0.015 : 0.028 + Math.random() * 0.016,
          rotation: Math.random() * Math.PI,
          color: MAGAZINE_PALETTE[Math.floor(Math.random() * MAGAZINE_PALETTE.length)]
        });
      }
    }

    burstAtElement(el, count = 18) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      this.spawnSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, count, true);
    }

    spawnBalloons(count = 14, loop = true) {
      if (prefersReducedMotion) return;
      this.balloonLoop = loop;
      const palette = ["#e88dab", "#d4a152", "#f6bfd3", "#a93f60", "#f2d6c3", "#c9869b"];
      for (let i = 0; i < count; i++) {
        this.balloons.push({
          x: 28 + Math.random() * Math.max(60, this.width - 56),
          y: this.height + 36 + Math.random() * 240,
          vy: 0.9 + Math.random() * 0.95,
          r: 18 + Math.random() * 11,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.016 + Math.random() * 0.018,
          color: palette[i % palette.length]
        });
      }
    }

    stopBalloonLoop() {
      this.balloonLoop = false;
    }

    clearBalloons() {
      this.balloonLoop = false;
      this.balloons = [];
    }

    spawnHearts(x, y, count = 10) {
      if (!this.ctx || prefersReducedMotion) return;
      const palette = ["#a93f60", "#e26d8d", "#c9869b", "#f2a4b9", "#d4a152"];
      for (let i = 0; i < count; i++) {
        if (this.hearts.length > 80) this.hearts.shift();
        this.hearts.push({
          x: x + (Math.random() - 0.5) * 32,
          y: y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 2.2,
          vy: -1.6 - Math.random() * 2.1,
          size: 7 + Math.random() * 7,
          life: 1,
          decay: 0.013 + Math.random() * 0.01,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }
    }

    drawBalloon(ctx, b) {
      const bx = b.x + Math.sin(b.swayPhase) * 14;
      ctx.save();
      // Curly swaying string
      ctx.strokeStyle = "rgba(143, 86, 104, 0.36)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx, b.y + b.r * 1.15);
      ctx.bezierCurveTo(
        bx + Math.sin(b.swayPhase) * 10, b.y + b.r * 1.8,
        bx - Math.sin(b.swayPhase) * 10, b.y + b.r * 2.5,
        bx + Math.cos(b.swayPhase) * 6, b.y + b.r * 3.1
      );
      ctx.stroke();

      // Glossy balloon body
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.ellipse(bx, b.y, b.r * 0.86, b.r * 1.12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Knot
      ctx.beginPath();
      ctx.moveTo(bx - 3, b.y + b.r * 1.1);
      ctx.lineTo(bx + 3, b.y + b.r * 1.1);
      ctx.lineTo(bx, b.y + b.r * 1.22);
      ctx.closePath();
      ctx.fill();

      // Specular highlight
      ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
      ctx.beginPath();
      ctx.ellipse(bx - b.r * 0.28, b.y - b.r * 0.36, b.r * 0.2, b.r * 0.36, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawHeart(ctx, h) {
      ctx.save();
      ctx.translate(h.x, h.y);
      ctx.globalAlpha = Math.max(0, h.life);
      ctx.fillStyle = h.color;
      const s = h.size;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.32);
      ctx.bezierCurveTo(-s, -s * 0.38, -s * 0.6, -s, 0, -s * 0.32);
      ctx.bezierCurveTo(s * 0.6, -s, s, -s * 0.38, 0, s * 0.32);
      ctx.fill();
      ctx.restore();
    }

    drawPetal(ctx, p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.opacity;
      if (p.isBokeh) {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, "rgba(252, 249, 245, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawStar(ctx, x, y, r, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.3), Math.sin(a + Math.PI / 4) * (r * 0.3));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    tick() {
      if (!this.running) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      for (let i = 0; i < this.petals.length; i++) {
        const p = this.petals[i];
        p.swayPhase += p.swaySpeed;
        p.y += p.speedY;
        p.x += Math.sin(p.swayPhase) * p.swayAmp;
        p.angle += p.spin;

        if (p.y > this.height + 28) {
          this.petals[i] = this.createPetal(false);
        }
        this.drawPetal(ctx, p);
      }

      for (let i = this.sparkles.length - 1; i >= 0; i--) {
        const s = this.sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.022;
        s.life -= s.decay;
        s.rotation += 0.045;

        if (s.life <= 0) {
          this.sparkles.splice(i, 1);
          continue;
        }
        this.drawStar(ctx, s.x, s.y, s.size * s.life, s.rotation, s.color, s.life * 0.88);
      }

      for (let i = this.balloons.length - 1; i >= 0; i--) {
        const b = this.balloons[i];
        b.y -= b.vy;
        b.swayPhase += b.swaySpeed;
        if (b.y < -b.r * 3.6) {
          if (this.balloonLoop) {
            b.y = this.height + 40 + Math.random() * 80;
            b.x = 28 + Math.random() * Math.max(60, this.width - 56);
          } else {
            this.balloons.splice(i, 1);
            continue;
          }
        }
        this.drawBalloon(ctx, b);
      }

      for (let i = this.hearts.length - 1; i >= 0; i--) {
        const h = this.hearts[i];
        h.x += h.vx;
        h.y += h.vy;
        h.life -= h.decay;
        if (h.life <= 0) {
          this.hearts.splice(i, 1);
          continue;
        }
        this.drawHeart(ctx, h);
      }

      this.rafId = requestAnimationFrame(() => this.tick());
    }

    start() {
      if (this.running || !this.ctx || prefersReducedMotion) return;
      this.running = true;
      this.tick();
    }

    stop() {
      this.running = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }
  }

  /* ==========================================================================
     WEB AUDIO API "HAPPY BIRTHDAY" MUSIC BOX SYNTHESIZER + SOFT SFX
     ========================================================================== */
  class BirthdaySynth {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.isPlaying = false;
      this.isMuted = false;
      this.volume = 0.34;
      this.timerId = null;
      this.noteIndex = 0;

      const N = {
        C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
        G4: 392.00, A4: 440.00, Bb4: 466.16, C5: 523.25,
        F3: 174.61, C3: 130.81, Bb3: 233.08, G3: 196.00, A3: 220.00
      };

      this.tempoBpm = 108;
      this.melody = [
        [N.C4, 0.75, null], [N.C4, 0.25, null],
        [N.D4, 1.0, [N.F3, N.A3]], [N.C4, 1.0, [N.A3]], [N.F4, 1.0, [N.C4]], [N.E4, 2.0, [N.G3, N.C4]],
        [N.C4, 0.75, null], [N.C4, 0.25, null],
        [N.D4, 1.0, [N.G3, N.Bb3]], [N.C4, 1.0, [N.C3]], [N.G4, 1.0, [N.E4]], [N.F4, 2.0, [N.F3, N.A3]],
        [N.C4, 0.75, null], [N.C4, 0.25, null],
        [N.C5, 1.0, [N.F3, N.A3]], [N.A4, 1.0, [N.C4]], [N.F4, 1.0, [N.A3]], [N.E4, 1.0, [N.Bb3]], [N.D4, 2.0, [N.Bb3, N.F4]],
        [N.Bb4, 0.75, null], [N.Bb4, 0.25, null],
        [N.A4, 1.0, [N.F3, N.C4]], [N.F4, 1.0, [N.C4]], [N.G4, 1.0, [N.C3, N.E4]], [N.F4, 2.7, [N.F3, N.A3, N.C4]],
        [0, 1.35, null]
      ];
    }

    ensureContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return true;
    }

    playTone(freq, durationSec, gainScale = 1.0, delayOffset = 0) {
      if (!this.ctx || !this.masterGain || !freq) return;
      const start = this.ctx.currentTime + delayOffset;

      const oscMain = this.ctx.createOscillator();
      oscMain.type = "triangle";
      oscMain.frequency.setValueAtTime(freq, start);

      const oscBell = this.ctx.createOscillator();
      oscBell.type = "sine";
      oscBell.frequency.setValueAtTime(freq * 2, start);

      const envMain = this.ctx.createGain();
      const envBell = this.ctx.createGain();

      const peak = 0.26 * gainScale;
      const release = Math.max(durationSec * 1.28, 0.44);

      envMain.gain.setValueAtTime(0.0001, start);
      envMain.gain.linearRampToValueAtTime(peak, start + 0.018);
      envMain.gain.exponentialRampToValueAtTime(0.0008, start + release);

      envBell.gain.setValueAtTime(0.0001, start);
      envBell.gain.linearRampToValueAtTime(peak * 0.2, start + 0.01);
      envBell.gain.exponentialRampToValueAtTime(0.0005, start + release * 0.56);

      oscMain.connect(envMain).connect(this.masterGain);
      oscBell.connect(envBell).connect(this.masterGain);

      oscMain.start(start);
      oscBell.start(start);
      oscMain.stop(start + release + 0.05);
      oscBell.stop(start + release + 0.05);
    }

    playWishChime() {
      if (this.isMuted || !this.ensureContext()) return;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) =>
        this.playTone(freq, 0.72, 0.65, idx * 0.075)
      );
    }

    playPluck(pitchIndex = 0) {
      if (this.isMuted || !this.ensureContext()) return;
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      this.playTone(pentatonic[pitchIndex % pentatonic.length], 0.34, 0.4);
    }

    playBlowWhoosh() {
      if (this.isMuted || !this.ensureContext()) return;
      const ctx = this.ctx;
      const duration = 0.48;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.5;

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(680, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(210, ctx.currentTime + duration);
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      noise.connect(filter).connect(gain).connect(this.masterGain);
      noise.start();
      noise.stop(ctx.currentTime + duration + 0.02);
    }

    scheduleNext() {
      if (!this.isPlaying) return;
      const [freq, beats, harmonies] = this.melody[this.noteIndex];
      const durSec = beats * (60 / this.tempoBpm);

      if (freq > 0) {
        this.playTone(freq, durSec, 1.0);
        if (Array.isArray(harmonies)) {
          harmonies.forEach((hFreq, idx) => this.playTone(hFreq, durSec * 1.28, 0.3, idx * 0.035));
        }
      }

      this.noteIndex = (this.noteIndex + 1) % this.melody.length;
      this.timerId = setTimeout(() => this.scheduleNext(), durSec * 1000);
    }

    play() {
      if (!this.ensureContext() || this.isPlaying) return;
      this.isPlaying = true;
      this.scheduleNext();
    }

    pause() {
      this.isPlaying = false;
      if (this.timerId) {
        clearTimeout(this.timerId);
        this.timerId = null;
      }
    }

    setMuted(muted) {
      this.isMuted = muted;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
      }
    }
  }

  /* ==========================================================================
     UNIFIED AUDIO MANAGER (MP3 + Web Audio Fallback + Auto-Pause on Video)
     ========================================================================== */
  class BirthdayAudioManager {
    constructor(audioEl, audioConfig) {
      this.audioEl = audioEl;
      this.synth = new BirthdaySynth();
      this.mode = "mp3";
      this.isPlaying = false;
      this.isMuted = false;
      this.hasStarted = false;
      this.mp3Failed = false;
      this.wasPlayingBeforeVideo = false;

      const src = audioConfig?.src || "assets/audio/song.mp3";
      this.audioEl.volume = typeof audioConfig?.volume === "number" ? audioConfig.volume : 0.55;
      this.audioEl.src = src;

      this.audioEl.addEventListener("error", () => {
        this.mp3Failed = true;
        if (this.hasStarted && this.mode === "mp3") this.switchToSynth();
      });

      this.controlsEl = document.getElementById("audio-controls");
      this.playBtn = document.getElementById("audio-play-btn");
      this.playIcon = document.getElementById("audio-play-icon");
      this.muteBtn = document.getElementById("audio-mute-btn");
      this.muteIcon = document.getElementById("audio-mute-icon");
      this.modeLabel = document.getElementById("audio-mode-label");

      this.playBtn?.addEventListener("click", () => this.togglePlay());
      this.muteBtn?.addEventListener("click", () => this.toggleMute());
    }

    startFromGesture() {
      this.hasStarted = true;
      this.controlsEl?.classList.remove("hidden");
      this.synth.ensureContext();

      if (this.mp3Failed) {
        this.switchToSynth();
        return;
      }

      const playPromise = this.audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            this.mode = "mp3";
            this.isPlaying = true;
            this.updateUI();
          })
          .catch(() => {
            this.mp3Failed = true;
            this.switchToSynth();
          });
      } else {
        this.isPlaying = true;
        this.updateUI();
      }
    }

    switchToSynth() {
      this.audioEl.pause();
      this.mode = "synth";
      this.isPlaying = true;
      this.synth.setMuted(this.isMuted);
      this.synth.play();
      this.updateUI();
    }

    pauseForVideo() {
      if (this.isPlaying) {
        this.wasPlayingBeforeVideo = true;
        this.togglePlay();
      }
    }

    resumeAfterVideo() {
      if (this.wasPlayingBeforeVideo && !this.isPlaying) {
        this.wasPlayingBeforeVideo = false;
        this.togglePlay();
      }
    }

    togglePlay() {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (this.mode === "mp3") this.audioEl.pause();
        else this.synth.pause();
      } else {
        this.isPlaying = true;
        if (this.mode === "mp3" && !this.mp3Failed) {
          this.audioEl.play().catch(() => this.switchToSynth());
        } else {
          this.mode = "synth";
          this.synth.play();
        }
      }
      this.updateUI();
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      this.audioEl.muted = this.isMuted;
      this.synth.setMuted(this.isMuted);
      this.updateUI();
    }

    playChime() { if (!this.isMuted) this.synth.playWishChime(); }
    playPluck(i = 0) { if (!this.isMuted) this.synth.playPluck(i); }
    playBlow() { if (!this.isMuted) this.synth.playBlowWhoosh(); }

    updateUI() {
      if (!this.controlsEl) return;
      this.controlsEl.classList.toggle("is-playing", this.isPlaying);
      this.controlsEl.classList.toggle("is-muted", this.isMuted);
      if (this.playBtn) this.playBtn.setAttribute("aria-label", this.isPlaying ? "Pause birthday song" : "Play birthday song");
      if (this.playIcon) this.playIcon.textContent = this.isPlaying ? "❚❚" : "▶";
      if (this.muteBtn) this.muteBtn.setAttribute("aria-label", this.isMuted ? "Unmute birthday song" : "Mute birthday song");
      if (this.muteIcon) this.muteIcon.textContent = this.isMuted ? "🔇" : "🔊";
      if (this.modeLabel) {
        if (!this.isPlaying) this.modeLabel.textContent = "Paused";
        else if (this.isMuted) this.modeLabel.textContent = "Muted";
        else this.modeLabel.textContent = this.mode === "synth" ? "Music Box ♪" : "Playing ♪";
      }
    }
  }

  /* ==========================================================================
     HELPERS & PLACEHOLDER SVGS
     ========================================================================== */
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createPortraitPlaceholderHTML(name, expectedSrc) {
    const initial = (name || "S").trim().charAt(0).toUpperCase();
    return `
      <div class="portrait-placeholder" role="img" aria-label="Portrait placeholder for ${escapeHtml(name)}">
        <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="70" cy="70" r="62" stroke="#c9869b" stroke-width="1" stroke-dasharray="3 4" />
          <circle cx="70" cy="70" r="50" stroke="#3a1924" stroke-width="1" opacity="0.25" />
          <text x="70" y="84" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-style="italic" font-size="48" font-weight="600" fill="#3a1924">${escapeHtml(initial)}</text>
        </svg>
        <p class="placeholder-title">${escapeHtml(name)}'s Portrait</p>
        <p class="placeholder-hint">Drop photo at ${escapeHtml(expectedSrc)}</p>
      </div>
    `;
  }

  function getMemoryIconSvg(iconName) {
    const icons = {
      sun: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="8"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M36.7 11.3l-3.5 3.5M14.8 33.2l-3.5 3.5"/></svg>`,
      coffee: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20h20v10a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9V20z"/><path d="M31 23h4a3.5 3.5 0 0 1 0 7h-4"/><path d="M17 13c0-2 2-3 2-5M24 13c0-2 2-3 2-5"/></svg>`,
      waves: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="17" r="6.5"/><path d="M7 30c4-3 8-3 12 0s8 3 12 0 7-2.5 10 0"/><path d="M9 37c4-3 8-3 12 0s8 3 12 0 5-2 7-1"/></svg>`,
      camera: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="15" width="32" height="22" rx="4"/><path d="M17 15l2.5-4h9L31 15"/><circle cx="24" cy="26" r="5.5"/></svg>`,
      sparkles: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 8l3 10 10 3-10 3-3 10-3-10-10-3 10-3 3-10z"/><path d="M36 31l1.4 4.2 4.2 1.4-4.2 1.4-1.4 4.2-1.4-4.2-4.2-1.4 4.2-1.4 1.4-4.2z"/></svg>`,
      heart: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 38s-13-8.4-13-18a7.5 7.5 0 0 1 13-5A7.5 7.5 0 0 1 37 20c0 9.6-13 18-13 18z"/></svg>`
    };
    return icons[iconName] || icons.sparkles;
  }

  function getKeepsakeEmblemSvg(index) {
    const emblems = [
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M14 3l2.2 7.8L24 13l-7.8 2.2L14 23l-2.2-7.8L4 13l7.8-2.2L14 3z"/></svg>`,
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M14 23s-9-5.8-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.2-9 12-9 12z"/></svg>`,
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="14" cy="14" r="5"/><path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.2 6.2l2.2 2.2M19.6 19.6l2.2 2.2M21.8 6.2l-2.2 2.2M8.4 19.6l-2.2 2.2"/></svg>`,
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M18 5a8.5 8.5 0 1 0 5 15.2A7 7 0 0 1 18 5z"/></svg>`,
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.3"><polygon points="14,3 17.4,10 25,11 19.5,16.4 20.8,24 14,20.3 7.2,24 8.5,16.4 3,11 10.6,10"/></svg>`,
      `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="14" cy="14" r="9"/><path d="M14 8l1.6 4.4L20 14l-4.4 1.6L14 20l-1.6-4.4L8 14l4.4-1.6L14 8z"/></svg>`
    ];
    return emblems[index % emblems.length];
  }

  function createMemoryPlaceholderHTML(memory) {
    return `
      <div class="essay-placeholder">
        ${getMemoryIconSvg(memory.placeholderIcon)}
        <span class="essay-placeholder-label">Add ${escapeHtml(memory.src)}</span>
      </div>
    `;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null) el.textContent = value;
  }

  /* ==========================================================================
     HYDRATE EDITORIAL CONTENT FROM data.js
     ========================================================================== */
  function hydrateContent() {
    const recipient = config.recipientName || "Han Chhengkeang";
    const nickname = config.recipientNickname || recipient;
    const sender = config.senderName || "Nov Raksa";
    const fullWithNick = nickname && nickname !== recipient ? `${recipient} (${nickname})` : recipient;
    const birthdayDate = config.birthdayDate || "";
    const khmerLine = config.khmerGreeting || "";

    document.title = `${config.mastheadTitle || "HER CELEBRATION"} — Happy Birthday, ${fullWithNick}`;

    // Gate
    setText("gate-eyebrow", config.intro?.eyebrow || config.issueLabel);
    setText("gate-date", birthdayDate.toUpperCase());
    setText("gate-masthead", config.intro?.masthead || config.mastheadTitle);
    setText("gate-monogram", recipient.trim().charAt(0).toUpperCase());
    setText("gate-khmer", khmerLine);
    setText("gate-subtitle", config.intro?.subtitle);
    setText("gate-btn-text", config.intro?.buttonText);

    // Masthead & Cover Spread
    setText("masthead-issue", config.issueLabel);
    setText("masthead-logo", config.mastheadTitle);
    setText("masthead-edition", config.editionLabel);

    setText("hero-kicker", config.hero?.kicker);
    setText("hero-headline-start", config.hero?.headlineStart || "Happy");
    setText("hero-headline-italic", config.hero?.headlineItalic || "Birthday,");
    setText("hero-headline-second", config.hero?.headlineSecondLine || "Always Shining.");
    setText("hero-khmer", khmerLine);
    setText("hero-quote", config.hero?.quote);
    setText("hero-recipient-tag", fullWithNick);
    setText("hero-date-tag", birthdayDate);
    setText("fig-caption-left", config.hero?.figureCaptionLeft || "FIG. 01 — BIRTHDAY TRIBUTE");
    setText("fig-caption-right", config.hero?.figureCaptionRight || "9:16 VERTICAL FILM");

    // Portrait fallback
    const portraitContainer = document.getElementById("hero-portrait-container");
    const portraitImg = document.getElementById("hero-portrait-img");
    const portraitSrc = config.hero?.portraitSrc || "assets/images/hero.jpg";

    if (portraitImg && portraitContainer) {
      const renderFallback = () => {
        portraitContainer.innerHTML = createPortraitPlaceholderHTML(recipient, portraitSrc);
      };
      portraitImg.alt = config.hero?.portraitAlt || `${recipient}'s birthday portrait`;
      portraitImg.addEventListener("error", renderFallback, { once: true });
      portraitImg.src = portraitSrc;
      if (portraitImg.complete && portraitImg.naturalWidth === 0) renderFallback();
    }

    // Cake Section
    setText("cake-kicker", config.cake?.kicker);
    setText("cake-title", config.cake?.sectionTitle);
    setText("cake-title-italic", config.cake?.sectionTitleItalic);
    setText("cake-subtitle", config.cake?.sectionSubtitle);
    setText("blow-candles-text", config.cake?.buttonText);
    setText("mic-blow-text", config.cake?.micButtonText || "Blow Into Mic");
    setText("relight-candles-text", config.cake?.relightText);
    setText("wish-reveal-title", config.cake?.wishRevealedTitle);
    setText("wish-reveal-message", config.cake?.wishRevealedMessage);

    // Memories & Wishes headers
    setText("memories-kicker", config.memoriesSection?.kicker);
    setText("memories-title", config.memoriesSection?.title);
    setText("memories-title-italic", config.memoriesSection?.titleItalic);
    setText("memories-subtitle", config.memoriesSection?.subtitle);

    setText("wishes-kicker", config.wishesSection?.kicker);
    setText("wishes-title", config.wishesSection?.title);
    setText("wishes-title-italic", config.wishesSection?.titleItalic);
    setText("wishes-subtitle", config.wishesSection?.subtitle);
    setText("draw-wish-text", config.wishesSection?.drawButtonText);

    // Letter Section
    setText("letter-kicker", config.letter?.kicker);
    setText("letter-title", config.letter?.sectionTitle);
    setText("letter-title-italic", config.letter?.sectionTitleItalic);
    setText("letter-subtitle", config.letter?.sectionSubtitle);
    setText("envelope-to", fullWithNick);
    setText("envelope-from", sender);
    setText("envelope-seal-label", config.letter?.envelopeLabel || "Unseal");
    setText("letter-date", birthdayDate);
    setText("letter-salutation", `${config.letter?.salutation || "Dearest"} ${nickname},`);
    setText("letter-closing", config.letter?.closing || "With all my love,");
    setText("letter-signature", sender);
    setText("letter-ps", config.letter?.postscript || "");

    const letterBody = document.getElementById("letter-body");
    if (letterBody && Array.isArray(config.letter?.paragraphs)) {
      letterBody.innerHTML = config.letter.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    // Footer & Marquee
    setText("footer-recipient", recipient.toUpperCase());
    setText("footer-sender", sender.toUpperCase());
    document.querySelectorAll(".marquee-recipient").forEach((el) => {
      el.textContent = recipient.toUpperCase();
    });

    // Thank You Finale
    setText("thankyou-eyebrow", config.thankYou?.eyebrow || "WITH ALL MY HEART");
    const tyTitleEl = document.getElementById("thankyou-title");
    if (tyTitleEl) {
      const prefix = config.thankYou?.titlePrefix || "Thank You,";
      tyTitleEl.innerHTML = `${escapeHtml(prefix)} <em>${escapeHtml(nickname)}.</em>`;
    }
    setText(
      "thankyou-message",
      config.thankYou?.message ||
        `Thank you for watching every moment, reading every note, and filling my days with warmth and laughter. Wishing you the happiest, brightest birthday, ${recipient}.`
    );
    setText(
      "thankyou-signoff",
      `${config.thankYou?.signoffPrefix || "Always grateful for you —"} ${sender} ♥`
    );
  }

  /* ==========================================================================
     COVER SPREAD 9:16 VERTICAL FILM + AUTO-PLAY PROGRESS + TOC + PORTRAIT
     ========================================================================== */
  function initCoverFilm(audioManager) {
    const reelEl = document.getElementById("reel-screen");
    const switcherEl = document.getElementById("scene-switcher");
    const indexEl = document.getElementById("mag-index");
    const videoEl = document.getElementById("birthday-video-el");
    const videoOverlay = document.getElementById("video-play-overlay");
    const btnReel = document.getElementById("mode-reel-btn");
    const btnPortrait = document.getElementById("mode-portrait-btn");
    const autoplayBtn = document.getElementById("reel-autoplay-btn");
    const viewReel = document.getElementById("stage-reel-view");
    const viewPortrait = document.getElementById("stage-portrait-view");
    const captionRight = document.getElementById("fig-caption-right");

    const scenes = Array.isArray(config.hero?.scenes) && config.hero.scenes.length ? config.hero.scenes : [];
    const tocItems = Array.isArray(config.hero?.tocItems) ? config.hero.tocItems : [];

    let activeIdx = 0;
    let hasRealVideo = false;
    let currentMode = "reel";
    let isAutoPlaying = !prefersReducedMotion;
    let autoTimer = null;

    function stopAutoTimer() {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
    }

    function scheduleNextAuto() {
      stopAutoTimer();
      if (!isAutoPlaying || hasRealVideo || currentMode !== "reel" || scenes.length < 2) return;
      autoTimer = setTimeout(() => renderReel(activeIdx + 1), 4500);
    }

    function syncAutoplayBtn() {
      if (!autoplayBtn) return;
      autoplayBtn.textContent = isAutoPlaying ? "❚❚ Pause" : "▶ Play";
      autoplayBtn.setAttribute("aria-label", isAutoPlaying ? "Pause cover film auto-play" : "Resume cover film auto-play");
      reelEl?.classList.toggle("is-paused", !isAutoPlaying);
    }

    // Optional real 9:16 MP4 video support
    if (videoEl && config.hero?.videoSrc) {
      videoEl.poster = config.hero?.videoPoster || "assets/images/memory-1.jpg";
      videoEl.src = config.hero.videoSrc;
      videoEl.addEventListener("loadeddata", () => {
        hasRealVideo = true;
        stopAutoTimer();
        videoEl.classList.remove("hidden");
        reelEl?.classList.add("hidden");
        switcherEl?.classList.add("hidden");
        autoplayBtn?.classList.add("hidden");
        if (currentMode === "reel" && videoEl.paused) {
          videoOverlay?.classList.remove("hidden");
        }
      });
      videoEl.addEventListener("play", () => {
        videoOverlay?.classList.add("hidden");
        audioManager.pauseForVideo();
      });
      videoEl.addEventListener("pause", () => audioManager.resumeAfterVideo());
      videoEl.addEventListener("ended", () => {
        videoOverlay?.classList.remove("hidden");
        audioManager.resumeAfterVideo();
      });
      videoOverlay?.addEventListener("click", () => {
        videoOverlay.classList.add("hidden");
        videoEl.play().catch(() => {});
      });
    }

    function renderReel(idx) {
      if (!reelEl || !scenes.length) return;
      activeIdx = (idx + scenes.length) % scenes.length;
      const s = scenes[activeIdx];

      const progressBarsHTML = scenes
        .map((_, i) => {
          const cls = i < activeIdx ? "reel-prog is-done" : i === activeIdx ? "reel-prog is-active" : "reel-prog";
          return `<span class="${cls}"><span class="reel-prog-fill"></span></span>`;
        })
        .join("");

      const innerCard = s.isIntro
        ? `<div class="reel-card">
             <div class="reel-emoji">${s.emoji}</div>
             <div class="reel-script">${escapeHtml(s.script)}</div>
             ${s.khmer ? `<div class="reel-khmer">${escapeHtml(s.khmer)}</div>` : ""}
             <span class="reel-mini-pill">${escapeHtml(s.pill)}</span>
           </div>`
        : `<div class="reel-card" style="padding:10px 10px 12px;">
             <span class="reel-tape" style="background:${escapeHtml(s.tape)}"></span>
             <div class="reel-photo-sim" style="background:${s.bg}">
               ${s.photoSrc ? `<img src="${escapeHtml(s.photoSrc)}" alt="${escapeHtml(s.caption || "")}" onerror="this.remove()" />` : ""}
               <span>${s.emoji}</span>
               <span class="badge">${escapeHtml(s.tag)}</span>
             </div>
             <div class="reel-caption">${escapeHtml(s.caption)}</div>
           </div>`;

      reelEl.innerHTML = `
        <div class="reel-progress-bars" aria-hidden="true">${progressBarsHTML}</div>
        <span class="floating-b b1">🎈</span>
        <span class="floating-b b2">💗</span>
        <span class="floating-b b3">✨</span>
        <span class="floating-b b4">🎈</span>
        <div class="reel-pill">${escapeHtml(s.badge)}</div>
        ${innerCard}
        <div class="reel-sub">${escapeHtml(s.sub)}</div>
        <div class="reel-play-badge"></div>
      `;

      switcherEl?.querySelectorAll(".scene-chip").forEach((b, i) => {
        b.classList.toggle("active", i === activeIdx);
      });

      indexEl?.querySelectorAll(".mag-index-item").forEach((item) => {
        item.classList.toggle("is-active", Number(item.dataset.scene) === activeIdx);
      });

      scheduleNextAuto();
    }

    // Build Scene Switcher Chips
    if (switcherEl && scenes.length) {
      switcherEl.innerHTML = "";
      scenes.forEach((s, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "scene-chip" + (i === 0 ? " active" : "");
        btn.textContent = s.label;
        btn.addEventListener("click", () => {
          setCoverMode("reel");
          renderReel(i);
          audioManager.playPluck(i);
        });
        switcherEl.appendChild(btn);
      });
    }

    // Build 2x2 Magazine Table of Contents Index
    if (indexEl && tocItems.length) {
      indexEl.innerHTML = "";
      tocItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mag-index-item";
        btn.dataset.scene = String(item.sceneIndex);
        btn.innerHTML = `<strong>${escapeHtml(item.num)}</strong><span>${escapeHtml(item.label)}</span>`;
        btn.addEventListener("click", () => {
          setCoverMode("reel");
          indexEl.querySelectorAll(".mag-index-item").forEach((el) => {
            el.classList.toggle("is-active", el === btn);
          });
          if (hasRealVideo && videoEl) {
            const ratios = [0.12, 0.36, 0.62, 0.82];
            const ratio = ratios[(item.sceneIndex - 1) % ratios.length] ?? 0;
            if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
              videoEl.currentTime = videoEl.duration * ratio;
            }
            videoOverlay?.classList.add("hidden");
            videoEl.play().catch(() => {});
          } else {
            renderReel(item.sceneIndex);
            audioManager.playPluck(item.sceneIndex);
          }
        });
        indexEl.appendChild(btn);
      });
    }

    function setCoverMode(mode) {
      currentMode = mode;
      const isPortrait = mode === "portrait";
      btnReel?.classList.toggle("is-active", !isPortrait);
      btnReel?.setAttribute("aria-selected", String(!isPortrait));
      btnPortrait?.classList.toggle("is-active", isPortrait);
      btnPortrait?.setAttribute("aria-selected", String(isPortrait));

      if (viewReel) viewReel.hidden = isPortrait;
      if (viewPortrait) viewPortrait.hidden = !isPortrait;
      if (switcherEl && !hasRealVideo) switcherEl.classList.toggle("hidden", isPortrait);
      if (autoplayBtn && !hasRealVideo) autoplayBtn.classList.toggle("hidden", isPortrait);
      if (captionRight) {
        captionRight.textContent = isPortrait
          ? "COVER PORTRAIT"
          : config.hero?.figureCaptionRight || "9:16 VERTICAL FILM";
      }
      if (isPortrait) {
        stopAutoTimer();
        videoOverlay?.classList.add("hidden");
        if (hasRealVideo && videoEl && !videoEl.paused) videoEl.pause();
      } else {
        if (hasRealVideo && videoEl && videoEl.paused) videoOverlay?.classList.remove("hidden");
        scheduleNextAuto();
      }
    }

    autoplayBtn?.addEventListener("click", () => {
      isAutoPlaying = !isAutoPlaying;
      syncAutoplayBtn();
      if (isAutoPlaying) renderReel(activeIdx);
      else stopAutoTimer();
    });

    btnReel?.addEventListener("click", () => {
      setCoverMode("reel");
      audioManager.playPluck(0);
    });

    btnPortrait?.addEventListener("click", () => {
      setCoverMode("portrait");
      audioManager.playPluck(2);
    });

    reelEl?.addEventListener("click", () => {
      renderReel(activeIdx + 1);
      audioManager.playPluck(activeIdx);
    });

    reelEl?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        renderReel(activeIdx + 1);
        audioManager.playPluck(activeIdx);
      }
    });

    syncAutoplayBtn();
    renderReel(0);
  }

  /* ==========================================================================
     STEP-BY-STEP 5-CHAPTER MAGAZINE CONTROLLER (ZERO MULTI-SECTION SCROLL)
     ========================================================================== */
  function initChapterStepper(audioManager, magicCanvas) {
    const chapters = Array.from(document.querySelectorAll("#magazine-deck .chapter-slide"));
    const navLinks = Array.from(document.querySelectorAll("#floating-nav .nav-link[data-chapter]"));
    const navCounter = document.getElementById("nav-step-counter");
    const progressBar = document.getElementById("scroll-progress-bar");
    const prevBtn = document.getElementById("chapter-prev-btn");
    const nextBtn = document.getElementById("chapter-next-btn");
    const nextText = document.getElementById("pager-next-text");
    const pagerDotsWrap = document.getElementById("pager-dots");
    const pagerLabel = document.getElementById("pager-label");
    const gate = document.getElementById("surprise-gate");
    const lightbox = document.getElementById("lightbox");
    const replayIntroBtn = document.getElementById("nav-replay-intro-btn");

    const NEXT_LABELS = [
      "Next: Make a Wish",
      "Next: Captured Moments",
      "Next: Notes & Wishes",
      "Next: Closing Letter",
      "Finish ♥"
    ];

    let onFinishHandler = null;

    const lockToast = document.getElementById("step-lock-toast");
    let toastTimer = null;
    let currentIdx = 0;
    let maxUnlocked = 0;
    const visited = new Set([0]);

    function showLockToast(msg) {
      if (!lockToast) return;
      lockToast.textContent = msg;
      lockToast.classList.add("is-visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => lockToast.classList.remove("is-visible"), 2200);
    }

    function shakeEl(el) {
      if (!el) return;
      el.classList.remove("is-locked-shake");
      void el.offsetWidth;
      el.classList.add("is-locked-shake");
    }

    // Build clickable bottom pager dots
    if (pagerDotsWrap) {
      pagerDotsWrap.innerHTML = "";
      chapters.forEach((ch, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pager-dot" + (i === 0 ? " is-active is-visited" : " is-locked");
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `Go to chapter ${i + 1}: ${ch.dataset.chapterTitle || ""}`);
        dot.addEventListener("click", () => {
          const ok = goToChapter(i, { unlock: false });
          if (!ok) shakeEl(dot);
        });
        pagerDotsWrap.appendChild(dot);
      });
    }

    function syncUI(targetIdx) {
      const total = chapters.length || 5;
      const numStr = `${String(targetIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      const title = chapters[targetIdx]?.dataset.chapterTitle || "";

      if (navCounter) navCounter.textContent = numStr;
      if (pagerLabel) pagerLabel.textContent = `${numStr} · ${title}`;
      if (progressBar) progressBar.style.width = `${((targetIdx + 1) / total) * 100}%`;
      if (prevBtn) prevBtn.disabled = targetIdx === 0;
      if (nextText) nextText.textContent = NEXT_LABELS[targetIdx] || "Next";
      nextBtn?.classList.remove("is-nudged");
      nextBtn?.classList.toggle("is-finale", targetIdx === total - 1);

      navLinks.forEach((link) => {
        const idx = Number(link.dataset.chapter);
        const locked = idx > maxUnlocked;
        link.classList.toggle("is-active", idx === targetIdx);
        link.classList.toggle("is-visited", visited.has(idx));
        link.classList.toggle("is-locked", locked);
        link.setAttribute("aria-disabled", String(locked));
      });

      pagerDotsWrap?.querySelectorAll(".pager-dot").forEach((dot, i) => {
        const locked = i > maxUnlocked;
        dot.classList.toggle("is-active", i === targetIdx);
        dot.classList.toggle("is-visited", visited.has(i));
        dot.classList.toggle("is-locked", locked);
        dot.setAttribute("aria-selected", String(i === targetIdx));
        dot.setAttribute("aria-disabled", String(locked));
      });
    }

    function goToChapter(targetIdx, { unlock = false, silent = false } = {}) {
      if (!chapters.length || targetIdx < 0 || targetIdx >= chapters.length) return false;

      if (targetIdx > maxUnlocked && !unlock) {
        showLockToast("Click the Next button below to continue ✨");
        audioManager.playPluck(0);
        return false;
      }

      if (unlock && targetIdx > maxUnlocked) {
        maxUnlocked = targetIdx;
      }

      // Pause Cover MP4 video if leaving Step 1
      if (currentIdx === 0 && targetIdx !== 0) {
        const v = document.getElementById("birthday-video-el");
        if (v && !v.paused) v.pause();
      }

      const dir = targetIdx >= currentIdx ? "enter-next" : "enter-prev";
      currentIdx = targetIdx;
      visited.add(targetIdx);

      chapters.forEach((ch, i) => {
        ch.classList.remove("is-active", "enter-next", "enter-prev");
        if (i === targetIdx) {
          ch.classList.add("is-active", "is-in-view");
          void ch.offsetWidth;
          ch.classList.add(dir);
          ch.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
        }
      });

      syncUI(targetIdx);
      window.scrollTo({ top: 0, behavior: "auto" });
      if (!silent) audioManager.playPluck(targetIdx);
      return true;
    }

    function nudgeNext() {
      nextBtn?.classList.add("is-nudged");
    }

    function resetToFirst() {
      maxUnlocked = 0;
      visited.clear();
      visited.add(0);
      goToChapter(0, { unlock: true, silent: true });
    }

    // Top nav pills
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        const ok = goToChapter(Number(link.dataset.chapter), { unlock: false });
        if (!ok) shakeEl(link);
      });
    });

    // Any inline CTA with data-go-chapter
    document.querySelectorAll("[data-go-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.goChapter);
        goToChapter(target, { unlock: target <= currentIdx + 1 });
      });
    });

    // Bottom Pager Prev / Next
    prevBtn?.addEventListener("click", () => {
      if (currentIdx > 0) goToChapter(currentIdx - 1, { unlock: false });
    });

    nextBtn?.addEventListener("click", () => {
      if (currentIdx < chapters.length - 1) {
        goToChapter(currentIdx + 1, { unlock: true });
      } else if (typeof onFinishHandler === "function") {
        onFinishHandler();
      } else {
        replayIntroBtn?.click();
      }
    });

    // Keyboard navigation when inside the magazine
    document.addEventListener("keydown", (e) => {
      if (gate && !gate.classList.contains("is-opened")) return;
      if (lightbox?.classList.contains("is-open")) return;
      if (e.target.closest("input, textarea, video")) return;
      if (e.key === "ArrowRight" && currentIdx < chapters.length - 1) {
        goToChapter(currentIdx + 1, { unlock: true });
      } else if (e.key === "ArrowLeft" && currentIdx > 0) {
        goToChapter(currentIdx - 1, { unlock: false });
      }
    });

    // Quick Celebrate button in top bar
    const confettiBtn = document.getElementById("nav-confetti-btn");
    confettiBtn?.addEventListener("click", () => {
      fireCelebrationBurst();
      magicCanvas?.burstAtElement(confettiBtn, 20);
      audioManager.playChime();
    });

    syncUI(0);
    return {
      goToChapter,
      nudgeNext,
      resetToFirst,
      setFinishHandler: (fn) => {
        onFinishHandler = fn;
      }
    };
  }

  /* ==========================================================================
     CLASSIC 6-STEP "LIGHTS-ON" INTRO -> LUXURY MAGAZINE REVEAL
     ========================================================================== */
  function initLightsOnSequence(audioManager, magicCanvas, revealObserver, stepper, onResetAll) {
    const gate = document.getElementById("surprise-gate");
    const stage = document.getElementById("intro-stage");
    const bulbs = Array.from(document.querySelectorAll("#intro-bulbs .fairy-bulb"));
    const banner = document.getElementById("intro-banner");
    const dots = Array.from(document.querySelectorAll("#intro-step-dots .step-dot"));
    const candles = Array.from(document.querySelectorAll("#intro-cake-wrap .intro-candle"));
    const eyebrowEl = document.getElementById("intro-eyebrow");
    const titleEl = document.getElementById("intro-title");
    const khmerEl = document.getElementById("intro-khmer");
    const subEl = document.getElementById("intro-subtitle");
    const nextBtn = document.getElementById("intro-next-btn");
    const nextText = document.getElementById("intro-next-text");
    const skipBtn = document.getElementById("intro-skip-btn");
    const replayBtn = document.getElementById("nav-replay-intro-btn");
    const mainContent = document.getElementById("main-content");
    const floatingNav = document.getElementById("floating-nav");
    const chapterPager = document.getElementById("chapter-pager");

    const nickname = config.recipientNickname || config.recipientName || "Z'keang";
    const fallbackSteps = [
      { eyebrow: "PROLOGUE • BEFORE WE BEGIN", title: "It's a Little Dark in Here…", khmer: "", subtitle: "Tap the glowing switch below to light up your birthday evening.", buttonText: "Turn On Lights 💡" },
      { eyebrow: "01 • LET THERE BE LIGHT", title: "Now Let's Add Some Music", khmer: "", subtitle: "Press play to start your birthday music box melody.", buttonText: "Play Birthday Music ♪" },
      { eyebrow: "02 • MELODY PLAYING", title: "Let's Dress Up the Room", khmer: "", subtitle: "Drop the special edition birthday banner and golden garlands.", buttonText: "Decorate the Room 🎀" },
      { eyebrow: "03 • DECORATED", title: "Release the Balloons", khmer: "", subtitle: "Send blush, rose, and champagne balloons floating into the air.", buttonText: "Fly the Balloons 🎈" },
      { eyebrow: "04 • UP IN THE AIR", title: "Time for the Sweetest Part", khmer: "", subtitle: "Bring out your handcrafted patisserie birthday cake.", buttonText: "Bring Out the Cake 🎂" },
      { eyebrow: "05 • MAKE IT GLOW", title: "Light Your Birthday Candles", khmer: "", subtitle: "Spark the golden flames and get ready for your special edition.", buttonText: "Light the Candles ✨" },
      { eyebrow: "06 • HAPPY BIRTHDAY", title: `Happy Birthday, ${nickname}!`, khmer: "", subtitle: "Your personal Luxury Magazine Birthday Edition is ready inside.", buttonText: "Open Your Special Edition →" }
    ];

    const steps = Array.isArray(config.introSequence?.steps) && config.introSequence.steps.length === 7
      ? config.introSequence.steps.map((s, i) => (i === 6 ? { ...s, title: `Happy Birthday, ${nickname}!` } : s))
      : fallbackSteps;

    if (skipBtn && config.introSequence?.skipText) {
      skipBtn.textContent = config.introSequence.skipText;
    }

    let currentStep = 0;
    let isOpeningMagazine = false;

    const swapCopy = (s) => {
      if (eyebrowEl) eyebrowEl.textContent = s.eyebrow;
      if (titleEl) {
        titleEl.textContent = s.title;
        titleEl.classList.remove("intro-text-swap");
        void titleEl.offsetWidth;
        titleEl.classList.add("intro-text-swap");
      }
      if (khmerEl) khmerEl.textContent = s.khmer || "";
      if (subEl) subEl.textContent = s.subtitle || "";
      if (nextText) nextText.textContent = s.buttonText;

      dots.forEach((d, idx) => {
        d.classList.toggle("is-done", idx < currentStep);
        d.classList.toggle("is-current", idx === Math.min(currentStep, dots.length - 1));
      });
    };

    const enterMagazine = () => {
      if (isOpeningMagazine) return;
      isOpeningMagazine = true;

      if (!audioManager.hasStarted) audioManager.startFromGesture();
      magicCanvas?.stopBalloonLoop();
      magicCanvas?.burstAtElement(nextBtn, 32);
      fireCelebrationBurst();
      gate?.classList.add("is-opening");

      const delay = prefersReducedMotion ? 0 : 420;
      setTimeout(() => {
        gate?.classList.add("is-opened");
        document.body.classList.remove("gate-locked");
        mainContent?.classList.add("is-revealed");
        mainContent?.setAttribute("aria-hidden", "false");
        floatingNav?.classList.remove("hidden");
        chapterPager?.classList.remove("hidden");
        stepper?.resetToFirst();

        document.querySelectorAll("#hero .reveal").forEach((el) => el.classList.add("is-visible"));
        revealObserver?.refresh();

        setTimeout(() => gate?.setAttribute("aria-hidden", "true"), 1050);
      }, delay);
    };

    const advanceStep = () => {
      if (isOpeningMagazine) return;
      if (currentStep >= 6) {
        enterMagazine();
        return;
      }

      currentStep++;
      if (stage) stage.dataset.step = String(currentStep);
      swapCopy(steps[currentStep]);

      if (currentStep === 1) {
        // Turn on fairy bulbs sequentially
        bulbs.forEach((b, idx) => {
          setTimeout(() => {
            b.classList.add("is-lit");
            audioManager.playPluck(idx);
          }, prefersReducedMotion ? 0 : idx * 65);
        });
      } else if (currentStep === 2) {
        // Start birthday music!
        audioManager.startFromGesture();
        magicCanvas?.burstAtElement(nextBtn, 16);
      } else if (currentStep === 3) {
        // Drop the birthday bunting banner
        banner?.classList.add("is-dropped");
        magicCanvas?.burstAtElement(banner, 20);
        audioManager.playPluck(4);
      } else if (currentStep === 4) {
        // Fly glossy balloons across the canvas
        magicCanvas?.spawnBalloons(14, true);
        audioManager.playChime();
      } else if (currentStep === 5) {
        // Cake rises up
        magicCanvas?.burstAtElement(nextBtn, 16);
        audioManager.playPluck(2);
      } else if (currentStep === 6) {
        // Light the 3 birthday candles + confetti celebration!
        candles.forEach((c, idx) => {
          setTimeout(() => {
            c.classList.add("is-lit");
            audioManager.playPluck(idx + 2);
          }, prefersReducedMotion ? 0 : idx * 140);
        });
        setTimeout(() => {
          fireCelebrationBurst();
          audioManager.playChime();
        }, prefersReducedMotion ? 0 : 280);
      }
    };

    const replayIntro = () => {
      isOpeningMagazine = false;
      currentStep = 0;
      window.scrollTo({ top: 0, behavior: "auto" });

      magicCanvas?.clearBalloons();
      bulbs.forEach((b) => b.classList.remove("is-lit"));
      banner?.classList.remove("is-dropped");
      candles.forEach((c) => c.classList.remove("is-lit"));

      if (stage) stage.dataset.step = "0";
      swapCopy(steps[0]);

      gate?.setAttribute("aria-hidden", "false");
      gate?.classList.remove("is-opening", "is-opened");
      document.body.classList.add("gate-locked");
      floatingNav?.classList.add("hidden");
      chapterPager?.classList.add("hidden");
      if (typeof onResetAll === "function") onResetAll();
    };

    swapCopy(steps[0]);
    nextBtn?.addEventListener("click", advanceStep);
    skipBtn?.addEventListener("click", enterMagazine);
    replayBtn?.addEventListener("click", replayIntro);
    return { replayIntro };
  }

  /* ==========================================================================
     FEATURE 01: INTERACTIVE BIRTHDAY CAKE (TAP, SWEEP & MIC BLOW)
     ========================================================================== */
  function initInteractiveCake(audioManager, magicCanvas, stepper) {
    const cakeStage = document.getElementById("cake-stage");
    const candles = Array.from(document.querySelectorAll("#cake-candles-group .candle"));
    const blowAllBtn = document.getElementById("blow-candles-btn");
    const micBtn = document.getElementById("mic-blow-btn");
    const micBtnText = document.getElementById("mic-blow-text");
    const micMeterWrap = document.getElementById("mic-meter-wrap");
    const micMeterFill = document.getElementById("mic-meter-fill");
    const relightBtn = document.getElementById("relight-candles-btn");
    const wishRelightBtn = document.getElementById("wish-relight-btn");
    const fireworksBtn = document.getElementById("wish-fireworks-btn");
    const statusEl = document.getElementById("candle-status");
    const wishCard = document.getElementById("wish-reveal-card");

    if (!candles.length) return;

    let allExtinguished = false;
    let micStream = null;
    let micRaf = null;
    let micCtx = null;

    const stopMicListening = () => {
      if (micRaf) cancelAnimationFrame(micRaf);
      micRaf = null;
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        micStream = null;
      }
      if (micCtx) {
        micCtx.close().catch(() => {});
        micCtx = null;
      }
      micBtn?.classList.remove("is-listening");
      micMeterWrap?.classList.add("hidden");
      if (micMeterFill) micMeterFill.style.width = "0%";
      if (micBtnText) micBtnText.textContent = config.cake?.micButtonText || "Blow Into Mic";
    };

    const updateStatusAndGlow = () => {
      const litCount = candles.filter((c) => c.classList.contains("is-lit")).length;
      if (cakeStage) {
        cakeStage.style.setProperty("--candle-glow-opacity", String(0.15 + (litCount / candles.length) * 0.85));
      }
      if (litCount > 0) {
        statusEl.textContent = `${litCount} of ${candles.length} candles lit — tap a flame or blow them out below`;
      } else {
        statusEl.textContent = "All candles blown out — Happy Birthday ✦";
      }
    };

    const celebrateAllOut = () => {
      if (allExtinguished) return;
      allExtinguished = true;
      stopMicListening();

      cakeStage?.classList.add("all-out");
      blowAllBtn?.classList.add("hidden");
      micBtn?.classList.add("hidden");
      relightBtn?.classList.remove("hidden");
      wishCard?.classList.add("is-shown");
      wishCard?.setAttribute("aria-hidden", "false");

      fireCelebrationBurst();
      audioManager.playChime();
      stepper?.nudgeNext();
    };

    const extinguishCandle = (candleEl, playWhoosh = true) => {
      if (!candleEl.classList.contains("is-lit")) return;
      candleEl.classList.remove("is-lit");
      candleEl.setAttribute("aria-pressed", "true");

      candleEl.classList.remove("is-smoking");
      void candleEl.getBoundingClientRect();
      candleEl.classList.add("is-smoking");

      magicCanvas?.burstAtElement(candleEl, 10);
      if (playWhoosh) audioManager.playBlow();
      updateStatusAndGlow();

      if (candles.every((c) => !c.classList.contains("is-lit"))) {
        setTimeout(celebrateAllOut, prefersReducedMotion ? 0 : 340);
      }
    };

    const sweepBlowAll = () => {
      const litCandles = candles.filter((c) => c.classList.contains("is-lit"));
      if (!litCandles.length) return;

      audioManager.playBlow();
      cakeStage?.classList.remove("is-blowing");
      void cakeStage?.getBoundingClientRect();
      cakeStage?.classList.add("is-blowing");

      litCandles.forEach((candle, idx) => {
        const delay = prefersReducedMotion ? 0 : 120 + idx * 105;
        setTimeout(() => extinguishCandle(candle, false), delay);
      });

      setTimeout(() => cakeStage?.classList.remove("is-blowing"), 950);
    };

    candles.forEach((candle) => {
      candle.setAttribute("aria-pressed", "false");
      candle.addEventListener("click", () => extinguishCandle(candle, true));
      candle.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          extinguishCandle(candle, true);
        }
      });
    });

    blowAllBtn?.addEventListener("click", sweepBlowAll);

    micBtn?.addEventListener("click", async () => {
      if (micStream) {
        stopMicListening();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        statusEl.textContent = "Microphone unavailable — use the Blow Out All Candles button.";
        return;
      }

      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        micCtx = new AudioCtx();
        const source = micCtx.createMediaStreamSource(micStream);
        const analyser = micCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        micBtn.classList.add("is-listening");
        micMeterWrap?.classList.remove("hidden");
        if (micBtnText) micBtnText.textContent = "Listening… Blow Now!";
        statusEl.textContent = "Blow gently toward your microphone to put out the flames";

        let consecutiveHits = 0;
        const detectBlow = () => {
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 2; i < 42; i++) sum += data[i];
          const avg = sum / 40;

          if (micMeterFill) {
            micMeterFill.style.width = `${Math.min(100, Math.round((avg / 68) * 100))}%`;
          }

          if (avg > 58) {
            consecutiveHits++;
            if (consecutiveHits >= 3) {
              stopMicListening();
              sweepBlowAll();
              return;
            }
          } else {
            consecutiveHits = Math.max(0, consecutiveHits - 1);
          }
          micRaf = requestAnimationFrame(detectBlow);
        };
        detectBlow();
      } catch {
        stopMicListening();
        statusEl.textContent = "Mic permission skipped — tap any flame or press Blow Out All Candles";
      }
    });

    relightBtn?.addEventListener("click", () => {
      allExtinguished = false;
      cakeStage?.classList.remove("all-out", "is-blowing");
      candles.forEach((candle) => {
        candle.classList.remove("is-smoking");
        candle.classList.add("is-lit");
        candle.setAttribute("aria-pressed", "false");
      });
      wishCard?.classList.remove("is-shown");
      wishCard?.setAttribute("aria-hidden", "true");
      relightBtn.classList.add("hidden");
      blowAllBtn?.classList.remove("hidden");
      micBtn?.classList.remove("hidden");
      audioManager.playPluck(2);
      updateStatusAndGlow();
    });

    wishRelightBtn?.addEventListener("click", () => relightBtn?.click());

    fireworksBtn?.addEventListener("click", () => {
      fireGrandFireworks();
      magicCanvas?.burstAtElement(fireworksBtn, 22);
      audioManager.playChime();
    });

    updateStatusAndGlow();
    return {
      reset: () => {
        if (allExtinguished) relightBtn?.click();
      }
    };
  }

  /* ==========================================================================
     FEATURE 02: ZERO-SCROLL EDITORIAL PHOTO SHOWCASE & LIGHTBOX
     ========================================================================== */
  function initMemoriesAndLightbox(audioManager, stepper) {
    const activeImg = document.getElementById("gallery-active-img");
    const mediaBox = document.getElementById("gallery-media-box");
    const figNumEl = document.getElementById("gallery-fig-num");
    const dateEl = document.getElementById("gallery-date");
    const captionEl = document.getElementById("gallery-caption");
    const noteEl = document.getElementById("gallery-note");
    const progressEl = document.getElementById("gallery-progress");
    const thumbsEl = document.getElementById("gallery-thumbs");
    const gPrevBtn = document.getElementById("gallery-prev-btn");
    const gNextBtn = document.getElementById("gallery-next-btn");
    const gNextInlineBtn = document.getElementById("gallery-next-inline-btn");
    const openLightboxBtn = document.getElementById("gallery-open-lightbox-btn");
    const memories = Array.isArray(config.memories) ? config.memories : [];
    if (!thumbsEl || !memories.length) return;

    const failedIndexes = new Set();
    const viewedSet = new Set([0]);
    let currentGalleryIdx = 0;

    thumbsEl.innerHTML = "";
    const thumbBtns = [];

    memories.forEach((memory, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb" + (index === 0 ? " is-active is-seen" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === 0));
      btn.setAttribute("aria-label", `View photo ${index + 1}: ${memory.caption}`);
      btn.innerHTML = `<img src="${escapeHtml(memory.src)}" alt="${escapeHtml(memory.caption)}" loading="lazy" />`;

      const img = btn.querySelector("img");
      img?.addEventListener(
        "error",
        () => {
          failedIndexes.add(index);
          btn.innerHTML = `<span style="font-size:11px;font-weight:700;color:#8f5668;">${String(index + 1).padStart(2, "0")}</span>`;
        },
        { once: true }
      );

      btn.addEventListener("click", () => showPhoto(index, true));
      thumbsEl.appendChild(btn);
      thumbBtns.push(btn);
    });

    const showPhoto = (idx, playSound = true) => {
      currentGalleryIdx = (idx + memories.length) % memories.length;
      viewedSet.add(currentGalleryIdx);
      const item = memories[currentGalleryIdx];
      const numStr = String(currentGalleryIdx + 1).padStart(2, "0");
      const totalStr = String(memories.length).padStart(2, "0");

      if (activeImg) {
        if (!prefersReducedMotion) {
          activeImg.classList.remove("is-swapping");
          void activeImg.offsetWidth;
          activeImg.classList.add("is-swapping");
        }
        activeImg.src = item.src;
        activeImg.alt = item.caption || "";
      }

      if (figNumEl) figNumEl.textContent = `FIG. ${numStr} / ${totalStr}`;
      if (dateEl) dateEl.textContent = item.date || "";
      if (captionEl) captionEl.textContent = item.caption || "";
      if (noteEl) noteEl.textContent = item.note || "";
      if (progressEl) progressEl.textContent = `${numStr} / ${totalStr} · ${viewedSet.size} viewed`;

      thumbBtns.forEach((b, i) => {
        b.classList.toggle("is-active", i === currentGalleryIdx);
        b.classList.toggle("is-seen", viewedSet.has(i));
        b.setAttribute("aria-selected", String(i === currentGalleryIdx));
      });

      if (playSound && thumbBtns[currentGalleryIdx]) {
        thumbBtns[currentGalleryIdx].scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "nearest",
          inline: "center"
        });
      }

      if (viewedSet.size >= 4 || currentGalleryIdx === memories.length - 1) {
        stepper?.nudgeNext();
      }
      if (playSound) audioManager.playPluck(currentGalleryIdx);
    };

    gPrevBtn?.addEventListener("click", () => showPhoto(currentGalleryIdx - 1, true));
    gNextBtn?.addEventListener("click", () => showPhoto(currentGalleryIdx + 1, true));
    gNextInlineBtn?.addEventListener("click", () => showPhoto(currentGalleryIdx + 1, true));

    mediaBox?.addEventListener("click", () => openLightbox(currentGalleryIdx, mediaBox));
    mediaBox?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(currentGalleryIdx, mediaBox);
      }
    });
    let galleryTouchStartX = 0;
    mediaBox?.addEventListener("touchstart", (e) => {
      galleryTouchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    mediaBox?.addEventListener("touchend", (e) => {
      const deltaX = e.changedTouches[0].clientX - galleryTouchStartX;
      if (Math.abs(deltaX) > 40) {
        showPhoto(deltaX > 0 ? currentGalleryIdx - 1 : currentGalleryIdx + 1, true);
      }
    }, { passive: true });
    openLightboxBtn?.addEventListener("click", () => openLightbox(currentGalleryIdx, openLightboxBtn));

    const lightbox = document.getElementById("lightbox");
    const lightboxMedia = document.getElementById("lightbox-media");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxDate = document.getElementById("lightbox-date");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const lightboxDots = document.getElementById("lightbox-dots");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const backdrop = lightbox?.querySelector("[data-close-lightbox]");

    let activeIndex = 0;
    let lastTriggerEl = null;

    const renderSlide = (idx, animateSwap = false) => {
      activeIndex = (idx + memories.length) % memories.length;
      const item = memories[activeIndex];
      showPhoto(activeIndex, false);

      if (lightboxMedia) {
        if (animateSwap && !prefersReducedMotion) {
          lightboxMedia.classList.remove("is-swapping");
          void lightboxMedia.offsetWidth;
          lightboxMedia.classList.add("is-swapping");
        }

        if (failedIndexes.has(activeIndex)) {
          lightboxMedia.innerHTML = createMemoryPlaceholderHTML(item);
        } else {
          lightboxMedia.innerHTML = "";
          const fullImg = document.createElement("img");
          fullImg.src = item.src;
          fullImg.alt = item.caption;
          fullImg.addEventListener(
            "error",
            () => {
              failedIndexes.add(activeIndex);
              lightboxMedia.innerHTML = createMemoryPlaceholderHTML(item);
            },
            { once: true }
          );
          lightboxMedia.appendChild(fullImg);
        }
      }

      if (lightboxCaption) lightboxCaption.textContent = item.caption || "";
      if (lightboxDate) lightboxDate.textContent = item.date || "";
      if (lightboxCounter) {
        lightboxCounter.textContent = `FIG. ${String(activeIndex + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
      }
      if (lightboxDots) {
        lightboxDots.querySelectorAll(".lightbox-dot").forEach((d, i) => {
          d.classList.toggle("is-active", i === activeIndex);
        });
      }
    };

    if (lightboxDots) {
      lightboxDots.innerHTML = "";
      memories.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "lightbox-dot" + (i === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", `Jump to photo ${i + 1}`);
        dot.addEventListener("click", () => renderSlide(i, true));
        lightboxDots.appendChild(dot);
      });
    }

    const openLightbox = (index, triggerEl) => {
      lastTriggerEl = triggerEl || null;
      renderSlide(index, false);
      lightbox?.classList.add("is-open");
      lightbox?.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      audioManager.playPluck(index);
      closeBtn?.focus();
    };

    const closeLightbox = () => {
      lightbox?.classList.remove("is-open");
      lightbox?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      lastTriggerEl?.focus();
    };

    closeBtn?.addEventListener("click", closeLightbox);
    backdrop?.addEventListener("click", closeLightbox);
    prevBtn?.addEventListener("click", () => renderSlide(activeIndex - 1, true));
    nextBtn?.addEventListener("click", () => renderSlide(activeIndex + 1, true));

    document.addEventListener("keydown", (e) => {
      if (!lightbox?.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") renderSlide(activeIndex - 1, true);
      else if (e.key === "ArrowRight") renderSlide(activeIndex + 1, true);
    });

    let touchStartX = 0;
    lightbox?.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    lightbox?.addEventListener("touchend", (e) => {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45) renderSlide(deltaX > 0 ? activeIndex - 1 : activeIndex + 1, true);
    }, { passive: true });

    showPhoto(0, false);
  }

  /* ==========================================================================
     FEATURE 03: SEQUENTIAL SPOTLIGHT NOTES DECK (NO. 01 -> NO. 06)
     ========================================================================== */
  function initWishesBoard(audioManager, magicCanvas, stepper) {
    const slot = document.getElementById("wish-spotlight-slot");
    const prevBtn = document.getElementById("wish-prev-btn");
    const primaryBtn = document.getElementById("wish-primary-btn");
    const primaryText = document.getElementById("wish-primary-text");
    const pillsWrap = document.getElementById("wish-deck-pills");
    const progressEl = document.getElementById("wishes-progress");
    const toastEl = document.getElementById("step-lock-toast");
    const wishes = Array.isArray(config.wishes) ? config.wishes : [];

    if (!slot || !wishes.length) return;

    let currentIdx = 0;
    let maxUnlocked = 0;
    let isFlipped = false;
    let celebratedAll = false;
    let toastTimer = null;
    let activeCardEl = null;
    const readSet = new Set();
    const pillEls = [];

    const showHintToast = (msg) => {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add("is-visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2100);
    };

    const shakePill = (el) => {
      if (!el) return;
      el.classList.remove("is-locked-shake");
      void el.offsetWidth;
      el.classList.add("is-locked-shake");
    };

    const syncControls = () => {
      const total = wishes.length;
      const numStr = String(currentIdx + 1).padStart(2, "0");
      const totalStr = String(total).padStart(2, "0");

      if (progressEl) {
        progressEl.textContent =
          readSet.size === total
            ? `All ${total} notes read ✦`
            : `NO. ${numStr} / ${totalStr} · ${readSet.size} of ${total} read`;
      }

      if (prevBtn) prevBtn.disabled = currentIdx === 0;

      if (primaryBtn && primaryText) {
        if (!isFlipped) {
          primaryBtn.classList.remove("hidden");
          primaryText.textContent = `Open Note ${numStr} ✦`;
        } else if (currentIdx < total - 1) {
          primaryBtn.classList.remove("hidden");
          const nextNum = String(currentIdx + 2).padStart(2, "0");
          const nextAuthor = wishes[currentIdx + 1]?.author || "Next";
          primaryText.textContent = `Next Note: ${nextNum} — ${nextAuthor} →`;
        } else {
          primaryBtn.classList.add("hidden");
        }
      }

      pillEls.forEach((pill, i) => {
        const locked = i > maxUnlocked;
        pill.classList.toggle("is-active", i === currentIdx);
        pill.classList.toggle("is-read", readSet.has(i));
        pill.classList.toggle("is-locked", locked);
        pill.setAttribute("aria-selected", String(i === currentIdx));
        pill.setAttribute("aria-disabled", String(locked));
      });
    };

    const openCurrentNote = (forceFlipState = true) => {
      if (!activeCardEl) return;
      isFlipped = forceFlipState;
      activeCardEl.classList.toggle("is-flipped", isFlipped);
      activeCardEl.setAttribute("aria-pressed", String(isFlipped));
      audioManager.playPluck(currentIdx);

      if (isFlipped) {
        const firstRead = !readSet.has(currentIdx);
        readSet.add(currentIdx);
        if (currentIdx < wishes.length - 1) {
          maxUnlocked = Math.max(maxUnlocked, currentIdx + 1);
        }
        if (firstRead) magicCanvas?.burstAtElement(activeCardEl, 14);

        if (readSet.size === wishes.length && !celebratedAll) {
          celebratedAll = true;
          fireConfetti({ particleCount: 65, spread: 80, origin: { y: 0.6 } });
          audioManager.playChime();
          stepper?.nudgeNext();
        }
      }

      syncControls();
    };

    const showNote = (idx, dir = null) => {
      if (idx < 0 || idx >= wishes.length) return;
      currentIdx = idx;
      const wish = wishes[idx];
      const tag = wish.tag || `NO. ${String(idx + 1).padStart(2, "0")}`;
      isFlipped = readSet.has(idx);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "wish-card" + (isFlipped ? " is-flipped" : "");
      card.setAttribute("aria-pressed", String(isFlipped));
      card.setAttribute("aria-label", `Note ${idx + 1}: ${wish.author}`);

      card.innerHTML = `
        <div class="wish-card-inner">
          <div class="wish-card-face wish-card-front">
            <span class="wish-card-badge">${escapeHtml(tag)}</span>
            <div class="wish-card-emblem" aria-hidden="true">${getKeepsakeEmblemSvg(idx)}</div>
            <h3 class="wish-card-author">${escapeHtml(wish.author)}</h3>
            <p class="wish-card-prompt">Tap to read ✦</p>
          </div>
          <div class="wish-card-face wish-card-back">
            <span class="wish-card-quote-mark" aria-hidden="true">&ldquo;</span>
            <p class="wish-card-message">${escapeHtml(wish.message)}</p>
            <span class="wish-card-back-author">&mdash; ${escapeHtml(wish.author)}</span>
          </div>
        </div>
      `;

      const front = card.querySelector(".wish-card-front");
      card.addEventListener("pointermove", (e) => {
        if (!front) return;
        const rect = card.getBoundingClientRect();
        front.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        front.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });

      card.addEventListener("click", () => {
        openCurrentNote(!isFlipped);
      });

      if (dir && !prefersReducedMotion) {
        card.classList.add(dir === "prev" ? "card-enter-prev" : "card-enter-next");
      }

      slot.innerHTML = "";
      slot.appendChild(card);
      activeCardEl = card;
      syncControls();
    };

    if (pillsWrap) {
      pillsWrap.innerHTML = "";
      wishes.forEach((wish, i) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "wish-deck-pill";
        pill.setAttribute("role", "tab");
        pill.setAttribute("aria-label", `Note ${i + 1}: ${wish.author}`);
        pill.textContent = String(i + 1).padStart(2, "0");
        pill.addEventListener("click", () => {
          if (i > maxUnlocked) {
            shakePill(pill);
            showHintToast("Open the current note first to continue ✨");
            audioManager.playPluck(0);
            return;
          }
          showNote(i, i >= currentIdx ? "next" : "prev");
          audioManager.playPluck(i);
        });
        pillsWrap.appendChild(pill);
        pillEls.push(pill);
      });
    }

    prevBtn?.addEventListener("click", () => {
      if (currentIdx > 0) {
        showNote(currentIdx - 1, "prev");
        audioManager.playPluck(currentIdx);
      }
    });

    primaryBtn?.addEventListener("click", () => {
      if (!isFlipped) {
        openCurrentNote(true);
      } else if (currentIdx < wishes.length - 1) {
        maxUnlocked = Math.max(maxUnlocked, currentIdx + 1);
        showNote(currentIdx + 1, "next");
        audioManager.playPluck(currentIdx);
      }
    });

    showNote(0, null);
    return {
      reset: () => {
        currentIdx = 0;
        maxUnlocked = 0;
        isFlipped = false;
        celebratedAll = false;
        readSet.clear();
        showNote(0, null);
      }
    };
  }

  /* ==========================================================================
     FEATURE 04: SEALED CLOSING LETTER
     ========================================================================== */
  function initSealedLetter(audioManager, magicCanvas, stepper) {
    const wrapper = document.getElementById("sealed-envelope");
    const letterSection = document.getElementById("letter-section");
    const toggleEl = document.getElementById("envelope-toggle");
    const paperEl = document.getElementById("letter-paper");
    const closeBtn = document.getElementById("close-letter-btn");
    const cheerBtn = document.getElementById("finale-cheer-btn");

    if (!wrapper || !toggleEl || !paperEl) return;

    let hasConfettiFired = false;
    let letterTimer = null;

    const setLetterOpen = (open) => {
      if (letterTimer) {
        clearTimeout(letterTimer);
        letterTimer = null;
      }

      if (open) {
        wrapper.classList.add("is-open");
        toggleEl.setAttribute("aria-expanded", "true");
        paperEl.setAttribute("aria-hidden", "false");
        magicCanvas?.burstAtElement(toggleEl, 22);
        audioManager.playChime();
        if (!hasConfettiFired) {
          hasConfettiFired = true;
          fireConfetti({ particleCount: 70, spread: 75, origin: { y: 0.72 } });
        }
        const beat = prefersReducedMotion ? 0 : 380;
        letterTimer = setTimeout(() => {
          wrapper.classList.add("is-letter-ready");
          letterSection?.classList.add("is-letter-open");
          window.scrollTo({ top: 0, behavior: "smooth" });
          stepper?.nudgeNext();
        }, beat);
      } else {
        wrapper.classList.remove("is-letter-ready");
        letterSection?.classList.remove("is-letter-open");
        wrapper.classList.remove("is-open");
        toggleEl.setAttribute("aria-expanded", "false");
        paperEl.setAttribute("aria-hidden", "true");
      }
    };

    const toggleLetter = () => setLetterOpen(!wrapper.classList.contains("is-open"));

    toggleEl.addEventListener("click", toggleLetter);
    toggleEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleLetter();
      }
    });

    closeBtn?.addEventListener("click", () => {
      setLetterOpen(false);
      toggleEl.focus();
    });

    cheerBtn?.addEventListener("click", () => {
      fireGrandFireworks();
      magicCanvas?.spawnBalloons(10, false);
      const r = cheerBtn.getBoundingClientRect();
      magicCanvas?.spawnHearts(r.left + r.width / 2, r.top, 14);
      audioManager.playChime();
    });

    return {
      reset: () => {
        hasConfettiFired = false;
        setLetterOpen(false);
      }
    };
  }

  /* ==========================================================================
     THANK YOU FINALE OVERLAY & AUTO-RESTART
     ========================================================================== */
  function initThankYouFinale(audioManager, magicCanvas, onAutoRestart) {
    const overlay = document.getElementById("thankyou-finale");
    const timerFill = document.getElementById("thankyou-timer-fill");
    const labelEl = document.getElementById("thankyou-countdown-label");
    const pauseBtn = document.getElementById("thankyou-pause-btn");

    const totalSec = Math.max(3, Number(config.thankYou?.autoRestartSeconds) || 8);
    const totalMs = totalSec * 1000;
    let remainingMs = totalMs;
    let lastTick = 0;
    let intervalId = null;
    let isPaused = false;

    const clearTimer = () => {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    };

    const syncTimerUI = () => {
      const progress = Math.min(100, Math.max(0, ((totalMs - remainingMs) / totalMs) * 100));
      if (timerFill) timerFill.style.width = `${progress}%`;
      if (labelEl) {
        if (isPaused) {
          labelEl.textContent = "Paused — tap Resume to restart";
        } else {
          const secs = Math.max(0, Math.ceil(remainingMs / 1000));
          labelEl.textContent = secs > 0 ? `Starting again in ${secs}s…` : "Starting again…";
        }
      }
      if (pauseBtn) pauseBtn.textContent = isPaused ? "Resume" : "Pause";
    };

    const close = () => {
      clearTimer();
      isPaused = false;
      overlay?.classList.remove("is-open");
      overlay?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
    };

    const startTicker = () => {
      clearTimer();
      lastTick = Date.now();
      intervalId = setInterval(() => {
        if (isPaused) {
          lastTick = Date.now();
          return;
        }
        const now = Date.now();
        remainingMs = Math.max(0, remainingMs - (now - lastTick));
        lastTick = now;
        syncTimerUI();
        if (remainingMs <= 0) {
          close();
          if (typeof onAutoRestart === "function") onAutoRestart();
        }
      }, 100);
    };

    const open = () => {
      if (!overlay) return;
      remainingMs = totalMs;
      isPaused = false;
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      fireGrandFireworks();
      magicCanvas?.spawnHearts(window.innerWidth / 2, window.innerHeight * 0.65, 16);
      audioManager.playChime();
      syncTimerUI();
      startTicker();
    };

    pauseBtn?.addEventListener("click", () => {
      isPaused = !isPaused;
      lastTick = Date.now();
      syncTimerUI();
    });

    return { open, close };
  }

  /* ==========================================================================
     SCROLL REVEALS
     ========================================================================== */
  function initScrollReveals() {
    const revealEls = () => Array.from(document.querySelectorAll(".reveal"));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls().forEach((el) => el.classList.add("is-visible"));
      return { refresh: () => revealEls().forEach((el) => el.classList.add("is-visible")) };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    const observeAll = () => {
      revealEls().forEach((el) => {
        if (!el.classList.contains("is-visible")) observer.observe(el);
      });
    };

    observeAll();
    return { refresh: observeAll };
  }

  /* ==========================================================================
     KINETIC POLISH: 3D TILT, MAGNETIC BUTTONS, FOIL SHEEN & SCROLL PARALLAX
     ========================================================================== */
  function initKineticPolish() {
    // Section hairline draw-in observer
    const magSections = Array.from(document.querySelectorAll(".mag-section"));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      magSections.forEach((s) => s.classList.add("is-in-view"));
    } else {
      const secObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
              secObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      magSections.forEach((s) => secObs.observe(s));
    }

    // Dynamic rose-gold foil spotlight tracking on keepsake flip cards
    document.querySelectorAll(".wish-card").forEach((card) => {
      const front = card.querySelector(".wish-card-front");
      card.addEventListener("pointermove", (e) => {
        if (!front) return;
        const rect = card.getBoundingClientRect();
        front.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
        front.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      });
    });

    if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

    // Gentle 3D tilt helper
    const bindTilt = (el, maxDeg = 6) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(1000px) rotateY(${relX * maxDeg}deg) rotateX(${-relY * maxDeg}deg)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    };

    const heroCard = document.getElementById("hero-frame-card");
    if (heroCard) bindTilt(heroCard, 6);

    const galleryCard = document.getElementById("gallery-featured-card");
    if (galleryCard) bindTilt(galleryCard, 4);

    // Subtle magnetic hover on burgundy primary buttons
    document.querySelectorAll(".btn-burgundy").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        const my = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        btn.style.transform = `translate3d(${mx}px, ${my - 2}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ==========================================================================
     BOOTSTRAP
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();

    const magicCanvas = new MagicParticleCanvas(document.getElementById("magic-canvas"));
    const audioEl = document.getElementById("birthday-audio");
    const audioManager = new BirthdayAudioManager(audioEl, config.audio);

    initCoverFilm(audioManager);
    const stepper = initChapterStepper(audioManager, magicCanvas);
    initMemoriesAndLightbox(audioManager, stepper);
    const wishesDeck = initWishesBoard(audioManager, magicCanvas, stepper);
    const cakeCtl = initInteractiveCake(audioManager, magicCanvas, stepper);
    const letterCtl = initSealedLetter(audioManager, magicCanvas, stepper);
    initKineticPolish();

    // Interactive Cover "Send Love" floating heart counter
    const loveBtn = document.getElementById("cover-love-btn");
    const loveCountEl = document.getElementById("cover-love-count");
    let loveCount = 0;
    loveBtn?.addEventListener("click", () => {
      loveCount++;
      if (loveCountEl) loveCountEl.textContent = `${loveCount} ${loveCount === 1 ? "Heart" : "Hearts"} Sent`;
      const rect = loveBtn.getBoundingClientRect();
      magicCanvas?.spawnHearts(rect.left + rect.width / 2, rect.top, 10);
      audioManager.playPluck(loveCount % 6);
      if (loveCount % 5 === 0) fireConfetti({ particleCount: 50, spread: 70, origin: { y: 0.55 } });
    });

    const revealObserver = initScrollReveals();
    const introCtl = initLightsOnSequence(audioManager, magicCanvas, revealObserver, stepper, () => {
      cakeCtl?.reset();
      wishesDeck?.reset();
      letterCtl?.reset();
      stepper?.resetToFirst();
    });
    const thankYouFinale = initThankYouFinale(audioManager, magicCanvas, () => {
      introCtl?.replayIntro();
    });
    stepper?.setFinishHandler(() => thankYouFinale.open());
  });
})();
