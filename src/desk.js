import { $, reduced, draw, icons } from './ui.js';

icons(document);
const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.href = document.querySelector('.brand canvas').toDataURL();
document.head.append(favicon);
for (let i = 0; i < 38; i++) {
  const b = document.createElement('b');
  b.style.cssText = 'left:' + Math.random() * 100 + '%;top:' + (12 + Math.random() * 78) +
    '%;animation-delay:-' + Math.random() * 10 + 's;animation-duration:' + (6 + Math.random() * 7) + 's';
  $('dust').appendChild(b)
}
let audio = false,
  ctx;
export function tick(pitch = 510) {
  if (!audio) return;
  try {
    ctx ??= new AudioContext();
    ctx.resume();
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = pitch;
    o.frequency.setValueAtTime(pitch * 1.5, ctx.currentTime + .05);
    g.gain.value = .053;
    g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .18);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + .19)
  } catch {}
}
$('sound').onclick = () => {
  audio = !audio;
  draw($('sound').firstElementChild, audio ? 'sound' : 'mute');
  $('sound').lastElementChild.textContent = audio ? 'Sound on' : 'Sound off';
  $('sound').setAttribute('aria-pressed', audio);
  tick()
};
$('labels').onclick = () => {
  const on = !document.body.classList.toggle('clean');
  $('labels').lastElementChild.textContent = on ? 'Labels on' : 'Labels off';
  $('labels').setAttribute('aria-pressed', on);
  tick()
};
const times = ['day', 'sunset', 'night'];
let selection = 'sunset';

function setLighting(mode, remember = true) {
  if (!times.includes(mode)) return;
  selection = mode;
  document.body.dataset.time = mode;
  for (const button of document.querySelectorAll('.lighting button')) button.setAttribute('aria-pressed',
    String(button.dataset.time === mode));
  const next = times[(times.indexOf(mode) + 1) % times.length];
  $('lamp').title = 'Switch to ' + next;
  $('lamp').setAttribute('aria-label', 'Switch to ' + next);
  if (remember) {
    try {
      localStorage.setItem('workbench-light', mode)
    } catch {}
    tick([580, 410, 315][times.indexOf(mode)]);
  }
}
for (const button of document.querySelectorAll('.lighting button')) button.onclick = () => setLighting(button
  .dataset.time);
$('lamp').onclick = () => setLighting(times[(times.indexOf(selection) + 1) % times.length]);
let stored;
try {
  stored = localStorage.getItem('workbench-light')
} catch {}
setLighting(times.includes(stored) ? stored : 'sunset', false);
for (const [x, y] of [
    [11, 21],
    [18, 18],
    [22, 25],
    [12, 33],
    [20, 32],
    [23, 37],
    [15, 24],
    [7, 29]
  ]) {
  const star = document.createElement('b');
  star.style.cssText = 'left:' + x + '%;top:' + y + '%;animation-delay:-' + (x * .79) + 's';
  document.querySelector('.sky').appendChild(star)
}
if (!reduced.matches) gsap.from('.face > *', {
  y: 7,
  opacity: 0,
  stagger: .07,
  duration: .32,
  ease: 'power2.out',
  clearProps: 'all'
});
