import { useEffect, useRef } from 'react';

type AudioControls = {
  play: () => void;
  stop: () => void;
};

let sharedAudio: HTMLAudioElement | null = null;

export function useGiftAudio(url: string | null | undefined): AudioControls {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!url) return;
    if (!sharedAudio) {
      sharedAudio = new Audio();
      sharedAudio.loop = true;
      sharedAudio.volume = 0.55;
    }
    const audio = sharedAudio;
    audio.src = url;
    audioRef.current = audio;

    const onErr = () => console.warn('Gift audio failed to load');
    audio.addEventListener('error', onErr);

    return () => {
      audio.removeEventListener('error', onErr);
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, [url]);

  return {
    play: () => {
      audioRef.current?.play().catch(() => undefined);
    },
    stop: () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    },
  };
}
