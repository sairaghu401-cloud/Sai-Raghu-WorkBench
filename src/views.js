import { $, btn } from './ui.js';
import { tick } from './desk.js';
import { projects, records, areas, descriptions } from './projects.js';

export {
  brief,
  projectIndex,
  about,
  notes,
  services,
  contact,
  hire,
  initHire,
  detail
};
const brief = {
  service: areas[0],
  goal: '',
  deadline: ''
};

function row(id, label, sub, icon) {
  return '<a class="row" href="#' + id + '"><i data-icon="' + icon + '"></i><div><b>' + label +
    '</b><small>' + sub + '</small></div></a>'
}

function rows(ids) {
  return '<div class="rows">' + ids.map(id => row(id, ...projects[id])).join('') + '</div>'
}

function tail() {
  return '<div class="actions">' + btn('hire', 'Create a brief') + btn('services', 'Services', 'second') +
    '</div>'
}

function projectIndex() {
  return '<h2>Selected projects</h2><h3>Backend & data</h3>' + rows(['computer', 'logbook', 'brake']) +
    '<h3>Embedded systems</h3>' + rows(['robot', 'sentinel', 'scope']) + tail()
}

function services() {
  return '<h2>What I can build</h2>' + areas.map((a, i) => '<section class="service"><h3>' + a + '</h3><p>' +
    descriptions[i] + '</p><div class="links"><a data-service="' + i +
    '" href="#hire">Start a brief</a><a href="#' + ['computer', 'logbook', 'robot'][i] +
    '">See example</a></div></section>').join('')
}

function notes() {
  return '<h2>Field notes</h2><div class="rows">' + row('patent', 'Published patent application',
    'Co-inventor · Campus delivery robot', 'star') + row('cloud', 'AWS Certified Cloud Practitioner',
    'Earned November 2026', 'pc') + row('railway', 'South Central Railway',
    'Industrial training · Vijayawada', 'book') + row('about', 'Malluri Sai Raghu',
    'Education, skills and background', 'bot') + '</div>' + tail()
}

function contact() {
  return `<h2>Get in touch</h2>
    <div class="rows contact">
      <a class="row" href="mailto:sairaghu971@gmail.com">
        <i data-icon="mail"></i><div><b>Email</b><small>sairaghu971@gmail.com</small></div>
      </a>
      <a class="row" href="https://github.com/sairaghu401-cloud" target="_blank" rel="noopener noreferrer">
        <i data-icon="folder"></i><div><b>GitHub</b><small>sairaghu401-cloud</small></div>
      </a>
      <a class="row" href="https://www.linkedin.com/in/sai-raghu-malluri" target="_blank" rel="noopener noreferrer">
        <i data-icon="pc"></i><div><b>LinkedIn</b><small>Sai Raghu Malluri</small></div>
      </a>
    </div>
    <div class="actions">
      <a class="btn" href="resume.pdf" download="resume.pdf">Download résumé (PDF)</a>
      ${btn('services', 'Services', 'second')}
    </div>`;
}

function about() {
  const timeline = records.about.timeline.map(([dates, school]) =>
    `<li><strong>${dates}</strong><span>${school}</span></li>`).join('');
  return '<h2>Malluri Sai Raghu</h2><p>I’m a backend engineer based in India. I build Python APIs and data pipelines. My electrical engineering background comes in handy when the data starts on a circuit board.</p><p>For my vehicle telemetry project, I had to decide what to do when two sensors reported different distances. You can <a href="#demo">try that decision yourself</a>.</p><h3>Education</h3><ol class="timeline">' + timeline + '</ol><div class="rows">' +
    row('notes', 'Credentials & experience', 'AWS certification, patent application and railway training',
      'star') + '</div>' + tail()
}

function hire() {
  return '<h2>Tell me about your project</h2><p>Copy your brief into our chat on the freelance platform.</p><div class="form"><label>What do you need?<select id="service">' +
    areas.concat('Something else').map(a => '<option>' + a + '</option>').join('') +
    '</select></label><label>What should it do?<textarea id="goal" rows="3" maxlength="1200" placeholder="For example, I need an API to collect GPS readings from 12 vehicles."></textarea></label><label>Timeline (optional)<input id="deadline" maxlength="90" placeholder="When would you like it ready?"></label></div><div class="actions"><button class="btn" id="copy">Copy brief</button></div><p role="status" id="feedback"></p><textarea id="plain" aria-label="Copy this project brief" readonly hidden></textarea>'
}

function initHire() {
  const message = () => ['Hi Raghu,', 'I’d like to discuss a project.', 'Service: ' + brief.service, brief
    .goal.trim(), brief.deadline.trim() ? 'Timeline: ' + brief.deadline.trim() : '',
    'Could you suggest a scope and estimate?'
  ].filter(Boolean).join('\n');

  function sync() {
    $('feedback').textContent = '';
    $('plain').hidden = true
  }
  for (const k of Object.keys(brief)) {
    $(k).value = brief[k];
    $(k).oninput = () => {
      brief[k] = $(k).value;
      sync()
    }
  }
  sync();
  $('copy').onclick = async () => {
    if (!brief.goal.trim()) {
      $('feedback').textContent = 'Add a short description of what you need.';
      $('goal').focus();
      return
    }
    const note = $('feedback'),
      area = $('plain'),
      msg = message();
    try {
      await navigator.clipboard.writeText(msg);
      note.textContent = 'Brief copied. Paste it into our project chat.';
      tick(710)
    } catch {
      note.textContent = 'Select and copy the text below.';
      area.value = msg;
      area.hidden = false;
      area.select()
    }
  }
}

function architecture(steps) {
  return '<div class="flow">' + steps.map(s => '<span>' + s + '</span>').join('') + '</div>'
}

function detail(k) {
  const r = records[k];
  const body = r.body;
  let html = '<h2>' + r.title + '</h2><p>' + body + '</p>';
  if (r.tags?.length) {
    html += '<ul class="tags" aria-label="Tags">' +
      r.tags.map(tag => '<li>' + tag + '</li>').join('') + '</ul>';
  }
  if (k === 'computer') html += '<h3>How the data moves</h3>' + architecture(['WebSocket', 'FastAPI',
    'PostgreSQL'
  ]) + architecture(['Dashboard', 'REST API', 'Redis cache']) + '<div class="actions">' + btn('demo',
    'Try the sensor demo') + '</div>';
  if (k === 'robot') html +=
    '<div class="model"><div id="viewer" role="img" aria-label="Interactive concept model of a delivery robot">Loading 3D model…</div><div class="modelBar"><button id="explode">Separate parts</button><button id="rotate">Rotate</button><button id="reset">Reset</button></div></div><p class="note">Illustrative model. Drag to rotate or separate the wheels, sensors, controller and parcel.</p>';
  if (r.diagram) html += architecture(r.diagram);
  if (r.bullets) html += '<h3>' + (k === 'patent' ? 'Publication details' : k === 'railway' ?
      'Field experience' : 'Implementation') + '</h3><ul>' + r.bullets.map(x => '<li>' + x + '</li>').join(
    '') + '</ul>';
  if (k === 'computer') html +=
    '<p class="note">This project runs locally with Docker Compose. The demo simulates its fusion rule in your browser.</p>';
  if (k === 'robot') html += '<a class="related" href="#patent">View patent application details</a>';
  if (k === 'patent') html += '<a class="related" href="#robot">Explore the delivery robot</a>';
  if (r.repo) {
    html += `<a class="related code" href="${r.repo}" target="_blank" rel="noopener noreferrer">View code</a>`;
  }
  return html + '<div class="actions">' + btn('projects', 'All projects', 'second') + btn('hire',
    'Discuss a project') + '</div>'
}
