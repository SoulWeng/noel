import { initNavigation } from './navigation.js';
import { initMusic } from './music.js';
import { initConstellations } from './constellations.js';
import { initSurprises } from './surprises.js';

initNavigation();
initMusic();
initConstellations();
initSurprises();

// Snowfall uses a capped particle count and pauses when the page is hidden.
const canvas = document.querySelector('#snow');
const ctx = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let flakes = [], width = 0, height = 0, frame = 0, running = false;
function resizeSnow() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  flakes = Array.from({ length: Math.min(65, Math.floor(width / 11)) }, () => ({
    x: Math.random() * width, y: Math.random() * height,
    r: Math.random() * 1.55 + .35, speed: Math.random() * .48 + .16,
    drift: Math.random() * .26 - .13, alpha: Math.random() * .4 + .12
  }));
  drawSnow();
}
function drawSnow() {
  if (!running || reducedMotion.matches) return;
  ctx.clearRect(0, 0, width, height);
  for (const flake of flakes) {
    ctx.beginPath(); ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(242,233,218,${flake.alpha})`; ctx.fill();
    flake.y += flake.speed; flake.x += flake.drift;
    if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
    if (flake.x < -5) flake.x = width + 5;
    if (flake.x > width + 5) flake.x = -5;
  }
  frame = requestAnimationFrame(drawSnow);
}
function startSnow() { if (!running && !reducedMotion.matches && !document.hidden) { running = true; drawSnow(); } }
function stopSnow() { running = false; cancelAnimationFrame(frame); }
resizeSnow(); startSnow();
window.addEventListener('resize', resizeSnow, { passive: true });
document.addEventListener('visibilitychange', () => document.hidden ? stopSnow() : startSnow());
reducedMotion.addEventListener?.('change', () => reducedMotion.matches ? stopSnow() : startSnow());
