/**
 * Motor de melodías románticas sintetizadas con Web Audio API.
 * Cero dependencias externas, sin descargas de MP3, carga instantánea.
 */
(function (global) {
  const TRACKS = {
    none: {
      id: "none",
      name: "Sin música",
      mood: "Solo experiencia visual",
      tempoMs: 0,
      notes: []
    },
    vals: {
      id: "vals",
      name: "Vals de Febrero",
      mood: "Cajita musical cálida",
      tempoMs: 560,
      wave: "sine",
      notes: [
        523.25, 659.25, 783.99, 659.25,
        587.33, 698.46, 880.0,  698.46,
        523.25, 659.25, 1046.5, 783.99,
        698.46, 659.25, 587.33, 523.25
      ]
    },
    serenata: {
      id: "serenata",
      name: "Serenata Estelar",
      mood: "Nocturno suave y soñador",
      tempoMs: 680,
      wave: "triangle",
      notes: [
        392.0,  493.88, 587.33, 783.99,
        659.25, 587.33, 493.88, 523.25,
        440.0,  523.25, 659.25, 880.0,
        783.99, 659.25, 587.33, 493.88
      ]
    },
    brisa: {
      id: "brisa",
      name: "Brisa de Rosas",
      mood: "Arpa delicada y luminosa",
      tempoMs: 490,
      wave: "sine",
      notes: [
        440.0,  554.37, 659.25, 880.0,
        659.25, 554.37, 493.88, 659.25,
        739.99, 880.0,  1108.73,880.0,
        739.99, 659.25, 554.37, 440.0
      ]
    }
  };

  function createPlayer(initialTrackId) {
    let ctx = null;
    let timer = null;
    let playing = false;
    let step = 0;
    let trackId = TRACKS[initialTrackId] ? initialTrackId : "none";

    function ensureCtx() {
      const AudioCtor = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtor) return null;
      if (!ctx) ctx = new AudioCtor();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    }

    function playChime(freq, wave) {
      if (!ctx || !freq) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overGain = ctx.createGain();

      osc.type = wave || "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0008, now);
      gain.gain.exponentialRampToValueAtTime(0.085, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

      overGain.gain.setValueAtTime(0.0004, now);
      overGain.gain.exponentialRampToValueAtTime(0.022, now + 0.025);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.1);
      overtone.stop(now + 0.6);
    }

    function stop() {
      playing = false;
      clearInterval(timer);
      timer = null;
    }

    function start(overrideTrackId) {
      if (overrideTrackId && TRACKS[overrideTrackId]) {
        trackId = overrideTrackId;
      }
      const track = TRACKS[trackId];
      if (!track || !track.notes.length) return false;
      if (!ensureCtx()) return false;
      stop();
      playing = true;
      playChime(track.notes[step % track.notes.length], track.wave);
      step++;
      timer = setInterval(() => {
        if (!playing) return;
        playChime(track.notes[step % track.notes.length], track.wave);
        step++;
      }, track.tempoMs);
      return true;
    }

    function toggle(overrideTrackId) {
      if (playing && (!overrideTrackId || overrideTrackId === trackId)) {
        stop();
        return false;
      }
      return start(overrideTrackId);
    }

    return {
      start,
      stop,
      toggle,
      setTrack(id) {
        if (TRACKS[id]) {
          trackId = id;
          step = 0;
          if (playing) start(id);
        }
      },
      getTrack() {
        return TRACKS[trackId] || TRACKS.none;
      },
      isPlaying() {
        return playing;
      }
    };
  }

  global.MUSIC_LIB = {
    TRACKS,
    TRACK_LIST: Object.values(TRACKS),
    createPlayer
  };
})(window);
