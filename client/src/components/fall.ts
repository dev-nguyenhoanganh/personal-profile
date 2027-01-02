// What falls through the site in each season: peach blossom petals (spring), red silk-cotton
// petals (summer), maple leaves (autumn) and snow (winter), on a 2D canvas.
//
// Every shape is drawn once into a small sprite and then only stamped, so a frame is a few
// dozen drawImage calls. Depth comes from size: far pieces are small, slow and faint, near
// ones larger and faster, and the few nearest are out of focus. Petals and leaves tumble by
// squeezing the sprite along one axis (a flat thing turning in the air) and show their paler
// back on the far half of the turn. One slow wind moves everything together.
import type { Season } from '@/season';

export type FallInput = {
  width?: number;
  height?: number;
  dpr?: number;
  dark?: boolean;
  visible?: boolean;
  season?: Season | null;
};
// atLeast: pieces to keep in the air however small the canvas is
export type FallInit = Required<FallInput> & { reduce: boolean; atLeast?: number };

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Surface = HTMLCanvasElement | OffscreenCanvas;
type Sprite = { front: Surface; back: Surface; soft: Surface };

const TAU = Math.PI * 2;
const rand = (min: number, max: number) => min + Math.random() * (max - min);

/* ---- sprites ------------------------------------------------------------- */

const SPRITE = 128; // px; shapes are drawn in units where 1 = half of the shape's size
const UNIT = 46; // px per unit, which leaves room around the shape for the blur

function surface(): [Surface, Ctx] {
  let c: Surface;
  if (typeof OffscreenCanvas !== 'undefined') c = new OffscreenCanvas(SPRITE, SPRITE);
  else {
    c = document.createElement('canvas');
    c.width = c.height = SPRITE;
  }
  return [c, c.getContext('2d') as Ctx];
}

function paint(draw: (g: Ctx) => void): Surface {
  const [c, g] = surface();
  g.translate(SPRITE / 2, SPRITE / 2);
  g.scale(UNIT, UNIT);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  draw(g);
  return c;
}

// The out-of-focus copy. Only the shadow lands on the canvas (the shape itself is drawn
// outside it), because Safari has no ctx.filter.
function blurred(shape: (g: Ctx) => void, color: string): Surface {
  const [c, g] = surface();
  g.shadowColor = color;
  g.shadowBlur = 14;
  g.shadowOffsetX = SPRITE * 2;
  g.translate(SPRITE / 2 - SPRITE * 2, SPRITE / 2);
  g.scale(UNIT * 0.9, UNIT * 0.9);
  g.fillStyle = color;
  shape(g);
  g.fill();
  return c;
}

function linear(g: Ctx, stops: string[]) {
  const l = g.createLinearGradient(0, 1, 0, -1);
  stops.forEach((s, i) => l.addColorStop(i / (stops.length - 1), s));
  return l;
}

// Peach blossom: a round, slightly cupped petal, narrow where it left the flower
function peachPath(g: Ctx) {
  g.beginPath();
  g.moveTo(0, 0.95);
  g.bezierCurveTo(-0.3, 0.72, -0.92, 0.3, -0.84, -0.3);
  g.bezierCurveTo(-0.77, -0.78, -0.36, -0.98, -0.06, -0.88);
  g.quadraticCurveTo(0.02, -0.8, 0.1, -0.9);
  g.bezierCurveTo(0.44, -0.98, 0.8, -0.72, 0.82, -0.24);
  g.bezierCurveTo(0.86, 0.34, 0.28, 0.74, 0, 0.95);
  g.closePath();
}

function peach([base, mid, tip, back]: string[]): Sprite {
  const petal = (stops: string[], vein: string) => (g: Ctx) => {
    peachPath(g);
    g.fillStyle = linear(g, stops);
    g.fill();
    g.save();
    g.clip();
    // light catching the curled edge
    const shine = g.createRadialGradient(-0.3, -0.42, 0, -0.3, -0.42, 0.85);
    shine.addColorStop(0, 'rgb(255 255 255 / 0.5)');
    shine.addColorStop(1, 'rgb(255 255 255 / 0)');
    g.fillStyle = shine;
    g.fillRect(-1, -1, 2, 2);
    g.strokeStyle = vein;
    g.lineWidth = 0.025;
    for (const x of [-0.42, -0.2, 0, 0.2, 0.42]) {
      g.beginPath();
      g.moveTo(0, 0.9);
      g.quadraticCurveTo(x * 1.15, 0.25, x, -0.42 + Math.abs(x) * 0.5);
      g.stroke();
    }
    g.restore();
  };
  return {
    front: paint(petal([base, mid, tip], 'rgb(190 40 95 / 0.2)')),
    back: paint(petal([mid, back, back], 'rgb(190 40 95 / 0.12)')),
    soft: blurred(peachPath, mid),
  };
}

// Red silk-cotton (hoa gạo): a long, thick, waxy petal that curls back at the tip
function gaoPath(g: Ctx) {
  g.beginPath();
  g.moveTo(-0.1, 0.98);
  g.bezierCurveTo(-0.34, 0.62, -0.58, 0.1, -0.5, -0.38);
  g.bezierCurveTo(-0.44, -0.76, -0.18, -0.98, 0.1, -0.98);
  g.bezierCurveTo(0.4, -0.94, 0.56, -0.6, 0.52, -0.2);
  g.bezierCurveTo(0.48, 0.28, 0.24, 0.7, 0.12, 0.98);
  g.closePath();
}

function gao([base, mid, tip, back]: string[]): Sprite {
  const petal = (stops: string[], sheen: number) => (g: Ctx) => {
    gaoPath(g);
    g.fillStyle = linear(g, stops);
    g.fill();
    g.save();
    g.clip();
    // the shaded far edge gives the petal its thickness
    const side = g.createLinearGradient(-0.55, 0, 0.55, 0);
    side.addColorStop(0, `rgb(255 226 190 / ${sheen})`);
    side.addColorStop(0.45, 'rgb(255 226 190 / 0)');
    side.addColorStop(1, 'rgb(90 8 4 / 0.42)');
    g.fillStyle = side;
    g.fillRect(-1, -1, 2, 2);
    // long parallel veins
    g.lineWidth = 0.022;
    g.strokeStyle = 'rgb(110 10 6 / 0.28)';
    for (const x of [-0.32, -0.16, 0, 0.17, 0.33]) {
      g.beginPath();
      g.moveTo(x * 0.25, 0.95);
      g.quadraticCurveTo(x * 1.3, 0.1, x * 0.9, -0.72);
      g.stroke();
    }
    // the tip, curled over
    g.beginPath();
    g.moveTo(-0.5, -0.66);
    g.quadraticCurveTo(0.08, -0.6, 0.56, -0.7);
    g.lineTo(0.56, -1);
    g.lineTo(-0.5, -1);
    g.closePath();
    g.fillStyle = 'rgb(255 190 140 / 0.3)';
    g.fill();
    g.restore();
  };
  return {
    front: paint(petal([base, mid, tip], 0.42)),
    back: paint(petal([mid, back, back], 0.2)),
    soft: blurred(gaoPath, mid),
  };
}

// Japanese maple: seven slim, toothed lobes fanning out from the stem
const LOBES: [angle: number, length: number, width: number][] = [
  [-126, 0.52, 0.12],
  [-82, 0.86, 0.18],
  [-40, 1.06, 0.205],
  [0, 1.16, 0.215],
  [40, 1.06, 0.205],
  [82, 0.86, 0.18],
  [126, 0.52, 0.12],
];
const HEART = 0.2; // y of the point the lobes meet at

function maplePath(g: Ctx) {
  g.beginPath();
  const at = (angle: number, along: number, across: number, first = false) => {
    const a = (angle * Math.PI) / 180;
    const x = Math.sin(a) * along + Math.cos(a) * across;
    const y = HEART - Math.cos(a) * along + Math.sin(a) * across;
    if (first) g.moveTo(x, y);
    else g.lineTo(x, y);
  };
  // half-widths up one side of a lobe; the small steps back are the teeth
  const teeth: [along: number, across: number][] = [
    [0.42, 0.72],
    [0.56, 1],
    [0.59, 0.84],
    [0.71, 0.78],
    [0.74, 0.6],
    [0.85, 0.46],
    [0.87, 0.3],
  ];
  at(180, 0.05, 0, true);
  LOBES.forEach(([angle, len, w], i) => {
    for (const [l, k] of teeth) at(angle, l * len, -w * k);
    at(angle, len, 0);
    for (const [l, k] of [...teeth].reverse()) at(angle, l * len, w * k);
    const next = LOBES[i + 1];
    if (next) at((angle + next[0]) / 2, Math.min(len, next[1]) * 0.4, 0);
  });
  g.closePath();
}

function maple([heart, mid, edge, back]: string[]): Sprite {
  const leaf = (stops: string[], vein: string) => (g: Ctx) => {
    // stem
    g.beginPath();
    g.moveTo(0, HEART);
    g.quadraticCurveTo(0.03, 0.62, 0.17, 0.98);
    g.strokeStyle = edge;
    g.lineWidth = 0.055;
    g.stroke();
    maplePath(g);
    const fill = g.createRadialGradient(0, HEART, 0, 0, HEART, 1.15);
    stops.forEach((s, i) => fill.addColorStop(i / (stops.length - 1), s));
    g.fillStyle = fill;
    g.fill();
    g.strokeStyle = vein;
    for (const [angle, len] of LOBES) {
      const a = (angle * Math.PI) / 180;
      g.lineWidth = 0.026;
      g.beginPath();
      g.moveTo(0, HEART);
      g.lineTo(Math.sin(a) * len * 0.86, HEART - Math.cos(a) * len * 0.86);
      g.stroke();
    }
  };
  return {
    front: paint(leaf([heart, mid, edge], 'rgb(255 226 170 / 0.45)')),
    back: paint(leaf([back, back, mid], 'rgb(120 40 20 / 0.28)')),
    soft: blurred(maplePath, mid),
  };
}

// Snow: soft round flakes, and now and then a six-armed crystal close enough to see
function flake(core: string, rim: string, clear: string): Sprite {
  const dot = paint((g) => {
    const r = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    r.addColorStop(0, core);
    r.addColorStop(0.45, core);
    r.addColorStop(0.72, rim);
    r.addColorStop(1, clear);
    g.fillStyle = r;
    g.fillRect(-1, -1, 2, 2);
  });
  const disc = (g: Ctx) => {
    g.beginPath();
    g.arc(0, 0, 0.8, 0, TAU);
  };
  return { front: dot, back: dot, soft: blurred(disc, core) };
}

function crystal(color: string, branches: [at: number, length: number][]): Sprite {
  const star = paint((g) => {
    g.strokeStyle = color;
    for (let i = 0; i < 6; i++) {
      g.lineWidth = 0.085;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(0, -0.95);
      g.stroke();
      g.lineWidth = 0.065;
      for (const [at, len] of branches) {
        g.beginPath();
        g.moveTo(-len * 0.8, -at - len * 0.62);
        g.lineTo(0, -at);
        g.lineTo(len * 0.8, -at - len * 0.62);
        g.stroke();
      }
      g.rotate(TAU / 6);
    }
  });
  return { front: star, back: star, soft: star };
}

/* ---- the four seasons ---------------------------------------------------- */

type Look = {
  sprites: (dark: boolean) => Sprite[];
  /** picks a sprite for a piece at this depth (0 far, 1 near) */
  pick: (depth: number, count: number) => number;
  /** pieces on a 1440x900 screen */
  count: number;
  /** diameter in px, far to near */
  size: [number, number];
  /** px per second, far to near */
  speed: [number, number];
  sway: number; // px the piece swings to each side
  spin: number; // turns in the plane of the screen, rad/s at most
  tumble: number; // turns through it, rad/s at most
  wind: number; // how much the wind carries it
  alpha: [number, number];
};

const any = (_: number, count: number) => Math.floor(Math.random() * count);

const LOOKS: Record<Season, Look> = {
  spring: {
    sprites: () => [
      peach(['#e8588a', '#f78fb3', '#ffd3e0', '#ffe3ec']),
      peach(['#ee6f9b', '#fbaac5', '#ffe2eb', '#fff0f4']),
      peach(['#d94079', '#f0709d', '#fbb3ca', '#fccfdd']),
    ],
    pick: any,
    count: 52,
    size: [12, 28],
    speed: [24, 58],
    sway: 30,
    spin: 0.7,
    tumble: 1.5,
    wind: 1,
    alpha: [0.6, 0.95],
  },
  summer: {
    sprites: () => [
      gao(['#8f150d', '#d8301a', '#ff6b34', '#f08a5c']),
      gao(['#a51c10', '#e8451f', '#ff8a45', '#f59b6b']),
      gao(['#7d1210', '#c42318', '#ee4f2a', '#e5764f']),
    ],
    pick: any,
    count: 32,
    size: [18, 44],
    speed: [34, 80],
    sway: 20,
    spin: 1,
    tumble: 1.2,
    wind: 0.65,
    alpha: [0.6, 0.95],
  },
  autumn: {
    sprites: () => [
      maple(['#f0a03c', '#d9431f', '#b3261a', '#dd8a55']),
      maple(['#f7c455', '#ec8a2c', '#d9611f', '#efb878']),
      maple(['#d8502a', '#b32a1e', '#8c1b1b', '#c97358']),
      maple(['#f9d873', '#eeb03a', '#dd8a2a', '#f2cf8e']),
    ],
    pick: any,
    count: 34,
    size: [18, 46],
    speed: [26, 64],
    sway: 42,
    spin: 0.8,
    tumble: 1,
    wind: 0.95,
    alpha: [0.6, 0.95],
  },
  winter: {
    // white disappears on the cream day page, so by day the snow is a cool pale blue
    sprites: (dark) => {
      const ink = dark ? '#ffffff' : '#7ba3cf';
      return [
        dark ? flake('#ffffff', 'rgb(225 238 255 / 0.55)', 'rgb(225 238 255 / 0)') : flake('#a9c8ea', 'rgb(158 193 232 / 0.6)', 'rgb(158 193 232 / 0)'),
        crystal(ink, [[0.34, 0.24], [0.6, 0.2]]),
        crystal(ink, [[0.5, 0.32]]),
        crystal(ink, [[0.26, 0.16], [0.46, 0.26], [0.7, 0.16]]),
      ];
    },
    pick: (depth, count) => (depth > 0.62 && Math.random() < 0.5 ? 1 + any(depth, count - 1) : 0),
    count: 150,
    size: [3.5, 19],
    speed: [18, 56],
    sway: 16,
    spin: 0.35,
    tumble: 0,
    wind: 0.8,
    alpha: [0.5, 0.95],
  },
};

/* ---- the fall itself ----------------------------------------------------- */

type Piece = {
  x: number;
  y: number;
  sprite: number;
  size: number;
  speed: number;
  depth: number;
  alpha: number;
  soft: boolean;
  swayAt: number;
  swayRate: number;
  angle: number;
  spin: number;
  turn: number;
  tumble: number;
};

// One season's worth of pieces. While the season changes two of these overlap for a moment.
type Layer = { season: Season; look: Look; sprites: Sprite[]; pieces: Piece[]; alpha: number; leaving: boolean };

const FADE = 1.4; // seconds to swap one season for another
const lerp = ([a, b]: [number, number], t: number) => a + (b - a) * t;

function piece(look: Look, sprites: number, width: number, height: number): Piece {
  // most pieces are far away
  const depth = Math.random() ** 1.7;
  const soft = depth > 0.86;
  const spin = rand(0.25, 1) * look.spin * (Math.random() < 0.5 ? -1 : 1);
  return {
    x: rand(0, width),
    y: rand(0, height),
    sprite: soft && look.tumble === 0 ? 0 : look.pick(depth, sprites),
    size: lerp(look.size, depth) * (soft ? 1.35 : 1),
    speed: lerp(look.speed, depth) * rand(0.85, 1.15),
    depth,
    alpha: soft ? 0.5 : lerp(look.alpha, depth),
    soft,
    swayAt: rand(0, TAU),
    swayRate: rand(0.5, 1.1),
    angle: rand(0, TAU),
    spin,
    turn: rand(0, TAU),
    tumble: rand(0.4, 1) * look.tumble,
  };
}

/**
 * Starts the fall on a canvas and returns a function to send it changes, or null when the
 * canvas has no 2D context here.
 */
export function startFall(
  canvas: Surface,
  init: FallInit,
  raf: (cb: (now: number) => void) => number,
  cancel: (id: number) => void,
): ((input: FallInput) => void) | null {
  const ctx = canvas.getContext('2d') as Ctx | null;
  if (!ctx) return null;

  const { reduce, atLeast = 8 } = init;
  let { width, height, dpr, dark, visible } = init;
  let layers: Layer[] = [];
  let id = 0;
  let last = 0;
  let time = rand(0, 100);

  const amount = (look: Look) => Math.max(atLeast, Math.round(look.count * ((width * height) / (1440 * 900)) ** 0.75));

  const enter = (season: Season, alpha: number): Layer => {
    const look = LOOKS[season];
    const sprites = look.sprites(dark);
    const pieces = Array.from({ length: amount(look) }, () => piece(look, sprites.length, width, height));
    // far pieces first, so near ones pass in front
    pieces.sort((a, b) => a.depth - b.depth);
    return { season, look, sprites, pieces, alpha, leaving: false };
  };

  const resize = () => {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };

  // a light breeze to the right that swells and dies down, never quite repeating
  const wind = () => 9 + 9 * Math.sin(time * 0.19) + 7 * Math.sin(time * 0.43 + 1.3) + 22 * Math.max(0, Math.sin(time * 0.11 + 4)) ** 4;

  const step = (dt: number) => {
    time += dt;
    const breeze = wind();
    for (const layer of layers) {
      const { look } = layer;
      for (const p of layer.pieces) {
        p.swayAt += p.swayRate * dt;
        const near = 0.4 + p.depth * 0.9;
        p.x += (breeze * look.wind * near + Math.cos(p.swayAt) * look.sway * p.swayRate * near) * dt;
        // a flat piece slips down fastest in the middle of its swing and hangs at the ends
        p.y += p.speed * (1 + 0.3 * Math.cos(p.swayAt * 2)) * dt;
        p.angle += (p.spin + Math.cos(p.swayAt) * 0.35) * dt;
        p.turn += p.tumble * dt;
        const m = p.size;
        if (p.y > height + m) {
          p.y = -m;
          p.x = rand(-m, width);
        }
        if (p.x > width + m) p.x = -m;
        else if (p.x < -m) p.x = width + m;
      }
      layer.alpha = Math.min(1, Math.max(0, layer.alpha + ((layer.leaving ? -1 : 1) * dt) / FADE));
    }
    layers = layers.filter((l) => !l.leaving || l.alpha > 0);
  };

  const draw = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // small pieces are the sprite shrunk ten times over: without this their edges break up
    ctx.imageSmoothingQuality = 'high';
    for (const { look, sprites, pieces, alpha } of layers) {
      for (const p of pieces) {
        const s = sprites[p.sprite];
        // mostly face-on and never quite edge-on, so a petal reads as a petal, not a splinter
        const c = look.tumble ? Math.cos(p.turn) : 1;
        const squeeze = Math.sign(c || 1) * (0.32 + 0.68 * Math.sqrt(Math.abs(c)));
        const k = (p.size * dpr) / (UNIT * 2);
        const cos = Math.cos(p.angle) * k;
        const sin = Math.sin(p.angle) * k;
        ctx.setTransform(cos * squeeze, sin * squeeze, -sin, cos, p.x * dpr, p.y * dpr);
        ctx.globalAlpha = p.alpha * alpha;
        ctx.drawImage(p.soft ? s.soft : c < 0 ? s.back : s.front, -SPRITE / 2, -SPRITE / 2);
      }
    }
  };

  const frame = (now: number) => {
    id = 0;
    step(Math.min(0.05, Math.max(0, (now - last) / 1000)));
    last = now;
    draw();
    play();
  };
  // Runs only while there is something to move and someone to see it; with reduced motion
  // the pieces hang still where they are.
  const play = () => {
    if (!id && !reduce && visible && layers.length) id = raf(frame);
  };

  resize();
  if (init.season) layers = [enter(init.season, reduce ? 1 : 0)];
  if (reduce) draw();
  play();

  return (input) => {
    if (input.width !== undefined && input.height !== undefined && (input.width !== width || input.height !== height)) {
      ({ width, height } = input as Required<FallInput>);
      dpr = input.dpr ?? dpr;
      resize();
      // refill for the new size instead of stretching or leaving a side empty
      layers = layers.filter((l) => !l.leaving).map((l) => enter(l.season, l.alpha));
      draw();
    }
    if (input.dark !== undefined && input.dark !== dark) {
      dark = input.dark;
      for (const l of layers) l.sprites = l.look.sprites(dark);
      draw();
    }
    if (input.season !== undefined) {
      const stay = layers.find((l) => l.season === input.season);
      if (reduce) {
        layers = input.season ? [stay ?? enter(input.season, 1)] : [];
        draw();
      } else {
        for (const l of layers) l.leaving = l !== stay;
        if (input.season && !stay) layers.push(enter(input.season, 0));
      }
    }
    if (input.visible !== undefined) visible = input.visible;
    if (!visible && id) {
      cancel(id);
      id = 0;
    }
    play();
  };
}
