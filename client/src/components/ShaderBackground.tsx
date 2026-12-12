import { useEffect, useRef } from 'react';

// A lightweight full-screen WebGL background (no three.js): two glowing ribbons of
// smoke, orange and pale blue, braided around each other as they rise up the left of
// the page in an endless S. By night the orange burns on warm near-black beside an ice
// blue; by day they are apricot and pale-blue silk on cream paper. The ribbon sits
// still behind the content, untouched by page scroll, and keeps rising on its own,
// slowly and continuously, like water flowing upward.
// The home hero keeps its photo clear: the smoke starts below it.
// It pauses when the tab is hidden and draws still frames (no drift) when
// the user prefers reduced motion. Everything is drawn here: no images.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uHide;   // share of the viewport, from the top, still covered by the home hero

uniform float uDark;

// 2D simplex-ish noise
vec3 permute(vec3 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865, 0.366025404, -0.577350269, 0.024390244);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p){
  float f = 0.0, a = 0.5;
  for (int i = 0; i < 3; i++) { f += a * snoise(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return f;
}

// the ribbon's spine: an S that repeats forever up the screen (one bend per ~0.6 screens).
float spine(float y, float amp, float t){
  return amp * sin(y * 5.2 + 0.3 * sin(t * 0.7)) * (1.0 + 0.1 * sin(y * 1.7 + t * 0.5))
       + 0.02 * sin(y * 10.0 - t * 0.9);
}

// one ribbon of smoke around the spine: returns (strands, body, glow).
// amp sets which way it bends, size scales its width, seed shifts its folds and swells.
vec3 ribbon(vec2 q, float cx, float amp, float size, float seed, float t){
  float along = q.y;
  float x = cx + spine(along, amp, t);
  float slope = (cx + spine(along + 0.01, amp, t) - x) / 0.01;
  float d = (q.x - x) / sqrt(1.0 + slope * slope);

  // the ribbon twists: its width breathes along its length
  float twist = 0.5 + 0.5 * sin(along * 4.0 - t * 1.3 + seed);
  float width = mix(0.025, 0.08, twist) * size;

  // fine strands inside the ribbon, like folds of silk, sliding along it
  float strands = 0.0;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float o = (fi - 2.0) / 2.0 * width * (0.75 + 0.25 * sin(along * 5.0 + fi * 1.7 - t * 2.0 + seed));
    float sw = (0.007 + 0.012 * fract(fi * 0.618 + 0.2 + seed)) * size;
    strands += exp(-pow((d - o) / sw, 2.0)) * (0.45 + 0.55 * fract(fi * 0.37 + 0.5 + seed));
  }
  float body = exp(-pow(d / width, 2.0));
  float glow = exp(-pow(d / (0.16 * size), 2.0));

  // light travels up the ribbon in slow, smooth swells, like current in a stream
  float flow = 0.72 + 0.28 * sin(along * 3.2 - t * 6.0 + seed) * sin(along * 1.3 - t * 2.5 + 1.0);
  float wisp = 0.8 + 0.2 * snoise(vec2(along * 1.6 - t * 2.0 + seed * 3.0, d * 5.0));
  strands *= flow * wisp * body;
  body *= flow * wisp;
  glow *= mix(0.7, 1.0, flow);
  return vec3(strands, body, glow);
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.05;

  // the stream rises on its own, independent of scroll: about a third of a screen every ten seconds
  float flowY = p.y - t * 0.7;
  float cx = -0.18 * aspect - 0.02; // just right of the sidebar on desktop
  float amp = 0.16 * clamp(aspect, 0.6, 1.1);

  // water, not grit: one soft, low-frequency warp that flows upward over time
  vec2 w = vec2(snoise(vec2(p.x * 0.8, flowY * 0.8 - t * 0.6)),
                snoise(vec2(p.x * 0.8 + 5.2, flowY * 0.8 - t * 0.5)));
  vec2 q = vec2(p.x, flowY) + w * 0.04;
  float along = q.y;

  // two ribbons share one S but run in opposite phase, so they cross every half bend and braid
  // around each other: the orange one, and a thinner pale-blue one beside it.
  vec3 orange = ribbon(q, cx, amp, 1.0, 0.0, t);
  vec3 blue = ribbon(q, cx, -amp * 0.9, 0.8, 2.1, t);

  // weave: at each crossing the ribbon on top takes turns, so they read as braided, not stacked.
  // The spines cross where spine()'s main sine is 0; its cosine there alternates between +1 and -1.
  float blueOnTop = smoothstep(-0.35, 0.35, cos(along * 5.2 + 0.3 * sin(t * 0.7)));
  float hideOrange = 1.0 - 0.85 * blueOnTop * clamp(blue.y * 1.4, 0.0, 1.0);
  float hideBlue = 1.0 - 0.85 * (1.0 - blueOnTop) * clamp(orange.y * 1.4, 0.0, 1.0);
  orange.xy *= hideOrange;
  blue.xy *= hideBlue;

  // no smoke behind the home hero (it has its own photo): it rises out from under the hero's edge
  float show = smoothstep(uHide, uHide + 0.22, 1.0 - uv.y);
  orange *= show;
  blue *= show;
  float strands = orange.x, body = orange.y, glow = orange.z;
  float bStrands = blue.x, bBody = blue.y, bGlow = blue.z * 0.8;

  vec3 col;
  // night: warm near-black with an ember glow and a white-hot core
  vec3 bgN = mix(vec3(0.047, 0.039, 0.035), vec3(0.075, 0.059, 0.051), uv.y);
  vec3 emberN = vec3(0.40, 0.11, 0.02);
  vec3 orangeN = vec3(1.0, 0.42, 0.12);
  vec3 hotN = vec3(1.0, 0.80, 0.58);
  vec3 night = bgN + emberN * glow * 0.4 + orangeN * body * 0.75 + hotN * strands * 0.7;
  // ice blue: a cool glow, a sky-blue body and near-white folds
  vec3 deepN = vec3(0.03, 0.12, 0.30);
  vec3 blueN = vec3(0.28, 0.62, 1.0);
  vec3 iceN = vec3(0.78, 0.92, 1.0);
  night += deepN * bGlow * 0.4 + blueN * bBody * 0.75 + iceN * bStrands * 0.5;
  night = 1.0 - exp(-night * 1.25); // soft tone map so highlights bloom instead of clipping

  // day: cream paper with apricot silk and terracotta folds
  vec3 bgD = mix(vec3(0.957, 0.941, 0.910), vec3(0.973, 0.961, 0.937), uv.y);
  vec3 day = mix(bgD, vec3(0.973, 0.855, 0.757), glow * 0.5);
  day = mix(day, vec3(0.940, 0.600, 0.380), body * 0.6);
  day = mix(day, vec3(0.780, 0.380, 0.200), clamp(strands, 0.0, 1.0) * 0.5);
  // pale-blue silk with slate-blue folds
  day = mix(day, vec3(0.850, 0.910, 0.965), bGlow * 0.45);
  day = mix(day, vec3(0.620, 0.780, 0.930), bBody * 0.6);
  day = mix(day, vec3(0.300, 0.500, 0.720), clamp(bStrands, 0.0, 1.0) * 0.45);

  col = mix(day, night, uDark);

  // soft vignette (gentler by day)
  float vig = smoothstep(1.3, 0.2, length(uv - 0.5));
  col *= mix(mix(0.98, 0.82, uDark), 1.0, vig);

  // static dither (no flicker) to hide colour banding
  float dn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  col += (dn - 0.5) / 255.0 * 2.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

export default function ShaderBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false });
    if (!gl) {
      canvas.dataset.fallback = 'true';
      return;
    }

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uDark = gl.getUniformLocation(prog, 'uDark');
    const uHide = gl.getUniformLocation(prog, 'uHide');
    let dark = document.documentElement.dataset.theme === 'dark' ? 1 : 0;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let hide = 0;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      // The smoke is soft, so a half-res buffer upscaled by the browser looks the same and costs ~4x less.
      const scale = 0.5;
      canvas.width = Math.round(window.innerWidth * scale);
      canvas.height = Math.round(window.innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const frame = (now: number) => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 12 : (now - start) / 1000);
      // how much of the screen the home hero still covers. While the hero is on screen the
      // mask follows its edge exactly (no lag behind the scroll); when it leaves (page change)
      // the mask eases away so the smoke fades in instead of popping.
      const hero = document.querySelector('.hero');
      const heroBottom = hero ? Math.max(0, hero.getBoundingClientRect().bottom / window.innerHeight) : 0;
      hide = hero || reduce ? heroBottom : hide + (heroBottom - hide) * 0.08;
      gl.uniform1f(uHide, hide);
      // cross-fade palettes when the theme changes
      const darkTarget = document.documentElement.dataset.theme === 'dark' ? 1 : 0;
      dark += (darkTarget - dark) * (reduce ? 1 : 0.06);
      gl.uniform1f(uDark, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    const onStill = () => reduce && requestAnimationFrame(frame);

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onStill, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onStill);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="shader-bg" aria-hidden="true" />;
}
