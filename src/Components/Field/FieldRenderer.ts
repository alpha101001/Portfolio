import { FADE, type Field, sceneMatrix, type View } from "@/Utils/Field";

// Draws the hero scene with plain WebGL. It only draws: HeroMotion decides what and when.

export interface FieldView extends View {
  /** Slider position, 0 to 1. */
  progress: number;
  /** -1 to 1 from the left and from the bottom. Far outside when there is no pointer. */
  pointerX: number;
  pointerY: number;
}

export interface FieldRenderer {
  /** Some graphics drivers refuse the shaders. Then there is nothing to show. */
  readonly state: "compiling" | "ready" | "failed";
  resize: () => void;
  render: (view: FieldView) => void;
  dispose: () => void;
}

const MAX_PIXEL_RATIO = 2;
const BEFORE = [1, 0.42, 0.38];
const AFTER = [1, 0.69, 0.45];
// Position (3 numbers), when it turns on, and size or brightness.
const STRIDE = 5;

const shared = `
precision highp float;
attribute vec3 position;
attribute vec2 detail;
uniform mat4 matrix;
uniform float progress;
varying float lit;
varying float flash;
void turnOn(float at) {
  float isLate = step(0.0, at);
  float distance = (progress - at - ${FADE / 2}) / 0.065;
  lit = mix(1.0, smoothstep(at, at + ${FADE}, progress), isLate);
  flash = isLate * exp(-3.0 * distance * distance) * min(1.0, progress * 40.0);
}`;

const lineVertex = `${shared}
varying float strength;
void main() {
  gl_Position = matrix * vec4(position, 1.0);
  turnOn(detail.x);
  strength = detail.y * mix(1.0, 0.45, smoothstep(2.9, 5.0, gl_Position.w));
}`;

const lineFragment = `
precision mediump float;
uniform vec3 glow;
varying float lit;
varying float flash;
varying float strength;
void main() {
  vec3 off = vec3(0.07, 0.07, 0.22);
  vec3 on = mix(vec3(0.42, 0.41, 1.0), glow, 0.14) * 0.48;
  vec3 color = mix(off, on, lit) * strength + glow * flash * 0.5;
  gl_FragColor = vec4(color, max(max(color.r, color.g), color.b));
}`;

const lightVertex = `${shared}
uniform float scale;
uniform vec2 pointer;
uniform float aspect;
varying float near;
void main() {
  gl_Position = matrix * vec4(position, 1.0);
  turnOn(detail.x);
  vec2 away = (gl_Position.xy / gl_Position.w - pointer) * vec2(aspect, 1.0);
  near = exp(-dot(away, away) * 22.0);
  gl_PointSize = scale * (detail.y * (1.0 + flash * 1.5 + near) + 0.9) * 21.0 / gl_Position.w;
}`;

// Each light is a small page: a rounded rectangle with a soft glow around it.
const lightFragment = `
precision mediump float;
uniform vec3 glow;
varying float lit;
varying float flash;
varying float near;
void main() {
  vec2 offset = gl_PointCoord - 0.5;
  vec2 page = offset * vec2(1.0, 1.4);
  float edge = sqrt(sqrt(dot(page * page, page * page)));
  float far = length(offset);
  float body = smoothstep(0.2, 0.16, edge);
  float halo = exp(-far * far * 20.0) * smoothstep(0.5, 0.32, far);
  vec3 off = vec3(0.3, 0.3, 0.78) * (body - smoothstep(0.15, 0.12, edge));
  vec3 on = mix(glow, vec3(1.0, 0.95, 0.88), 0.35 + flash * 0.5 + near * 0.3) * body + glow * halo * 0.4;
  vec3 color = mix(off, on, lit) + vec3(1.0, 0.85, 0.7) * halo * flash * 1.4;
  gl_FragColor = vec4(color, max(max(color.r, color.g), color.b));
}`;

const lineData = ({ lights, links, screens }: Field) => {
  const data: number[] = [];
  for (const [from, to] of links) {
    const [a, b] = [lights[from], lights[to]];
    // The link lights up on its way out, just before the page it leads to.
    data.push(a.x, a.y, a.z, b.at < 0 ? -1 : b.at - FADE, 0.42);
    data.push(b.x, b.y, b.z, b.at, 0.42);
  }
  for (const { z, at, points } of screens) {
    points.forEach(([x, y], i) => {
      const [nextX, nextY] = points[(i + 1) % points.length];
      data.push(x, y, z, at, 1, nextX, nextY, z, at, 1);
    });
  }
  return new Float32Array(data);
};

const lightData = ({ lights }: Field) =>
  new Float32Array(lights.flatMap(({ x, y, z, at, size }) => [x, y, z, at, size]));

/** Returns null when the browser has no WebGL. */
export const createFieldRenderer = (
  canvas: HTMLCanvasElement,
  field: Field,
): FieldRenderer | null => {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return null;

  // Lets the browser compile in the background instead of freezing the page.
  const parallel = gl.getExtension("KHR_parallel_shader_compile");

  const createLayer = (vertex: string, fragment: string, data: Float32Array, mode: number) => {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return { program, buffer, mode, count: data.length / STRIDE };
  };

  const layers = [
    createLayer(lineVertex, lineFragment, lineData(field), gl.LINES),
    createLayer(lightVertex, lightFragment, lightData(field), gl.POINTS),
  ];

  let state: FieldRenderer["state"] = "compiling";
  const locations = new Map<string, WebGLUniformLocation | null>();
  const uniform = (program: WebGLProgram, layer: number, name: string) => {
    const key = `${layer}${name}`;
    if (!locations.has(key)) locations.set(key, gl.getUniformLocation(program, name));
    return locations.get(key) ?? null;
  };

  const pixelRatio = () => Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);

  return {
    get state() {
      const isDone = layers.every(
        ({ program }) => !parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR),
      );
      if (state === "compiling" && isDone) {
        const isLinked = layers.every(({ program }) => gl.getProgramParameter(program, gl.LINK_STATUS));
        state = isLinked ? "ready" : "failed";
      }
      return state;
    },

    resize: () => {
      canvas.width = Math.round(canvas.clientWidth * pixelRatio());
      canvas.height = Math.round(canvas.clientHeight * pixelRatio());
      gl.viewport(0, 0, canvas.width, canvas.height);
    },

    render: (view) => {
      const matrix = sceneMatrix(view);
      const glow = AFTER.map((value, i) => BEFORE[i] + (value - BEFORE[i]) * view.progress);
      // Small scenes get smaller lights, but never so small that they disappear.
      const scale = pixelRatio() * Math.min(1.25, Math.max(0.62, canvas.clientHeight / 820));

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      layers.forEach(({ program, buffer, mode, count }, layer) => {
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        for (const [name, size, offset] of [
          ["position", 3, 0],
          ["detail", 2, 3],
        ] as const) {
          const location = gl.getAttribLocation(program, name);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
        }

        gl.uniformMatrix4fv(uniform(program, layer, "matrix"), false, matrix);
        gl.uniform1f(uniform(program, layer, "progress"), view.progress);
        gl.uniform3f(uniform(program, layer, "glow"), glow[0], glow[1], glow[2]);
        gl.uniform1f(uniform(program, layer, "scale"), scale);
        gl.uniform1f(uniform(program, layer, "aspect"), canvas.width / canvas.height);
        gl.uniform2f(uniform(program, layer, "pointer"), view.pointerX, view.pointerY);
        gl.drawArrays(mode, 0, count);
      });
    },

    dispose: () => {
      for (const { program, buffer } of layers) {
        gl.deleteProgram(program);
        gl.deleteBuffer(buffer);
      }
    },
  };
};
