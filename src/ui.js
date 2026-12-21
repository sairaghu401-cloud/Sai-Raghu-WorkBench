export const $ = id => document.getElementById(id);
export const reduced = matchMedia('(prefers-reduced-motion: reduce)');
export function btn(id, label, kind = '') {
  return '<a class="btn ' + kind + '" href="#' + id + '">' + label + '</a>'
}
const sprites = {
  sun: ['......xx......', '......xx......', '..x........x..', '...x.xxxx.x...', '....xxxxxx....',
    '...xxxxxxxx...', 'xx.xxxxxxxx.xx', 'xx.xxxxxxxx.xx', '...xxxxxxxx...', '....xxxxxx....',
    '...x.xxxx.x...', '..x........x..', '......xx......', '......xx......'
  ],
  dusk: ['..............', '......xx......', '......xx......', '..x........x..', '...x.xxxx.x...',
    '....xxxxxx....', '...xxxxxxxx...', '...xxxxxxxx...', '..............', 'xxxxxxxxxxxxxx',
    '..............', '..xxxxxxxxxx..', '..............', '..............'
  ],
  moon: ['.....xxxx.....', '...xxxxx......', '..xxxxx.......', '.xxxxx........', '.xxxxx.....x..',
    'xxxxx.....xxx.', 'xxxxx......x..', 'xxxxxx........', 'xxxxxxx.......', '.xxxxxxxx...xx',
    '.xxxxxxxxxxxxx', '..xxxxxxxxxxx.', '...xxxxxxxxx..', '.....xxxxx....'
  ],
  pc: ['..pppppppppp..', '.pccccccccccp.', '.pcddddddddcp.', '.pcdmmddmmdcp.', '.pcdmmddmmdcp.',
    '.pcddddddddcp.', '.pcddmmmdddcp.', '.pcddddddddcp.', '.pccccccccccp.', '.ppppppppmmpp.',
    '..dddddddddd..', 'cccccccccccccc', 'cpppppppppddpc', 'pppppppppppppp'
  ],
  bot: ['......xx......', '......xx......', '...xxxxxxxx...', '..xxxxxxxxxx..', '..xx......xx..',
    'xxxx.x..x.xxxx', 'xxxx.x..x.xxxx', 'xxxx......xxxx', '..xxxxxxxxxx..', '...xxxxxxxx...',
    '....x....x....'
  ],
  folder: ['.xxxxx..........', 'xxcccxx.........', 'xccccxxxxxxxxxx.', 'xxxxxxxxxxxxxxxx',
    'xppppppppppppppx', 'xccccccccccccccx', 'xccccccccccccccx', 'xccccccccccccccx', 'xccccccccccccccx',
    'xccccccccccccccx', 'xppppppppppppppx', '.xxxxxxxxxxxxxx.'
  ],
  mail: ['xxxxxxxxxxxxxx', 'xx..........xx', 'x.x........x.x', 'x..xx....xx..x', 'x....xxxx....x',
    'x.....xx.....x', 'x............x', 'x............x', 'x............x', 'xxxxxxxxxxxxxx'
  ],
  mute: ['.....xx.......', '....xxx.......', '...xxxx.......', 'xxxxxxx.x...x.', 'xxxxxxx..x.x..',
    'xxxxxxx...x...', 'xxxxxxx..x.x..', 'xxxxxxx.x...x.', '...xxxx.......', '....xxx.......',
    '.....xx.......'
  ],
  sound: ['.....xx....x..', '....xxx.....x.', '...xxxx..x..x.', 'xxxxxxx...x..x', 'xxxxxxx...x..x',
    'xxxxxxx...x..x', 'xxxxxxx...x..x', 'xxxxxxx...x..x', '...xxxx..x..x.', '....xxx.....x.',
    '.....xx....x..'
  ],
  eye: ['.....xxxxx.....', '...xx.....xx...', '..x...xxx...x..', '.x...xxxxx...x.', 'x....xx.xx....x',
    '.x...xxxx....x.', '..x...xxx...x..', '...xx.....xx...', '.....xxxxx.....'
  ],
  pulse: ['....x.........', '....x.........', '...x.x........', '...x.x...x....', '...x.x..x.x...',
    'xxx...x.x..xxx', '......x.x.....', '.......x......', '.......x......'
  ],
  book: ['.xxxxx.xxxxx.', 'xcccccXcccccx', 'xcxxxcccxxxcx', 'xcccccxcccccx', 'xcxxccxccxxcx',
    'xcccccxcccccx', 'xcccccxcccccx', 'xxxxxxxxxxxxx', '.....xxx.....'
  ],
  chip: ['..x.x.x.x..', '.xxxxxxxxx.', 'xxmmmmmmmxx', '.xmxxxxxmX.', 'xxmxxxxxmxx', '.xmxxxxxmX.',
    'xxmxxxxxmxx', '.xmmmmmmmx.', 'xxxxxxxxxxx', '..x.x.x.x..'
  ],
  star: ['.....x.....', '....xpx....', '....xpx....', 'xxxxpppxxxx', 'xpppppppppx', '.xpppppppx.',
    '..xpppppx..', '..xpppppx..', '.xpppxpppx.', '.xpxx.xxpx.', '.xx.....xx.'
  ]
};
export function draw(el, key) {
  const c = document.createElement('canvas'),
    rows = sprites[key],
    ctx = c.getContext('2d');
  c.width = Math.max(...rows.map(r => r.length));
  c.height = rows.length;
  c.className = 'sprite';
  c.setAttribute('aria-hidden', 'true');
  const palette = {
    x: key === 'bot' && el.closest('.face') ? '#83ffd4' : el.closest('.tools') ? '#fff3db' : '#251731',
    d: '#251731',
    p: '#ffad66',
    m: '#72ffd3',
    c: '#ffe2a0'
  };
  rows.forEach((r, y) => [...r].forEach((p, x) => {
    if (p !== '.') {
      ctx.fillStyle = palette[p.toLowerCase()];
      ctx.fillRect(x, y, 1, 1)
    }
  }));
  el.replaceChildren(c);
  return c;
}
export function icons(root) {
  root.querySelectorAll('[data-icon]').forEach(el => draw(el, el.dataset.icon))
}
