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
    const recipient = config.recipientName || "Sophia";
    const sender = config.senderName || "Alex";
    const birthdayDate = config.birthdayDate || "";
    const khmerLine = config.khmerGreeting || "";

    document.title = `${config.mastheadTitle || "HER CELEBRATION"} — Happy Birthday, ${recipient}`;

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
    setText("hero-recipient-tag", recipient);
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
    setText("envelope-to", recipient);
    setText("envelope-from", sender);
    setText("envelope-seal-label", config.letter?.envelopeLabel || "Unseal");
    setText("letter-date", birthdayDate);
    setText("letter-salutation", `${config.letter?.salutation || "Dearest"} ${recipient},`);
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
  }

  /* ==========================================================================
     COVER SPREAD 9:16 VERTICAL FILM + AUTO-PLAY PROGRESS + TOC + PORTRAIT
     ========================================================================== */
  function initCoverFilm(audioManager) {
    const reelEl = document.getElementById("reel-screen");
    const switcherEl = document.getElementById("scene-switcher");
    const indexEl = document.getElementById("mag-index");
    const videoEl = document.getElementById("birthday-video-el");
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
      videoEl.src = config.hero.videoSrc;
      videoEl.addEventListener("loadeddata", () => {
        hasRealVideo = true;
        stopAutoTimer();
        videoEl.classList.remove("hidden");
        reelEl?.classList.add("hidden");
        switcherEl?.classList.add("hidden");
        autoplayBtn?.classList.add("hidden");
      });
      videoEl.addEventListener("play", () => audioManager.pauseForVideo());
      videoEl.addEventListener("pause", () => audioManager.resumeAfterVideo());
      videoEl.addEventListener("ended", () => audioManager.resumeAfterVideo());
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
             <div class="reel-khmer">${escapeHtml(s.khmer)}</div>
             <span class="reel-mini-pill">${escapeHtml(s.pill)}</span>
           </div>`
        : `<div class="reel-card" style="padding:10px 10px 12px;">
             <span class="reel-tape" style="background:${escapeHtml(s.tape)}"></span>
             <div class="reel-photo-sim" style="background:${s.bg}">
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
          renderReel(item.sceneIndex);
          audioManager.playPluck(item.sceneIndex);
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
        if (hasRealVideo && videoEl && !videoEl.paused) videoEl.pause();
      } else {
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
     STICKY NAV & SCROLL PROGRESS
     ========================================================================== */
  function initNavigation(magicCanvas, audioManager) {
    const progressBar = document.getElementById("scroll-progress-bar");
    const floatingNav = document.getElementById("floating-nav");
    const navLinks = Array.from(document.querySelectorAll(".floating-nav .nav-link"));
    const sectionIds = ["hero", "cake-section", "memories-section", "wishes-section", "letter-section"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }

      // Show sticky editorial pill bar once user scrolls past the Masthead
      if (floatingNav && !floatingNav.classList.contains("hidden")) {
        floatingNav.classList.toggle("is-scrolled", scrollTop > 180);
      }

      let currentId = "hero";
      const offset = window.innerHeight * 0.38;
      for (const sec of sections) {
        if (sec.offsetTop - offset <= scrollTop) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.section === currentId);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const confettiBtn = document.getElementById("nav-confetti-btn");
    confettiBtn?.addEventListener("click", () => {
      fireCelebrationBurst();
      magicCanvas?.burstAtElement(confettiBtn, 20);
      audioManager.playChime();
    });
  }

  /* ==========================================================================
     SPECIAL EDITION COVER CURTAIN GATE
     ========================================================================== */
  function initSurpriseGate(audioManager, magicCanvas, revealObserver) {
    const gate = document.getElementById("surprise-gate");
    const mainContent = document.getElementById("main-content");
    const floatingNav = document.getElementById("floating-nav");
    const sealBtn = document.getElementById("gift-box-trigger");
    const ctaBtn = document.getElementById("open-surprise-btn");
    let opened = false;

    const openSurprise = () => {
      if (opened) return;
      opened = true;

      audioManager.startFromGesture();
      gate?.classList.add("is-opening");
      magicCanvas?.burstAtElement(sealBtn, 28);
      fireCelebrationBurst();

      const delay = prefersReducedMotion ? 0 : 400;
      setTimeout(() => {
        gate?.classList.add("is-opened");
        document.body.classList.remove("gate-locked");
        mainContent?.classList.add("is-revealed");
        mainContent?.setAttribute("aria-hidden", "false");
        floatingNav?.classList.remove("hidden");

        document.querySelectorAll("#hero .reveal").forEach((el) => el.classList.add("is-visible"));
        revealObserver?.refresh();

        setTimeout(() => gate?.setAttribute("aria-hidden", "true"), 1050);
      }, delay);
    };

    sealBtn?.addEventListener("click", openSurprise);
    ctaBtn?.addEventListener("click", openSurprise);
  }

  /* ==========================================================================
     FEATURE 01: INTERACTIVE BIRTHDAY CAKE (TAP, SWEEP & MIC BLOW)
     ========================================================================== */
  function initInteractiveCake(audioManager, magicCanvas) {
    const cakeStage = document.getElementById("cake-stage");
    const candles = Array.from(document.querySelectorAll("#cake-candles-group .candle"));
    const blowAllBtn = document.getElementById("blow-candles-btn");
    const micBtn = document.getElementById("mic-blow-btn");
    const micBtnText = document.getElementById("mic-blow-text");
    const relightBtn = document.getElementById("relight-candles-btn");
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
        if (micBtnText) micBtnText.textContent = "Listening… Blow Now!";
        statusEl.textContent = "Blow gently toward your microphone to put out the flames";

        let consecutiveHits = 0;
        const detectBlow = () => {
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 2; i < 42; i++) sum += data[i];
          const avg = sum / 40;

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

    fireworksBtn?.addEventListener("click", () => {
      fireGrandFireworks();
      magicCanvas?.burstAtElement(fireworksBtn, 22);
      audioManager.playChime();
    });

    updateStatusAndGlow();
  }

  /* ==========================================================================
     FEATURE 02: PHOTO ESSAY GALLERY & LIGHTBOX
     ========================================================================== */
  function initMemoriesAndLightbox(audioManager) {
    const grid = document.getElementById("polaroid-grid");
    const memories = Array.isArray(config.memories) ? config.memories : [];
    if (!grid || !memories.length) return;

    const failedIndexes = new Set();
    grid.innerHTML = "";

    memories.forEach((memory, index) => {
      const numLabel = String(index + 1).padStart(2, "0");
      const card = document.createElement("button");
      card.type = "button";
      card.className = "essay-card reveal";
      card.style.setProperty("--reveal-delay", `${(index % 3) * 0.09}s`);
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", `View figure ${numLabel}: ${memory.caption}`);

      card.innerHTML = `
        <div class="essay-media">
          <img
            src="${escapeHtml(memory.src)}"
            alt="${escapeHtml(memory.caption)}"
            class="essay-img"
            loading="lazy"
          />
        </div>
        <div class="essay-meta-bar">
          <span>FIG. ${numLabel}</span>
          <span>${escapeHtml(memory.date || "")}</span>
        </div>
        <p class="essay-caption">${escapeHtml(memory.caption)}</p>
      `;

      const mediaBox = card.querySelector(".essay-media");
      const img = card.querySelector("img");
      img?.addEventListener(
        "error",
        () => {
          failedIndexes.add(index);
          if (mediaBox) mediaBox.innerHTML = createMemoryPlaceholderHTML(memory);
        },
        { once: true }
      );

      card.addEventListener("click", () => openLightbox(index, card));
      grid.appendChild(card);
    });

    const lightbox = document.getElementById("lightbox");
    const lightboxMedia = document.getElementById("lightbox-media");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxDate = document.getElementById("lightbox-date");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const backdrop = lightbox?.querySelector("[data-close-lightbox]");

    let activeIndex = 0;
    let lastTriggerEl = null;

    const renderSlide = (idx, animateSwap = false) => {
      activeIndex = (idx + memories.length) % memories.length;
      const item = memories[activeIndex];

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
    };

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
  }

  /* ==========================================================================
     FEATURE 03: ARCHIVAL NOTES & WISHES (3D FLIP)
     ========================================================================== */
  function initWishesBoard(audioManager, magicCanvas) {
    const grid = document.getElementById("wishes-grid");
    const drawBtn = document.getElementById("draw-wish-btn");
    const flipAllBtn = document.getElementById("flip-all-btn");
    const wishes = Array.isArray(config.wishes) ? config.wishes : [];

    if (!grid || !wishes.length) return;

    const cardEls = [];
    let isDrawing = false;
    grid.innerHTML = "";

    wishes.forEach((wish, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "wish-card reveal";
      card.style.setProperty("--reveal-delay", `${(index % 3) * 0.09}s`);
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `Flip birthday note: ${wish.author}`);

      card.innerHTML = `
        <div class="wish-card-inner">
          <div class="wish-card-face wish-card-front">
            <span class="wish-card-badge">${escapeHtml(wish.tag || `NO. 0${index + 1}`)}</span>
            <div class="wish-card-emblem" aria-hidden="true">${getKeepsakeEmblemSvg(index)}</div>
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

      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
        audioManager.playPluck(index);
        if (flipped) magicCanvas?.burstAtElement(card, 12);
        syncFlipAllLabel();
      });

      grid.appendChild(card);
      cardEls.push(card);
    });

    const syncFlipAllLabel = () => {
      if (!flipAllBtn) return;
      const allFlipped = cardEls.every((c) => c.classList.contains("is-flipped"));
      flipAllBtn.textContent = allFlipped ? "Fold All Notes" : "Reveal All Notes";
    };

    drawBtn?.addEventListener("click", () => {
      if (isDrawing) return;
      isDrawing = true;

      cardEls.forEach((c) => c.classList.remove("is-highlighted", "is-shuffling"));
      const unflipped = cardEls.filter((c) => !c.classList.contains("is-flipped"));
      const pool = unflipped.length ? unflipped : cardEls;
      const chosen = pool[Math.floor(Math.random() * pool.length)];

      const finishDraw = () => {
        cardEls.forEach((c) => c.classList.remove("is-shuffling"));
        chosen.classList.add("is-flipped", "is-highlighted");
        chosen.setAttribute("aria-pressed", "true");
        chosen.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
        magicCanvas?.burstAtElement(chosen, 20);
        audioManager.playChime();
        syncFlipAllLabel();
        setTimeout(() => chosen.classList.remove("is-highlighted"), 1800);
        isDrawing = false;
      };

      if (prefersReducedMotion) {
        finishDraw();
        return;
      }

      let step = 0;
      const totalSteps = 6;
      const shuffleTick = () => {
        cardEls.forEach((c) => c.classList.remove("is-shuffling"));
        cardEls[step % cardEls.length].classList.add("is-shuffling");
        audioManager.playPluck(step);
        step++;
        if (step < totalSteps) setTimeout(shuffleTick, 90);
        else setTimeout(finishDraw, 110);
      };
      shuffleTick();
    });

    flipAllBtn?.addEventListener("click", () => {
      const shouldOpen = !cardEls.every((c) => c.classList.contains("is-flipped"));
      cardEls.forEach((c, idx) => {
        setTimeout(() => {
          c.classList.toggle("is-flipped", shouldOpen);
          c.setAttribute("aria-pressed", String(shouldOpen));
          if (shouldOpen) audioManager.playPluck(idx);
        }, prefersReducedMotion ? 0 : idx * 75);
      });
      setTimeout(syncFlipAllLabel, prefersReducedMotion ? 0 : cardEls.length * 75 + 25);
    });
  }

  /* ==========================================================================
     FEATURE 04: SEALED CLOSING LETTER
     ========================================================================== */
  function initSealedLetter(audioManager, magicCanvas) {
    const wrapper = document.getElementById("sealed-envelope");
    const toggleEl = document.getElementById("envelope-toggle");
    const paperEl = document.getElementById("letter-paper");
    const closeBtn = document.getElementById("close-letter-btn");
    const cheerBtn = document.getElementById("finale-cheer-btn");

    if (!wrapper || !toggleEl || !paperEl) return;

    let hasConfettiFired = false;

    const setLetterOpen = (open) => {
      wrapper.classList.toggle("is-open", open);
      toggleEl.setAttribute("aria-expanded", String(open));
      paperEl.setAttribute("aria-hidden", String(!open));

      if (open) {
        magicCanvas?.burstAtElement(toggleEl, 22);
        audioManager.playChime();
        if (!hasConfettiFired) {
          hasConfettiFired = true;
          fireConfetti({ particleCount: 70, spread: 75, origin: { y: 0.72 } });
        }
        setTimeout(() => {
          paperEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
        }, 320);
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
      magicCanvas?.burstAtElement(cheerBtn, 24);
      audioManager.playChime();
    });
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

    const gateCard = document.querySelector(".gate-issue-card");
    if (gateCard) bindTilt(gateCard, 4);

    document.querySelectorAll(".essay-card").forEach((card) => bindTilt(card, 7));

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

    // Subtle scroll parallax on floating editorial ornaments
    const floats = Array.from(document.querySelectorAll(".editorial-floats .ef"));
    if (floats.length) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const y = window.scrollY;
            floats.forEach((el) => {
              const speed = parseFloat(el.dataset.speed || "0.06");
              el.style.marginTop = `${y * speed}px`;
            });
            ticking = false;
          });
        },
        { passive: true }
      );
    }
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
    initNavigation(magicCanvas, audioManager);
    initMemoriesAndLightbox(audioManager);
    initWishesBoard(audioManager, magicCanvas);
    initInteractiveCake(audioManager, magicCanvas);
    initSealedLetter(audioManager, magicCanvas);
    initKineticPolish();

    const revealObserver = initScrollReveals();
    initSurpriseGate(audioManager, magicCanvas, revealObserver);
  });
})();
