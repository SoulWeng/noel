export function initConstellations() {
  const output = document.getElementById('starMessage');
  const count = document.getElementById('discoveryCount');
  const stars = [...document.querySelectorAll('.star-point')];
  const discovered = new Set();
  stars.forEach((star, index) => {
    star.addEventListener('click', () => {
      output.textContent = star.dataset.message;
      stars.forEach((item) => item.setAttribute('aria-pressed', String(item === star)));
      discovered.add(index);
      count.textContent = `${discovered.size} DE 4 PEQUENAS LUZES DESCOBERTAS`;
      star.classList.add('is-discovered');
    });
  });
}
