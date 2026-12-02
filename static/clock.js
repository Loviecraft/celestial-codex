(function () {
  function tick() {
    var clock = document.getElementById('clock');
    var date = document.getElementById('date');
    if (!clock) return;
    var now = new Date();
    clock.textContent = now.toLocaleTimeString();
    if (date) date.textContent = now.toLocaleDateString();
  }
  function start() { tick(); window.setInterval(tick, 1000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
