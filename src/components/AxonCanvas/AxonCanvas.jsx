import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import './AxonCanvas.css';

/**
 * Generates a 64x64 soft grey spherical matcap texture procedurally
 * so particle shading has zero external network dependencies.
 */
function createSphericalMatcapTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const center = size / 2;
  const grad = ctx.createRadialGradient(
    center * 0.82,
    center * 0.78,
    size * 0.04,
    center,
    center,
    center
  );
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.32, 'rgba(210, 210, 220, 0.92)');
  grad.addColorStop(0.68, 'rgba(130, 130, 145, 0.45)');
  grad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(center, center, center, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Fluid shaders (256x256 velocity, curl, vorticity, divergence, pressure, gradient)
const SPLAT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float uAspect;
  uniform vec2 uPoint;
  uniform vec3 uValue;
  uniform float uRadius;

  void main() {
    vec2 p = vUv - uPoint;
    p.x *= uAspect;
    float splat = exp(-dot(p, p) / uRadius);
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat * uValue, 1.0);
  }
`;

const CURL_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).y;
    float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).y;
    float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform vec2 uTexelSize;
  uniform float uCurlStrength;
  uniform float uDt;

  void main() {
    float L = texture2D(uCurl, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uCurl, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uCurl, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uCurl, vUv - vec2(0.0, uTexelSize.y)).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= uCurlStrength * C;
    force.y *= -1.0;

    vec2 vel = texture2D(uVelocity, vUv).xy;
    vel += force * uDt;
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const DIVERGENCE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
    float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const PRESSURE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  uniform vec2 uTexelSize;
  uniform float uDissipation;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    float div = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - div) * 0.25 * uDissipation;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  uniform vec2 uTexelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
    vec2 vel = texture2D(uVelocity, vUv).xy;
    vel.xy -= vec2(R - L, T - B) * 0.5;
    gl_FragColor = vec4(vel, 0.0, 1.0);
  }
`;

const ADVECT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 uTexelSize;
  uniform float uDt;
  uniform float uDissipation;

  void main() {
    vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
    vec4 result = texture2D(uSource, coord);
    gl_FragColor = result * uDissipation;
  }
`;

// Particle GPU simulation shader: organic hollow twisted ring SDF + curl noise + fluid turbulence + spring-back
const PARTICLE_SIM_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uPosition;
  uniform sampler2D uOrigin;
  uniform sampler2D uVelocityFluid;
  uniform float uTime;
  uniform float uDt;
  uniform vec2 uMouse;
  uniform float uMouseActive;

  // Simplex-like 3D noise helpers for curl noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  vec3 curlNoise(vec3 p) {
    const float e = 0.1;
    float n1 = snoise(vec3(p.x, p.y + e, p.z));
    float n2 = snoise(vec3(p.x, p.y - e, p.z));
    float n3 = snoise(vec3(p.x, p.y, p.z + e));
    float n4 = snoise(vec3(p.x, p.y, p.z - e));
    float n5 = snoise(vec3(p.x + e, p.y, p.z));
    float n6 = snoise(vec3(p.x - e, p.y, p.z));
    float x = (n1 - n2) - (n3 - n4);
    float y = (n3 - n4) - (n5 - n6);
    float z = (n5 - n6) - (n1 - n2);
    return normalize(vec3(x, y, z) + 0.0001);
  }

  // Organic hollow twisted ring SDF
  float twistedRingSDF(vec3 p) {
    float angle = atan(p.y, p.x);
    float twist = sin(angle * 3.0 + uTime * 0.35) * 0.14;
    float rMajor = 0.62 + 0.08 * cos(angle * 2.0 - uTime * 0.25);
    vec2 q = vec2(length(p.xy) - rMajor, p.z + twist);
    float rMinor = 0.20 + 0.045 * sin(angle * 5.0 + uTime * 0.4);
    // Hollow shell bias
    return abs(length(q) - rMinor) - 0.025;
  }

  vec3 calcSDFNormal(vec3 p) {
    const float h = 0.015;
    return normalize(vec3(
      twistedRingSDF(p + vec3(h, 0.0, 0.0)) - twistedRingSDF(p - vec3(h, 0.0, 0.0)),
      twistedRingSDF(p + vec3(0.0, h, 0.0)) - twistedRingSDF(p - vec3(0.0, h, 0.0)),
      twistedRingSDF(p + vec3(0.0, 0.0, h)) - twistedRingSDF(p - vec3(0.0, 0.0, h))
    ) + 0.0001);
  }

  void main() {
    vec4 posData = texture2D(uPosition, vUv);
    vec3 pos = posData.xyz;
    vec3 origin = texture2D(uOrigin, vUv).xyz;

    // Sample 2D fluid velocity mapped to particle XY space
    vec2 fluidUv = clamp(pos.xy * 0.45 + 0.5, 0.01, 0.99);
    vec2 fluidVel = texture2D(uVelocityFluid, fluidUv).xy;

    // SDF surface attraction + normal tangent flow
    float dist = twistedRingSDF(pos);
    vec3 normal = calcSDFNormal(pos);
    vec3 tangent = cross(normal, vec3(0.0, 0.0, 1.0));

    // Organic curl noise
    vec3 curl = curlNoise(pos * 1.6 + vec3(uTime * 0.12));

    // Spring-back to origin on the sculpted ring (1-2s settle)
    vec3 toOrigin = (origin - pos) * 1.45;
    vec3 sdfPull = -normal * dist * 2.2;

    // Fluid turbulence from cursor
    vec3 fluidForce = vec3(fluidVel.x, fluidVel.y, length(fluidVel) * 0.35) * 0.55;

    // Direct cursor radial ripple
    vec2 dMouse = pos.xy - (uMouse * 0.9);
    float mDist = length(dMouse);
    vec3 mouseForce = vec3(0.0);
    if (uMouseActive > 0.01 && mDist < 0.55) {
      float falloff = (1.0 - mDist / 0.55);
      mouseForce = normalize(vec3(dMouse, 0.25)) * falloff * uMouseActive * 1.25;
    }

    vec3 vel = toOrigin + sdfPull + curl * 0.16 + tangent * 0.08 + fluidForce + mouseForce;
    pos += vel * min(uDt, 0.033);

    gl_FragColor = vec4(pos, 1.0);
  }
`;

const PARTICLE_RENDER_VERT = /* glsl */ `
  uniform sampler2D uPosition;
  uniform float uPointSize;
  uniform float uPixelRatio;

  attribute float aSeed;
  varying float vSeed;
  varying float vDepth;

  void main() {
    vSeed = aSeed;
    vec3 pos = texture2D(uPosition, position.xy).xyz;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vDepth = -mvPosition.z;
    gl_PointSize = uPointSize * uPixelRatio * (3.8 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_RENDER_FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uMatcap;
  varying float vSeed;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord;
    vec4 matcap = texture2D(uMatcap, uv);
    if (matcap.a < 0.04) discard;

    // Sparse lavender (#aa88ff) highlights among white/grey particles
    vec3 whiteGrey = mix(vec3(0.54, 0.54, 0.58), vec3(0.92, 0.92, 0.95), fract(vSeed * 13.37));
    vec3 lavender = vec3(0.667, 0.533, 1.0); // #aa88ff
    float isLavender = step(0.88, fract(vSeed * 91.73));
    vec3 baseColor = mix(whiteGrey, lavender, isLavender);

    float alpha = matcap.a * mix(0.28, 0.72, isLavender);
    gl_FragColor = vec4(baseColor * matcap.rgb, alpha);
  }
`;

export default function AxonCanvas() {
  const containerRef = useRef(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window && window.innerWidth < 1024;
    const texSize = isMobile ? 128 : 512; // 16,384 on mobile, 262,144 on desktop
    const fluidSize = isMobile ? 128 : 256;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const gl = renderer.getContext();
    const isWebGL2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
    const hasFloat = isWebGL2
      ? Boolean(gl.getExtension('EXT_color_buffer_float'))
      : Boolean(gl.getExtension('OES_texture_float'));
    const hasHalfFloat = isWebGL2
      ? Boolean(gl.getExtension('EXT_color_buffer_half_float') || hasFloat)
      : Boolean(gl.getExtension('OES_texture_half_float'));

    if (!hasFloat && !hasHalfFloat) {
      renderer.dispose();
      setFallbackMode(true);
      return;
    }

    const simType = hasHalfFloat ? THREE.HalfFloatType : THREE.FloatType;

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Original AXON Camera
    const camera = new THREE.PerspectiveCamera(
      30,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    const baseCamPos = new THREE.Vector3(-1.17, 0, 6);
    camera.position.copy(baseCamPos);
    camera.lookAt(0, 0, 0);

    const scene = new THREE.Scene();

    // Generate organic hollow twisted ring origin positions + randomized initial positions
    const count = texSize * texSize;
    const originData = new Float32Array(count * 4);
    const initData = new Float32Array(count * 4);

    for (let i = 0; i < count; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * Math.PI * 2;
      const twist = Math.sin(u * 3.0) * 0.14;
      const rMajor = 0.62 + 0.08 * Math.cos(u * 2.0);
      const rMinor = 0.20 + 0.045 * Math.sin(u * 5.0) + (Math.random() - 0.5) * 0.045;

      const x = (rMajor + rMinor * Math.cos(v)) * Math.cos(u);
      const y = (rMajor + rMinor * Math.cos(v)) * Math.sin(u);
      const z = rMinor * Math.sin(v) - twist;

      const idx = i * 4;
      originData[idx] = x;
      originData[idx + 1] = y;
      originData[idx + 2] = z;
      originData[idx + 3] = 1.0;

      // Start from randomized cloud positions so the sculpture forms organically
      initData[idx] = (Math.random() - 0.5) * 3.6;
      initData[idx + 1] = (Math.random() - 0.5) * 3.6;
      initData[idx + 2] = (Math.random() - 0.5) * 3.6;
      initData[idx + 3] = 1.0;
    }

    const originTex = new THREE.DataTexture(originData, texSize, texSize, THREE.RGBAFormat, THREE.FloatType);
    originTex.needsUpdate = true;

    const initTex = new THREE.DataTexture(initData, texSize, texSize, THREE.RGBAFormat, THREE.FloatType);
    initTex.needsUpdate = true;

    const makeRT = (w, h, type = simType) =>
      new THREE.WebGLRenderTarget(w, h, {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        format: THREE.RGBAFormat,
        type,
        depthBuffer: false,
        stencilBuffer: false,
      });

    const makeFluidRT = (w, h) =>
      new THREE.WebGLRenderTarget(w, h, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: simType,
        depthBuffer: false,
        stencilBuffer: false,
      });

    // Ping-pong particle position targets
    let posA = makeRT(texSize, texSize, THREE.FloatType);
    let posB = makeRT(texSize, texSize, THREE.FloatType);

    // Fluid targets (256x256 velocity, divergence, curl, pressure)
    let velA = makeFluidRT(fluidSize, fluidSize);
    let velB = makeFluidRT(fluidSize, fluidSize);
    let pressA = makeFluidRT(fluidSize, fluidSize);
    let pressB = makeFluidRT(fluidSize, fluidSize);
    const curlRT = makeFluidRT(fluidSize, fluidSize);
    const divRT = makeFluidRT(fluidSize, fluidSize);

    const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadScene = new THREE.Scene();
    const quadMesh = new THREE.Mesh(quadGeo, new THREE.MeshBasicMaterial());
    quadScene.add(quadMesh);

    const texelSize = new THREE.Vector2(1 / fluidSize, 1 / fluidSize);

    const copyMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform sampler2D uTex;
        void main() { gl_FragColor = texture2D(uTex, vUv); }
      `,
      uniforms: { uTex: { value: initTex } },
    });

    // Seed posA with randomized initial cloud
    quadMesh.material = copyMat;
    renderer.setRenderTarget(posA);
    renderer.render(quadScene, orthoCam);
    renderer.setRenderTarget(null);

    const splatMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: SPLAT_FRAG,
      uniforms: {
        uTarget: { value: null },
        uAspect: { value: container.clientWidth / container.clientHeight },
        uPoint: { value: new THREE.Vector2(0.5, 0.5) },
        uValue: { value: new THREE.Vector3() },
        uRadius: { value: 0.004 },
      },
    });

    const curlMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: CURL_FRAG,
      uniforms: { uVelocity: { value: null }, uTexelSize: { value: texelSize } },
    });

    const vorticityMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: VORTICITY_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uCurl: { value: curlRT.texture },
        uTexelSize: { value: texelSize },
        uCurlStrength: { value: 30.0 },
        uDt: { value: 1 / 60 },
      },
    });

    const divergenceMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: DIVERGENCE_FRAG,
      uniforms: { uVelocity: { value: null }, uTexelSize: { value: texelSize } },
    });

    const pressureMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: PRESSURE_FRAG,
      uniforms: {
        uPressure: { value: null },
        uDivergence: { value: divRT.texture },
        uTexelSize: { value: texelSize },
        uDissipation: { value: 0.95 },
      },
    });

    const gradientMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: GRADIENT_SUBTRACT_FRAG,
      uniforms: {
        uPressure: { value: null },
        uVelocity: { value: null },
        uTexelSize: { value: texelSize },
      },
    });

    const advectMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: ADVECT_FRAG,
      uniforms: {
        uVelocity: { value: null },
        uSource: { value: null },
        uTexelSize: { value: texelSize },
        uDt: { value: 1 / 60 },
        uDissipation: { value: 0.98 },
      },
    });

    const simMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: PARTICLE_SIM_FRAG,
      uniforms: {
        uPosition: { value: null },
        uOrigin: { value: originTex },
        uVelocityFluid: { value: null },
        uTime: { value: 0 },
        uDt: { value: 1 / 60 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uMouseActive: { value: 0 },
      },
    });

    // Particle geometry (UV lookup into position texture)
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const x = (i % texSize) / texSize + 0.5 / texSize;
      const y = Math.floor(i / texSize) / texSize + 0.5 / texSize;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = 0;
      seeds[i] = Math.random();
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const matcapTex = createSphericalMatcapTexture();
    const pMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_RENDER_VERT,
      fragmentShader: PARTICLE_RENDER_FRAG,
      uniforms: {
        uPosition: { value: posA.texture },
        uMatcap: { value: matcapTex },
        uPointSize: { value: isMobile ? 2.8 : 2.1 },
        uPixelRatio: { value: dpr },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(pGeo, pMat);
    const particleGroup = new THREE.Group();
    particleGroup.add(points);

    // Original AXON Particle Group transform
    const deg = THREE.MathUtils.degToRad;
    if (isMobile) {
      particleGroup.position.set(0.0, 0.12, -1.2);
      particleGroup.scale.set(3.4, 3.4, 4.0);
    } else {
      particleGroup.position.set(0.343, 0.16, -1);
      particleGroup.scale.set(5, 5, 6);
    }
    particleGroup.rotation.set(deg(-28.4), deg(390), deg(4.92));
    scene.add(particleGroup);

    // Pointer & touch tracking
    const pointer = { x: 0, y: 0, prevX: 0, prevY: 0, dx: 0, dy: 0, active: 0 };
    const updatePointer = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
      pointer.dx = (nx - pointer.x) * 18.0;
      pointer.dy = (ny - pointer.y) * 18.0;
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = 1.0;
    };

    const onMouseMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchStart = (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      splatMat.uniforms.uAspect.value = w / h;
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.033);
      const elapsed = clock.elapsedTime;

      // 1. Splat cursor velocity into fluid
      if (Math.abs(pointer.dx) > 0.001 || Math.abs(pointer.dy) > 0.001) {
        splatMat.uniforms.uTarget.value = velA.texture;
        splatMat.uniforms.uPoint.value.set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
        splatMat.uniforms.uValue.value.set(pointer.dx, pointer.dy, 0);
        quadMesh.material = splatMat;
        renderer.setRenderTarget(velB);
        renderer.render(quadScene, orthoCam);
        [velA, velB] = [velB, velA];
      }
      pointer.dx *= 0.82;
      pointer.dy *= 0.82;
      pointer.active *= 0.94;

      // 2. Fluid Curl & Vorticity
      curlMat.uniforms.uVelocity.value = velA.texture;
      quadMesh.material = curlMat;
      renderer.setRenderTarget(curlRT);
      renderer.render(quadScene, orthoCam);

      vorticityMat.uniforms.uVelocity.value = velA.texture;
      vorticityMat.uniforms.uDt.value = dt || 1 / 60;
      quadMesh.material = vorticityMat;
      renderer.setRenderTarget(velB);
      renderer.render(quadScene, orthoCam);
      [velA, velB] = [velB, velA];

      // 3. Divergence
      divergenceMat.uniforms.uVelocity.value = velA.texture;
      quadMesh.material = divergenceMat;
      renderer.setRenderTarget(divRT);
      renderer.render(quadScene, orthoCam);

      // 4. Pressure (5 Jacobi iterations)
      quadMesh.material = pressureMat;
      for (let i = 0; i < 5; i++) {
        pressureMat.uniforms.uPressure.value = pressA.texture;
        renderer.setRenderTarget(pressB);
        renderer.render(quadScene, orthoCam);
        [pressA, pressB] = [pressB, pressA];
      }

      // 5. Gradient Subtraction
      gradientMat.uniforms.uPressure.value = pressA.texture;
      gradientMat.uniforms.uVelocity.value = velA.texture;
      quadMesh.material = gradientMat;
      renderer.setRenderTarget(velB);
      renderer.render(quadScene, orthoCam);
      [velA, velB] = [velB, velA];

      // 6. Velocity Advection (dissipation 0.98)
      advectMat.uniforms.uVelocity.value = velA.texture;
      advectMat.uniforms.uSource.value = velA.texture;
      advectMat.uniforms.uDt.value = dt || 1 / 60;
      advectMat.uniforms.uDissipation.value = 0.98;
      quadMesh.material = advectMat;
      renderer.setRenderTarget(velB);
      renderer.render(quadScene, orthoCam);
      [velA, velB] = [velB, velA];

      // 7. Particle Position Simulation
      simMat.uniforms.uPosition.value = posA.texture;
      simMat.uniforms.uVelocityFluid.value = velA.texture;
      simMat.uniforms.uTime.value = elapsed;
      simMat.uniforms.uDt.value = dt || 1 / 60;
      simMat.uniforms.uMouse.value.set(pointer.x, pointer.y);
      simMat.uniforms.uMouseActive.value = pointer.active;
      quadMesh.material = simMat;
      renderer.setRenderTarget(posB);
      renderer.render(quadScene, orthoCam);
      [posA, posB] = [posB, posA];

      // 8. Subtle camera gaze & render main scene
      camera.position.x += (baseCamPos.x + pointer.x * 0.18 - camera.position.x) * 0.04;
      camera.position.y += (baseCamPos.y + pointer.y * 0.12 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      particleGroup.rotation.z = deg(4.92) + Math.sin(elapsed * 0.15) * 0.04;

      pMat.uniforms.uPosition.value = posA.texture;
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);

      posA.dispose();
      posB.dispose();
      velA.dispose();
      velB.dispose();
      pressA.dispose();
      pressB.dispose();
      curlRT.dispose();
      divRT.dispose();
      originTex.dispose();
      initTex.dispose();
      matcapTex.dispose();
      pGeo.dispose();
      pMat.dispose();
      quadGeo.dispose();
      copyMat.dispose();
      splatMat.dispose();
      curlMat.dispose();
      vorticityMat.dispose();
      divergenceMat.dispose();
      pressureMat.dispose();
      gradientMat.dispose();
      advectMat.dispose();
      simMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="axon-canvas-fallback" aria-hidden="true">
        <div className="axon-fallback-ring" />
      </div>
    );
  }

  return <div ref={containerRef} className="axon-canvas-container" aria-hidden="true" />;
}

