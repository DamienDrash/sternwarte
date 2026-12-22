// The galaxy: raw WebGL 2, no library. Bright points are real GitHub stars, one each; dust is decoration.
import { day, number, t } from "./i18n.js";

const GOLDEN = 2.399963;
const DAY = 86400000;
const SKY_VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const SKY_FS = `#version 300 es
precision highp float; uniform vec2 size; uniform float yaw; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<5;i++){ v+=a*n(p); p=p*2.03+7.1; a*=.5; } return v; }
void main(){ vec2 u=(gl_FragCoord.xy-.5*size)/size.y; u.x+=yaw*.12;
  float a=fbm(u*2.2+3.), b=fbm(u*3.1-9.+a);
  vec3 c=vec3(.012,.018,.042)+vec3(.05,.08,.22)*pow(a,3.)*1.5+vec3(.2,.05,.22)*pow(b,4.)*1.3;
  float s=h(floor(gl_FragCoord.xy/2.)); c+=vec3(.55,.6,.75)*step(.9988,s)*h(gl_FragCoord.yx);
  o=vec4(c,1.); }`;
const DUST_VS = `#version 300 es
in vec3 p; in vec4 c; uniform mat4 m; uniform float px; out vec4 v;
void main(){ gl_Position=m*vec4(p,1.); gl_PointSize=clamp(px*.026/gl_Position.w,1.6,60.)*(c.a>.5?16.:1.); v=c; }`;
const DUST_FS = `#version 300 es
precision mediump float; in vec4 v; uniform float dim; out vec4 o;
void main(){ float r=length(gl_PointCoord-.5)*2.; float a=v.a>.5?.05:v.a; float f=smoothstep(1.,0.,r); o=vec4(v.rgb*a*dim*(v.a>.5?f*f:f),1.); }`;
const STAR_VS = `#version 300 es
in vec3 p; in vec3 c; in vec4 d; // d: birth, seed, fresh, slot
uniform mat4 m; uniform float px, time, now, flash, focus, base; out vec3 col; out float gain; out float spike;
void main(){ gl_Position=m*vec4(p,1.); float age=now-d.x;
  float born=age<0.?0.:1.; float boom=exp(-age/flash)*step(.0001,flash)*born;
  float pulse=d.z*(.5+.5*sin(time*2.6+d.y*6.28));
  float tw=.88+.12*sin(time*(.7+d.y)+d.y*40.);
  gain=born*(tw+boom*2.+pulse*.5)*((focus<0.||abs(focus-d.w)<.5)?1.:.16);
  gl_PointSize=min(px*base*(1.+boom*2.6+pulse*.35)/gl_Position.w,220.)*born; col=c; spike=1.; }`;
const STAR_FS = `#version 300 es
precision highp float; in vec3 col; in float gain; in float spike; out vec4 o;
void main(){ vec2 q=(gl_PointCoord-.5)*2.; float r=length(q);
  float core=exp(-r*r*90.), halo=exp(-r*r*9.)*.42;
  float cross=(exp(-abs(q.x)*42.)+exp(-abs(q.y)*42.))*exp(-r*4.2)*.75*spike;
  float edge=smoothstep(1.,.6,r);
  o=vec4((vec3(1.)*core*1.3+mix(col,vec3(1.),.25)*cross+col*halo)*gain*edge,1.); }`;
const LINE_VS = `#version 300 es
in vec3 p; in vec3 c; in vec2 d; uniform mat4 m; uniform float now, focus; out vec3 v;
void main(){ gl_Position=m*vec4(p,1.); v=c*(now>=d.x?1.:0.)*((focus<0.||abs(focus-d.y)<.5)?.5:.06); }`;
const LINE_FS = `#version 300 es
precision mediump float; in vec3 v; out vec4 o; void main(){ o=vec4(v,1.); }`;

function random(seed) {
  let s = seed;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function rgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
}
function multiply(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
}

export class Galaxy {
  constructor(canvas, labels, { onHover, onPick }) {
    this.canvas = canvas;
    this.labels = labels;
    this.on = { onHover, onPick };
    this.gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    this.ok = Boolean(this.gl);
    this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.view = { yaw: 0.5, pitch: 0.82, dist: 7.4, x: 0, z: 0 };
    this.aim = { ...this.view };
    this.focus = -1;
    this.now = 0;
    this.flash = 0;
    this.stars = [];
    this.clusters = [];
    if (!this.ok) return;
    this.#programs();
    this.#dust();
    this.#input();
    this.visible = true;
    new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.#wake(); }).observe(canvas);
    document.addEventListener("visibilitychange", () => this.#wake());
    new ResizeObserver(() => this.#wake()).observe(canvas);
  }

  setData(repos, stars, color) {
    this.start = Math.min(...stars.map((s) => Date.parse(s.at)), Date.now() - DAY);
    this.end = Date.now();
    this.now = this.#days(this.end);
    const by = Map.groupBy(stars, (s) => s.repo);
    const spread = Math.max(8, repos.length);
    this.clusters = repos.map((repo, i) => {
      const mine = by.get(repo.name) ?? [];
      const radius = 1.15 + 2.0 * Math.sqrt((i + 0.4) / spread);
      const angle = i * GOLDEN + 0.6;
      const size = Math.min(0.95, 0.2 * Math.sqrt(mine.length));
      return { repo, mine, x: Math.cos(angle) * radius, z: Math.sin(angle) * radius, size, color: rgb(color(repo.slot)), hex: color(repo.slot) };
    });
    this.stars = [];
    const points = [];
    const lines = [];
    this.clusters.forEach((c, slot) => {
      const rnd = random(slot * 977 + 13);
      const placed = [];
      c.mine.forEach((s, i) => {
        const r = c.size * Math.sqrt((i + 0.35) / c.mine.length) * (0.82 + rnd() * 0.3);
        const a = i * GOLDEN + slot;
        const p = [c.x + Math.cos(a) * r, (rnd() - 0.5) * 0.45 * (1 - r / 2), c.z + Math.sin(a) * r];
        const birth = this.#days(Date.parse(s.at));
        const fresh = this.end - Date.parse(s.at) < 7 * DAY ? 1 : 0;
        this.stars.push({ ...s, p, birth, slot });
        points.push(...p, ...c.color, birth, rnd(), fresh, slot);
        // A constellation: each star is tied to the nearest one that was there before it.
        if (i && c.mine.length <= 60) {
          const near = placed.reduce((a, b) => (Math.hypot(a[0] - p[0], a[2] - p[2]) < Math.hypot(b[0] - p[0], b[2] - p[2]) ? a : b));
          lines.push(...near, ...c.color, birth, slot, ...p, ...c.color, birth, slot);
        }
        placed.push(p);
      });
    });
    this.labels.replaceChildren(
      ...this.clusters.map((c) => {
        const el = document.createElement("span");
        const dot = document.createElement("i");
        dot.style.background = c.hex;
        c.countEl = document.createElement("b");
        el.append(dot, c.repo.name, c.countEl);
        c.el = el;
        return el;
      }),
    );
    if (!this.ok) return;
    this.base = this.stars.length > 400 ? 0.24 : 0.55;
    this.#fill("star", points, [["p", 3], ["c", 3], ["d", 4]]);
    this.#fill("line", lines, [["p", 3], ["c", 3], ["d", 2]]);
    this.#wake();
  }

  /** Moves to a moment (milliseconds); flash > 0 makes stars burst when they are born. */
  setTime(ms, flash = 0) {
    this.now = this.#days(ms);
    this.flash = flash;
    this.#wake();
  }

  countAt(ms) {
    const d = this.#days(ms);
    return this.stars.filter((s) => s.birth <= d).length;
  }

  setFocus(name) {
    this.focus = this.clusters.findIndex((c) => c.repo.name === name);
    const c = this.clusters[this.focus];
    Object.assign(this.aim, c ? { x: c.x, z: c.z, dist: 3.4 + c.size } : { x: 0, z: 0, dist: 7.4 });
    this.#wake();
  }

  zoom(factor) {
    this.aim.dist = Math.min(14, Math.max(1.6, this.aim.dist * factor));
    this.#wake();
  }

  #days(ms) {
    return (ms - this.start) / DAY;
  }

  #programs() {
    const gl = this.gl;
    const make = (vs, fs) => {
      const program = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      const uniforms = {};
      for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
        const { name } = gl.getActiveUniform(program, i);
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      return { program, uniforms, vao: gl.createVertexArray(), buffer: gl.createBuffer(), count: 0 };
    };
    this.sky = make(SKY_VS, SKY_FS);
    this.dust = make(DUST_VS, DUST_FS);
    this.star = make(STAR_VS, STAR_FS);
    this.line = make(LINE_VS, LINE_FS);
    this.#fill("sky", [-1, -1, 3, -1, -1, 3], [["p", 2]]);
  }

  #fill(name, data, layout) {
    const gl = this.gl;
    const it = this[name];
    const stride = layout.reduce((sum, [, size]) => sum + size, 0);
    it.count = data.length / stride;
    gl.bindVertexArray(it.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, it.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    let offset = 0;
    for (const [attribute, size] of layout) {
      const at = gl.getAttribLocation(it.program, attribute);
      if (at >= 0) {
        gl.enableVertexAttribArray(at);
        gl.vertexAttribPointer(at, size, gl.FLOAT, false, stride * 4, offset * 4);
      }
      offset += size;
    }
  }

  #dust() {
    const rnd = random(42);
    const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) / 2;
    const data = [];
    for (let i = 0; i < 26000; i++) {
      const core = rnd() < 0.24;
      const r = core ? Math.abs(gauss()) * 1.1 : 0.4 + 4.2 * Math.pow(rnd(), 0.85);
      const arm = Math.floor(rnd() * 3) * ((Math.PI * 2) / 3);
      const a = core ? rnd() * 6.283 : arm + Math.log(r + 0.5) * 2.4 + (gauss() * 1.15) / (0.55 + r * 0.32);
      const y = gauss() * (core ? 0.42 : 0.13);
      const warm = Math.max(0, 1 - r / 2.2);
      const cloud = i % 18 === 0;
      const tint = rnd() < 0.12 && !core ? [1, 0.45, 0.7] : [0.42 + warm * 0.58, 0.58 + warm * 0.2, 1 - warm * 0.42];
      data.push(Math.cos(a) * r, y, Math.sin(a) * r, ...tint, cloud ? 1 : 0.16 + Math.pow(rnd(), 3) * 0.33);
    }
    this.#fill("dust", data, [["p", 3], ["c", 4]]);
  }

  #input() {
    const c = this.canvas;
    const pointers = new Map();
    let moved = 0;
    c.addEventListener("pointerdown", (e) => {
      pointers.set(e.pointerId, e);
      moved = 0;
      c.setPointerCapture(e.pointerId);
    });
    c.addEventListener("pointermove", (e) => {
      const before = pointers.get(e.pointerId);
      if (before) {
        const dx = e.clientX - before.clientX;
        const dy = e.clientY - before.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        pointers.set(e.pointerId, e);
        this.aim.yaw += dx * 0.006;
        this.aim.pitch = Math.min(1.45, Math.max(0.15, this.aim.pitch + dy * 0.004));
        this.held = performance.now();
        this.#wake();
      }
      this.on.onHover(moved > 6 && before ? null : this.#hit(e), e);
    });
    const up = (e) => {
      if (e.type === "pointerup" && pointers.has(e.pointerId) && moved < 6) {
        const hit = this.#hit(e);
        const near = hit ? this.clusters[hit.slot] : this.#near(e);
        this.on.onPick(near ? near.repo.name : null);
      }
      pointers.delete(e.pointerId);
    };
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    c.addEventListener("pointerleave", (e) => this.on.onHover(null, e));
    c.addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) return; // plain scrolling belongs to the page
      e.preventDefault();
      this.zoom(Math.exp(e.deltaY * 0.004));
    }, { passive: false });
  }

  #project([x, y, z]) {
    const m = this.matrix;
    const w = m[3] * x + m[7] * y + m[11] * z + m[15];
    if (w < 0.1) return null;
    const rect = this.canvas;
    return [
      (((m[0] * x + m[4] * y + m[8] * z + m[12]) / w) * 0.5 + 0.5) * rect.clientWidth,
      (0.5 - ((m[1] * x + m[5] * y + m[9] * z + m[13]) / w) * 0.5) * rect.clientHeight,
    ];
  }

  #closest(e, items, reach, point) {
    if (!this.matrix) return null;
    const box = this.canvas.getBoundingClientRect();
    let best = null;
    for (const item of items) {
      const q = this.#project(point(item));
      const d = q ? Math.hypot(q[0] - e.clientX + box.left, q[1] - e.clientY + box.top) : Infinity;
      if (d < reach) [best, reach] = [item, d];
    }
    return best;
  }

  #hit(e) {
    return this.#closest(e, this.stars.filter((s) => s.birth <= this.now), 18, (s) => s.p);
  }

  #near(e) {
    return this.#closest(e, this.clusters, 70, (c) => [c.x, 0, c.z]);
  }

  #wake() {
    if (!this.ok || this.frame || !this.visible || document.hidden) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame((time) => this.#draw(time));
  }

  #draw(time) {
    this.frame = 0;
    const gl = this.gl;
    const dt = Math.min(0.05, Math.max(0, (time - this.last) / 1000));
    this.last = time;
    if (!this.calm && this.focus < 0 && time - (this.held ?? -1e9) > 2500) this.aim.yaw += dt * 0.035;
    let moving = false;
    for (const key of Object.keys(this.view)) {
      const gap = this.aim[key] - this.view[key];
      this.view[key] += this.calm ? gap : gap * (1 - Math.exp(-dt * 4));
      moving ||= Math.abs(gap) > 0.001;
    }
    const ratio = Math.min(2, devicePixelRatio || 1);
    const w = Math.round(this.canvas.clientWidth * ratio);
    const h = Math.round(this.canvas.clientHeight * ratio);
    if (this.canvas.width !== w || this.canvas.height !== h) Object.assign(this.canvas, { width: w, height: h });
    gl.viewport(0, 0, w, h);
    this.matrix = this.#camera(w / h);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    const use = (it) => {
      gl.useProgram(it.program);
      gl.bindVertexArray(it.vao);
      if (it.uniforms.m) gl.uniformMatrix4fv(it.uniforms.m, false, this.matrix);
      return it.uniforms;
    };
    let u = use(this.sky);
    gl.uniform2f(u.size, w, h);
    gl.uniform1f(u.yaw, Math.sin(this.view.yaw));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    u = use(this.dust);
    gl.uniform1f(u.px, h);
    gl.uniform1f(u.dim, this.focus < 0 ? 1 : 0.5);
    gl.drawArrays(gl.POINTS, 0, this.dust.count);
    if (this.line.count) {
      u = use(this.line);
      gl.uniform1f(u.now, this.now);
      gl.uniform1f(u.focus, this.focus);
      gl.drawArrays(gl.LINES, 0, this.line.count);
    }
    if (this.star.count) {
      u = use(this.star);
      gl.uniform1f(u.px, h);
      gl.uniform1f(u.base, this.base);
      gl.uniform1f(u.time, this.calm ? 0 : time / 1000);
      gl.uniform1f(u.now, this.now);
      gl.uniform1f(u.flash, this.flash);
      gl.uniform1f(u.focus, this.focus);
      gl.drawArrays(gl.POINTS, 0, this.star.count);
    }
    this.#placeLabels();
    if (!this.calm || moving) this.#wake();
  }

  #camera(aspect) {
    const { yaw, pitch, dist, x, z } = this.view;
    const far = aspect < 1 ? dist * (this.focus < 0 ? 1.75 : 1.3) : dist;
    const f = 1 / Math.tan(0.42);
    const projection = [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, -1.002, -1, 0, 0, -0.2, 0];
    // On wide screens the galaxy sits right of the headline.
    projection[9] = aspect > 1.2 ? -0.13 : 0.12;
    if (aspect > 1.2) projection[8] = this.focus < 0 ? -0.26 : -0.12;
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const rotate = [cy, sy * sp, -sy * cp, 0, 0, cp, sp, 0, sy, -cy * sp, cy * cp, 0, 0, 0, -far, 1];
    const move = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -x, 0, -z, 1];
    return multiply(projection, multiply(rotate, move));
  }

  #placeLabels() {
    const taken = [];
    this.clusters.forEach((c, i) => {
      const q = this.#project([c.x, 0, c.z]);
      const inside = q && q[0] > 0 && q[0] < this.canvas.clientWidth - 40 && q[1] > 60 && q[1] < this.canvas.clientHeight - 70;
      const seen = c.mine.filter((s) => (Date.parse(s.at) - this.start) / DAY <= this.now).length;
      if (c.countEl.textContent !== `★ ${number(seen)}`) c.countEl.textContent = `★ ${number(seen)}`;
      c.el.style.opacity = !inside ? 0 : this.focus < 0 || this.focus === i ? 1 : 0.25;
      if (!inside) return;
      const edge = this.#project([c.x, 0, c.z + c.size]) ?? q;
      const drop = Math.max(16, Math.hypot(edge[0] - q[0], edge[1] - q[1]) * 0.75 + 12);
      const width = (c.width ??= c.el.offsetWidth || 110);
      let [x, y] = [Math.max(4, Math.min(q[0] - width / 2, this.canvas.clientWidth - width - 4)), q[1] + drop];
      while (taken.some((b) => Math.abs(b[1] - y) < 19 && x < b[0] + b[2] && b[0] < x + width)) y += 19;
      taken.push([x, y, width]);
      c.el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
  }

  describe(star) {
    return [star.login ? `${t("starred")} ${star.login}` : t("aStar"), `${star.repo} · ${day(star.at, { day: "numeric", month: "long", year: "numeric" })}`];
  }
}
