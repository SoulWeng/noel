export function initMusic() {
  const audio = document.getElementById('piano');
  const button = document.getElementById('musicToggle');
  const label = document.getElementById('musicLabel');
  let fadeTimer;

  const update = (playing, text = playing ? 'MUSIC ON' : 'MUSIC OFF') => {
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? 'Pausar música' : 'Tocar música');
    label.textContent = text;
  };
  const fadeTo = (target, duration = 900) => new Promise((resolve) => {
    clearInterval(fadeTimer);
    const start = audio.volume;
    const steps = 18;
    let step = 0;
    fadeTimer = setInterval(() => {
      step += 1;
      audio.volume = Math.max(0, Math.min(1, start + (target - start) * (step / steps)));
      if (step >= steps) { clearInterval(fadeTimer); resolve(); }
    }, duration / steps);
  });

  audio.volume = 0;
  button.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        update(true);
        await fadeTo(.58);
      } catch {
        update(false, 'ADICIONE PIANO.MP3');
      }
    } else {
      await fadeTo(0, 450);
      audio.pause();
      update(false);
    }
  });
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden && !audio.paused) {
      await fadeTo(0, 300);
      audio.pause();
      update(false, 'MUSIC PAUSED');
    }
  });
  audio.addEventListener('error', () => update(false, 'ADICIONE PIANO.MP3'));
}
