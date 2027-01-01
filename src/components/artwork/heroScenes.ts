// The opening animation on Home. One set of squares becomes a mess, a table, a
// bar chart, a network of agents, and then the logo: points around one line that
// ends in an answer. It is a drawing, not real data. It loops, stops off screen,
// and shows only the last scene when the visitor asks for less motion.

type Colour = [number, number, number];
type Point = [number, number];

interface Square {
  /** Centre, size, turn, colour and opacity. */
  x: number;
  y: number;
  w: number;
  h: number;
  turn: number;
  colour: Colour;
  alpha: number;
}

interface GroupNode {
  x: number;
  y: number;
  layer: number;
}

interface Scenes {
  list: Square[][];
  links: [GroupNode, GroupNode][];
  lastLayer: number;
  curveAt: (t: number) => Point;
  dotRadius: number;
}

const BLUE: Colour = [109, 147, 255];
const DIM: Colour = [63, 95, 201];
const PALE: Colour = [188, 207, 255];
const WHITE: Colour = [255, 255, 255];
const AMBER: Colour = [255, 184, 56];

const MESS = 0;
const TABLE = 1;
const BARS = 2;
const NETWORK = 3;
const LOGO = 4;
const SCENE_COUNT = 5;

/** How long each scene stays, and how long a change takes, in ms. */
const HOLD = [1500, 2600, 2600, 3600, 3600];
const MOVE = 1500;
const LOOP = HOLD.reduce((a, b) => a + b) + MOVE * SCENE_COUNT;

/** A steady "random" number from 0 to 1, so every visit draws the same picture. */
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const bezier = (p: number[], t: number) =>
  (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3];
/** Corners of the line in the logo, then its dot, as shares of the mark. */
const LOGO_CORNERS: Point[] = [
  [0, 1],
  [0.26, 0.16],
  [0.53, 0.73],
  [0.79, 0.27],
  [1, 0.05],
];
/** The line stops here, before the dot. */
const LINE_END = 0.84;
/** Steps to draw the line in; a multiple of 3, so each corner stays sharp. */
const LINE_STEPS = 90;
/** The point at share t of the way: the line up to LINE_END, then the gap to the dot. */
function walk(corners: Point[], t: number): Point {
  const last = corners.length - 2;
  const between = (a: Point, b: Point, k: number): Point => [
    mix(a[0], b[0], k),
    mix(a[1], b[1], k),
  ];
  if (t >= LINE_END) {
    return between(corners[last], corners[last + 1], (t - LINE_END) / (1 - LINE_END));
  }
  const at = (t / LINE_END) * last;
  const leg = Math.min(last - 1, Math.floor(at));
  return between(corners[leg], corners[leg + 1], at - leg);
}
const isFlagged = (i: number) => i % 23 === 7;

function buildScenes(width: number, height: number): Scenes {
  const small = width < 700;
  const pad = Math.max(width * 0.05, 16, (width - 1240) / 2);
  const top = small ? 26 : 38;
  const W = width - 2 * pad;
  const H = height - 2 * top;
  const square = (
    x: number,
    y: number,
    w: number,
    h: number,
    turn: number,
    colour: Colour,
    alpha = 1,
  ): Square => ({ x, y, w, h, turn, colour, alpha });

  // Bar chart first: it decides how many squares there are.
  const stepX = small ? 21 : 27;
  const stepY = small ? 20 : 24;
  const columns = Math.floor(W / stepX);
  const maxRows = Math.floor(H / stepY);
  const heights = Array.from({ length: columns }, (_, c) => {
    const share = 0.2 + (0.62 * c) / columns + 0.16 * Math.sin(c * 0.9) + 0.1 * Math.sin(c * 2.3);
    return Math.min(maxRows, Math.max(1, Math.round(maxRows * share)));
  });
  const left = pad + (W - (columns - 1) * stepX) / 2;
  const bars = heights.flatMap((n, c) =>
    Array.from({ length: n }, (_, r) =>
      square(
        left + c * stepX,
        height - top - stepY / 2 - r * stepY,
        stepX - 6,
        stepY - 5,
        0,
        r === n - 1 ? PALE : BLUE,
      ),
    ),
  );
  const ids = bars.map((_, i) => i);

  const mess = ids.map((i) => {
    const size = (small ? 8 : 10) + rnd(i + 0.5) * (small ? 12 : 18);
    const flagged = isFlagged(i);
    return square(
      rnd(i) * width,
      rnd(i + 999) * height,
      size,
      size,
      rnd(i + 77) * 6.3,
      flagged ? AMBER : [BLUE, DIM, PALE, DIM][i % 4],
      flagged ? 1 : 0.45 + 0.55 * rnd(i + 5),
    );
  });

  // Table: a light heading row, then cells of different length.
  const rows = small ? 8 : 10;
  const cols = Math.max(1, Math.floor(ids.length / rows));
  const cellW = W / cols;
  const rowH = H / rows;
  const table = ids.map((i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    if (r >= rows) return square(width / 2, height + 40, 6, 6, 0, DIM, 0);
    const length = r ? cellW * (0.38 + 0.42 * rnd(i + 3)) : cellW - 5;
    const body = isFlagged(i) ? AMBER : c % 5 === 0 ? PALE : DIM;
    return square(
      pad + c * cellW + length / 2,
      top + rowH * (r + 0.5),
      length,
      rowH * (r ? 0.42 : 0.62),
      0,
      r ? body : WHITE,
    );
  });

  // Network: groups of squares, joined in layers.
  const layers = small ? [1, 2, 2, 1] : [1, 3, 2, 3, 1];
  const nodes: GroupNode[] = layers.flatMap((n, layer) =>
    Array.from({ length: n }, (_, k) => ({
      x: pad + (W * (layer + 0.5)) / layers.length,
      y: top + (H * (k + 0.5)) / n,
      layer,
    })),
  );
  const links = nodes.flatMap((a) =>
    nodes.filter((b) => b.layer === a.layer + 1).map((b): [GroupNode, GroupNode] => [a, b]),
  );
  const perNode = Math.ceil(ids.length / nodes.length);
  const radius = Math.min(H / (Math.max(...layers) * 2) - 7, W / (layers.length * 2) - 12);
  const gap = radius / Math.sqrt(perNode);
  const network = ids.map((i) => {
    const node = nodes[i % nodes.length];
    const k = Math.floor(i / nodes.length) + 0.5;
    const angle = k * 2.4;
    const reach = gap * Math.sqrt(k);
    return square(
      node.x + reach * Math.cos(angle),
      node.y + reach * Math.sin(angle),
      gap * 1.25,
      gap * 1.25,
      angle,
      node.layer === layers.length - 1 ? AMBER : k < 3 ? WHITE : BLUE,
    );
  });

  // The logo: points around one line that rises like a chart and ends in an
  // answer. The corners are those of LogoMark, stretched over the strip.
  // The dot stays close to the end of the line on a wide screen.
  const dotRadius = small ? 15 : 24;
  const right = W - 10 - dotRadius;
  const lineEnd = LOGO_CORNERS[3][0];
  const lineWidth = right - 10 - Math.min((1 - lineEnd) * right, 90);
  const corners = LOGO_CORNERS.map(([x, y], i): Point => [
    pad + (i < 4 ? 10 + (lineWidth * x) / lineEnd : right),
    top + H * y,
  ]);
  const curveAt = (t: number) => walk(corners, t);
  const logo = ids.map((i) => {
    if (isFlagged(i)) return square(...curveAt(1), 8, 8, 0, AMBER);
    const [x, y] = curveAt(rnd(i + 31) * LINE_END);
    const size = (small ? 5 : 6) + rnd(i + 8) * (small ? 5 : 8);
    const offset = (rnd(i + 41) + rnd(i + 42) + rnd(i + 43) - 1.5) * H * 0.5;
    const room = offset > 0 ? height - 12 - y : y - 12;
    return square(
      x + (rnd(i + 9) - 0.5) * 40,
      y + offset * Math.min(1, room / (H * 0.5)),
      size,
      size,
      rnd(i) * 3,
      i % 3 ? DIM : PALE,
      0.85,
    );
  });

  return {
    list: [mess, table, bars, network, logo],
    links,
    lastLayer: layers.length - 1,
    curveAt,
    dotRadius,
  };
}

export interface HeroAnimation {
  setPaused: (paused: boolean) => void;
  destroy: () => void;
}

/** Starts the animation on a canvas that fills its parent. */
export function startHeroAnimation(canvas: HTMLCanvasElement): HeroAnimation | null {
  const ctx = canvas.getContext('2d');
  const box = canvas.parentElement;
  if (!ctx || !box) return null;

  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let scenes: Scenes;
  let time = 0;
  let last = 0;
  let paused = false;
  let visible = true;
  let frame = 0;

  const drawSquare = (s: Square) => {
    if (s.alpha < 0.02) return;
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = `rgb(${s.colour.map(Math.round).join(',')})`;
    ctx.save();
    ctx.translate(s.x, s.y);
    if (s.turn) ctx.rotate(s.turn);
    ctx.beginPath();
    ctx.roundRect(-s.w / 2, -s.h / 2, s.w, s.h, Math.min(s.w, s.h) * 0.24);
    ctx.fill();
    ctx.restore();
  };

  /** change: 0 to 1 towards the next scene. since: ms since this scene settled. */
  const draw = (scene: number, change: number, since: number) => {
    const next = (scene + 1) % SCENE_COUNT;
    const from = scenes.list[scene];
    const to = scenes.list[next];
    ctx.clearRect(0, 0, width, height);

    const linkAlpha =
      scene === NETWORK
        ? 1 - clamp(change * 2.5)
        : next === NETWORK
          ? clamp(change * 2.5 - 1.5)
          : 0;
    if (linkAlpha) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#6d93ff';
      ctx.globalAlpha = linkAlpha * 0.55;
      for (const [a, b] of scenes.links) {
        const mid = (a.x + b.x) / 2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(mid, a.y, mid, b.y, b.x, b.y);
        ctx.stroke();
      }
    }

    from.forEach((a, i) => {
      const b = to[i];
      const delay = 0.35 * ((a.x / width) * 0.7 + rnd(i + 60) * 0.3);
      const t = ease(clamp((change - delay) / (1 - 0.35)));
      let x = mix(a.x, b.x, t);
      let y = mix(a.y, b.y, t) - Math.sin(t * Math.PI) * (18 + rnd(i) * 34);
      let turn = mix(a.turn, b.turn, t);
      let colour = a.colour.map((v, j) => mix(v, b.colour[j], t)) as Colour;
      let scale = 1;

      const drift = scene === MESS ? 1 - t : scene === LOGO ? t : 0;
      if (drift) {
        x += Math.sin(time / 900 + i) * 9 * drift;
        y += Math.cos(time / 1100 + i * 1.7) * 9 * drift;
        turn += Math.sin(time / 1500 + i) * 0.3 * drift;
      }
      if (!change && (scene === TABLE || scene === BARS)) {
        // A wave runs from left to right: light over the table, a lift on the bars.
        const at = ((since / HOLD[scene]) * 1.3 - 0.15) * width;
        const wave = Math.exp(-(((x - at) / 65) ** 2));
        if (scene === TABLE) {
          scale = 1 + wave * 0.18;
          colour = colour.map((v, j) => mix(v, WHITE[j], wave * 0.6)) as Colour;
        } else {
          y -= wave * 22 * clamp(1 - y / height);
        }
      }
      if (!change && scene === NETWORK) scale = 1 + 0.1 * Math.sin(time / 350 - x / 90);

      drawSquare({
        x,
        y,
        w: mix(a.w, b.w, t) * scale,
        h: mix(a.h, b.h, t) * scale,
        turn,
        colour,
        alpha: mix(a.alpha, b.alpha, t),
      });
    });

    if (scene === NETWORK && !change) {
      // Messages travel along the links, one layer after another.
      scenes.links.forEach(([a, b], j) => {
        const start = since / 1150 - (a.layer / scenes.lastLayer) * 1.1 - rnd(j) * 0.25;
        for (const t of [start, start - 1.5]) {
          if (t < 0 || t > 1) continue;
          const mid = (a.x + b.x) / 2;
          drawSquare({
            x: bezier([a.x, mid, mid, b.x], t),
            y: bezier([a.y, a.y, b.y, b.y], t),
            w: 12,
            h: 12,
            turn: 0,
            colour: WHITE,
            alpha: 1,
          });
        }
      });
    }

    const lineAlpha = scene === LOGO ? 1 - clamp(change * 2) : 0;
    if (lineAlpha) {
      const grown = change ? 1 : ease(clamp(since / 1300));
      const steps = Math.ceil(LINE_STEPS * grown);
      const radius = scenes.dotRadius;
      ctx.globalAlpha = lineAlpha;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = radius * 0.62;
      ctx.strokeStyle = '#3d6bff';
      ctx.beginPath();
      for (let j = 0; j <= steps; j++) {
        const [x, y] = scenes.curveAt(Math.min(grown, j / LINE_STEPS) * LINE_END);
        if (j) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.stroke();

      const [x, y] = scenes.curveAt(1);
      const shown = change ? 1 : clamp((since - 1150) / 450);
      const pop = shown ? 1 + 0.25 * Math.sin(shown * Math.PI) : 0;
      const ring = change ? 1 : clamp((since - 1400) / 1300);
      ctx.fillStyle = '#ffb938';
      if (ring > 0 && ring < 1) {
        ctx.globalAlpha = lineAlpha * (1 - ring) * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, radius * (1 + ring * 2.4), 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = lineAlpha;
      ctx.beginPath();
      ctx.arc(x, y, radius * shown * pop, 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const paint = () => {
    if (!width || !height) return;
    if (lessMotion.matches) {
      draw(LOGO, 0, 9999);
      return;
    }
    let t = time % LOOP;
    let scene = 0;
    while (t >= HOLD[scene] + MOVE) {
      t -= HOLD[scene] + MOVE;
      scene++;
    }
    draw(scene, clamp((t - HOLD[scene]) / MOVE), Math.min(t, HOLD[scene]));
  };

  const tick = (now: number) => {
    frame = 0;
    time += Math.min(50, last ? now - last : 16);
    last = now;
    paint();
    schedule();
  };
  const schedule = () => {
    const moving = visible && !paused && !lessMotion.matches;
    if (moving && !frame) frame = requestAnimationFrame(tick);
    if (!moving) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }
  };

  const resize = () => {
    if (box.clientWidth === width && box.clientHeight === height) return;
    width = box.clientWidth;
    height = box.clientHeight;
    const density = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * density;
    canvas.height = height * density;
    ctx.setTransform(density, 0, 0, density, 0, 0);
    scenes = buildScenes(width, height);
    paint();
  };
  const onMotionChange = () => {
    paint();
    schedule();
  };

  const sizes = new ResizeObserver(resize);
  const sight = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    schedule();
  });
  resize();
  sizes.observe(box);
  sight.observe(box);
  lessMotion.addEventListener('change', onMotionChange);
  schedule();

  return {
    setPaused(value) {
      paused = value;
      schedule();
    },
    destroy() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      lessMotion.removeEventListener('change', onMotionChange);
    },
  };
}
