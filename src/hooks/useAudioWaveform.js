import { useState, useEffect, useRef } from 'react';

const BAR_COUNT = 14;
const IDLE_LEVELS = new Array(BAR_COUNT).fill(0.15);

/**
 * Measures real-time microphone frequency levels via Web Audio API AnalyserNode
 * strictly while `active` is true. Never records or stores audio, and never
 * generates fake waveform data when microphone access is unavailable.
 */
export function useAudioWaveform(active) {
  const [levels, setLevels] = useState(IDLE_LEVELS);
  const [hasLiveAudio, setHasLiveAudio] = useState(false);

  const rafRef = useRef(null);
  const streamRef = useRef(null);
  const ctxRef = useRef(null);

  useEffect(() => {
    if (!active) {
      setHasLiveAudio(false);
      setLevels(IDLE_LEVELS);
      return;
    }

    if (
      typeof window === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      !(window.AudioContext || window.webkitAudioContext)
    ) {
      setHasLiveAudio(false);
      return;
    }

    // Respect reduced motion preference
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReduced) {
      setHasLiveAudio(false);
      return;
    }

    let cancelled = false;

    async function startAnalyser() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        ctxRef.current = ctx;

        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        setHasLiveAudio(true);

        const tick = () => {
          if (cancelled) return;
          analyser.getByteFrequencyData(data);
          const next = [];
          const step = Math.max(1, Math.floor(data.length / BAR_COUNT));
          for (let i = 0; i < BAR_COUNT; i += 1) {
            const raw = data[Math.min(i * step, data.length - 1)] || 0;
            next.push(Math.max(0.14, Math.min(1, raw / 210)));
          }
          setLevels(next);
          rafRef.current = window.requestAnimationFrame(tick);
        };

        rafRef.current = window.requestAnimationFrame(tick);
      } catch {
        if (!cancelled) {
          setHasLiveAudio(false);
        }
      }
    }

    startAnalyser();

    return () => {
      cancelled = true;
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
      setHasLiveAudio(false);
      setLevels(IDLE_LEVELS);
    };
  }, [active]);

  return { levels, hasLiveAudio };
}
