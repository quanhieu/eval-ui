// @ts-nocheck
/* Post-processing engine ported from the reference site build. */
import * as bloomCanvas from "./bloom-canvas";

/* Original: https://www.ff.bio */
const __x: Record<string, any> = {};
const __e = { i: () => bloomCanvas, s: (a: any[]) => { for (let i = 0; i < a.length; i += 3) __x[a[i]] = a[i + 2]; } };
(function (e: any) {


  let t = /[_\p{XID_Start}]\p{XIDC}*/uy;
  class a extends Error {
    code;
    severity;
    fix;
    where;
    cause;
    detail;
    constructor(e) {
      super(e.message, {
        cause: e.cause
      });
      this.name = "VGPUError";
      this.code = e.code;
      this.severity = e.severity ?? "error";
      this.fix = e.fix;
      this.where = e.where;
      this.cause = e.cause;
      this.detail = e.detail;
    }
  }
  class r extends a {
    constructor(e) {
      super({
        ...e,
        severity: "error"
      });
      this.name = "ValidationError";
    }
  }
  let i = {
    map_read: 1,
    map_write: 2,
    copy_src: 4,
    copy_dst: 8,
    index: 16,
    vertex: 32,
    uniform: 64,
    storage: 128,
    indirect: 256,
    query_resolve: 512
  };
  function n(e) {
    let t = globalThis.GPUBufferUsage;
    return e.reduce((e, a) => {
      var r;
      var n;
      let s;
      return e | (r = a, n = t, s = r.toUpperCase(), n?.[s] ?? i[r]);
    }, 0);
  }
  function s() {
    return globalThis.GPUMapMode?.READ ?? 1;
  }
  let o = {
    copy_src: 1,
    copy_dst: 2,
    texture_binding: 4,
    storage_binding: 8,
    render_attachment: 16
  };
  function l(e) {
    let t = globalThis.GPUTextureUsage;
    return e.reduce((e, a) => {
      var r;
      var i;
      let n;
      return e | (r = a, i = t, n = r.toUpperCase(), i?.[n] ?? o[r]);
    }, 0);
  }
  function d(e) {
    return "__vgpuMockBytes" in e;
  }
  function u(e) {
    return "__vgpuMockBytes" in e;
  }
  let m = 1;
  function c(e) {
    return Object.freeze({
      kind: e,
      id: m++
    });
  }
  class f {
    callbacks = new Set();
    destroyed = false;
    onDestroy(e, t) {
      if (this.destroyed) {
        t(e);
        return () => undefined;
      } else {
        this.callbacks.add(t);
        return () => {
          this.callbacks.delete(t);
        };
      }
    }
    emit(e) {
      if (this.destroyed) {
        return false;
      }
      this.destroyed = true;
      let t = [...this.callbacks];
      this.callbacks.clear();
      let a = [];
      for (let r of t) {
        try {
          r(e);
        } catch (e) {
          a.push(e);
        }
      }
      if (a.length) {
        throw a[0];
      }
      return true;
    }
  }
  class p {
    device;
    gpu;
    options;
    ownership;
    destroySignal = new f();
    identity = c("buffer");
    destroyed = false;
    constructor(e, t, a, r = "owned") {
      this.device = e;
      this.gpu = t;
      this.options = a;
      this.ownership = r;
      Object.defineProperty(this, "assertUsable", {
        value: (e, t) => this.#e(e, t)
      });
    }
    get resourceIdentity() {
      return this.identity;
    }
    onDestroy(e) {
      return this.destroySignal.onDestroy(this, e);
    }
    #e(e = "Buffer", t) {
      if (t && t.gpu !== this.device.gpu) {
        throw new r({
          code: "VGPU-BUFFER-DEVICE-MISMATCH",
          message: "Buffer belongs to a different GPU device.",
          where: e
        });
      }
      if (this.destroyed) {
        throw new r({
          code: "VGPU-BUFFER-DISPOSED",
          message: "Buffer is destroyed.",
          where: e,
          fix: "Wrap or create a live GPUBuffer before using it."
        });
      }
      this.device.assertUsable(e);
    }
    write(e, t = 0) {
      this.#e("Buffer.write");
      if (this.ownership === "external") {
        this.validateExternalOperation("write", t, e.byteLength, "copy_dst");
      }
      try {
        this.device.queue.writeBuffer(this.gpu, t, e);
      } catch (e) {
        if (this.ownership !== "external") {
          throw e;
        }
        throw g("Buffer.write", "The external GPUBuffer rejected the write operation.", e);
      }
    }
    async read(e, t = 0) {
      this.#e("Buffer.read");
      if (this.ownership === "external") {
        this.validateExternalOperation("read", t, e, "copy_src");
      }
      try {
        let a = await this.device.readback.read(this.gpu, e, t);
        this.#e("Buffer.read");
        return a;
      } catch (e) {
        if (e instanceof r || this.ownership !== "external") {
          throw e;
        }
        throw g("Buffer.read", "The external GPUBuffer rejected the read operation.", e);
      }
    }
    destroy() {
      if (!this.destroyed) {
        this.destroyed = true;
        this.destroySignal.emit(this);
        if (this.ownership === "owned" && !d(this.gpu)) {
          this.gpu.destroy();
        }
      }
    }
    dispose() {
      this.destroy();
    }
    validateExternalOperation(e, t, a, r) {
      if (!Number.isSafeInteger(t) || !(t >= 0) || t % 4 != 0 || !Number.isSafeInteger(a) || !(a >= 0) || a % 4 != 0 || !(t <= this.options.size) || !(a <= this.options.size - t)) {
        throw g(`Buffer.${e}`, "External buffer offsets and lengths must be non-negative, 4-byte aligned, and within the buffer size.");
      }
      if ((this.gpu.usage & n([r])) == 0) {
        throw g(`Buffer.${e}`, `External buffer is missing ${r.toUpperCase()} usage.`);
      }
    }
  }
  function g(e, t, a) {
    return new r({
      code: "VGPU-EXTERNAL-BUFFER-VALIDATION",
      message: t,
      where: e,
      cause: a,
      fix: "Use a buffer with the required usage flags and an aligned in-range operation."
    });
  }
  class h {
    gpu;
    guard;
    constructor(e, t = () => undefined) {
      this.gpu = e;
      this.guard = t;
    }
    writeBuffer(e, t, a) {
      this.guard("Queue.writeBuffer");
      this.gpu.writeBuffer(e, t, a);
    }
    async flush() {
      this.guard("Queue.flush");
      await this.gpu.onSubmittedWorkDone?.();
      this.guard("Queue.flush");
    }
  }
  class y {
    gpu;
    resolved;
    constructor(e, t) {
      this.gpu = e;
      this.resolved = t;
    }
    dispose() {}
    get kind() {
      return this.resolved.kind;
    }
    get source() {
      return this.resolved.source;
    }
    get code() {
      return this.resolved.wgsl;
    }
    get entryPoints() {
      return this.resolved.entryPoints;
    }
    get stats() {
      return this.resolved.stats;
    }
  }
  function b(e, t, a) {
    var i;
    let n;
    let s = e => {
      throw new r({
        code: "VGPU-CORE-TEXTURE-READ-INVALID",
        where: a,
        message: e,
        fix: "Select an allocated mip and an in-bounds region on a single-sample texture with usage \"copy_src\"."
      });
    };
    if (!t || !Number.isSafeInteger(t.mipLevel) || t.mipLevel < 0 || t.mipLevel >= e.mipLevelCount) {
      s("mipLevel must select an allocated mip using a nonnegative safe integer.");
    }
    if (e.sampleCount !== 1) {
      s("Texture readback requires sampleCount 1; resolve multisampled textures explicitly before reading.");
    }
    if (!(e.usage & l(["copy_src"]))) {
      s("Texture readback requires explicit \"copy_src\" usage.");
    }
    i = t.mipLevel;
    n = 2 ** i;
    let o = [Math.max(1, Math.floor(e.width / n)), Math.max(1, Math.floor(e.height / n)), e.dimension === "3d" ? Math.max(1, Math.floor(e.depthOrArrayLayers / n)) : e.depthOrArrayLayers];
    let d = t.region === "all" ? [0, 0, 0] : t.region?.origin;
    let u = t.region === "all" ? o : t.region?.size;
    if (!Array.isArray(d) || d.length !== 3 || !Array.isArray(u) || u.length !== 3) {
      s("region must be \"all\" or contain origin and size triples.");
    }
    for (let e = 0; e < 3; e++) {
      let a = d[e];
      let r = u[e];
      if (!Number.isSafeInteger(a) || a < 0 || !Number.isSafeInteger(r) || r <= 0 || a > o[e] || r > o[e] - a) {
        s(`Read region axis ${e} is outside mip ${t.mipLevel} extent [${o}].`);
      }
    }
    return {
      mipLevel: t.mipLevel,
      origin: [...d],
      size: [...u],
      extent: o
    };
  }
  function v(e, t, a) {
    let i = Math.min(t ?? 4294967295, 4294967295);
    if (!Number.isSafeInteger(e) || e <= 0 || e > i) {
      throw new r({
        code: "VGPU-CORE-TEXTURE-READ-INVALID",
        where: a,
        message: `Readback allocation of ${e} bytes exceeds the supported limit (${i}).`,
        fix: "Read a smaller region or a higher mip level."
      });
    }
  }
  let w = n(["copy_dst", "map_read"]);
  class x {
    device;
    constructor(e) {
      this.device = e;
    }
    async read(e, t, a) {
      if (d(e)) {
        return e.__vgpuMockBytes.slice(a, a + t).buffer;
      }
      let r = this.device.createBuffer({
        size: t,
        usage: w
      });
      try {
        let i = this.device.createCommandEncoder();
        i.copyBufferToBuffer(e, a, r, 0, t);
        this.device.queue.submit([i.finish()]);
        await r.mapAsync(s());
        let n = r.getMappedRange().slice(0);
        k(r);
        return n;
      } finally {
        S(r);
      }
    }
    async readTexture(e, t) {
      let a;
      let r = P(e.format, "Readback.readTexture");
      let i = b(e, t, "Readback.readTexture");
      let [n, o, l] = i.size;
      let d = r.bytesPerPixel;
      let m = Math.ceil(n * d / 256) * 256;
      let c = m * o * l;
      v(c, this.device.limits?.maxBufferSize, "Readback.readTexture");
      if (u(e)) {
        let t = e.__vgpuMockMips?.[i.mipLevel] ?? (i.mipLevel === 0 ? e.__vgpuMockBytes : undefined);
        if (!t) {
          throw Error("Mock texture has no storage for the selected mip.");
        }
        return function (e, t, a) {
          let {
            size: [r, i, n],
            origin: [s, o, l],
            extent: d
          } = t;
          let u = r * a.bytesPerPixel;
          let m = new Uint8Array(u * i * n);
          for (let t = 0; t < n; t++) {
            for (let r = 0; r < i; r++) {
              let n = (((l + t) * d[1] + o + r) * d[0] + s) * a.bytesPerPixel;
              m.set(e.subarray(n, n + u), (t * i + r) * u);
            }
          }
          if (a.swizzle === "bgra-to-rgba") {
            M(m);
          }
          return m;
        }(t, i, r);
      }
      let f = this.device.createBuffer({
        size: c,
        usage: w
      });
      try {
        let t = this.device.createCommandEncoder();
        t.copyTextureToBuffer({
          texture: e,
          mipLevel: i.mipLevel,
          origin: i.origin
        }, {
          buffer: f,
          bytesPerRow: m,
          rowsPerImage: o
        }, {
          width: n,
          height: o,
          depthOrArrayLayers: l
        });
        this.device.queue.submit([t.finish()]);
        await f.mapAsync(s());
        let r = new Uint8Array(f.getMappedRange());
        a = new Uint8Array(n * o * l * d);
        for (let e = 0; e < o * l; e++) {
          let t = e * m;
          let i = e * n * d;
          a.set(r.subarray(t, t + n * d), i);
        }
        k(f);
      } finally {
        S(f);
      }
      if (r.swizzle === "bgra-to-rgba") {
        M(a);
      }
      return a;
    }
    destroy() {}
  }
  function k(e) {
    try {
      e.unmap();
    } catch {}
  }
  function S(e) {
    try {
      e.destroy();
    } catch {}
  }
  let T = {
    r8unorm: {
      bytesPerPixel: 1,
      components: 1,
      componentType: "unorm8"
    },
    rg8unorm: {
      bytesPerPixel: 2,
      components: 2,
      componentType: "unorm8"
    },
    rgba8unorm: {
      bytesPerPixel: 4,
      components: 4,
      componentType: "unorm8"
    },
    "rgba8unorm-srgb": {
      bytesPerPixel: 4,
      components: 4,
      componentType: "unorm8"
    },
    bgra8unorm: {
      bytesPerPixel: 4,
      components: 4,
      componentType: "unorm8",
      swizzle: "bgra-to-rgba"
    },
    "bgra8unorm-srgb": {
      bytesPerPixel: 4,
      components: 4,
      componentType: "unorm8",
      swizzle: "bgra-to-rgba"
    },
    r16float: {
      bytesPerPixel: 2,
      components: 1,
      componentType: "float16"
    },
    rg16float: {
      bytesPerPixel: 4,
      components: 2,
      componentType: "float16"
    },
    rgba16float: {
      bytesPerPixel: 8,
      components: 4,
      componentType: "float16"
    },
    r32float: {
      bytesPerPixel: 4,
      components: 1,
      componentType: "float32"
    },
    rg32float: {
      bytesPerPixel: 8,
      components: 2,
      componentType: "float32"
    },
    rgba32float: {
      bytesPerPixel: 16,
      components: 4,
      componentType: "float32"
    }
  };
  function P(e, t) {
    let a = T[e];
    if (a) {
      return a;
    }
    throw new r({
      code: "VGPU-CORE-UNSUPPORTED-FORMAT",
      message: `Texture.read does not support format ${e}. Supported formats: ${Object.keys(T).join(", ")}.`,
      where: t
    });
  }
  function M(e) {
    for (let t = 0; t < e.length; t += 4) {
      let a = e[t];
      e[t] = e[t + 2];
      e[t + 2] = a;
    }
  }
  let z = new Set(["copy_src", "copy_dst", "texture_binding", "storage_binding", "render_attachment"]);
  let _ = new Set(["rgba8unorm", "rgba8snorm", "rgba8uint", "rgba8sint", "rgba16float", "rgba16uint", "rgba16sint", "rgba32float", "rgba32uint", "rgba32sint", "r32float", "r32uint", "r32sint", "rg32float", "rg32uint", "rg32sint"]);
  let E = new Set(["r8unorm", "r8snorm", "r8uint", "r8sint", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r16uint", "r16sint", "r16float", "rg16uint", "rg16sint", "rg16float", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "r16unorm", "r16snorm", "rg16unorm", "rg16snorm", "rgba16unorm", "rgba16snorm"]);
  function C(e) {
    return Object.freeze({
      ...e,
      size: Object.freeze([...e.size]),
      usage: Object.freeze([...e.usage]),
      ...(e.viewFormats === undefined ? {} : {
        viewFormats: Object.freeze([...e.viewFormats])
      })
    });
  }
  function L(e) {
    return [e.size[0], e.kind === "1d" ? 1 : e.size[1], e.kind === "2d-array" ? e.layers : e.kind === "3d" ? e.size[2] : 1];
  }
  function R(e) {
    return typeof e == "number" && Number.isSafeInteger(e) && e > 0;
  }
  let N = Symbol.for("vgpu/Texture");
  class U {
    device;
    ownership;
    [N] = true;
    destroySignal = new f();
    identity = c("texture");
    currentGpu;
    currentOptions;
    defaultView = null;
    destroyed = false;
    constructor(e, t, a, r = "owned") {
      this.device = e;
      this.ownership = r;
      this.currentGpu = t;
      this.currentOptions = C(a);
    }
    get gpu() {
      return this.currentGpu;
    }
    get options() {
      return this.currentOptions;
    }
    get size() {
      return this.options.size;
    }
    get format() {
      return this.options.format;
    }
    get usage() {
      return this.options.usage;
    }
    get mipLevelCount() {
      return this.options.mipLevelCount ?? 1;
    }
    get sampleCount() {
      return this.options.sampleCount ?? 1;
    }
    get kind() {
      return this.options.kind;
    }
    get layers() {
      if (this.options.kind === "2d-array") {
        return this.options.layers;
      } else {
        return 1;
      }
    }
    get dimension() {
      if (this.options.kind === "2d-array") {
        return "2d";
      } else {
        return this.options.kind;
      }
    }
    get viewFormats() {
      return this.options.viewFormats ?? [];
    }
    get label() {
      return this.options.label;
    }
    get resourceIdentity() {
      return this.identity;
    }
    onDestroy(e) {
      return this.destroySignal.onDestroy(this, e);
    }
    get view() {
      this.assertAlive();
      this.defaultView ??= this.createView();
      return this.defaultView;
    }
    createView(e) {
      this.assertAlive("Texture.createView");
      return this.gpu.createView(this.kind === "2d-array" ? {
        ...e,
        dimension: e?.dimension ?? "2d-array"
      } : e);
    }
    async read(e) {
      this.assertAlive("Texture.read");
      let t = await this.device.readback.readTexture(this.gpu, e);
      this.assertAlive("Texture.read");
      return t;
    }
    async readFloats(e) {
      this.assertAlive("Texture.readFloats");
      let t = P(this.options.format, "Texture.readFloats");
      let {
        size: a
      } = b(this.gpu, e, "Texture.readFloats");
      v(a[0] * a[1] * a[2] * t.components * 4, this.device.gpu.limits?.maxBufferSize, "Texture.readFloats");
      return function (e, t, a = "Texture.readFloats") {
        let r = P(t, a);
        let i = r.bytesPerPixel / r.components;
        let n = Math.floor(e.byteLength / i);
        let s = new Float32Array(n);
        let o = new DataView(e.buffer, e.byteOffset, e.byteLength);
        for (let e = 0; e < n; e++) {
          if (r.componentType === "unorm8") {
            s[e] = o.getUint8(e) / 255;
          } else if (r.componentType === "float16") {
            s[e] = function (e) {
              let t = e & 32768 ? -1 : 1;
              let a = e >> 10 & 31;
              let r = e & 1023;
              if (a === 0) {
                return t * r * 5.960464477539063e-8;
              } else if (a === 31) {
                if (r === 0) {
                  return t * Infinity;
                } else {
                  return NaN;
                }
              } else {
                return t * (r + 1024) * 2 ** (a - 25);
              }
            }(o.getUint16(e * 2, true));
          } else {
            s[e] = o.getFloat32(e * 4, true);
          }
        }
        return s;
      }(await this.read(e), this.options.format);
    }
    destroy() {
      if (!this.destroyed) {
        this.destroyed = true;
        this.defaultView = null;
        try {
          this.destroySignal.emit(this);
        } finally {
          if (this.ownership !== "external" && !u(this.gpu)) {
            this.gpu.destroy();
          }
        }
      }
    }
    dispose() {
      this.destroy();
    }
    assertAlive(e = "Texture") {
      if (this.destroyed) {
        throw new r({
          code: "VGPU-CORE-TEXTURE-DESTROYED",
          message: "Texture is destroyed",
          where: e
        });
      }
      this.device.assertUsable?.(e);
    }
  }
  class A {
    gpu;
    adapterInfo;
    queue;
    readback;
    isCompatibilityMode;
    scopes = [];
    ownership;
    state = "alive";
    lossInfo;
    observeLoss = true;
    lossObservers = new Set();
    constructor(e, t = null, a = "owned", r = {}) {
      this.gpu = e;
      this.adapterInfo = t;
      Object.defineProperty(this, "assertUsable", {
        value: e => this.#e(e)
      });
      Object.defineProperty(this, "onObservedLoss", {
        value: e => this.state === "lost" && this.lossInfo ? (e(this.lossInfo), () => undefined) : this.observeLoss && this.state === "alive" ? (this.lossObservers.add(e), () => {
          this.lossObservers.delete(e);
        }) : () => undefined
      });
      this.ownership = typeof a == "string" ? a : "owned";
      this.isCompatibilityMode = (typeof a == "string" ? r : a).isCompatibilityMode ?? false;
      this.queue = new h(e.queue, e => this.#e(e));
      this.readback = new x(e);
      const i = e.lost;
      if (i && typeof i.then == "function") {
        Promise.resolve(i).then(e => {
          if (!this.observeLoss || this.state !== "alive") {
            return;
          }
          this.lossInfo = e;
          this.state = "lost";
          let t = [...this.lossObservers];
          this.lossObservers.clear();
          for (let a of t) {
            try {
              a(e);
            } catch {}
          }
        }, () => undefined);
      }
    }
    get limits() {
      this.#e("Device.limits");
      return this.gpu.limits;
    }
    get features() {
      this.#e("Device.features");
      return this.gpu.features;
    }
    createShader(e) {
      this.#e("Device.createShader");
      let a = typeof e == "string" ? function (e) {
        let a;
        if ((a = e.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").trimStart()).startsWith("import ") || a.startsWith("import{")) {
          let e;
          (e = Error("Runtime WGSL strings cannot contain import statements. Use a build-time loader or @vgpu/wgsl/runtime.")).name = "VGPUWGSLRuntimeImportError";
          e.code = "VGPU-WGSL-RUNTIME-IMPORT";
          e.severity = "error";
          e.source = "wgsl";
          throw e;
        }
        let r = {
          version: 1,
          mappings: []
        };
        let i = {
          version: 1,
          modules: [{
            path: "<runtime>",
            text: e
          }],
          diagnostics: [],
          sourceMap: r,
          cacheKey: function (e) {
            let t = 2166136261;
            for (let a = 0; a < e.length; a++) {
              t = Math.imul(t ^ e.charCodeAt(a), 16777619);
            }
            return {
              default: `vgpu-wgsl-1:${(t >>> 0).toString(16).padStart(8, "0")}`
            };
          }(e)
        };
        return {
          kind: "wgsl",
          wgsl: e,
          source: {
            text: e,
            path: "<runtime>",
            imports: []
          },
          ast: i,
          sourceMap: r,
          diagnostics: [],
          cacheKey: i.cacheKey,
          entryPoints: function (e) {
            var a;
            let r;
            let i = [];
            a = e;
            r = 0;
            let n = () => {
              while (r < a.length) {
                let e = r;
                if (/\p{Pat_WS}/u.test(a[e])) {
                  r++;
                  continue;
                }
                if (a.startsWith("//", e)) {
                  while (r < a.length && !/[\n-\r\u0085\u2028\u2029]/.test(a[r])) {
                    r++;
                  }
                  continue;
                }
                if (a.startsWith("/*", e)) {
                  r += 2;
                  let e = 1;
                  while (r < a.length && e > 0) {
                    if (a.startsWith("/*", r)) {
                      e++;
                      r += 2;
                    } else if (a.startsWith("*/", r)) {
                      e--;
                      r += 2;
                    } else {
                      r++;
                    }
                  }
                  continue;
                }
                t.lastIndex = e;
                let i = t.exec(a);
                if (i) {
                  r = t.lastIndex;
                  return i[0];
                }
                r++;
                return a[e];
              }
            };
            for (let e = n(); e !== undefined; e = n()) {
              let a = false;
              while (e === "@") {
                if (/^(vertex|fragment|compute)$/.test(n())) {
                  a = true;
                }
                if ((e = n()) === "(") {
                  if (!function (e) {
                    let t = 1;
                    for (let a = e(); a !== undefined; a = e()) {
                      if (a === "(") {
                        t++;
                      } else if (a === ")" && --t == 0) {
                        return true;
                      }
                    }
                    return false;
                  }(n)) {
                    return i;
                  }
                  e = n();
                }
              }
              if (e === "fn") {
                let r = n();
                e = n();
                if (a && e === "(" && r && t.test(r)) {
                  i.push(r);
                }
              }
              (function (e, t) {
                let a = 0;
                for (let r = t; r !== undefined; r = e()) {
                  if (r === "{") {
                    a++;
                  } else if (r === "}" && a > 0 && --a == 0) {
                    return;
                  } else if (r === ";" && a === 0) {
                    return;
                  }
                }
              })(n, e);
            }
            return i;
          }(e),
          stats: {
            lines: e.split(/\r?\n/).length,
            bytes: new TextEncoder().encode(e).byteLength,
            bindGroups: 0
          }
        };
      }(e) : e;
      return new y(this.gpu.createShaderModule({
        code: a.wgsl
      }), a);
    }
    createTexture(e) {
      var t;
      let a;
      let i;
      let n;
      let s;
      let o;
      let d;
      let u;
      let m;
      let c;
      this.#e("Device.createTexture");
      t = this.gpu;
      a = (e, t, a) => {
        throw new r({
          code: e,
          message: t,
          fix: a,
          where: "Device.createTexture"
        });
      };
      if (!e || !["1d", "2d", "3d", "2d-array"].includes(e.kind)) {
        a("VGPU-TEXTURE-KIND-REQUIRED", "Texture kind must be explicit.", "Pass kind: \"1d\", \"2d\", \"3d\", or \"2d-array\".");
      }
      if ("dimension" in e) {
        a("VGPU-TEXTURE-KIND-REQUIRED", "Texture dimension has been replaced by kind.", "Use kind and, for \"2d-array\", a separate layers count.");
      }
      i = e.kind === "1d" ? 1 : e.kind === "3d" ? 3 : 2;
      if (!Array.isArray(e.size) || e.size.length !== i || !Array.from(e.size).every(R)) {
        a("VGPU-TEXTURE-SIZE-REQUIRED", `Texture ${e.kind} needs ${i} positive integer spatial dimensions.`, "Pass size with exactly the spatial dimensions of kind; put array layers in layers.");
      }
      if (!(e.kind === "2d-array" ? R(e.layers) : e.layers === undefined)) {
        a("VGPU-TEXTURE-LAYERS-INVALID", "Only 2d-array textures take a positive integer layers count.", "Use kind: \"2d-array\", size: [width, height], layers: count.");
      }
      if (!Array.isArray(e.usage) || e.usage.length === 0 || !Array.from(e.usage).every(e => z.has(e))) {
        a("VGPU-TEXTURE-USAGE-REQUIRED", "Texture usage must be a nonempty list of known capabilities.", "Pass explicit usage, such as [\"texture_binding\", \"copy_dst\"]. No capabilities are added automatically.");
      }
      if (typeof e.format != "string" || !e.format) {
        a("VGPU-TEXTURE-FORMAT-REQUIRED", "Texture format is required.", "Pass an explicit GPUTextureFormat, such as \"rgba16float\".");
      }
      n = e.mipLevelCount ?? 1;
      s = e.kind === "1d" ? 1 : Math.floor(Math.log2(Math.max(...e.size))) + 1;
      if (!R(n) || n > s) {
        a("VGPU-TEXTURE-MIPS-INVALID", `mipLevelCount must be between 1 and ${s}.`, "Omit mipLevelCount for the base level, or request a valid allocation count. Contents are not generated automatically.");
      }
      if ((o = e.sampleCount ?? 1) !== 1 && o !== 4) {
        a("VGPU-TEXTURE-SAMPLES-INVALID", "sampleCount must be 1 or 4.", "Omit sampleCount for single-sample storage.");
      }
      if (o === 4 && (e.kind !== "2d" || n !== 1 || !e.usage.includes("render_attachment") || e.usage.includes("storage_binding"))) {
        a("VGPU-TEXTURE-SAMPLES-INVALID", "MSAA requires a 2d render attachment with one mip and no storage_binding.", "Use a single-sample texture for storage, arrays or volumes; resolve MSAA into a separate texture.");
      }
      if (e.kind === "1d" && (e.usage.includes("render_attachment") || /^(depth|stencil|bc|etc2|eac|astc)/.test(e.format))) {
        a("VGPU-TEXTURE-KIND-INVALID", "1d textures cannot be render attachments or use depth/stencil/compressed formats.", "Use a 2d texture or a plain color format with non-attachment usage.");
      }
      d = L(e);
      u = e.kind === "1d" ? "maxTextureDimension1D" : e.kind === "3d" ? "maxTextureDimension3D" : "maxTextureDimension2D";
      if ((m = t.limits?.[u]) !== undefined && e.size.some(e => e > m) || e.kind === "2d-array" && t.limits?.maxTextureArrayLayers !== undefined && d[2] > t.limits.maxTextureArrayLayers) {
        a("VGPU-TEXTURE-LIMIT", "Texture dimensions or layers exceed enabled device limits.", "Reduce the allocation or request sufficient limits when initializing the device.");
      }
      c = e => t.features?.has(e) ?? false;
      if (!!e.usage.includes("storage_binding") && !_.has(e.format) && (e.format !== "bgra8unorm" || !c("bgra8unorm-storage")) && (!E.has(e.format) || !c("texture-formats-tier1"))) {
        a("VGPU-TEXTURE-STORAGE-FORMAT", `Format ${e.format} does not support storage_binding with the enabled features.`, "Choose a supported storage format, enable the required format feature, or explicitly omit storage_binding from usage.");
      }
      if (e.viewFormats !== undefined && (!Array.isArray(e.viewFormats) || !Array.from(e.viewFormats).every(t => typeof t == "string" && t.replace(/-srgb$/, "") === e.format.replace(/-srgb$/, "")))) {
        a("VGPU-TEXTURE-VIEW-FORMAT", "viewFormats must list formats compatible with the texture format.", "Only the same format or its compatible linear/sRGB counterpart is allowed; native device restrictions also apply.");
      }
      let f = C(e);
      return new U(this, this.gpu.createTexture(function (e) {
        let [t, a, r] = L(e);
        let i = {
          label: e.label,
          size: {
            width: t,
            height: a,
            depthOrArrayLayers: r
          },
          dimension: e.kind === "2d-array" ? "2d" : e.kind,
          format: e.format,
          usage: l(e.usage)
        };
        if (e.mipLevelCount !== undefined) {
          i.mipLevelCount = e.mipLevelCount;
        }
        if (e.sampleCount !== undefined) {
          i.sampleCount = e.sampleCount;
        }
        if (e.viewFormats !== undefined) {
          i.viewFormats = [...e.viewFormats];
        }
        if (e.kind === "2d-array") {
          i.textureBindingViewDimension = "2d-array";
        }
        return i;
      }(f)), f);
    }
    createBuffer(e) {
      var t;
      var a;
      this.#e("Device.createBuffer");
      let r = !Number.isFinite((t = e).size) || t.size <= 0 ? D("Buffer size must be greater than zero.") : t.usage.length === 0 ? D("Buffer usage must not be empty.") : null;
      if (r) {
        this.captureError(r);
      }
      let i = r ? {
        size: Math.max(4, e.size || 4),
        usage: n(["copy_src", "copy_dst"])
      } : {
        label: (a = e).label,
        size: a.size,
        usage: n(a.usage)
      };
      return new p(this, this.gpu.createBuffer(i), e);
    }
    wrapBuffer(e) {
      var t;
      var a;
      this.#e("Device.wrapBuffer");
      if (typeof (t = e) != "object" && typeof t != "function" || t === null || !Number.isSafeInteger(t.size) || !((t.size ?? -1) >= 0) || !Number.isSafeInteger(t.usage) || !((t.usage ?? -1) >= 0) || typeof t.destroy != "function") {
        throw new r({
          code: "VGPU-EXTERNAL-BUFFER-INVALID",
          message: "Device.wrapBuffer requires a GPUBuffer with finite size and usage properties.",
          where: "Device.wrapBuffer",
          fix: "Pass a live GPUBuffer created for this GPUDevice."
        });
      }
      let i = {
        size: e.size,
        usage: (a = e.usage, O.filter(e => (a & n([e])) != 0)),
        ...(e.label ? {
          label: e.label
        } : {})
      };
      return new p(this, e, i, "external");
    }
    pushErrorScope(e) {
      this.#e("Device.pushErrorScope");
      this.scopes.push([]);
      this.gpu.pushErrorScope?.(e);
    }
    async popErrorScope() {
      var e;
      this.#e("Device.popErrorScope");
      let t = this.scopes.pop();
      let a = await this.gpu.popErrorScope?.();
      this.#e("Device.popErrorScope");
      return t?.[0] ?? ((e = a) ? new r({
        code: "VGPU-CORE-VALIDATION",
        message: e.message,
        where: "GPUDevice.popErrorScope",
        cause: e
      }) : null) ?? null;
    }
    #e(e) {
      if (this.state === "alive") {
        return;
      }
      if (this.state === "disposed") {
        throw new r({
          code: "VGPU-DEVICE-DISPOSED",
          message: "The GPU device wrapper has been disposed.",
          where: e,
          fix: "Create a new Gpu instance before performing more work."
        });
      }
      let t = this.lossInfo?.reason;
      let a = this.lossInfo?.message;
      throw new r({
        code: "VGPU-DEVICE-LOST",
        message: `The GPU device was lost${t ? ` (${t})` : ""}${a ? `: ${a}` : "."}`,
        where: e,
        cause: this.lossInfo,
        fix: "Create a new Gpu with init(), then recreate its resources and restart the loop."
      });
    }
    destroy() {
      if (this.state === "disposed") {
        return;
      }
      let e = this.state === "lost";
      this.state = "disposed";
      this.observeLoss = false;
      this.lossObservers.clear();
      this.scopes.length = 0;
      this.readback.destroy();
      if (this.ownership === "owned" && !e) {
        this.gpu.destroy();
      }
    }
    dispose() {
      this.destroy();
    }
    captureError(e) {
      let t = this.scopes.at(-1);
      if (t) {
        t.push(e);
      } else {
        throw e;
      }
    }
  }
  function D(e) {
    return new r({
      code: "VGPU-CORE-INVALID-USAGE",
      message: e,
      where: "Device.createBuffer"
    });
  }
  let O = ["map_read", "map_write", "copy_src", "copy_dst", "index", "vertex", "uniform", "storage", "indirect", "query_resolve"];
  class B extends a {}
  function F(e, t, a) {
    return new B({
      code: "VGPU-RING1-UNSUPPORTED",
      message: t,
      fix: a,
      where: e
    });
  }
  function V(e, t) {
    e.assertUsable(t);
  }
  let I = ["scheduler", "resource", "service"];
  let G = new WeakMap();
  class $ {
    device;
    #t = new Map();
    #a = new Map(I.map(e => [e, new Set()]));
    #r = new Set();
    #i = new Set();
    #n = new Set();
    #s = new Set();
    #o;
    #l;
    lost;
    #d = false;
    #u;
    constructor(e) {
      let t;
      this.device = e;
      this.lost = new Promise(e => {
        t = e;
      });
      this.#l = t;
      this.#o = function (e, t) {
        return e.onObservedLoss(t);
      }(e, e => {
        if (this.#d || this.#u) {
          return;
        }
        this.#u = e;
        let t = [...this.#s];
        this.#s.clear();
        for (let e of t) {
          try {
            e();
          } catch {}
        }
        this.#l(e);
      });
    }
    get disposed() {
      return this.#d;
    }
    service(e, t) {
      let a = this.#t.get(e);
      if (a !== undefined) {
        return a;
      }
      let r = t(this);
      this.#t.set(e, r);
      return r;
    }
    peekService(e) {
      return this.#t.get(e);
    }
    own(e, t) {
      let a = this.#a.get(e);
      a.add(t);
      return () => {
        a.delete(t);
      };
    }
    stopOnLoss(e) {
      if (this.#u || this.#d) {
        e();
        return () => undefined;
      } else {
        this.#s.add(e);
        return () => {
          this.#s.delete(e);
        };
      }
    }
    addErrorListener(e) {
      this.#r.add(e);
      return () => {
        this.#r.delete(e);
      };
    }
    reportError(e) {
      if (this.#d) {
        return Promise.resolve();
      }
      let t = Promise.resolve().then(() => {
        let t = [...this.#r];
        if (!t.length) {
          console.error(e);
          return;
        }
        for (let a of t) {
          try {
            a(e);
          } catch (e) {
            console.error(e);
          }
        }
      });
      return this.trackDelivery(t);
    }
    trackDelivery(e) {
      let t = Promise.resolve(e).then(() => undefined, e => {
        console.error(e);
      });
      this.#i.add(t);
      t.finally(() => this.#i.delete(t));
      return t;
    }
    registerSettledSource(e) {
      this.#n.add(e);
      return () => {
        this.#n.delete(e);
      };
    }
    async settled() {
      let e = !this.#d && function (e) {
        try {
          V(e, "Device");
          return true;
        } catch {
          return false;
        }
      }(this.device) ? function (e) {
        try {
          return e.gpu.queue.onSubmittedWorkDone?.() ?? Promise.resolve();
        } catch (e) {
          return Promise.reject(e);
        }
      }(this.device) : undefined;
      let t = [...this.#n];
      let a = [...this.#i, ...t.flatMap(e => {
        try {
          return e();
        } catch (e) {
          return [Promise.reject(e)];
        }
      })];
      if (e) {
        a.push(e);
      }
      await Promise.allSettled(a);
    }
    dispose() {
      if (!this.#d) {
        this.#d = true;
        this.#o();
        for (let e of I) {
          let t = this.#a.get(e);
          for (let e of [...t]) {
            e();
          }
          t.clear();
        }
        this.#t.clear();
        this.#n.clear();
        this.#s.clear();
        this.#r.clear();
        this.device.dispose();
      }
    }
  }
  async function q(e, t = {}, a) {
    var r;
    let i;
    let n;
    i = new $(r = await j(e, t, a));
    n = {
      device: r,
      gpu: r.gpu,
      lost: i.lost,
      get disposed() {
        return i.disposed;
      },
      onError: e => i.addErrorListener(e),
      settled: () => i.settled(),
      dispose: () => {
        i.dispose();
      }
    };
    G.set(n, i);
    return n;
  }
  async function j(e, t, a) {
    if (t.adapter || a) {
      return (t.adapter ?? a()).requestDevice(t);
    }
    if (e === "browser") {
      return W(t);
    }
    throw F("init", `init(${e}) requires adapterFactory.`);
  }
  async function W(e) {
    let t = globalThis.navigator;
    let r = await t.gpu?.requestAdapter({
      powerPreference: e.powerPreference
    });
    if (!r) {
      throw F("init", "navigator.gpu.requestAdapter() returned null.");
    }
    (function (e, t) {
      if (!e) {
        return;
      }
      let r = (t ?? []).filter(t => !e.has(t));
      if (r.length) {
        throw new a({
          code: "VGPU-FEATURE-UNSUPPORTED",
          message: `Adapter does not support requested feature(s): ${r.map(e => `"${e}"`).join(", ")}.`,
          fix: "Remove the unsupported name(s) from init({ requiredFeatures: [...] }) or run on an adapter that supports them; gate optional code paths on device.features after init.",
          where: "init"
        });
      }
    })(r.features, e.requiredFeatures);
    return new A(await r.requestDevice({
      requiredFeatures: e.requiredFeatures,
      requiredLimits: e.requiredLimits
    }), r.info ?? null);
  }
  let X = Object.freeze([0, 0, 0, 1]);
  function K(e, t) {
    let a = Array.isArray(e) ? e : [e?.r, e?.g, e?.b, e?.a];
    if (a.length !== 4 || !a.every(e => typeof e == "number" && Number.isFinite(e))) {
      throw new B({
        code: "VGPU-CLEAR-COLOR-INVALID",
        message: `Invalid ${t}: expected four finite numbers.`,
        fix: "Assign [r, g, b, a] or a GPUColor object ({ r, g, b, a }).",
        where: t
      });
    }
    return Y(e);
  }
  function Y(e) {
    if (Array.isArray(e)) {
      return [e[0], e[1], e[2], e[3]];
    } else {
      return {
        r: e.r,
        g: e.g,
        b: e.b,
        a: e.a
      };
    }
  }
  function H(e) {
    return !!e && e.includes("stencil");
  }
  function Q(e, t) {
    return e[0] === t[0] && e[1] === t[1];
  }
  let Z = {
    name: "frame-state"
  };
  function J() {
    let e = new Set();
    let t = ee();
    let a = false;
    let r = false;
    let i = {
      time: 0,
      deltaTime: 0,
      frameCount: 0,
      advanceBy(e) {
        i.deltaTime = e;
        i.time += e;
        r = true;
      },
      tick() {
        if (a) {
          throw new B({
            code: "VGPU-FRAME-REENTRANT",
            message: "Nested frame(gpu) is invalid. Fix: queue work for the next frame.",
            where: "frame"
          });
        }
        a = true;
        try {
          let a = ee();
          if (r) {
            r = false;
          } else {
            i.deltaTime = Math.max(0, (a - t) / 1000);
            i.time += i.deltaTime;
          }
          t = a;
          i.frameCount += 1;
          for (let n of [...e]) {
            n();
          }
        } finally {
          a = false;
        }
      },
      onAdvance: t => {
        e.add(t);
        return () => {
          e.delete(t);
        };
      }
    };
    return i;
  }
  function ee() {
    return globalThis.performance?.now?.() ?? Date.now();
  }
  Symbol("vgpu.bindingResource");
  let et = Symbol("vgpu.surfaceTarget");
  let ea = Symbol("vgpu.targetSignature");
  Symbol("vgpu.geometry.layoutResolver");
  Symbol("vgpu.geometry.liveness");
  let er = {
    name: "surfaces"
  };
  let ei = 0;
  class en {
    device;
    canvas;
    options;
    unregister;
    [et] = true;
    resourceIdentity = c("render-target");
    label;
    context;
    autoResize;
    layoutBacked;
    format;
    #m;
    #c;
    #f;
    #p = new f();
    #g = new Set();
    #h = new Set();
    #y;
    #b;
    #v;
    #w;
    #x = false;
    #k = false;
    constructor(e, t, a, r) {
      this.device = e;
      this.canvas = t;
      this.options = a;
      this.unregister = r;
      this.label = a.label;
      this.#b = a.clearColor === undefined ? X : K(a.clearColor, "surface.clearColor");
      const i = t.getContext("webgpu");
      if (!i) {
        throw new B({
          code: "VGPU-SURFACE-CONTEXT",
          message: "Canvas WebGPU context failed. Fix: check navigator.gpu and remove any existing 2d/webgl context.",
          where: "surface"
        });
      }
      this.context = i;
      this.layoutBacked = function (e) {
        return typeof e.clientWidth == "number";
      }(t);
      if (a.autoResize === true && !this.layoutBacked) {
        throw new B({
          code: "VGPU-SURFACE-AUTORESIZE-UNSUPPORTED",
          message: "autoResize needs clientWidth. Fix: call surface.resize([w,h]) for OffscreenCanvas; onResize still fires.",
          where: "surface"
        });
      }
      this.autoResize = a.autoResize ?? (!a.size && this.layoutBacked);
      this.#y = ec(a.dpr);
      this.format = a.format ?? globalThis.navigator?.gpu?.getPreferredCanvasFormat?.() ?? "bgra8unorm";
      this.#c = function (e) {
        if (e !== undefined && e !== false) {
          if (e === true) {
            return "depth24plus";
          }
          if (es.has(e)) {
            return e;
          }
          throw new B({
            code: "VGPU-SURFACE-DEPTH-INVALID",
            message: "Surface depth must be false, true, or a depth-aspect texture format.",
            fix: "Use depth: true, a depth-aspect format such as \"depth24plus\", or omit depth.",
            where: "surface",
            detail: {
              actual: typeof e == "string" || typeof e == "number" ? e : undefined,
              type: typeof e
            }
          });
        }
      }(a.depth);
      this.#f = function (e) {
        if (e === undefined || e === false) {
          return 1;
        }
        if (e === true || e === 4) {
          return 4;
        }
        throw new B({
          code: "VGPU-SURFACE-MSAA-INVALID",
          message: "Surface msaa must be false, true, or 4.",
          fix: "Use msaa: false for one sample, msaa: true or msaa: 4 for four samples, or omit msaa.",
          where: "surface",
          detail: {
            actual: typeof e == "string" || typeof e == "number" ? e : undefined,
            type: typeof e
          }
        });
      }(a.msaa);
      this.#m = Object.freeze({
        colors: Object.freeze([this.format]),
        depth: this.#c,
        sampleCount: this.#f
      });
      const n = ed(t);
      const s = function (e, t, a, r) {
        if (t.size) {
          return em(t.size);
        } else if (a) {
          return el(e, r);
        } else {
          return em(ed(e));
        }
      }(t, a, this.layoutBacked, this.#y);
      if (a.size || this.layoutBacked) {
        eu(t, s);
      }
      try {
        i.configure({
          device: e.gpu,
          format: this.format,
          alphaMode: a.alphaMode ?? "premultiplied",
          colorSpace: a.colorSpace ?? "srgb",
          usage: function () {
            let e = globalThis.GPUTextureUsage;
            if (e) {
              return e.RENDER_ATTACHMENT | e.TEXTURE_BINDING | e.COPY_SRC;
            } else {
              return undefined;
            }
          }()
        });
        this.#v = this.#S(s);
        this.#w = Object.freeze([...s]);
      } catch (e) {
        try {
          i.unconfigure?.();
        } catch {}
        if (a.size || this.layoutBacked) {
          try {
            eu(t, n);
          } catch {}
        }
        throw e;
      }
    }
    get gpu() {
      return this.context;
    }
    get size() {
      this.#T();
      return ed(this.canvas);
    }
    get texelSize() {
      let e = this.size;
      return [1 / e[0], 1 / e[1]];
    }
    get color() {
      this.#T();
      return new U(this.device, this.context.getCurrentTexture(), {
        kind: "2d",
        size: this.size,
        format: this.format,
        usage: ["render_attachment", "texture_binding", "copy_src"],
        label: this.options.label ? `${this.options.label}.color` : "surface.color"
      }, "external");
    }
    get colors() {
      return [this.color];
    }
    get depth() {
      this.#T();
      return this.#v.depth;
    }
    get sampleCount() {
      this.#T();
      return this.#f;
    }
    get dpr() {
      return this.#y;
    }
    get clearColor() {
      return Y(this.#b);
    }
    set clearColor(e) {
      this.#b = K(e, "surface.clearColor");
    }
    get disposed() {
      return this.#x;
    }
    [ea]() {
      this.#T();
      return this.#m;
    }
    resize(e) {
      this.#T();
      if (this.#k) {
        var t;
        t = this.options.label;
        throw new B({
          code: "VGPU-SURFACE-RESIZE-REENTRANT",
          message: `Cannot resize this surface${t ? ` '${t}'` : ""} in onResize. Fix: resize derived targets only.`,
          where: "surface.resize"
        });
      }
      this.#P(em(e), this.#y, true);
    }
    applyAutoResize() {
      if (this.#x) {
        return;
      }
      if (this.autoResize && this.layoutBacked) {
        let e = ec(this.options.dpr);
        let t = el(this.canvas, e);
        this.#P(t, e, true);
        return;
      }
      let e = em(ed(this.canvas));
      if (!Q(this.#w, e)) {
        this.#P(e, this.#y, false);
      }
    }
    onResize(e) {
      this.#T();
      this.#g.add(e);
      let t = this.#k;
      this.#k = true;
      ei += 1;
      try {
        e(this.#M());
      } finally {
        ei -= 1;
        this.#k = t;
      }
      return () => {
        this.#g.delete(e);
      };
    }
    onDestroy(e) {
      this.#T();
      return this.#p.onDestroy(this, e);
    }
    onTexturesRecreated(e) {
      this.#T();
      this.#h.add(e);
      return () => {
        this.#h.delete(e);
      };
    }
    renderPassDescriptor(e = {}) {
      var t;
      var a;
      var r;
      let i;
      let {
        clear: n = [0, 0, 0, 1],
        preserve: s,
        clearDepth: o,
        clearStencil: l,
        depthReadOnly: d
      } = e;
      this.#T();
      let u = em(ed(this.canvas));
      if (!Q(this.#w, u)) {
        this.#P(u, this.#y, false);
      }
      return {
        colorAttachments: [(t = this.context.getCurrentTexture(), a = this.#v.msaaColor, i = {
          view: (a ?? t).createView(),
          resolveTarget: a ? t.createView() : undefined,
          loadOp: s ? "load" : "clear",
          storeOp: a ? "discard" : "store"
        }, s || (i.clearValue = Array.isArray(r = n) ? {
          r: r[0],
          g: r[1],
          b: r[2],
          a: r[3]
        } : r), i)],
        depthStencilAttachment: this.#v.depth ? function (e, t, a, r, i) {
          if (i) {
            let t = {
              view: e.createView(),
              depthReadOnly: true
            };
            if (H(e.format)) {
              t.stencilReadOnly = true;
            }
            return t;
          }
          let n = {
            view: e.createView(),
            depthLoadOp: t ? "load" : "clear",
            depthStoreOp: e.sampleCount > 1 ? "discard" : "store"
          };
          if (!t) {
            n.depthClearValue = a ?? 1;
          }
          if (e.format && H(e.format)) {
            n.stencilLoadOp = t ? "load" : "clear";
            n.stencilStoreOp = e.sampleCount > 1 ? "discard" : "store";
            if (!t) {
              n.stencilClearValue = r ?? 0;
            }
          }
          return n;
        }(this.#v.depth, s, o, l, d) : undefined
      };
    }
    dispose() {
      if (this.#x) {
        return;
      }
      this.#x = true;
      try {
        this.context.unconfigure?.();
      } catch {}
      let e = [];
      try {
        this.unregister(this);
      } catch (t) {
        e.push(t);
      }
      this.#g.clear();
      this.#h.clear();
      try {
        this.#p.emit(this);
      } catch (t) {
        e.push(t);
      }
      try {
        eo(this.#v.all);
      } catch (t) {
        e.push(t);
      }
      if (e.length) {
        throw e[0];
      }
    }
    #P(e, t, a) {
      let r = !Q(this.#w, e);
      let i = !Q(ed(this.canvas), e);
      if (!r && !i) {
        this.#y = t;
        return;
      }
      let n = Object.freeze([...e]);
      let s = r ? this.#S(n) : this.#v;
      let o = this.#v;
      let l = a && (i || r && o.all.length > 0);
      let d = this.#k;
      this.#k = true;
      ei += 1;
      try {
        if (i) {
          eu(this.canvas, n);
        }
        this.#y = t;
        this.#w = n;
        this.#v = s;
        let e = [];
        try {
          this.#z();
        } catch (t) {
          e.push(t);
        }
        if (l) {
          try {
            this.#_();
          } catch (t) {
            e.push(t);
          }
        }
        if (r) {
          try {
            eo(o.all);
          } catch (t) {
            e.push(t);
          }
        }
        if (e.length) {
          throw e[0];
        }
      } finally {
        ei -= 1;
        this.#k = d;
      }
    }
    #z() {
      let e = [];
      for (let t of [...this.#h]) {
        try {
          t();
        } catch (t) {
          e.push(t);
        }
      }
      if (e.length) {
        throw e[0];
      }
    }
    #_() {
      let e = this.#M();
      let t = [];
      for (let a of [...this.#g]) {
        try {
          a(e);
        } catch (e) {
          t.push(e);
        }
      }
      if (t.length) {
        throw t[0];
      }
    }
    #M() {
      let e = ed(this.canvas);
      return {
        width: e[0],
        height: e[1],
        dpr: this.#y,
        surface: this
      };
    }
    #T() {
      if (this.#x) {
        var e;
        e = this.options.label;
        throw new B({
          code: "VGPU-SURFACE-DISPOSED",
          message: `Surface '${e ?? "surface"}' is disposed. Fix: call surface(gpu, canvas).`,
          where: "surface"
        });
      }
    }
    #S(e) {
      let t = [];
      let a = e => {
        let a = this.device.createTexture(e);
        t.push(a);
        return a;
      };
      try {
        let r = this.#f === 4 ? a({
          kind: "2d",
          size: e,
          format: this.format,
          usage: ["render_attachment"],
          sampleCount: 4,
          label: this.options.label ? `${this.options.label}.color.msaa` : "surface.color.msaa"
        }) : undefined;
        let i = this.#c ? a({
          kind: "2d",
          size: e,
          format: this.#c,
          usage: ["render_attachment", "texture_binding"],
          sampleCount: this.#f,
          label: this.options.label ? `${this.options.label}.depth` : "surface.depth"
        }) : undefined;
        return {
          msaaColor: r,
          depth: i,
          all: t
        };
      } catch (e) {
        try {
          eo(t);
        } catch {}
        throw e;
      }
    }
  }
  let es = new Set(["depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8"]);
  function eo(e) {
    let t = [];
    for (let a of e) {
      try {
        a.destroy();
      } catch (e) {
        t.push(e);
      }
    }
    if (t.length) {
      throw t[0];
    }
  }
  function el(e, t) {
    return em([Math.round(e.clientWidth * t), Math.round(e.clientHeight * t)]);
  }
  function ed(e) {
    return [e.width, e.height];
  }
  function eu(e, t) {
    e.width = t[0];
    e.height = t[1];
  }
  function em(e) {
    return [Math.max(1, Math.floor(e[0])), Math.max(1, Math.floor(e[1]))];
  }
  function ec(e) {
    let t = globalThis.devicePixelRatio ?? 1;
    if (Array.isArray(e)) {
      return Math.min(e[1], Math.max(e[0], t));
    } else if (typeof e == "number") {
      return e;
    } else {
      return t;
    }
  }
  var ef = e.i(88572);
  let ep = e => {
    if (e !== null && typeof e == "object") {
      Object.values(Object.freeze(e)).forEach(ep);
    }
    return e;
  };
  let eg = ep({
    version: 2,
    wgsl: "struct CanvasPre{rect:vec4f,knee:vec2f,chroma:f32,mono:f32,}@group(0) @binding(0) var<uniform> cp:CanvasPre;@group(0) @binding(1) var src:texture_2d<f32>;@group(0) @binding(2) var samp:sampler;struct VsOut{@builtin(position) pos:vec4f,@location(0) uv:vec2f,}@vertex fn vs_main(@builtin(vertex_index) a:u32)-> VsOut{var b=array<vec2f,6>(vec2f(0.0,0.0),vec2f(1.0,0.0),vec2f(0.0,1.0),vec2f(1.0,0.0),vec2f(1.0,1.0),vec2f(0.0,1.0),);let c=b[a];let d=mix(cp.rect.xy,cp.rect.zw,c);var e:VsOut;e.pos=vec4f(d.x*2.0-1.0,1.0-d.y*2.0,0.0,1.0);e.uv=c;return e;}@fragment fn fs_main(@location(0) a:vec2f)-> @location(0) vec4f{let c=pow(textureSampleLevel(src,samp,a,0.0).rgb,vec3f(2.2));let d=dot(c,vec3f(0.2126,0.7152,0.0722));if(cp.mono>0.5){return vec4f(vec3f(d*smoothstep(cp.knee.x,cp.knee.y,d)),1.0);}let e=max(c.r,max(c.g,c.b));let f=min(c.r,min(c.g,c.b));let h=smoothstep(cp.knee.x,cp.knee.y,e)*mix(cp.chroma,1.0,smoothstep(0.04,0.22,e-f));return vec4f(c*h,1.0);}",
    reflection: {
      bindings: [{
        group: 0,
        binding: 0,
        name: "cp",
        mangledName: "cp",
        type: {
          kind: "identifier",
          name: "CanvasPre",
          mangledName: "_vgsl_1f566d0c__CanvasPre"
        },
        kind: "buffer",
        addressSpace: "uniform",
        struct: {
          name: "CanvasPre",
          mangledName: "_vgsl_1f566d0c__CanvasPre",
          members: [{
            name: "rect",
            type: {
              kind: "vector",
              width: 4,
              element: {
                kind: "scalar",
                name: "f32"
              }
            }
          }, {
            name: "knee",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            }
          }, {
            name: "chroma",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "mono",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }]
        },
        layout: {
          name: "cp",
          mangledName: "cp",
          layoutMode: "wgsl-host-shareable-v1",
          type: {
            kind: "identifier",
            name: "CanvasPre",
            mangledName: "_vgsl_1f566d0c__CanvasPre"
          },
          align: 16,
          size: 32,
          members: [{
            name: "rect",
            offset: 0,
            align: 16,
            size: 16,
            type: {
              kind: "vector",
              width: 4,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            layout: {
              name: "rect",
              mangledName: "rect",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "vector",
                width: 4,
                element: {
                  kind: "scalar",
                  name: "f32"
                }
              },
              align: 16,
              size: 16
            }
          }, {
            name: "knee",
            offset: 16,
            align: 8,
            size: 8,
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            layout: {
              name: "knee",
              mangledName: "knee",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "vector",
                width: 2,
                element: {
                  kind: "scalar",
                  name: "f32"
                }
              },
              align: 8,
              size: 8
            }
          }, {
            name: "chroma",
            offset: 24,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "chroma",
              mangledName: "chroma",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "mono",
            offset: 28,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "mono",
              mangledName: "mono",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }]
        },
        bindingLayout: {
          kind: "buffer",
          buffer: {
            type: "uniform",
            hasDynamicOffset: false,
            minBindingSize: 32
          }
        }
      }, {
        group: 0,
        binding: 1,
        name: "src",
        mangledName: "src",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 2,
        name: "samp",
        mangledName: "samp",
        type: {
          kind: "sampler",
          comparison: false
        },
        kind: "sampler",
        bindingLayout: {
          kind: "sampler",
          sampler: {
            type: "filtering"
          }
        }
      }],
      entryPoints: [{
        name: "vs_main",
        mangledName: "vs_main",
        stage: "vertex",
        bindings: [{
          group: 0,
          binding: 0
        }],
        samplingPairs: [],
        inputs: []
      }, {
        name: "fs_main",
        mangledName: "fs_main",
        stage: "fragment",
        bindings: [{
          group: 0,
          binding: 0
        }, {
          group: 0,
          binding: 1
        }, {
          group: 0,
          binding: 2
        }],
        samplingPairs: [{
          texture: {
            group: 0,
            binding: 1
          },
          sampler: {
            group: 0,
            binding: 2
          },
          mode: "filtering"
        }]
      }],
      overrides: [],
      featuresRequired: [],
      aliases: [],
      structs: [{
        name: "CanvasPre",
        mangledName: "_vgsl_1f566d0c__CanvasPre",
        members: [{
          name: "rect",
          type: {
            kind: "vector",
            width: 4,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "knee",
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "chroma",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "mono",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }]
      }, {
        name: "VsOut",
        mangledName: "_vgsl_1f566d0c__VsOut",
        members: [{
          name: "pos",
          type: {
            kind: "vector",
            width: 4,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "uv",
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }]
      }],
      hostShareableLayouts: [{
        name: "cp",
        mangledName: "cp",
        layoutMode: "wgsl-host-shareable-v1",
        type: {
          kind: "identifier",
          name: "CanvasPre",
          mangledName: "_vgsl_1f566d0c__CanvasPre"
        },
        align: 16,
        size: 32,
        members: [{
          name: "rect",
          offset: 0,
          align: 16,
          size: 16,
          type: {
            kind: "vector",
            width: 4,
            element: {
              kind: "scalar",
              name: "f32"
            }
          },
          layout: {
            name: "rect",
            mangledName: "rect",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "vector",
              width: 4,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            align: 16,
            size: 16
          }
        }, {
          name: "knee",
          offset: 16,
          align: 8,
          size: 8,
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          },
          layout: {
            name: "knee",
            mangledName: "knee",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            align: 8,
            size: 8
          }
        }, {
          name: "chroma",
          offset: 24,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "chroma",
            mangledName: "chroma",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "mono",
          offset: 28,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "mono",
            mangledName: "mono",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }]
      }]
    },
    sourceChecksum: "fnv1a64-utf16le-v1:aa527e6fb2c408a0",
    producer: "@vgpu/wgsl/prepare-v2",
    functionExports: []
  });
  let eh = e => {
    if (e !== null && typeof e == "object") {
      Object.values(Object.freeze(e)).forEach(eh);
    }
    return e;
  };
  let ey = eh({
    version: 2,
    wgsl: "struct Combine{weights:vec4f,wide:f32,pad0:f32,pad1:f32,pad2:f32,}@group(0) @binding(0) var<uniform> comb:Combine;@group(0) @binding(1) var b0:texture_2d<f32>;@group(0) @binding(2) var b1:texture_2d<f32>;@group(0) @binding(3) var b2:texture_2d<f32>;@group(0) @binding(4) var b3:texture_2d<f32>;@group(0) @binding(5) var b4:texture_2d<f32>;@group(0) @binding(6) var samp:sampler;fn tent4(a:texture_2d<f32>,b:vec2f)-> vec3f{let c=0.5/vec2f(textureDimensions(a));return(textureSampleLevel(a,samp,b+vec2f(-c.x,-c.y),0.0).rgb+textureSampleLevel(a,samp,b+vec2f(c.x,-c.y),0.0).rgb+textureSampleLevel(a,samp,b+vec2f(-c.x,c.y),0.0).rgb+textureSampleLevel(a,samp,b+vec2f(c.x,c.y),0.0).rgb)*0.25;}@fragment fn fs_main(@location(0) a:vec2f)-> @location(0) vec4f{let w=comb.weights;let b=tent4(b0,a)*w.x+tent4(b1,a)*w.y+tent4(b2,a)*w.z+textureSampleLevel(b3,samp,a,0.0).rgb*w.w+textureSampleLevel(b4,samp,a,0.0).rgb*comb.wide;return vec4f(b,1.0);}",
    reflection: {
      bindings: [{
        group: 0,
        binding: 0,
        name: "comb",
        mangledName: "comb",
        type: {
          kind: "identifier",
          name: "Combine",
          mangledName: "_vgsl_b715273f__Combine"
        },
        kind: "buffer",
        addressSpace: "uniform",
        struct: {
          name: "Combine",
          mangledName: "_vgsl_b715273f__Combine",
          members: [{
            name: "weights",
            type: {
              kind: "vector",
              width: 4,
              element: {
                kind: "scalar",
                name: "f32"
              }
            }
          }, {
            name: "wide",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "pad0",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "pad1",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "pad2",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }]
        },
        layout: {
          name: "comb",
          mangledName: "comb",
          layoutMode: "wgsl-host-shareable-v1",
          type: {
            kind: "identifier",
            name: "Combine",
            mangledName: "_vgsl_b715273f__Combine"
          },
          align: 16,
          size: 32,
          members: [{
            name: "weights",
            offset: 0,
            align: 16,
            size: 16,
            type: {
              kind: "vector",
              width: 4,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            layout: {
              name: "weights",
              mangledName: "weights",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "vector",
                width: 4,
                element: {
                  kind: "scalar",
                  name: "f32"
                }
              },
              align: 16,
              size: 16
            }
          }, {
            name: "wide",
            offset: 16,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "wide",
              mangledName: "wide",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "pad0",
            offset: 20,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "pad0",
              mangledName: "pad0",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "pad1",
            offset: 24,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "pad1",
              mangledName: "pad1",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "pad2",
            offset: 28,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "pad2",
              mangledName: "pad2",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }]
        },
        bindingLayout: {
          kind: "buffer",
          buffer: {
            type: "uniform",
            hasDynamicOffset: false,
            minBindingSize: 32
          }
        }
      }, {
        group: 0,
        binding: 1,
        name: "b0",
        mangledName: "b0",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 2,
        name: "b1",
        mangledName: "b1",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 3,
        name: "b2",
        mangledName: "b2",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 4,
        name: "b3",
        mangledName: "b3",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 5,
        name: "b4",
        mangledName: "b4",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 6,
        name: "samp",
        mangledName: "samp",
        type: {
          kind: "sampler",
          comparison: false
        },
        kind: "sampler",
        bindingLayout: {
          kind: "sampler",
          sampler: {
            type: "filtering"
          }
        }
      }],
      entryPoints: [{
        name: "fs_main",
        mangledName: "fs_main",
        stage: "fragment",
        bindings: [{
          group: 0,
          binding: 0
        }, {
          group: 0,
          binding: 1
        }, {
          group: 0,
          binding: 2
        }, {
          group: 0,
          binding: 3
        }, {
          group: 0,
          binding: 4
        }, {
          group: 0,
          binding: 5
        }, {
          group: 0,
          binding: 6
        }],
        samplingPairs: [{
          texture: {
            group: 0,
            binding: 1
          },
          sampler: {
            group: 0,
            binding: 6
          },
          mode: "filtering"
        }, {
          texture: {
            group: 0,
            binding: 2
          },
          sampler: {
            group: 0,
            binding: 6
          },
          mode: "filtering"
        }, {
          texture: {
            group: 0,
            binding: 3
          },
          sampler: {
            group: 0,
            binding: 6
          },
          mode: "filtering"
        }, {
          texture: {
            group: 0,
            binding: 4
          },
          sampler: {
            group: 0,
            binding: 6
          },
          mode: "filtering"
        }, {
          texture: {
            group: 0,
            binding: 5
          },
          sampler: {
            group: 0,
            binding: 6
          },
          mode: "filtering"
        }]
      }],
      overrides: [],
      featuresRequired: [],
      aliases: [],
      structs: [{
        name: "Combine",
        mangledName: "_vgsl_b715273f__Combine",
        members: [{
          name: "weights",
          type: {
            kind: "vector",
            width: 4,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "wide",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "pad0",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "pad1",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "pad2",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }]
      }],
      hostShareableLayouts: [{
        name: "comb",
        mangledName: "comb",
        layoutMode: "wgsl-host-shareable-v1",
        type: {
          kind: "identifier",
          name: "Combine",
          mangledName: "_vgsl_b715273f__Combine"
        },
        align: 16,
        size: 32,
        members: [{
          name: "weights",
          offset: 0,
          align: 16,
          size: 16,
          type: {
            kind: "vector",
            width: 4,
            element: {
              kind: "scalar",
              name: "f32"
            }
          },
          layout: {
            name: "weights",
            mangledName: "weights",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "vector",
              width: 4,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            align: 16,
            size: 16
          }
        }, {
          name: "wide",
          offset: 16,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "wide",
            mangledName: "wide",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "pad0",
          offset: 20,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "pad0",
            mangledName: "pad0",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "pad1",
          offset: 24,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "pad1",
            mangledName: "pad1",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "pad2",
          offset: 28,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "pad2",
            mangledName: "pad2",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }]
      }]
    },
    sourceChecksum: "fnv1a64-utf16le-v1:8a918cabba5e8206",
    producer: "@vgpu/wgsl/prepare-v2",
    functionExports: []
  });
  let eb = e => {
    if (e !== null && typeof e == "object") {
      Object.values(Object.freeze(e)).forEach(eb);
    }
    return e;
  };
  let ev = eb({
    version: 2,
    wgsl: "@group(0) @binding(0) var src:texture_2d<f32>;@group(0) @binding(1) var samp:sampler;@fragment fn fs_main(@location(0) a:vec2f)-> @location(0) vec4f{let b=1.0/vec2f(textureDimensions(src));let c=textureSampleLevel(src,samp,a+b*vec2f(-2.0,-2.0),0.0).rgb;let d=textureSampleLevel(src,samp,a+b*vec2f(0.0,-2.0),0.0).rgb;let e=textureSampleLevel(src,samp,a+b*vec2f(2.0,-2.0),0.0).rgb;let f=textureSampleLevel(src,samp,a+b*vec2f(-2.0,0.0),0.0).rgb;let g=textureSampleLevel(src,samp,a,0.0).rgb;let h=textureSampleLevel(src,samp,a+b*vec2f(2.0,0.0),0.0).rgb;let i=textureSampleLevel(src,samp,a+b*vec2f(-2.0,2.0),0.0).rgb;let j=textureSampleLevel(src,samp,a+b*vec2f(0.0,2.0),0.0).rgb;let k=textureSampleLevel(src,samp,a+b*vec2f(2.0,2.0),0.0).rgb;let l=textureSampleLevel(src,samp,a+b*vec2f(-1.0,-1.0),0.0).rgb;let m=textureSampleLevel(src,samp,a+b*vec2f(1.0,-1.0),0.0).rgb;let n=textureSampleLevel(src,samp,a+b*vec2f(-1.0,1.0),0.0).rgb;let o=textureSampleLevel(src,samp,a+b*vec2f(1.0,1.0),0.0).rgb;var p=g*0.125;p+=(c+e+i+k)*0.03125;p+=(d+f+h+j)*0.0625;p+=(l+m+n+o)*0.125;return vec4f(p,1.0);}",
    reflection: {
      bindings: [{
        group: 0,
        binding: 0,
        name: "src",
        mangledName: "src",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 1,
        name: "samp",
        mangledName: "samp",
        type: {
          kind: "sampler",
          comparison: false
        },
        kind: "sampler",
        bindingLayout: {
          kind: "sampler",
          sampler: {
            type: "filtering"
          }
        }
      }],
      entryPoints: [{
        name: "fs_main",
        mangledName: "fs_main",
        stage: "fragment",
        bindings: [{
          group: 0,
          binding: 0
        }, {
          group: 0,
          binding: 1
        }],
        samplingPairs: [{
          texture: {
            group: 0,
            binding: 0
          },
          sampler: {
            group: 0,
            binding: 1
          },
          mode: "filtering"
        }]
      }],
      overrides: [],
      featuresRequired: [],
      aliases: [],
      structs: [],
      hostShareableLayouts: []
    },
    sourceChecksum: "fnv1a64-utf16le-v1:5d3d1dac9d0e3846",
    producer: "@vgpu/wgsl/prepare-v2",
    functionExports: []
  });
  let ew = e => {
    if (e !== null && typeof e == "object") {
      Object.values(Object.freeze(e)).forEach(ew);
    }
    return e;
  };
  let ex = ew({
    version: 2,
    wgsl: "struct Light{res:vec2f,view:vec2f,gain:f32,fringe:f32,mono:f32,pad:f32,}@group(0) @binding(0) var<uniform> light:Light;@group(0) @binding(1) var bloom:texture_2d<f32>;@group(0) @binding(2) var samp:sampler;@fragment fn fs_main(@location(0) a:vec2f)-> @location(0) vec4f{var c:vec3f;if(light.fringe>0.0&&light.mono<0.5){let d=vec2f(0.5,(light.view.x+light.view.y*0.5)/light.res.y);let e=(a-d)*vec2f(1.0,light.res.y/light.res.x);let f=e*length(e)*light.fringe*vec2f(1.0,light.res.x/light.res.y);c=vec3f(textureSampleLevel(bloom,samp,a+f,0.0).r,textureSampleLevel(bloom,samp,a,0.0).g,textureSampleLevel(bloom,samp,a-f,0.0).b,);}else{c=textureSampleLevel(bloom,samp,a,0.0).rgb;}c=c*light.gain;if(light.mono>0.5){c=vec3f(dot(c,vec3f(0.2126,0.7152,0.0722)));}c=pow(vec3f(1.0)-exp(-c),vec3f(1.0/2.2));return vec4f(c,1.0);}",
    reflection: {
      bindings: [{
        group: 0,
        binding: 0,
        name: "light",
        mangledName: "light",
        type: {
          kind: "identifier",
          name: "Light",
          mangledName: "_vgsl_d1238146__Light"
        },
        kind: "buffer",
        addressSpace: "uniform",
        struct: {
          name: "Light",
          mangledName: "_vgsl_d1238146__Light",
          members: [{
            name: "res",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            }
          }, {
            name: "view",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            }
          }, {
            name: "gain",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "fringe",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "mono",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "pad",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }]
        },
        layout: {
          name: "light",
          mangledName: "light",
          layoutMode: "wgsl-host-shareable-v1",
          type: {
            kind: "identifier",
            name: "Light",
            mangledName: "_vgsl_d1238146__Light"
          },
          align: 8,
          size: 32,
          members: [{
            name: "res",
            offset: 0,
            align: 8,
            size: 8,
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            layout: {
              name: "res",
              mangledName: "res",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "vector",
                width: 2,
                element: {
                  kind: "scalar",
                  name: "f32"
                }
              },
              align: 8,
              size: 8
            }
          }, {
            name: "view",
            offset: 8,
            align: 8,
            size: 8,
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            layout: {
              name: "view",
              mangledName: "view",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "vector",
                width: 2,
                element: {
                  kind: "scalar",
                  name: "f32"
                }
              },
              align: 8,
              size: 8
            }
          }, {
            name: "gain",
            offset: 16,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "gain",
              mangledName: "gain",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "fringe",
            offset: 20,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "fringe",
              mangledName: "fringe",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "mono",
            offset: 24,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "mono",
              mangledName: "mono",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "pad",
            offset: 28,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "pad",
              mangledName: "pad",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }]
        },
        bindingLayout: {
          kind: "buffer",
          buffer: {
            type: "uniform",
            hasDynamicOffset: false,
            minBindingSize: 32
          }
        }
      }, {
        group: 0,
        binding: 1,
        name: "bloom",
        mangledName: "bloom",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 2,
        name: "samp",
        mangledName: "samp",
        type: {
          kind: "sampler",
          comparison: false
        },
        kind: "sampler",
        bindingLayout: {
          kind: "sampler",
          sampler: {
            type: "filtering"
          }
        }
      }],
      entryPoints: [{
        name: "fs_main",
        mangledName: "fs_main",
        stage: "fragment",
        bindings: [{
          group: 0,
          binding: 0
        }, {
          group: 0,
          binding: 1
        }, {
          group: 0,
          binding: 2
        }],
        samplingPairs: [{
          texture: {
            group: 0,
            binding: 1
          },
          sampler: {
            group: 0,
            binding: 2
          },
          mode: "filtering"
        }]
      }],
      overrides: [],
      featuresRequired: [],
      aliases: [],
      structs: [{
        name: "Light",
        mangledName: "_vgsl_d1238146__Light",
        members: [{
          name: "res",
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "view",
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "gain",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "fringe",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "mono",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "pad",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }]
      }],
      hostShareableLayouts: [{
        name: "light",
        mangledName: "light",
        layoutMode: "wgsl-host-shareable-v1",
        type: {
          kind: "identifier",
          name: "Light",
          mangledName: "_vgsl_d1238146__Light"
        },
        align: 8,
        size: 32,
        members: [{
          name: "res",
          offset: 0,
          align: 8,
          size: 8,
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          },
          layout: {
            name: "res",
            mangledName: "res",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            align: 8,
            size: 8
          }
        }, {
          name: "view",
          offset: 8,
          align: 8,
          size: 8,
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          },
          layout: {
            name: "view",
            mangledName: "view",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            align: 8,
            size: 8
          }
        }, {
          name: "gain",
          offset: 16,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "gain",
            mangledName: "gain",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "fringe",
          offset: 20,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "fringe",
            mangledName: "fringe",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "mono",
          offset: 24,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "mono",
            mangledName: "mono",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "pad",
          offset: 28,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "pad",
            mangledName: "pad",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }]
      }]
    },
    sourceChecksum: "fnv1a64-utf16le-v1:f1ef95c3ffda0fc8",
    producer: "@vgpu/wgsl/prepare-v2",
    functionExports: []
  });
  let ek = e => {
    if (e !== null && typeof e == "object") {
      Object.values(Object.freeze(e)).forEach(ek);
    }
    return e;
  };
  let eS = ek({
    version: 2,
    wgsl: "struct Pre{knee:vec2f,chroma:f32,mono:f32,}@group(0) @binding(0) var<uniform> pre:Pre;@group(0) @binding(1) var src:texture_2d<f32>;@group(0) @binding(2) var samp:sampler;@fragment fn fs_main(@location(0) a:vec2f)-> @location(0) vec4f{let c=pow(textureSampleLevel(src,samp,a,0.0).rgb,vec3f(2.2));let d=dot(c,vec3f(0.2126,0.7152,0.0722));if(pre.mono>0.5){return vec4f(vec3f(d*smoothstep(pre.knee.x,pre.knee.y,d)),1.0);}let e=max(c.r,max(c.g,c.b));let f=min(c.r,min(c.g,c.b));let h=smoothstep(pre.knee.x,pre.knee.y,e)*mix(pre.chroma,1.0,smoothstep(0.04,0.22,e-f));return vec4f(c*h,1.0);}",
    reflection: {
      bindings: [{
        group: 0,
        binding: 0,
        name: "pre",
        mangledName: "pre",
        type: {
          kind: "identifier",
          name: "Pre",
          mangledName: "_vgsl_ed097fb7__Pre"
        },
        kind: "buffer",
        addressSpace: "uniform",
        struct: {
          name: "Pre",
          mangledName: "_vgsl_ed097fb7__Pre",
          members: [{
            name: "knee",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            }
          }, {
            name: "chroma",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }, {
            name: "mono",
            type: {
              kind: "scalar",
              name: "f32"
            }
          }]
        },
        layout: {
          name: "pre",
          mangledName: "pre",
          layoutMode: "wgsl-host-shareable-v1",
          type: {
            kind: "identifier",
            name: "Pre",
            mangledName: "_vgsl_ed097fb7__Pre"
          },
          align: 8,
          size: 16,
          members: [{
            name: "knee",
            offset: 0,
            align: 8,
            size: 8,
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            layout: {
              name: "knee",
              mangledName: "knee",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "vector",
                width: 2,
                element: {
                  kind: "scalar",
                  name: "f32"
                }
              },
              align: 8,
              size: 8
            }
          }, {
            name: "chroma",
            offset: 8,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "chroma",
              mangledName: "chroma",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }, {
            name: "mono",
            offset: 12,
            align: 4,
            size: 4,
            type: {
              kind: "scalar",
              name: "f32"
            },
            layout: {
              name: "mono",
              mangledName: "mono",
              layoutMode: "wgsl-host-shareable-v1",
              type: {
                kind: "scalar",
                name: "f32"
              },
              align: 4,
              size: 4
            }
          }]
        },
        bindingLayout: {
          kind: "buffer",
          buffer: {
            type: "uniform",
            hasDynamicOffset: false,
            minBindingSize: 16
          }
        }
      }, {
        group: 0,
        binding: 1,
        name: "src",
        mangledName: "src",
        type: {
          kind: "texture",
          textureKind: "texture_2d",
          dimension: "2d",
          sampleType: {
            kind: "scalar",
            name: "f32"
          }
        },
        kind: "texture",
        bindingLayout: {
          kind: "texture",
          texture: {
            sampleType: "unfilterable-float",
            viewDimension: "2d",
            multisampled: false
          }
        }
      }, {
        group: 0,
        binding: 2,
        name: "samp",
        mangledName: "samp",
        type: {
          kind: "sampler",
          comparison: false
        },
        kind: "sampler",
        bindingLayout: {
          kind: "sampler",
          sampler: {
            type: "filtering"
          }
        }
      }],
      entryPoints: [{
        name: "fs_main",
        mangledName: "fs_main",
        stage: "fragment",
        bindings: [{
          group: 0,
          binding: 0
        }, {
          group: 0,
          binding: 1
        }, {
          group: 0,
          binding: 2
        }],
        samplingPairs: [{
          texture: {
            group: 0,
            binding: 1
          },
          sampler: {
            group: 0,
            binding: 2
          },
          mode: "filtering"
        }]
      }],
      overrides: [],
      featuresRequired: [],
      aliases: [],
      structs: [{
        name: "Pre",
        mangledName: "_vgsl_ed097fb7__Pre",
        members: [{
          name: "knee",
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          }
        }, {
          name: "chroma",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }, {
          name: "mono",
          type: {
            kind: "scalar",
            name: "f32"
          }
        }]
      }],
      hostShareableLayouts: [{
        name: "pre",
        mangledName: "pre",
        layoutMode: "wgsl-host-shareable-v1",
        type: {
          kind: "identifier",
          name: "Pre",
          mangledName: "_vgsl_ed097fb7__Pre"
        },
        align: 8,
        size: 16,
        members: [{
          name: "knee",
          offset: 0,
          align: 8,
          size: 8,
          type: {
            kind: "vector",
            width: 2,
            element: {
              kind: "scalar",
              name: "f32"
            }
          },
          layout: {
            name: "knee",
            mangledName: "knee",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "vector",
              width: 2,
              element: {
                kind: "scalar",
                name: "f32"
              }
            },
            align: 8,
            size: 8
          }
        }, {
          name: "chroma",
          offset: 8,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "chroma",
            mangledName: "chroma",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }, {
          name: "mono",
          offset: 12,
          align: 4,
          size: 4,
          type: {
            kind: "scalar",
            name: "f32"
          },
          layout: {
            name: "mono",
            mangledName: "mono",
            layoutMode: "wgsl-host-shareable-v1",
            type: {
              kind: "scalar",
              name: "f32"
            },
            align: 4,
            size: 4
          }
        }]
      }]
    },
    sourceChecksum: "fnv1a64-utf16le-v1:9d5e8f04b7035a8e",
    producer: "@vgpu/wgsl/prepare-v2",
    functionExports: []
  });
  let eT = "[data-bloom], .eu-life-seg[data-lit=\"true\"], .eu-prog-fill";
  let eP = "path, rect, circle, ellipse, line, polyline, polygon";
  let eM = "defs, clipPath, mask, pattern, marker, symbol, [data-bloom-skip]";
  let ez = `${eM}, text`;
  let e_ = "[data-bloom-cover]";
  let eE = {
    modern: {
      knee: [0.12, 0.6],
      chroma: 0.15,
      gain: 1.35,
      fringe: 0.012
    },
    mono: {
      knee: [0.38, 0.9],
      chroma: 1,
      gain: 1.1,
      fringe: 0
    }
  };
  let eC = `
struct VsOut {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
}
@vertex fn vs_main(@builtin(vertex_index) vi: u32) -> VsOut {
  var pos = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var uv  = array<vec2f, 3>(vec2f(0.0, 1.0),   vec2f(2.0, 1.0),  vec2f(0.0, -1.0));
  var out: VsOut;
  out.pos = vec4f(pos[vi], 0.0, 1.0);
  out.uv = uv[vi];
  return out;
}
`;
  let eL = null;
  function eR(e) {
    let t = Math.imul(e >>> 0, 747796405) + 2891336453 >>> 0;
    let a = Math.imul((t >>> (t >>> 28) + 4 ^ t) >>> 0, 277803737) >>> 0;
    return (a >>> 22 ^ a) >>> 0;
  }
  function eN(e, t, a, r) {
    return eR((e % a + a) % a + eR((t % a + a) % a + eR(r) >>> 0) >>> 0) / 4294967295;
  }
  function eU(e, t, a, r) {
    let i = Math.floor(e);
    let n = Math.floor(t);
    let s = e - i;
    let o = t - n;
    let l = s * s * (3 - s * 2);
    let d = o * o * (3 - o * 2);
    let u = eN(i, n, a, r);
    let m = eN(i + 1, n, a, r);
    let c = eN(i, n + 1, a, r);
    return u + (m - u) * l + (c - u) * d + (u - m - c + eN(i + 1, n + 1, a, r)) * l * d;
  }
  function eA(e, t, a) {
    let r = e.reflection?.entryPoints?.find(e => e.stage === t);
    return r?.mangledName ?? r?.name ?? a;
  }
  async function eD(e, t, a, r, i, n) {
    let s = await q("browser", undefined);
    try {
      return await eO(s, e, t, a, r, i, n);
    } catch (e) {
      s.dispose();
      throw e;
    }
  }
  async function eO(e, t, a, r, i, n, s) {
    let o;
    let l;
    let d;
    let u;
    let m;
    let c;
    let f;
    let p = e.gpu;
    let g = t.parentElement ?? document.body;
    let h = window.matchMedia("(prefers-reduced-motion: reduce)");
    let y = function () {
      if (eL) {
        return eL;
      }
      let e = document.createElement("canvas");
      e.width = 256;
      e.height = 256;
      let t = e.getContext("2d");
      if (!t) {
        return "";
      }
      let a = t.createImageData(256, 256);
      let r = a.data;
      for (let e = 0; e < 256; e++) {
        let t = e * 190 / 256;
        let a = e * 284 / 256;
        for (let i = 0; i < 256; i++) {
          let n = (eU(i * 190 / 256, t, 190, 1) + eU(i * 284 / 256 + 37, a + 11, 284, 8) - 1) * 1.6;
          let s = (e * 256 + i) * 4;
          if (n >= 0) {
            r[s] = 255;
            r[s + 1] = 255;
            r[s + 2] = 255;
            r[s + 3] = Math.min(255, Math.round(n * 0.04 * 255));
          } else {
            r[s] = 0;
            r[s + 1] = 0;
            r[s + 2] = 0;
            r[s + 3] = Math.min(255, Math.round(-(n * 0.04 * 255)));
          }
        }
      }
      t.putImageData(a, 0, 0);
      return eL = e.toDataURL("image/png");
    }();
    if (y) {
      i.style.backgroundImage = `url("${y}")`;
    }
    let b = n;
    let v = 1;
    let w = 1;
    let x = 96;
    let k = 1;
    let S = 1;
    let T = 1;
    let P = () => {
      v = Math.max(1, document.documentElement.clientWidth);
      x = Math.max(96, Math.min(160, Math.round((w = Math.max(1, window.innerHeight)) * 0.12)));
      k = w + x * 2;
      S = Math.max(1, Math.ceil(v * 0.5));
      T = Math.max(1, Math.ceil(k * 0.5));
    };
    P();
    let M = () => {
      a.style.width = `${v}px`;
      a.style.height = `${k}px`;
    };
    M();
    let z = function (e, t, a = {}) {
      let r = function (e, t) {
        let a = function (e) {
          let t = G.get(e);
          if (!t) {
            throw new B({
              code: "VGPU-GPU-FOREIGN",
              message: "This object was not created by init(); it has no vgpu kernel.",
              fix: "Pass the gpu returned by init() from vgpu, vgpu/node or vgpu/mock.",
              where: "gpu"
            });
          }
          return t;
        }(e);
        if (a.disposed) {
          var r;
          r = t;
          throw new B({
            code: "VGPU-GPU-DISPOSED",
            message: `${r}() ran after gpu.dispose(); the device and everything it owned are gone.`,
            fix: "Create resources before disposing the gpu, or init() a new one.",
            where: r
          });
        }
        V(a.device, t);
        return a;
      }(e, "surface");
      let i = r.service(er, () => new Map());
      let n = i.get(t);
      if (n && !n.disposed) {
        var s;
        s = n.label;
        throw new B({
          code: "VGPU-SURFACE-DUPLICATE",
          message: `Canvas already has surface${s ? ` '${s}'` : ""}. Fix: reuse or dispose it.`,
          where: "surface"
        });
      }
      let o = new en(r.device, t, a, e => {
        if (i.get(e.canvas) === e) {
          i.delete(e.canvas);
        }
        l();
        d();
      });
      let l = r.service(Z, J).onAdvance(() => o.applyAutoResize());
      let d = r.own("resource", () => o.dispose());
      i.set(t, o);
      return o;
    }(e, a, {
      size: [S, T],
      alphaMode: "opaque",
      label: "post-light"
    });
    let _ = z.context;
    let E = z.format;
    let C = p.createSampler({
      minFilter: "linear",
      magFilter: "linear",
      addressModeU: "clamp-to-edge",
      addressModeV: "clamp-to-edge"
    });
    let L = p.createBuffer({
      size: 16,
      usage: 72,
      label: "post-pre-uni"
    });
    let R = p.createBuffer({
      size: 32,
      usage: 72,
      label: "post-comb-uni"
    });
    let N = p.createBuffer({
      size: 32,
      usage: 72,
      label: "post-light-uni"
    });
    let U = Array.from({
      length: 16
    }, (e, t) => p.createBuffer({
      size: 32,
      usage: 72,
      label: `post-canvas-uni-${t}`
    }));
    p.queue.writeBuffer(R, 0, new Float32Array([0.55, 0.7, 0.4, 0.16, 0.05, 0, 0, 0]));
    let A = p.createShaderModule({
      code: `${eC}
${eS.wgsl}`
    });
    let D = p.createShaderModule({
      code: eg.wgsl
    });
    let O = p.createShaderModule({
      code: `${eC}
${ev.wgsl}`
    });
    let F = p.createShaderModule({
      code: `${eC}
${ey.wgsl}`
    });
    let I = p.createShaderModule({
      code: `${eC}
${ex.wgsl}`
    });
    let $ = "rgba16float";
    let [q, j, W, X, K] = await Promise.all([p.createRenderPipelineAsync({
      label: "post-pre",
      layout: "auto",
      vertex: {
        module: A,
        entryPoint: "vs_main"
      },
      fragment: {
        module: A,
        entryPoint: eA(eS, "fragment", "fs_main"),
        targets: [{
          format: $
        }]
      },
      primitive: {
        topology: "triangle-list"
      }
    }), p.createRenderPipelineAsync({
      label: "post-canvas-pre",
      layout: "auto",
      vertex: {
        module: D,
        entryPoint: eA(eg, "vertex", "vs_main")
      },
      fragment: {
        module: D,
        entryPoint: eA(eg, "fragment", "fs_main"),
        targets: [{
          format: $,
          blend: {
            color: {
              srcFactor: "one",
              dstFactor: "one",
              operation: "max"
            },
            alpha: {
              srcFactor: "one",
              dstFactor: "one",
              operation: "max"
            }
          }
        }]
      },
      primitive: {
        topology: "triangle-list"
      }
    }), p.createRenderPipelineAsync({
      label: "post-down",
      layout: "auto",
      vertex: {
        module: O,
        entryPoint: "vs_main"
      },
      fragment: {
        module: O,
        entryPoint: eA(ev, "fragment", "fs_main"),
        targets: [{
          format: $
        }]
      },
      primitive: {
        topology: "triangle-list"
      }
    }), p.createRenderPipelineAsync({
      label: "post-combine",
      layout: "auto",
      vertex: {
        module: F,
        entryPoint: "vs_main"
      },
      fragment: {
        module: F,
        entryPoint: eA(ey, "fragment", "fs_main"),
        targets: [{
          format: $
        }]
      },
      primitive: {
        topology: "triangle-list"
      }
    }), p.createRenderPipelineAsync({
      label: "post-light",
      layout: "auto",
      vertex: {
        module: I,
        entryPoint: "vs_main"
      },
      fragment: {
        module: I,
        entryPoint: eA(ex, "fragment", "fs_main"),
        targets: [{
          format: E
        }]
      },
      primitive: {
        topology: "triangle-list"
      }
    })]);
    let Y = new Float32Array(4);
    let H = new Float32Array(8);
    let Q = new Float32Array(8);
    let ee = () => {
      let e = eE[b];
      let t = +(b === "mono");
      Y[0] = e.knee[0];
      Y[1] = e.knee[1];
      Y[2] = e.chroma;
      Y[3] = t;
      p.queue.writeBuffer(L, 0, Y);
      H[0] = v;
      H[1] = k;
      H[2] = x;
      H[3] = w;
      H[4] = e.gain;
      H[5] = e.fringe;
      H[6] = t;
      H[7] = 0;
      p.queue.writeBuffer(N, 0, H);
    };
    ee();
    let et = [];
    let ea = [];
    let ei = [];
    let es = () => {
      o?.destroy();
      for (let e of et) {
        e.destroy();
      }
      d?.destroy();
    };
    let eo = () => {
      l = (o = p.createTexture({
        label: "post-dom-source",
        size: [S, T],
        format: "rgba8unorm",
        usage: 22
      })).createView();
      ea = (et = Array.from({
        length: 5
      }, (e, t) => p.createTexture({
        label: `post-bloom-${t}`,
        size: [Math.max(1, Math.ceil(S / 2 ** t)), Math.max(1, Math.ceil(T / 2 ** t))],
        format: $,
        usage: 20
      }))).map(e => e.createView());
      u = (d = p.createTexture({
        label: "post-glow",
        size: [S, T],
        format: $,
        usage: 20
      })).createView();
      m = p.createBindGroup({
        layout: q.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: {
            buffer: L
          }
        }, {
          binding: 1,
          resource: l
        }, {
          binding: 2,
          resource: C
        }]
      });
      ei = ea.slice(0, 4).map(e => p.createBindGroup({
        layout: W.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: e
        }, {
          binding: 1,
          resource: C
        }]
      }));
      c = p.createBindGroup({
        layout: X.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: {
            buffer: R
          }
        }, {
          binding: 1,
          resource: ea[0]
        }, {
          binding: 2,
          resource: ea[1]
        }, {
          binding: 3,
          resource: ea[2]
        }, {
          binding: 4,
          resource: ea[3]
        }, {
          binding: 5,
          resource: ea[4]
        }, {
          binding: 6,
          resource: C
        }]
      });
      f = p.createBindGroup({
        layout: K.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: {
            buffer: N
          }
        }, {
          binding: 1,
          resource: u
        }, {
          binding: 2,
          resource: C
        }]
      });
    };
    eo();
    let el = new WeakMap();
    let ed = new Set();
    let eu = j.getBindGroupLayout(0);
    let em = (e, t) => {
      let a = Math.max(1, e.width);
      let r = Math.max(1, e.height);
      let i = el.get(e);
      if (!i || i.w !== a || i.h !== r) {
        if (i) {
          ed.delete(i.tex);
          i.tex.destroy();
        }
        let t = p.createTexture({
          label: "post-canvas-src",
          size: [a, r],
          format: "rgba8unorm",
          usage: 22
        });
        ed.add(t);
        i = {
          tex: t,
          view: t.createView(),
          w: a,
          h: r,
          uploaded: false,
          bgs: Array(16).fill(null)
        };
        el.set(e, i);
      }
      let n = i.bgs[t];
      if (!n) {
        n = p.createBindGroup({
          layout: eu,
          entries: [{
            binding: 0,
            resource: {
              buffer: U[t]
            }
          }, {
            binding: 1,
            resource: i.view
          }, {
            binding: 2,
            resource: C
          }]
        });
        i.bgs[t] = n;
      }
      return {
        entry: i,
        bg: n
      };
    };
    let ec = document.createElement("canvas");
    ec.width = S;
    ec.height = T;
    let ep = ec.getContext("2d", {
      alpha: false
    });
    let eh = new WeakMap();
    let eb = new WeakMap();
    let ew = new Map();
    let ek = new WeakMap();
    let eN = e => {
      let t = eb.get(e);
      if (!t) {
        t = new Set((e.getAttribute("data-bloom") ?? "").split(/\s+/).filter(Boolean));
        eb.set(e, t);
      }
      return t;
    };
    let eD = e => e !== "none" && e !== "" && !e.startsWith("url(") && e !== "transparent" && e !== "rgba(0, 0, 0, 0)";
    let eO = new Map();
    let eB = (e, t) => {
      let a;
      let r = ((e, t) => {
        let a = t => e.getAttribute(t) ?? "";
        switch (e.tagName) {
          case "path":
            return a("d");
          case "rect":
            return `${t.x},${t.y},${t.width},${t.height}`;
          case "circle":
            return `${a("cx")},${a("cy")},${a("r")}`;
          case "ellipse":
            return `${a("cx")},${a("cy")},${a("rx")},${a("ry")}`;
          case "line":
            return `${a("x1")},${a("y1")},${a("x2")},${a("y2")}`;
          default:
            return a("points");
        }
      })(e, t);
      if (e.tagName === "path") {
        let e = eO.get(r);
        if (e) {
          return e;
        }
      }
      let i = eh.get(e);
      if (i && i.key === r) {
        if (e.tagName === "path") {
          eO.set(r, i.path);
        }
        return i.path;
      }
      let n = t => parseFloat(e.getAttribute(t) ?? "0") || 0;
      switch (e.tagName) {
        case "path":
          a = new Path2D(r);
          eO.set(r, a);
          break;
        case "rect":
          {
            let e = r.split(",");
            (a = new Path2D()).rect(parseFloat(e[0]) || 0, parseFloat(e[1]) || 0, parseFloat(e[2]) || 0, parseFloat(e[3]) || 0);
            break;
          }
        case "circle":
          (a = new Path2D()).arc(n("cx"), n("cy"), n("r"), 0, Math.PI * 2);
          break;
        case "ellipse":
          (a = new Path2D()).ellipse(n("cx"), n("cy"), n("rx"), n("ry"), 0, 0, Math.PI * 2);
          break;
        case "line":
          (a = new Path2D()).moveTo(n("x1"), n("y1"));
          a.lineTo(n("x2"), n("y2"));
          break;
        default:
          {
            a = new Path2D();
            let t = r.trim().split(/[\s,]+/).map(Number);
            for (let e = 0; e + 1 < t.length; e += 2) {
              if (e === 0) {
                a.moveTo(t[e], t[e + 1]);
              } else {
                a.lineTo(t[e], t[e + 1]);
              }
            }
            if (e.tagName === "polygon") {
              a.closePath();
            }
          }
      }
      eh.set(e, {
        key: r,
        path: a
      });
      return a;
    };
    let eF = (e, t, a, r, i, n, s, o, l) => {
      let d = t.textTransform;
      let u = (d === "uppercase" ? e.toUpperCase() : d === "lowercase" ? e.toLowerCase() : e).trim();
      if (!u || s <= 0 || o <= 0) {
        return;
      }
      ep.font = `${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`;
      ep.letterSpacing = t.letterSpacing === "normal" ? "0px" : t.letterSpacing;
      ep.textAlign = "left";
      ep.textBaseline = "alphabetic";
      let m = ep.measureText(u);
      if (m.width <= 0) {
        return;
      }
      let c = s / m.width;
      let f = l && Math.abs(c - 1) > 0.15 ? c : 1;
      let p = m.fontBoundingBoxAscent;
      let g = p + m.fontBoundingBoxDescent;
      ep.save();
      ep.translate(i, n + o / 2);
      ep.scale(c, f);
      ep.globalAlpha = r * Math.max(0.4, Math.min(1, Math.sqrt(48 / ((parseFloat(t.fontSize) || 16) * Math.abs(c)))));
      ep.fillStyle = a;
      ep.fillText(u, 0, p - g / 2);
      ep.restore();
    };
    let eV = e => {
      let t = e.getScreenCTM();
      if (!t) {
        return;
      }
      let {
        shapes: a,
        hasTransforms: r
      } = (e => {
        let t = ek.get(e);
        if (t) {
          return t;
        }
        let a = eN(e).has("text");
        let r = e.querySelectorAll(a ? `${eP}, text` : eP);
        let i = [];
        let n = false;
        for (let t = 0; t < r.length; t++) {
          let a = r[t];
          if (a instanceof SVGTextElement) {
            if (a.closest(eM)) {
              continue;
            }
          } else if (a.closest(ez)) {
            continue;
          }
          let s = a;
          let o = false;
          while (s && s !== e) {
            if (s.hasAttribute("transform")) {
              o = true;
              break;
            }
            s = s.parentElement;
          }
          if (o) {
            n = true;
          }
          i.push(a);
        }
        t = {
          shapes: i,
          hasTransforms: n
        };
        ek.set(e, t);
        return t;
      })(e);
      if (a.length === 0) {
        return;
      }
      let i = new Map();
      let n = e => {
        let t = i.get(e);
        if (!t) {
          t = getComputedStyle(e);
          i.set(e, t);
        }
        return t;
      };
      let s = new Map();
      let o = t => {
        if (!t || t === e.parentElement) {
          return 1;
        }
        let a = s.get(t);
        if (a !== undefined) {
          return a;
        }
        let r = parseFloat(n(t).opacity) * o(t.parentElement);
        s.set(t, r);
        return r;
      };
      let l = new Map();
      let d = t => {
        if (!t || t === e) {
          return true;
        }
        let a = l.get(t);
        if (a !== undefined) {
          return a;
        }
        let r = n(t).display !== "none" && d(t.parentElement);
        l.set(t, r);
        return r;
      };
      if (!r) {
        ep.setTransform(t.a * 0.5, t.b * 0.5, t.c * 0.5, t.d * 0.5, t.e * 0.5, (t.f + x) * 0.5);
      }
      for (let e = 0; e < a.length; e++) {
        let i = a[e];
        if (!d(i)) {
          continue;
        }
        let s = n(i);
        if (s.visibility === "hidden") {
          continue;
        }
        let l = o(i);
        if (l <= 0.01) {
          continue;
        }
        if (i instanceof SVGTextElement) {
          if (!eD(s.fill)) {
            continue;
          }
          let e = r ? i.getScreenCTM() : t;
          if (!e) {
            continue;
          }
          let a = i.getBBox();
          ep.setTransform(e.a * 0.5, e.b * 0.5, e.c * 0.5, e.d * 0.5, e.e * 0.5, (e.f + x) * 0.5);
          eF(i.textContent ?? "", s, s.fill, l * parseFloat(s.fillOpacity), a.x, a.y, a.width, a.height, false);
          continue;
        }
        let u = r ? i.getScreenCTM() : t;
        if (!u) {
          continue;
        }
        if (r) {
          ep.setTransform(u.a * 0.5, u.b * 0.5, u.c * 0.5, u.d * 0.5, u.e * 0.5, (u.f + x) * 0.5);
        }
        let m = eD(s.fill);
        let c = parseFloat(s.strokeWidth);
        let f = eD(s.stroke) && c > 0;
        if (!m && !f) {
          continue;
        }
        let p = eB(i, s);
        if (m) {
          ep.globalAlpha = l * parseFloat(s.fillOpacity);
          ep.fillStyle = s.fill;
          ep.fill(p, s.fillRule === "evenodd" ? "evenodd" : "nonzero");
        }
        if (f) {
          ep.globalAlpha = l * parseFloat(s.strokeOpacity);
          ep.strokeStyle = s.stroke;
          ep.lineWidth = c;
          ep.lineCap = s.strokeLinecap;
          ep.lineJoin = s.strokeLinejoin;
          ep.stroke(p);
        }
      }
    };
    let eI = e => {
      let t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
      let a = document.createRange();
      let r = new Map();
      let i = t => {
        if (!t) {
          return 1;
        }
        let a = r.get(t);
        if (a !== undefined) {
          return a;
        }
        let n = (parseFloat(getComputedStyle(t).opacity) || 0) * (t === e ? 1 : i(t.parentElement));
        r.set(t, n);
        return n;
      };
      ep.setTransform(0.5, 0, 0, 0.5, 0, x * 0.5);
      for (let e = t.nextNode(); e; e = t.nextNode()) {
        let t = e.nodeValue ?? "";
        let r = e.parentElement;
        if (!r || !t.trim() || !r.checkVisibility({
          visibilityProperty: true
        })) {
          continue;
        }
        let n = getComputedStyle(r);
        let s = n.webkitTextFillColor && eD(n.webkitTextFillColor) ? n.webkitTextFillColor : n.color;
        if (!eD(s)) {
          continue;
        }
        let o = i(r);
        if (o <= 0.01) {
          continue;
        }
        a.selectNodeContents(e);
        let l = a.getClientRects();
        if (l.length === 1) {
          let e = l[0];
          eF(t, n, s, o, e.left, e.top, e.width, e.height, true);
          continue;
        }
        for (let r of t.matchAll(/\S+/g)) {
          a.setStart(e, r.index);
          a.setEnd(e, r.index + r[0].length);
          let t = a.getBoundingClientRect();
          eF(r[0], n, s, o, t.left, t.top, t.width, t.height, true);
        }
      }
    };
    let eG = (e, t, a) => {
      let r = getComputedStyle(e);
      let i = a ? getComputedStyle(e, a) : r;
      if (a && (i.content === "none" || i.display === "none")) {
        return;
      }
      let n = e.offsetWidth;
      let s = e.offsetHeight;
      if (!n || !s) {
        return;
      }
      let o = (t.left + t.right) / 2;
      let l = (t.top + t.bottom) / 2;
      if (r.transform && r.transform !== "none") {
        var d;
        let e;
        d = r.transform;
        if (!(e = ew.get(d))) {
          e = new DOMMatrix(d);
          if (ew.size > 64) {
            ew.clear();
          }
          ew.set(d, e);
        }
        let t = e;
        ep.setTransform(t.a * 0.5, t.b * 0.5, t.c * 0.5, t.d * 0.5, o * 0.5, (l + x) * 0.5);
      } else {
        ep.setTransform(0.5, 0, 0, 0.5, o * 0.5, (l + x) * 0.5);
      }
      let u = -n / 2;
      let m = -s / 2;
      let c = n;
      let f = s;
      if (a) {
        u += parseFloat(i.left) || 0;
        m += parseFloat(i.top) || 0;
        c = i.width.endsWith("px") ? parseFloat(i.width) || 0 : n - (parseFloat(i.left) || 0) - (parseFloat(i.right) || 0);
        f = i.height.endsWith("px") ? parseFloat(i.height) || 0 : s - (parseFloat(i.top) || 0) - (parseFloat(i.bottom) || 0);
      }
      let p = parseFloat(r.opacity) || 0;
      if (!(p <= 0.01) && (ep.globalAlpha = p, eD(i.backgroundColor) && (ep.fillStyle = i.backgroundColor, ep.fillRect(u, m, c, f)), i.borderStyle !== "none")) {
        let e = parseFloat(i.borderTopWidth);
        if (e > 0 && i.borderTopStyle !== "none" && eD(i.borderTopColor)) {
          ep.fillStyle = i.borderTopColor;
          ep.fillRect(u, m, c, e);
        }
        let t = parseFloat(i.borderBottomWidth);
        if (t > 0 && i.borderBottomStyle !== "none" && eD(i.borderBottomColor)) {
          ep.fillStyle = i.borderBottomColor;
          ep.fillRect(u, m + f - t, c, t);
        }
        let a = parseFloat(i.borderLeftWidth);
        if (a > 0 && i.borderLeftStyle !== "none" && eD(i.borderLeftColor)) {
          ep.fillStyle = i.borderLeftColor;
          ep.fillRect(u, m, a, f);
        }
        let r = parseFloat(i.borderRightWidth);
        if (r > 0 && i.borderRightStyle !== "none" && eD(i.borderRightColor)) {
          ep.fillStyle = i.borderRightColor;
          ep.fillRect(u + c - r, m, r, f);
        }
      }
    };
    let e$ = null;
    let eq = [];
    let ej = [];
    let eW = [];
    let eX = true;
    let eK = true;
    let eY = true;
    let eH = false;
    let eQ = e => e === t || e === a || e === r || e === i || t.contains(e);
    let eZ = e => {
      let t = e.classList;
      return t.contains("eu-tm-hotspot") || t.contains("eu-tm-callout") || t.contains("eu-tm-leader-path") || t.contains("eu-tm-route-tag") || t.contains("eu-tm-telemetry");
    };
    let eJ = new MutationObserver(e => {
      let t = false;
      let a = false;
      for (let r = 0; r < e.length; r++) {
        let i = e[r];
        let n = i.target;
        let s = n.nodeType === 1 ? n : n.parentElement;
        if (!!s && !eQ(s) && !eZ(s)) {
          if (i.type === "childList") {
            t = true;
            a = true;
            let e = s.closest("svg[data-bloom]");
            if (e) {
              ek.delete(e);
            }
          } else if (i.type === "characterData") {
            if (s.closest(eT)) {
              a = true;
            }
          } else if (i.type === "attributes") {
            let e = i.attributeName;
            if (e === "data-bloom" || e === "data-bloom-cover" || e === "data-bloom-occlude" || e === "data-bloom-skip") {
              eb.delete(s);
              t = true;
              a = true;
            } else if (e === "data-lit" || e === "hidden" || e === "inert" || e === "data-theme" || e === "data-fui") {
              t = true;
              a = true;
            } else if (s.closest(eT) && (a = true, e === "class" || e === "transform")) {
              let e = s.closest("svg[data-bloom]");
              if (e) {
                ek.delete(e);
              }
            }
          }
        }
      }
      if (t) {
        eX = true;
        eK = true;
        eY = true;
      } else if (a) {
        eK = true;
        eY = true;
      }
    });
    eJ.observe(g, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
      attributeFilter: ["class", "style", "d", "points", "x", "y", "width", "height", "transform", "data-bloom", "data-bloom-cover", "data-bloom-occlude", "data-bloom-skip", "data-lit", "data-theme", "data-fui", "hidden", "inert"]
    });
    let e0 = new MutationObserver(e => {
      for (let t = 0; t < e.length; t++) {
        let a = e[t];
        if (a.target === document.body && a.type === "childList") {
          eX = true;
          eK = true;
          eY = true;
          break;
        }
      }
    });
    e0.observe(document.body, {
      childList: true
    });
    let e2 = new Map();
    let e1 = g;
    let e3 = e => {
      if (!e || e === e1) {
        return [-Infinity, -Infinity, Infinity, Infinity];
      }
      let t = e2.get(e);
      if (t !== undefined) {
        return t;
      }
      let a = e3(e.parentElement);
      let r = getComputedStyle(e);
      if (a && (r.overflowX !== "visible" || r.overflowY !== "visible")) {
        let t = e.getBoundingClientRect();
        let i = [r.overflowX !== "visible" ? Math.max(a[0], t.left) : a[0], r.overflowY !== "visible" ? Math.max(a[1], t.top) : a[1], r.overflowX !== "visible" ? Math.min(a[2], t.right) : a[2], r.overflowY !== "visible" ? Math.min(a[3], t.bottom) : a[3]];
        a = i[0] < i[2] && i[1] < i[3] ? i : null;
      }
      e2.set(e, a);
      return a;
    };
    let e4 = window.scrollX;
    let e6 = window.scrollY;
    let e5 = "";
    let e8 = false;
    let e7 = 0;
    let e9 = e => {
      if (e !== e8) {
        e8 = e;
        a.style.opacity = e ? "" : "0";
      }
    };
    let te = () => {
      let e = e$ ?? t;
      if (a.parentElement !== e) {
        e.append(a, r, i);
      }
      let n = (e$ ?? g).getBoundingClientRect();
      let s = n.left + (e$ ? e$.clientLeft : 0);
      let o = n.top + (e$ ? e$.clientTop : 0);
      let l = `translate3d(${Math.round(-s)}px, ${Math.round(-o - x)}px, 0)`;
      if (l !== e5) {
        e5 = l;
        a.style.transform = l;
      }
      e4 = window.scrollX;
      e6 = window.scrollY;
    };
    let tt = e => {
      if (e.target && e.target !== document && e.target !== window && e.target !== document.documentElement) {
        eK = true;
        eY = true;
        return;
      }
      let t = Math.abs(window.scrollY - e6);
      let a = Math.abs(window.scrollX - e4);
      if (t >= x * 0.65 || a >= 4) {
        eK = true;
        eY = true;
      } else if (eq.length > 0 || eH) {
        if (e7) {
          window.clearTimeout(e7);
        }
        e7 = window.setTimeout(() => {
          e7 = 0;
          if (Math.abs(window.scrollY - e6) > 2 || Math.abs(window.scrollX - e4) > 2) {
            eK = true;
            eY = true;
          }
        }, 140);
      }
    };
    window.addEventListener("scroll", tt, {
      passive: true,
      capture: true
    });
    let ta = 0;
    let tr = false;
    let ti = false;
    let tn = true;
    let ts = false;
    let to = 0;
    let tl = 1;
    let td = () => {
      if (!tr && !ta) {
        ta = requestAnimationFrame(tc);
      }
    };
    let tu = (0, ef.subscribeBloomCanvasEvents)({
      onRegister: () => {
        eX = true;
        eY = true;
        if (!tr && !ts) {
          if (ta) {
            cancelAnimationFrame(ta);
            ta = 0;
          }
          ta = requestAnimationFrame(tc);
        }
      },
      onDirty: () => {
        eY = true;
      }
    });
    let tm = () => {
      ti = true;
      eY = true;
    };
    window.addEventListener("resize", tm);
    let tc = e => {
      ta = 0;
      if (!tr) {
        ts = true;
        if (!document.hidden) {
          if (!h.matches && e - to >= 41.666666666666664) {
            to = e;
            let t = (tl = eR(tl + 1)) & 127;
            let a = tl >>> 8 & 127;
            i.style.transform = `translate3d(-${t}px, -${a}px, 0)`;
          }
          if (ti) {
            ti = false;
            let e = `${v}x${w}`;
            P();
            if (`${v}x${w}` !== e) {
              P();
              M();
              z.resize([S, T]);
              ec.width = S;
              ec.height = T;
              es();
              eo();
              ee();
              eK = true;
              eY = true;
            }
          }
          let a = !eX && eq.some(e => !(0, ef.isRegisteredBloomCanvas)(e));
          if (eY || eK || eX || (0, ef.hasDirtyBloomCanvas)() || a) {
            eY = false;
            try {
              (() => {
                if (eX) {
                  (() => {
                    let e;
                    eX = false;
                    let t = e$;
                    let a = ((e$ = (e = g.querySelector(e_) ?? document.querySelector(e_)) && e.isConnected && e.getClientRects().length ? e : null) ?? g).querySelectorAll(eT);
                    let r = [];
                    let i = [];
                    if (e$ && e$.matches(eT)) {
                      if (e$ instanceof HTMLCanvasElement) {
                        r.push(e$);
                      } else {
                        i.push(e$);
                      }
                    }
                    for (let e = 0; e < a.length; e++) {
                      let t = a[e];
                      if (t instanceof HTMLCanvasElement) {
                        r.push(t);
                      } else {
                        i.push(t);
                      }
                    }
                    eq = r;
                    ej = i;
                    eW = e$ ? [] : Array.from(g.querySelectorAll(".eu-topbar, [data-bloom-occlude]"));
                    if (e$ !== t) {
                      eK = true;
                      (0, ef.requestAllBloomCanvasRepaints)();
                    }
                  })();
                }
                e2 = new Map();
                e1 = e$ ?? g;
                let e = -x;
                let t = [];
                if (!e$ && eW.length > 0) {
                  for (let a = 0; a < eW.length; a++) {
                    let r = eW[a];
                    let i = r.getBoundingClientRect();
                    if (!i.width || !i.height) {
                      continue;
                    }
                    let n = getComputedStyle(r).position;
                    let s = (n === "sticky" || n === "fixed") && i.top <= 1;
                    let o = s ? -x : i.top;
                    if (s && i.left <= 2 && i.right >= v - 2) {
                      e = Math.max(e, i.bottom);
                    }
                    t.push({
                      left: i.left,
                      top: o,
                      right: i.right,
                      bottom: i.bottom
                    });
                  }
                }
                let a = [];
                for (let t = 0; t < eq.length && a.length < 16; t++) {
                  let r = eq[t];
                  if (!r.width || !r.height) {
                    continue;
                  }
                  let i = r.getBoundingClientRect();
                  if (i.bottom < -x || i.top > w + x || i.right < 0 || i.left > v || i.width === 0 || i.height === 0 || r.closest("[inert], [hidden]")) {
                    continue;
                  }
                  let n = e3(r.parentElement);
                  if (!n) {
                    continue;
                  }
                  let s = Math.max(n[0], 0);
                  let o = Math.max(n[1], e, -x);
                  let l = Math.min(n[2], v);
                  let d = Math.min(n[3], w + x);
                  if (!(i.right <= s) && !(i.left >= l) && !(i.bottom <= o) && !(i.top >= d)) {
                    a.push({
                      el: r,
                      rect: i,
                      clip: [s, o, l, d]
                    });
                  }
                }
                if (eH && (Math.abs(window.scrollY - e6) > 0.5 || Math.abs(window.scrollX - e4) > 0.5)) {
                  eK = true;
                }
                if (eK) {
                  eK = false;
                  eO = new Map();
                  let e = [];
                  for (let t = 0; t < ej.length; t++) {
                    let a = ej[t];
                    let r = a.getBoundingClientRect();
                    if (r.bottom < -x || r.top > w + x || r.right < 0 || r.left > v || r.width === 0 && r.height === 0 || a.closest("[inert], [hidden]")) {
                      continue;
                    }
                    let i = e3(a.parentElement);
                    if (!i || r.right <= i[0] || r.left >= i[2] || r.bottom <= i[1] || r.top >= i[3]) {
                      continue;
                    }
                    let n = Number.isFinite(i[0]) || Number.isFinite(i[1]) || Number.isFinite(i[2]) || Number.isFinite(i[3]);
                    let s = n ? `${Math.round(Math.max(i[0], -1))},${Math.round(Math.max(i[1], -x - 1))},${Math.round(Math.min(i[2], v + 1))},${Math.round(Math.min(i[3], w + x + 1))}` : "";
                    e.push({
                      el: a,
                      r,
                      clipKey: s,
                      clip: n ? i : null
                    });
                  }
                  if (e.length > 0) {
                    eH = true;
                    ep.setTransform(1, 0, 0, 1, 0, 0);
                    ep.globalAlpha = 1;
                    ep.fillStyle = "#000";
                    ep.fillRect(0, 0, S, T);
                    let a = "";
                    let r = false;
                    for (let t = 0; t < e.length; t++) {
                      let i = e[t];
                      if (i.clipKey !== a && (r && (ep.restore(), r = false), a = i.clipKey, i.clip)) {
                        ep.save();
                        let e = Math.max(i.clip[0], -1);
                        let t = Math.max(i.clip[1], -x - 1);
                        let a = Math.min(i.clip[2], v + 1);
                        let n = Math.min(i.clip[3], w + x + 1);
                        ep.setTransform(1, 0, 0, 1, 0, 0);
                        ep.beginPath();
                        ep.rect(e * 0.5, (t + x) * 0.5, (a - e) * 0.5, (n - t) * 0.5);
                        ep.clip();
                        r = true;
                      }
                      let n = i.el;
                      if (n instanceof SVGSVGElement) {
                        eV(n);
                      } else if (n instanceof HTMLElement) {
                        let e = eN(n);
                        let t = e.has("::before") ? "::before" : e.has("::after") ? "::after" : "";
                        let a = e.has("text");
                        if (t) {
                          eG(n, i.r, t);
                        } else if (!a || e.has("box")) {
                          eG(n, i.r, "");
                        }
                        if (a) {
                          eI(n);
                        }
                      }
                    }
                    if (r) {
                      ep.restore();
                    }
                    if (t.length > 0) {
                      ep.setTransform(1, 0, 0, 1, 0, 0);
                      ep.globalAlpha = 1;
                      ep.fillStyle = "#000";
                      for (let e = 0; e < t.length; e++) {
                        let a = t[e];
                        ep.fillRect(a.left * 0.5, (a.top + x) * 0.5, (a.right - a.left) * 0.5, (a.bottom - a.top) * 0.5);
                      }
                    }
                    p.queue.copyExternalImageToTexture({
                      source: ec
                    }, {
                      texture: o
                    }, [S, T]);
                  } else {
                    eH = false;
                  }
                }
                if (!eH && a.length === 0) {
                  e9(false);
                  te();
                  return;
                }
                let r = eE[b];
                let i = +(b === "mono");
                let n = [];
                for (let e = 0; e < a.length; e++) {
                  let t = a[e];
                  let {
                    entry: s,
                    bg: o
                  } = em(t.el, e);
                  let l = (0, ef.isRegisteredBloomCanvas)(t.el);
                  let d = !l || (0, ef.consumeDirtyBloomCanvas)(t.el);
                  if (!!l && !d && !s.uploaded) {
                    (0, ef.requestBloomCanvasRepaint)(t.el);
                    d = (0, ef.consumeDirtyBloomCanvas)(t.el);
                  }
                  if (d || !s.uploaded) {
                    try {
                      p.queue.copyExternalImageToTexture({
                        source: t.el
                      }, {
                        texture: s.tex
                      }, [s.w, s.h]);
                      s.uploaded = true;
                    } catch {
                      if (!s.uploaded) {
                        continue;
                      }
                    }
                  }
                  Q[0] = t.rect.left / v;
                  Q[1] = (t.rect.top + x) / k;
                  Q[2] = t.rect.right / v;
                  Q[3] = (t.rect.bottom + x) / k;
                  Q[4] = r.knee[0];
                  Q[5] = r.knee[1];
                  Q[6] = r.chroma;
                  Q[7] = i;
                  p.queue.writeBuffer(U[e], 0, Q);
                  let u = Math.max(0, Math.min(S, Math.floor(t.clip[0] * 0.5)));
                  let m = Math.max(0, Math.min(T, Math.floor((t.clip[1] + x) * 0.5)));
                  let c = Math.max(u, Math.min(S, Math.ceil(t.clip[2] * 0.5)));
                  let f = Math.max(m, Math.min(T, Math.ceil((t.clip[3] + x) * 0.5)));
                  if (c > u && f > m) {
                    n.push({
                      bg: o,
                      sx: u,
                      sy: m,
                      sw: c - u,
                      sh: f - m
                    });
                  }
                }
                let s = p.createCommandEncoder({
                  label: "post-frame"
                });
                {
                  let e = s.beginRenderPass({
                    colorAttachments: [{
                      view: ea[0],
                      loadOp: "clear",
                      storeOp: "store",
                      clearValue: {
                        r: 0,
                        g: 0,
                        b: 0,
                        a: 1
                      }
                    }]
                  });
                  if (eH) {
                    e.setPipeline(q);
                    e.setBindGroup(0, m);
                    e.draw(3);
                  }
                  if (n.length > 0) {
                    e.setPipeline(j);
                    for (let t = 0; t < n.length; t++) {
                      let a = n[t];
                      e.setScissorRect(a.sx, a.sy, a.sw, a.sh);
                      e.setBindGroup(0, a.bg);
                      e.draw(6);
                    }
                  }
                  e.end();
                }
                for (let e = 0; e < 4; e++) {
                  let t = s.beginRenderPass({
                    colorAttachments: [{
                      view: ea[e + 1],
                      loadOp: "clear",
                      storeOp: "store",
                      clearValue: {
                        r: 0,
                        g: 0,
                        b: 0,
                        a: 1
                      }
                    }]
                  });
                  t.setPipeline(W);
                  t.setBindGroup(0, ei[e]);
                  t.draw(3);
                  t.end();
                }
                {
                  let e = s.beginRenderPass({
                    colorAttachments: [{
                      view: u,
                      loadOp: "clear",
                      storeOp: "store",
                      clearValue: {
                        r: 0,
                        g: 0,
                        b: 0,
                        a: 1
                      }
                    }]
                  });
                  e.setPipeline(X);
                  e.setBindGroup(0, c);
                  e.draw(3);
                  e.end();
                }
                {
                  let e = s.beginRenderPass({
                    colorAttachments: [{
                      view: _.getCurrentTexture().createView(),
                      loadOp: "clear",
                      storeOp: "store",
                      clearValue: {
                        r: 0,
                        g: 0,
                        b: 0,
                        a: 1
                      }
                    }]
                  });
                  e.setPipeline(K);
                  e.setBindGroup(0, f);
                  e.draw(3);
                  e.end();
                }
                p.queue.submit([s.finish()]);
                e9(true);
                te();
              })();
            } catch (e) {
              ts = false;
              tf();
              s(e instanceof Error ? e.message : String(e));
              return;
            }
            if (tn) {
              tn = false;
              t.setAttribute("data-ready", "");
            }
          }
        }
        ts = false;
        td();
      }
    };
    (0, ef.requestAllBloomCanvasRepaints)();
    td();
    let tf = () => {
      tr = true;
      if (ta) {
        cancelAnimationFrame(ta);
      }
      ta = 0;
      if (e7) {
        window.clearTimeout(e7);
      }
      tu();
      eJ.disconnect();
      e0.disconnect();
      window.removeEventListener("resize", tm);
      window.removeEventListener("scroll", tt, {
        capture: true
      });
      t.removeAttribute("data-ready");
    };
    e.lost.then(e => {
      if (!tr) {
        tf();
        s(e.message || "device lost");
      }
    });
    return {
      setMode(e) {
        if (e !== b) {
          b = e;
          ee();
          eX = true;
          eK = true;
          eY = true;
          (0, ef.requestAllBloomCanvasRepaints)();
        }
      },
      stop() {
        tf();
        es();
        for (let e of ed) {
          e.destroy();
        }
        ed.clear();
        L.destroy();
        R.destroy();
        N.destroy();
        for (let e of U) {
          e.destroy();
        }
        e.dispose();
      }
    };
  }
  e.s(["startPost", 0, eD], 73723);
})(__e);
export type PostMode = "modern" | "mono";
export type PostHandle = { setMode: (m: PostMode) => void; stop: () => void };
export const startPost: (layer: HTMLElement, light: HTMLCanvasElement, vignette: HTMLElement, grain: HTMLElement, mode: PostMode, onLost: (reason: string) => void) => Promise<PostHandle> = __x.startPost;
