import { $, reduced, icons, draw } from './ui.js';
import { tick } from './desk.js';
import { areas, projects, extras } from './projects.js';
import { brief, projectIndex, about, notes, services, contact, hire, initHire, detail } from './views.js';
import { demo, initDemo } from './telemetry.js';
import { model, disposeModel } from './robot.js';

const panel = $('panel'),
  content = $('content');
const pages = {
  projects: projectIndex,
  about,
  notes,
  services,
  contact,
  hire,
  demo
};
let origin, trail = [],
  last = '';
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  if (link.dataset.service !== undefined) brief.service = areas[link.dataset.service];
  if (!panel.open) {
    origin = link;
    const rect = link.getBoundingClientRect();
    panel.style.transformOrigin = (rect.left + rect.width / 2 - innerWidth / 2) + 'px ' + (rect.top + rect
      .height / 2 - innerHeight / 2) + 'px'
  }
  if (link.hash === location.hash && link.hash) {
    e.preventDefault();
    route()
  }
});

function route() {
  const k = location.hash.slice(1),
    item = Object.hasOwn(extras, k) ? extras[k] : Object.hasOwn(projects, k) ? [projects[k][0], projects[k][
      2]] : null;
  disposeModel();
  if (!item) {
    if (panel.open) panel.close();
    last = '';
    trail = [];
    origin?.focus({
      preventScroll: true
    });
    return
  }
  if (last && last !== k) {
    if (trail.at(-1) === k) trail.pop();
    else trail.push(last)
  }
  last = k;
  $('back').hidden = !trail.length;
  $('caption').textContent = item[0];
  draw($('appIcon'), item[1]);
  content.innerHTML = pages[k] ? pages[k]() : detail(k);
  icons(content);
  const fresh = !panel.open;
  if (fresh) panel.showModal();
  if (k === 'hire') initHire();
  if (k === 'demo') initDemo();
  if (k === 'robot') model();
  content.scrollTop = 0;
  content.focus({
    preventScroll: true
  });
  tick();
  if (!reduced.matches) {
    gsap.killTweensOf([panel, content]);
    if (fresh) gsap.fromTo(panel, {
      scale: .87,
      opacity: .2
    }, {
      scale: 1,
      opacity: 1,
      duration: .31,
      ease: 'back.out(1.25)',
      clearProps: 'transform,opacity'
    });
    else gsap.fromTo(content, {
      y: 5,
      opacity: .6
    }, {
      y: 0,
      opacity: 1,
      duration: .18,
      clearProps: 'transform,opacity'
    })
  }
}

function closePanel() {
  history.replaceState(null, '', location.pathname + location.search);
  route();
  tick(260)
}
$('back').onclick = () => {
  if (trail.length) {
    history.replaceState(null, '', '#' + trail.at(-1));
    route()
  }
};
$('close').onclick = closePanel;
panel.oncancel = e => {
  e.preventDefault();
  closePanel()
};
panel.onclick = e => {
  if (e.target === panel) closePanel()
};
window.addEventListener('hashchange', route);
route();
