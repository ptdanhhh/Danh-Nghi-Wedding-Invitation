import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Looping background music with a gentle fade-in.
 * `available` flips to false if the audio file is missing,
 * which hides the toggle button.
 */
export function useBackgroundMusic({ src, volume = 0.5, enabled = true }) {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(Boolean(enabled && src));

  useEffect(() => {
    if (!enabled || !src) return;
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    const onError = () => setAvailable(false);
    audio.addEventListener("error", onError);
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.removeEventListener("error", onError);
      clearInterval(fadeRef.current);
    };
  }, [src, enabled]);

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setPlaying(true);
      clearInterval(fadeRef.current);
      fadeRef.current = setInterval(() => {
        audio.volume = Math.min(volume, audio.volume + volume / 20);
        if (audio.volume >= volume) clearInterval(fadeRef.current);
      }, 80);
    } catch {
      setPlaying(false);
    }
  }, [volume]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setPlaying(false);
  }, []);

  useEffect(() => {
    let resume = false;

    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden) {
        resume = !audio.paused; // remember if it was playing
        if (resume) pause();
      } else if (resume) {
        resume = false;
        play();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [play, pause]);
  const toggle = useCallback(
    () => (playing ? pause() : play()),
    [playing, play, pause],
  );

  return { playing, available, play, pause, toggle };
}
