import { $, btn } from './ui.js';
import { tick } from './desk.js';

export function demo() {
  return '<h2>When sensors disagree</h2><p>Two sensors read the same object at the same time. Adjust either distance to see how my backend handles the difference.</p><div class="sim"><canvas id="wave" width="1060" height="186" aria-label="Sensor distances on a 0 to 10 metre scale"></canvas>' +
    [
      ['radar', 'Radar', 4.2],
      ['tof', 'Time of flight', 4.35]
    ].map(([k, label, v]) => '<label for="' + k + '">' + label + '<output id="' + k +
      'Value"></output></label><input id="' + k + '" type="range" min="0" max="10" step="0.05" value="' + v +
      '">').join('') +
    '<div class="result" aria-live="polite"><b id="flag"></b><span>Difference <strong id="delta"></strong></span><span>Mean <strong id="mean"></strong></span></div></div><div class="links"><button id="normal">Matching example</button><button id="fault">Trigger mismatch</button></div><p class="note">Local simulation. The backend pairs readings within two seconds and flags differences above 0.50 m.</p><div class="actions">' +
    btn('computer', 'See backend design') + btn('hire', 'Start a brief', 'second') + '</div>'
}
export function initDemo() {
  const drawSignal = () => {
    const a = Math.round($('radar').value * 100),
      b = Math.round($('tof').value * 100),
      diff = Math.abs(a - b),
      m = x => (x / 100).toFixed(2) + ' m';
    $('radarValue').value = m(a);
    $('tofValue').value = m(b);
    $('delta').textContent = m(diff);
    $('mean').textContent = ((a + b) / 200).toFixed(3) + ' m';
    $('flag').textContent = diff > 50 ? 'Mismatch' : 'OK';
    $('flag').style.color = diff > 50 ? '#ffad82' : '#8dffce';
    const c = $('wave').getContext('2d');
    c.clearRect(0, 0, 1060, 186);
    c.fillStyle = '#28544d';
    for (let x = 20; x <= 1020; x += 50) c.fillRect(x, 0, 2, 186);
    for (let y = 20; y < 186; y += 36) c.fillRect(20, y, 1000, 2);
    [a, b].forEach((d, j) => {
      const y = 52 + 72 * j;
      c.fillStyle = j ? '#ffb481' : '#89ffd2';
      c.fillRect(20, y, d, 6);
      c.fillRect(13 + d, y - 13, 16, 32)
    })
  };
  $('radar').oninput = $('tof').oninput = drawSignal;
  for (const [id, val] of [
      ['normal', 4.35],
      ['fault', 5.5]
    ]) $(id).onclick = () => {
    $('radar').value = 4.2;
    $('tof').value = val;
    drawSignal();
    tick(val > 5 ? 205 : 650)
  };
  drawSignal()
}
