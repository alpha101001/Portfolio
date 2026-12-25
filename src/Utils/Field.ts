// The scene behind the hero: nested screens in 3D, with one light for every page that
// search engines can find. Everything here is plain math, so the server can draw the
// still image from the same numbers the browser uses for the moving one.

type Point = [x: number, y: number];

export interface Light {
  x: number;
  y: number;
  z: number;
  size: number;
  /** Slider position, 0 to 1, that turns it on. Below 0 means it was always on. */
  at: number;
}

export interface Screen {
  z: number;
  at: number;
  /** Evenly spaced points around the outline. */
  points: Point[];
}

export interface Field {
  /** The home page is always first. */
  lights: Light[];
  /** Pairs of light indexes, from the page that links to the page it leads to. */
  links: [from: number, to: number][];
  /** From the farthest and smallest to the nearest and largest. */
  screens: Screen[];
}

export interface View {
  /** Radians. */
  tiltX: number;
  tiltY: number;
  /** 0 at rest, 1 when the camera has moved into the screens. */
  dolly: number;
}

export const SCENE_ASPECT = 4 / 3;

/** How far the slider moves while one light fades in. */
export const FADE = 0.05;

// These add up to 511. The home page in the middle makes 512.
const LIGHTS_PER_SCREEN = [6, 10, 16, 22, 30, 37, 44, 52, 60, 69, 78, 87];
const SCREENS = LIGHTS_PER_SCREEN.length;
const OUTLINE_POINTS = 128;

// Between an ellipse (2) and a rectangle (infinity). About 4 looks like an old television.
const SQUARENESS = 4.2;
const WIDTH_TO_HEIGHT = 1.5;

const halfHeight = (screen: number) => 0.13 + screen * 0.115;
const depth = (screen: number) => -1.5 + (screen / (SCREENS - 1)) * 2.1;
const turnsOnAt = (screen: number) => 0.04 + (screen / SCREENS) * 0.8;

/** The same numbers every time, so the server and the browser draw the same scene. */
const createRandom = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const superellipse = (angle: number, height: number): Point => {
  const bend = (value: number) => Math.sign(value) * Math.abs(value) ** (2 / SQUARENESS);
  return [bend(Math.cos(angle)) * height * WIDTH_TO_HEIGHT, bend(Math.sin(angle)) * height];
};

/** Points spaced evenly along the outline. Equal angles would bunch them up at the corners. */
const outline = (height: number, count: number): Point[] => {
  const steps = 720;
  const curve = Array.from({ length: steps + 1 }, (_, i) =>
    superellipse((i / steps) * Math.PI * 2, height),
  );
  const travelled = [0];
  for (let i = 1; i <= steps; i += 1) {
    const [x, y] = curve[i];
    const [lastX, lastY] = curve[i - 1];
    travelled.push(travelled[i - 1] + Math.hypot(x - lastX, y - lastY));
  }

  let i = 0;
  return Array.from({ length: count }, (_, index) => {
    const target = (index / count) * travelled[steps];
    while (travelled[i + 1] < target) i += 1;
    const part = (target - travelled[i]) / (travelled[i + 1] - travelled[i]);
    const [x, y] = curve[i];
    const [nextX, nextY] = curve[i + 1];
    return [x + (nextX - x) * part, y + (nextY - y) * part];
  });
};

/** The light on the screen before that lies most nearly in the same direction. */
const closest = (light: Light, candidates: Light[], scale: number) => {
  const distance = ({ x, y }: Light) => (x * scale - light.x) ** 2 + (y * scale - light.y) ** 2;
  return candidates.reduce((best, other) => (distance(other) < distance(best) ? other : best));
};

export const buildField = (): Field => {
  const random = createRandom(7);
  const lights: Light[] = [{ x: 0, y: 0, z: depth(0) - 0.18, size: 2.6, at: -1 }];
  const links: Field["links"] = [];
  const screens: Screen[] = [];
  let previous = [...lights];

  LIGHTS_PER_SCREEN.forEach((count, screen) => {
    const height = halfHeight(screen);
    const z = depth(screen);
    const places = outline(height, count * 8);
    const turn = Math.floor(random() * 20);

    const current = Array.from({ length: count }, (_, i): Light => {
      const [x, y] = places[(i * 8 + turn + Math.floor(random() * 5)) % places.length];
      return {
        x,
        y,
        z,
        size: 0.75 + random() * random() * 1.7,
        at: turnsOnAt(screen) + random() * 0.1,
      };
    });

    const scale = screen === 0 ? 1 : height / halfHeight(screen - 1);
    for (const light of current) {
      links.push([lights.indexOf(closest(light, previous, scale)), lights.length]);
      lights.push(light);
    }
    screens.push({ z, at: turnsOnAt(screen), points: outline(height, OUTLINE_POINTS) });
    previous = current;
  });

  // The second page that could already be found before.
  lights[10].at = -1;

  return { lights, links, screens };
};

const isOn = (light: Light, progress: number) => light.at < 0 || progress >= light.at + FADE / 2;

export const litCount = (field: Field, progress: number) =>
  field.lights.filter((light) => isOn(light, progress)).length;

type Matrix = Float32Array;

/** Column-major, the order WebGL expects. */
const multiply = (a: Matrix, b: Matrix): Matrix => {
  const result = new Float32Array(16);
  for (let column = 0; column < 4; column += 1) {
    for (let row = 0; row < 4; row += 1) {
      for (let i = 0; i < 4; i += 1) result[column * 4 + row] += a[i * 4 + row] * b[column * 4 + i];
    }
  }
  return result;
};

const ZOOM = 1.7;
const NEAR = 0.05;
const FAR = 20;

export const sceneMatrix = ({ tiltX, tiltY, dolly }: View): Matrix => {
  const x = 0.1 + tiltX;
  const y = -0.52 + tiltY;
  const [cosX, sinX, cosY, sinY] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y)];

  // prettier-ignore
  const lens = new Float32Array([
    ZOOM / SCENE_ASPECT, 0, 0, 0,
    0, ZOOM, 0, 0,
    0, 0, (FAR + NEAR) / (NEAR - FAR), -1,
    0, 0, (2 * FAR * NEAR) / (NEAR - FAR), 0,
  ]);
  // prettier-ignore
  const place = new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    -0.34 - dolly * 0.5, 0.12, -3.4 + dolly * 1.5, 1,
  ]);
  // prettier-ignore
  const turn = new Float32Array([
    cosY, sinX * sinY, -cosX * sinY, 0,
    0, cosX, sinX, 0,
    sinY, -sinX * cosY, cosX * cosY, 0,
    0, 0, 0, 1,
  ]);

  return multiply(lens, multiply(place, turn));
};

/** Where a point lands in the scene: 0 to 1 from the left and from the top. */
export const project = (matrix: Matrix, x: number, y: number, z: number) => {
  const at = (row: number) =>
    matrix[row] * x + matrix[4 + row] * y + matrix[8 + row] * z + matrix[12 + row];
  const depth = at(3);
  return { x: (at(0) / depth + 1) / 2, y: (1 - at(1) / depth) / 2, depth };
};

export const STILL_WIDTH = 1200;
export const STILL_HEIGHT = STILL_WIDTH / SCENE_ASPECT;

/** The finished scene as three short SVG paths. */
export const stillPaths = ({ lights, screens }: Field) => {
  const matrix = sceneMatrix({ tiltX: 0, tiltY: 0, dolly: 0 });
  const at = (x: number, y: number, z: number): Point => {
    const point = project(matrix, x, y, z);
    return [Math.round(point.x * STILL_WIDTH), Math.round(point.y * STILL_HEIGHT)];
  };

  const lightPath = (group: Light[]) =>
    group.map(({ x, y, z }) => `M${at(x, y, z).join(" ")}h5`).join("");

  // Every fourth point, joined by curves through the points halfway between them.
  const screenPath = ({ points, z }: Screen) => {
    const corners = points.filter((_, i) => i % 4 === 0).map(([x, y]) => at(x, y, z));
    const halfway = corners.map(([x, y], i): Point => {
      const [nextX, nextY] = corners[(i + 1) % corners.length];
      return [Math.round((x + nextX) / 2), Math.round((y + nextY) / 2)];
    });
    const curves = corners.map(
      (_, i) => `Q${corners[(i + 1) % corners.length].join(" ")} ${halfway[(i + 1) % halfway.length].join(" ")}`,
    );
    return `M${halfway[0].join(" ")}${curves.join("")}`;
  };

  return {
    screens: screens.map(screenPath).join(""),
    lights: lightPath(lights.filter((light) => light.at >= 0)),
    first: lightPath(lights.filter((light) => light.at < 0)),
  };
};
