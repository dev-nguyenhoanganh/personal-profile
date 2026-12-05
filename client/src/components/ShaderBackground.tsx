import { useEffect, useRef } from 'react';

// A lightweight full-screen WebGL gradient (no three.js): a slow sunset in warm
// cream, peach and apricot by day, warm browns by night. It follows the
// pointer slightly, drifts with scroll, pauses when the tab is hidden, and renders a
// single still frame when the user prefers reduced motion.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

uniform float uDark;

// Day: cream paper warming into peach and apricot. Night: warm browns with an ember glow.
#define night mix(vec3(0.984, 0.953, 0.918), vec3(0.118, 0.086, 0.067), uDark)
#define haze mix(vec3(0.961, 0.882, 0.812), vec3(0.200, 0.140, 0.105), uDark)
#define dusk mix(vec3(0.941, 0.690, 0.478), vec3(0.941, 0.541, 0.365), uDark)
#define ember mix(vec3(0.953, 0.761, 0.651), vec3(0.420, 0.220, 0.140), uDark)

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

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 st = uv; st.x *= uRes.x / uRes.y;
  float t = uTime * 0.018;

  // slow, low-frequency domain-warped noise for a fluid look
  vec2 m = (uMouse - 0.5) * 0.18;
  vec2 q = vec2(snoise(st * 0.7 + vec2(t, -t * 0.6)), snoise(st * 0.7 + vec2(-t * 0.5, t) + 3.1));
  float warp = snoise(st * 0.9 + q * 0.8 + m) * 0.5 + 0.5;

  // horizon band drifts down as the page scrolls, like the sun leaving
  float horizon = 0.56 - uScroll * 0.3 + (warp - 0.5) * 0.16;
  float band = exp(-pow((uv.y - horizon) / 0.2, 2.0));

  vec3 col = mix(night, haze, smoothstep(-0.1, 1.1, uv.y + (warp - 0.5) * 0.4));
  col = mix(col, ember, band * mix(0.55, 0.42, uDark));
  col = mix(col, dusk, band * band * band * mix(0.35, 0.45, uDark));
  col = mix(col, night, smoothstep(0.7, 1.2, uv.y) * 0.55);

  // soft vignette (gentler by day)
  float vig = smoothstep(1.3, 0.2, length(uv - 0.5));
  col *= mix(mix(0.93, 0.78, uDark), 1.0, vig);

  // static dither (no flicker) to hide colour banding
  float d = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  col += (d - 0.5) / 255.0 * 2.0;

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
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uScroll = gl.getUniformLocation(prog, 'uScroll');
    const uDark = gl.getUniformLocation(prog, 'uDark');
    let dark = document.documentElement.dataset.theme === 'dark' ? 1 : 0;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let scroll = 0;
    let raf = 0;
    const start = performance.now();

    const resize = () => {
      // render at reduced resolution: the gradient is soft, so this costs nothing visually
      // The gradient is soft, so a low-res buffer upscaled by the browser looks the same and costs ~10x less.
      const scale = 0.4;
      canvas.width = Math.round(window.innerWidth * scale);
      canvas.height = Math.round(window.innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const frame = (now: number) => {
      // ease everything so nothing jumps: pointer, scroll and page changes
      mouse.x += (mouse.tx - mouse.x) * 0.03;
      mouse.y += (mouse.ty - mouse.y) * 0.03;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = max > 0 ? window.scrollY / max : 0;
      scroll += (target - scroll) * (reduce ? 1 : 0.05);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduce ? 12 : (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, scroll);
      // cross-fade palettes when the theme changes
      const darkTarget = document.documentElement.dataset.theme === 'dark' ? 1 : 0;
      dark += (darkTarget - dark) * (reduce ? 1 : 0.06);
      gl.uniform1f(uDark, dark);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    const onScrollStill = () => reduce && requestAnimationFrame(frame);

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScrollStill, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScrollStill);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} className="shader-bg" aria-hidden="true" />;
}
