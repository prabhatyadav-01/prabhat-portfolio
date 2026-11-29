// Each branch starts at a fork. The remaining points are cubic Bézier segments.
function createPlumTree(variant = 0) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 600 360');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const element = (parent, tag, attributes) => {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.appendChild(node);
    return node;
  };
  const alternate = typeof variant === 'number' ? Math.abs(variant) % 2 : variant === 'right' || variant === 'second';
  let seed = alternate ? 171 : 526;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const path = (parent, d, fill, other = {}) => element(parent, 'path', { d, fill, ...other });
  const branches = alternate ? [
    [17, [-18,358], [41,325,67,282,115,255], [165,227,181,193,227,183], [284,171,301,130,362,125], [418,122,463,110,526,71]],
    [8, [112,257], [143,223,132,193,162,163], [181,146,171,107,188,88], [203,70,198,48,204,27]],
    [5, [159,165], [174,165,194,148,206,132], [217,115,229,102,248,95]],
    [3, [183,94], [174,82,158,62,157,42]],
    [7, [229,183], [261,188,282,206,319,185], [354,168,379,179,413,161], [446,143,465,149,493,128]],
    [4, [360,126], [382,107,373,85,405,69], [421,60,425,35,448,24]],
    [3, [452,108], [470,107,493,113,510,98], [527,87,548,90,567,77]],
    [2, [404,69], [415,70,429,64,441,61]],
    [3, [290,158], [299,136,293,114,313,96], [326,84,321,65,334,54]],
    [3, [114,255], [139,253,159,259,181,250], [195,246,209,250,224,244]],
    [2, [411,162], [419,158,425,144,428,132]]
  ] : [
    [18, [-17,372], [20,326,63,309,99,263], [134,215,181,216,225,178], [275,134,335,149,390,103], [421,77,475,91,530,52]],
    [8, [99,263], [126,230,107,205,141,163], [169,127,156,104,175,72], [190,48,183,38,189,22]],
    [3, [145,157], [145,136,129,113,134,90]],
    [4, [167,90], [191,91,212,66,230,58], [246,52,250,40,258,39]],
    [7, [200,196], [245,190,261,208,303,194], [342,177,370,197,401,180], [428,166,460,174,486,153]],
    [4, [296,146], [315,116,305,84,334,65], [352,52,346,36,361,20]],
    [3, [334,65], [345,68,361,61,374,55]],
    [3, [392,101], [410,75,407,61,424,44]],
    [3, [454,84], [478,90,502,86,521,84], [539,82,553,70,569,71]],
    [3, [106,257], [141,247,157,261,181,246], [194,237,202,241,220,230]],
    [2, [396,182], [405,174,404,156,418,147]]
  ];
  const stems = element(svg, 'g', {});
  const flowers = element(svg, 'g', {});
  const defs = element(svg, 'defs', {});
  const gradientId = 'plum-wash-' + (createPlumTree.count = (createPlumTree.count || 0) + 1);
  const wash = element(defs, 'radialGradient', { id: gradientId, cx: '42%', cy: '73%', r: '76%' });
  for (const [offset, color] of [['0%', '#c95580'], ['38%', '#ee95ae'], ['82%', '#fac5cd'], ['100%', '#ffe1da']]) {
    element(wash, 'stop', { offset, 'stop-color': color });
  }

  const blossomId = gradientId + '-blossom';
  function drawBlossom() {
    const bloom = element(defs, 'g', { id: blossomId });
    for (let i = 0; i < 5; i++) {
      const petal = element(bloom, 'g', { transform: 'rotate(' + (i * 72 + random() * 9) + ') scale(1 ' + (.88 + random() * .22).toFixed(2) + ')' });
      path(petal, 'M0 1C-2 -1 -6 -3 -6.3 -7.3C-6.6 -10.8 -3.1 -13.5 -.6 -12.5C1.9 -14 5.2 -12.1 5.6 -9.4C6.6 -5.5 3 -1.8 0 1Z', 'url(#' + gradientId + ')', { stroke:'#db8ca0','stroke-width':'.36' });
      path(petal, 'M-.4 -1Q-2.3 -4.8 -2.4 -7.6M.2 -1Q2.4 -4.5 3 -7.3', 'none', { stroke:'#ce758d','stroke-width':'.32',opacity:'.61' });
    }
    element(bloom, 'circle', { r:1.75, fill:'#aa5065' });
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const radius = 2.7 + random() * 2.5;
      const sx = Math.cos(a) * radius, sy = Math.sin(a) * radius;
      path(bloom, 'M0 0Q' + sx * .4 + ' ' + sy * .7 + ' ' + sx + ' ' + sy, 'none', { stroke:'#a95d61','stroke-width':'.48' });
      element(bloom, 'circle', { cx:sx, cy:sy, r:.59, fill:'#f4c35f' });
    }
  }

  drawBlossom();

  function flower(x, y, size, delay) {
    const host = element(flowers, 'g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + Math.round(random() * 70) + ') scale(' + size + ')' });
    const bloom = element(host, 'g', { class: 'plum-flower', style: '--bloom-delay:' + delay.toFixed(3) + ';transform-origin:0 0;transform-box:view-box' });
    element(bloom, 'use', { href: '#' + blossomId });
  }

  for (const [width, start, ...curves] of branches) {
    let previous = start;
    const points = [start];
    for (const [ax, ay, bx, by, x, y] of curves) {
      for (let k = 1; k <= 12; k++) {
        const t = k / 12, u = 1 - t;
        points.push([u**3 * previous[0] + 3*u*u*t*ax + 3*u*t*t*bx + t**3*x,
                     u**3 * previous[1] + 3*u*u*t*ay + 3*u*t*t*by + t**3*y]);
      }
      previous = [x, y];
    }
    const upper = [], lower = [];
    points.forEach(([x,y], i) => {
      const before = points[Math.max(0,i-1)], after = points[Math.min(points.length-1,i+1)];
      const dx = after[0]-before[0], dy = after[1]-before[1], len = Math.hypot(dx,dy) || 1;
      const radius = (width * (1-i/(points.length-1))**.85 + .35) / 2;
      upper.push([(x-dy/len*radius).toFixed(1), (y+dx/len*radius).toFixed(1)]);
      lower.push([(x+dy/len*radius).toFixed(1), (y-dx/len*radius).toFixed(1)]);
    });
    path(stems, 'M' + upper.concat(lower.reverse()).join('L') + 'Z', width > 4 ? '#59414b' : '#77525a');
    if (width >= 7) {
      path(stems, 'M' + upper.slice(1, Math.ceil(upper.length*.65)).join('L'), 'none', { stroke:'#9f7880','stroke-width':1.2,opacity:'.8' });
    }
    const step = width > 8 ? 8 : 6;
    for (let n = width > 8 ? 14 : 4; n < points.length; n += step) {
      const [x, y] = points[n];
      const direction = random() < .5 ? -1 : 1;
      const tx = x + (5 + random()*11) * direction;
      const ty = y - 5 - random()*11;
      path(stems, 'M' + x + ' ' + y + 'Q' + (x+(tx-x)*.7) + ' ' + (y-1) + ' ' + tx + ' ' + ty, 'none', { stroke:'#825664','stroke-width':1.1,'stroke-linecap':'round' });
      if (random() < .68) {
        flower(tx,ty,.47+random()*.53, Math.min(.45, Math.max(0,(tx/640)*.37+random()*.1)));
      } else {
        const bud = element(flowers, 'g', { transform:'translate('+tx+' '+ty+') rotate('+(direction*35)+')' });
        path(bud, 'M0 1C-4 .5 -5 -5.5 -2 -7.5C2 -10 5 -6 4 -3Q3 0 0 1Z', '#d383a0');
        path(bud, 'M-1 .5Q-4 -2 -3.4 -4.1L.3 -1.5L3.4 -4Q3.2 -.2 -1 .5Z', '#87586a');
        path(bud, 'M-.5 -1.7Q1 -4 1 -6.7', 'none', { stroke:'#f3b0bc','stroke-width':'.65'});
      }
    }
  }
  return svg;
}
