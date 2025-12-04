// src/hooks/useSound.js

export const useSound = (soundFile) => {
  const sound = new Audio(soundFile);
  sound.preload = "auto";
  sound.load();

  const play = () => {
    sound.currentTime = 0;
    sound.volume = 0.5;
    sound.play().catch(() => {});
  };

  return play;
};
