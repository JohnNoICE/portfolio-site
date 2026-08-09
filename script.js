// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Animate the stat numbers counting up on load
document.querySelectorAll('.stat__value').forEach((el) => {
  const target = parseInt(el.dataset.count, 10);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 30));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 40);
});
