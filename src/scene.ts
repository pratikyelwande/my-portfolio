import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  OrthographicCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three'

// One point cloud, laid out in bands of roughly equal spacing. The shader
// moves the bands over the surface, so no vertex buffers change per frame.
function surface() {
  const points: number[] = []
  const bands = 124
  for (let i = 0; i < bands; i++) {
    const latitude = ((i + 0.5) / bands - 0.5) * Math.PI
    const count = Math.round(2.65 * bands * Math.cos(latitude))
    for (let j = 0; j < count; j++) {
      points.push(latitude, (j / count) * 2 * Math.PI, ((i * 97 + j * 29) % 73) / 73)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(points), 3))
  return geometry
}

const vertexShader = /* glsl */ `
  uniform float time;
  uniform float scale;
  varying vec3 tint;
  mat2 rotate(float a) {
    return mat2(cos(a), sin(a), -sin(a), cos(a));
  }
  void main() {
    float lat = position.x;
    float lon = position.y + time * .06;
    float seed = position.z;
    vec3 p = vec3(cos(lat)*cos(lon), sin(lat), cos(lat)*sin(lon));

    // Warp longitudes and latitudes into flowing, wind-like ridges.
    float wave = sin(5.*p.x + 3.*p.z + time*.22) * .17
      + sin(5.*p.z - 3.*p.y + time*.12) * .13
      + sin(9.*p.x + 6.*p.y - time*.18) * .065;
    float a = lat + wave * cos(lat);
    p = vec3(cos(a)*cos(lon), sin(a), cos(a)*sin(lon));
    p.yz = rotate(.14 + sin(2.7*p.x + time*.16) * .26) * p.yz;
    p.xy = rotate(.21 + .24 * p.z) * p.xy;

    float ridge = .5 + .5 * sin(17.*lat + 3.*p.x + time*.24);
    float radius = .925 + .032 * sin(7.*p.x + 5.*p.y - 3.*p.z + time*.23)
      + .017 * cos(9.*p.z + 5.*p.y + time*.28) + .02 * ridge;
    float edge = pow(1. - abs(p.z), 2.);
    float light = .34 + .85*ridge + .17*seed + .2*wave;
    light *= .14 + .86*smoothstep(-.25, .25, p.z);
    light += edge*.32;
    float hue = smoothstep(-.7, .8, p.y - p.x * .48 + wave);
    vec3 base = mix(vec3(.24,.88,.68), vec3(.54,.48,.98), hue);
    tint = mix(base * .66, base + vec3(.12,.08,.10), ridge) * light;
    gl_Position = vec4(p.xy * radius, 0., 1.);
    gl_PointSize = max(1., (1.53 + 1.16*ridge + .27*seed - .78*edge) * scale);
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 tint;
  void main() {
    float r = length(gl_PointCoord - .5);
    float alpha = 1. - smoothstep(.19, .5, r);
    gl_FragColor = vec4(tint, alpha);
  }
`

export function startScene(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true })
  const scene = new Scene()
  const camera = new OrthographicCamera()
  const uniforms = { time: { value: 0 }, scale: { value: 1 } }
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    depthTest: false,
    transparent: true,
    blending: AdditiveBlending,
  })
  const geometry = surface()
  const points = new Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  let frame = 0
  let last = 0
  function render(now: number) {
    frame = requestAnimationFrame(render)
    const delta = now - last
    if (delta < 1000 / 30 - 1) return
    last = now
    uniforms.time.value += Math.min(delta, 60) / 1000
    renderer.render(scene, camera)
  }
  function resize() {
    const size = Math.min(1100, Math.round(canvas.clientWidth * 2))
    renderer.setSize(size, size, false)
    uniforms.scale.value = size / 420
    renderer.render(scene, camera)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  resize()
  return {
    setActive(active: boolean) {
      cancelAnimationFrame(frame)
      if (active) frame = requestAnimationFrame(render)
    },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
