import type { Camera } from './space';

/**
 * A ray-marched scene: one fragment shader that draws a 3D model for a
 * camera, run over a full-screen triangle. Every card of a kind shares one
 * WebGL context on a detached canvas; a frame is drawn there and copied into
 * the card's own 2D canvas, so any number of cards stay within the browser's
 * context limit.
 *
 * The shader gets the camera as uniforms (see CAMERA_UNIFORMS) and works out
 * its ray per pixel the way the Zooz card's does: stage point s (in stage
 * units) → offset from uCenter → a ray from uEye (perspective, uFocal > 0) or
 * a parallel ray (orthographic, uScale stage units per mm).
 */
export const CAMERA_UNIFORMS = ['uOrigin', 'uStep', 'uH', 'uEye', 'uRight', 'uUp', 'uBack', 'uFocal', 'uScale', 'uCenter'] as const;

/** GLSL: the uniforms above and rayFor(), which sets ro, rd and pix (pixel footprint per mm of distance). */
export const CAMERA_GLSL = `
uniform vec2 uOrigin;
uniform vec2 uStep;
uniform float uH;
uniform vec3 uEye;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uBack;
uniform float uFocal;
uniform float uScale;
uniform vec2 uCenter;

void rayFor(vec2 frag, out vec3 ro, out vec3 rd, out float pix) {
  vec2 s = vec2(uOrigin.x + frag.x * uStep.x, uOrigin.y + (uH - frag.y) * uStep.y);
  vec2 d = vec2(s.x - uCenter.x, uCenter.y - s.y);
  if (uFocal > 0.0) {
    ro = uEye;
    rd = normalize(uRight * d.x + uUp * d.y - uBack * uFocal);
    pix = 0.6 * uStep.x / uFocal;
  } else {
    ro = uEye + (uRight * d.x + uUp * d.y) / uScale;
    rd = -uBack;
    pix = 0.0;
  }
}
`;

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

type Uniforms<U extends string> = Record<U | (typeof CAMERA_UNIFORMS)[number], WebGLUniformLocation | null>;

interface Ctx<U extends string> {
  gl: WebGLRenderingContext;
  canvas: HTMLCanvasElement;
  u: Uniforms<U>;
}

export interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
}

export class GlScene<U extends string> {
  private ctx?: Ctx<U>;
  private broken = false;
  private listeners = new Set<() => void>();

  /** `name` labels shader errors; `uniforms` are the scene's own, beyond the camera's. */
  constructor(
    private readonly name: string,
    private readonly frag: () => string,
    private readonly uniforms: readonly U[],
  ) {}

  /** Called when the shared context comes back after a loss (cards redraw). */
  onRestore(cb: () => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  /** Whether 3D rendering is available on this device. */
  available(): boolean {
    return !!this.context();
  }

  private compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      throw new Error(`${this.name} shader: ${gl.getShaderInfoLog(sh)}`);
    }
    return sh;
  }

  private setup(canvas: HTMLCanvasElement): Ctx<U> | undefined {
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'default',
    }) as WebGLRenderingContext | null;
    if (!gl) return undefined;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, this.compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, this.compile(gl, gl.FRAGMENT_SHADER, this.frag()));
    gl.bindAttribLocation(prog, 0, 'aPos');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error(`${this.name} shader link: ${gl.getProgramInfoLog(prog)}`);
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = {} as Uniforms<U>;
    for (const name of [...CAMERA_UNIFORMS, ...this.uniforms]) u[name as U] = gl.getUniformLocation(prog, name);
    return { gl, canvas, u };
  }

  private context(): Ctx<U> | undefined {
    if (this.ctx || this.broken) return this.ctx;
    if (typeof document === 'undefined') return undefined;
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    try {
      this.ctx = this.setup(canvas);
    } catch (e) {
      console.warn(e);
      this.ctx = undefined;
    }
    if (!this.ctx) {
      this.broken = true;
      return undefined;
    }
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.ctx = undefined;
    });
    canvas.addEventListener('webglcontextrestored', () => {
      try {
        this.ctx = this.setup(canvas);
      } catch {
        this.ctx = undefined;
      }
      if (this.ctx) for (const cb of this.listeners) cb();
    });
    return this.ctx;
  }

  /**
   * Render part of the stage. `region` is in stage units; `density` is
   * rendered pixels per stage unit. The result is drawn into `out` at `dest`
   * (in its pixels; scaled down there when supersampling). `set` fills in
   * the scene's own uniforms. Returns false when there is no WebGL.
   */
  draw(
    cam: Camera,
    set: (gl: WebGLRenderingContext, u: Uniforms<U>) => void,
    region: Region,
    density: number,
    out: CanvasRenderingContext2D,
    dest: Region,
    clear = true,
  ): boolean {
    const c = this.context();
    if (!c) return false;
    const { gl, canvas, u } = c;
    if (gl.isContextLost()) return false;
    const W = Math.max(1, Math.round(region.w * density));
    const H = Math.max(1, Math.round(region.h * density));
    if (canvas.width < W || canvas.height < H) {
      canvas.width = Math.max(canvas.width, W);
      canvas.height = Math.max(canvas.height, H);
    }
    gl.viewport(0, 0, W, H);
    gl.uniform2f(u.uOrigin, region.x, region.y);
    gl.uniform2f(u.uStep, region.w / W, region.h / H);
    gl.uniform1f(u.uH, H);
    gl.uniform3fv(u.uEye, cam.eye);
    gl.uniform3fv(u.uRight, cam.right);
    gl.uniform3fv(u.uUp, cam.up);
    gl.uniform3fv(u.uBack, cam.back);
    gl.uniform1f(u.uFocal, cam.focal);
    gl.uniform1f(u.uScale, cam.scale);
    gl.uniform2f(u.uCenter, cam.cx, cam.cy);
    set(gl, u);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    out.save();
    out.imageSmoothingEnabled = true;
    out.imageSmoothingQuality = 'high';
    if (clear) out.clearRect(dest.x, dest.y, dest.w, dest.h);
    out.drawImage(canvas, 0, canvas.height - H, W, H, dest.x, dest.y, dest.w, dest.h);
    out.restore();
    return true;
  }
}
