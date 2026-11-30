import { useEffect, useRef } from 'react';

interface AuroraProps {
  base: string;
  c1: string;
  c2: string;
  c3: string;
  paused?: boolean;
}

const VERT = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

/* Domain-warped fbm noise → slow flowing aurora ribbons, pushed by the pointer. */
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform vec3 uBase;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.02 + vec2(17.0, 9.0);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = (uv - 0.5) * vec2(asp, 1.0);
  p.y += uScroll * 0.12;

  vec2 m = (uMouse - 0.5) * vec2(asp, 1.0);
  float md = length(p - m);
  p += (p - m) * exp(-md * 2.6) * 0.1;

  float t = uTime * 0.06;
  vec2 q = vec2(fbm(p * 1.5 + vec2(0.0, t)), fbm(p * 1.5 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(
    fbm(p * 1.5 + 2.0 * q + vec2(1.7, 9.2) + t * 1.3),
    fbm(p * 1.5 + 2.0 * q + vec2(8.3, 2.8) - t)
  );
  float f = fbm(p * 1.3 + 2.4 * r);

  // Soft light bands: where the warped field crosses a threshold we get a ribbon edge
  float band = smoothstep(0.42, 0.5, f) - smoothstep(0.5, 0.62, f);
  float glow = smoothstep(0.25, 0.85, f);

  vec3 col = uBase;
  col = mix(col, uC1, smoothstep(0.25, 0.85, q.x) * 0.62);
  col = mix(col, uC2, smoothstep(0.35, 0.95, r.y) * 0.42);
  col += uC3 * band * 0.55;
  col += uC1 * glow * 0.12;

  // Pointer glow
  col += uC3 * exp(-md * md * 10.0) * 0.16;

  // Light pools in the lower-right, quieter top-left (text side)
  float pool = smoothstep(1.25, 0.1, distance(uv, vec2(0.82, 0.18)));
  col = mix(uBase, col, 0.35 + 0.65 * pool);

  // Vignette
  float vig = smoothstep(1.15, 0.35, length((uv - 0.5) * vec2(1.0, 1.25)));
  col *= 0.55 + 0.45 * vig;

  gl_FragColor = vec4(col, 1.0);
}
`;

const hexToVec3 = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const RENDER_SCALE = 0.55; // smooth gradients don't need full resolution
const MAX_FPS = 40;

const AuroraBackground: React.FC<AuroraProps> = ({ base, c1, c2, c3, paused = false }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return; // CSS fallback gradient stays visible

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u('uRes');
    const uTime = u('uTime');
    const uMouse = u('uMouse');
    const uScroll = u('uScroll');
    gl.uniform3fv(u('uBase'), hexToVec3(base));
    gl.uniform3fv(u('uC1'), hexToVec3(c1));
    gl.uniform3fv(u('uC2'), hexToVec3(c2));
    gl.uniform3fv(u('uC3'), hexToVec3(c3));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const w = Math.max(2, Math.round(canvas.clientWidth * RENDER_SCALE));
      const h = Math.max(2, Math.round(canvas.clientHeight * RENDER_SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Pointer, smoothed
    const target = { x: 0.7, y: 0.4 };
    const cur = { x: 0.7, y: 0.4 };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let last = 0;
    let time = 4 + Math.random() * 20; // different start frame each visit
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (pausedRef.current || document.hidden) {
        last = now;
        return;
      }
      const dt = now - last;
      if (dt < 1000 / MAX_FPS) return;
      last = now;
      if (!reduceMotion) time += Math.min(dt, 100) / 1000;
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, cur.x, cur.y);
      gl.uniform1f(uScroll, window.scrollY / window.innerHeight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [base, c1, c2, c3]);

  return <canvas ref={canvasRef} className="aurora" />;
};

export default AuroraBackground;
