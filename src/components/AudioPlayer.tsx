import { useRef, useEffect } from 'react';

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleInteraction = () => {
      if (audio.muted) {
        audio.muted = false;
        audio.volume = 0.3;
        audio.play().catch(() => {});
      }
    };

    document.addEventListener('mousemove', handleInteraction, { once: true });
    document.addEventListener('scroll', handleInteraction, { once: true });
    document.addEventListener('touchstart', handleInteraction, { once: true });
    document.addEventListener('click', handleInteraction, { once: true });

    audio.play().catch(() => {});

    return () => {
      document.removeEventListener('mousemove', handleInteraction);
      document.removeEventListener('scroll', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
      document.removeEventListener('click', handleInteraction);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/background-music.mp3"
      loop
      muted
      preload="auto"
      style={{ display: 'none' }}
    />
  );
}
