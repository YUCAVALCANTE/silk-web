// Silk.web: a voz do bicho, calculada na hora com Web Audio, sem arquivo. Tem controle próprio nos ajustes, separado dos sons
// do jogo. Toca quando a pessoa termina uma lição ou clica no bicho; nunca sozinha.
(() => {
  let ligada = true, a = null, saida = null;
  const vozLigada = () => ligada;
  function ligarVoz(v) { ligada = !!v; }

  function falar(t) {
    const tom = (f, t, d, v, tipo = 'sine', { ate = f, ataque = 0.006, meio = 0 } = {}) => {
      const o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t);
      if (meio) o.frequency.exponentialRampToValueAtTime(meio, t + d * 0.4);
      o.frequency.exponentialRampToValueAtTime(ate, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(saida); o.start(t); o.stop(t + d + 0.03);
    };
    const corda = (f, t, d, v, brilho = 0.5, perda = 0.996) => {
      const sr = a.sampleRate, n = Math.ceil(sr * d), p = Math.round(sr / f), b = a.createBuffer(1, n, sr), x = b.getChannelData(0);
      for (let i = 0; i < p; i++) x[i] = Math.random() * 2 - 1;
      for (let i = p; i < n; i++) x[i] = perda * (brilho * x[i - p] + (1 - brilho) * x[i - p + (i - p > 0 ? -1 : 0)]);
      for (let i = 0; i < n; i++) x[i] *= 1 - i / n;
      const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; g.gain.value = v; s.connect(g).connect(saida); s.start(t); return s;
    };
    [440, 523, 659, 784, 880, 1047].forEach((f, i) => { const s = corda(f, t + i * .1 + (i % 2) * .02, .3, .55, .5); s.playbackRate.value = 1; }); tom(1047, t + .72, .5, .35, 'triangle', { ate: 440, ataque: .03 }); corda(440, t + 1.2, .5, .5, .5); return 1.6;
  }
  let ultima = 0;
  function vozDoBicho() {
    if (!ligada || document.hidden || performance.now() - ultima < 900) return;
    try {
      if (!a) { a = new (window.AudioContext || window.webkitAudioContext)(); saida = a.createGain(); saida.gain.value = 0.55; saida.connect(a.destination); }
      if (a.state === 'suspended') a.resume();
      ultima = performance.now(); falar(a.currentTime + 0.02);
    } catch { /* sem áudio, sem problema */ }
  }
  window.VozDoBicho = { falar: vozDoBicho, ligar: ligarVoz, ligada: vozLigada };
})();
