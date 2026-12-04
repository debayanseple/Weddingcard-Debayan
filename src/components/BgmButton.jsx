import { useCallback, useEffect, useRef, useState } from 'react';

const BGM_SRC = '/audio/bgm.mp3';

export function BgmButton() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userPaused.current) return;
    audio.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      userPaused.current = true;
      setPlaying(false);
    } else {
      userPaused.current = false;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  useEffect(() => {
    const onInteract = () => {
      if (!userPaused.current) tryPlay();
    };
    window.addEventListener('pointerdown', onInteract, { passive: true });
    window.addEventListener('touchstart', onInteract, { passive: true });
    window.addEventListener('click', onInteract, { passive: true });
    window.addEventListener('gaatchhora:play-music', onInteract);
    return () => {
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('touchstart', onInteract);
      window.removeEventListener('click', onInteract);
      window.removeEventListener('gaatchhora:play-music', onInteract);
    };
  }, [tryPlay]);

  return (
    <>
      <audio
        ref={audioRef}
        src={BGM_SRC}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={`bgm-btn ${playing ? 'is-playing' : 'is-paused'}`}
        onClick={toggle}
        aria-label={playing ? 'সঙ্গীত থামান' : 'সঙ্গীত বাজান'}
        title={playing ? 'সঙ্গীত থামান (Pause music)' : 'সঙ্গীত বাজান (Play music)'}
      >
        <span className="bgm-ring" aria-hidden="true" />
        {playing ? (
          <span className="bgm-equalizer" aria-hidden="true">
            <span className="bgm-bar" />
            <span className="bgm-bar" />
            <span className="bgm-bar" />
            <span className="bgm-bar" />
          </span>
        ) : (
          <svg
            className="bgm-muted-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </button>
    </>
  );
}
