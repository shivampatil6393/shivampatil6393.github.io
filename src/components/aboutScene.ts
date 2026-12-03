import {
  AmbientLight, BoxGeometry, BufferGeometry, Color, DirectionalLight, EdgesGeometry,
  Group, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial, OrthographicCamera,
  Scene, Vector3, WebGLRenderer,
} from 'three';

export function mountAboutScene(host: HTMLElement, frame: HTMLElement, onLost: () => void) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return undefined;
  }
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  host.append(renderer.domElement);

  const scene = new Scene();
  const camera = new OrthographicCamera(-3, 3, 3, -3, .1, 50);
  camera.position.set(5, 4.4, 6);
  camera.lookAt(0, .13, 0);
  scene.add(new AmbientLight(0xded4cd, 1.5));
  const key = new DirectionalLight(0xffdeb3, 4);
  key.position.set(-3, 6, 3);
  const rim = new DirectionalLight(0x9ba0c5, 2.5);
  rim.position.set(3, 1, -5);
  scene.add(key, rim);

  const stack = new Group();
  scene.add(stack);
  const gold = new Color('#d6ad76');
  const board = new MeshStandardMaterial({ color: 0x242025, metalness: .62, roughness: .34 });
  const silicon = new MeshStandardMaterial({ color: 0xc6a572, metalness: .55, roughness: .3, emissive: 0x493418, emissiveIntensity: .25 });
  const edge = new LineBasicMaterial({ color: gold, transparent: true, opacity: .63 });
  const trace = new LineBasicMaterial({ color: gold, transparent: true, opacity: .56 });

  for (const [width, y] of [[3.25, -.61], [3.05, -.17], [2.8, .27]]) {
    const slab = new BoxGeometry(width, .13, width);
    const mesh = new Mesh(slab, board);
    mesh.position.y = y;
    mesh.add(new LineSegments(new EdgesGeometry(slab), edge));
    stack.add(mesh);
    const points: Vector3[] = [];
    const r = width / 2 - .17;
    const line = (x: number, z: number, xx: number, zz: number) => {
      points.push(new Vector3(x, y + .067, z), new Vector3(xx, y + .067, zz));
    };
    line(-r, -r, r, -r); line(r, -r, r, r); line(r, r, -r, r); line(-r, r, -r, -r);
    for (let i = -4; i <= 4; i++) {
      const p = i * .165;
      for (const sign of [-1, 1]) {
        const s = sign * r;
        line(p, s, p, s - sign * .24);
        line(p, s - sign * .24, p * .87, sign * .58);
        line(s, p, s - sign * .24, p);
        line(s - sign * .24, p, sign * .58, p * .87);
      }
    }
    stack.add(new LineSegments(new BufferGeometry().setFromPoints(points), trace));
  }
  const dieGeometry = new BoxGeometry(1.04, .23, 1.04);
  const die = new Mesh(dieGeometry, silicon);
  die.position.y = .455;
  die.add(new LineSegments(new EdgesGeometry(dieGeometry), edge));
  stack.add(die);

  let raf = 0;
  let stopped = false;
  let x = 0, y = 0, scroll = 0;
  let sx = 0, sy = 0, ss = 0;
  const draw = () => {
    raf = 0;
    sx += (x - sx) * .14;
    sy += (y - sy) * .14;
    ss += (scroll - ss) * .14;
    stack.rotation.y = sx * .22;
    stack.rotation.x = sy * .11;
    stack.position.y = ss * .21;
    frame.style.setProperty('--art-x', `${sx * 13}px`);
    frame.style.setProperty('--art-y', `${sy * 11 + ss * 7}px`);
    renderer.render(scene, camera);
    if (Math.abs(x - sx) + Math.abs(y - sy) + Math.abs(scroll - ss) > .002) invalidate();
  };
  const invalidate = () => {
    if (!stopped && !raf) raf = requestAnimationFrame(draw);
  };
  const resize = () => {
    if (stopped) return;
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    const halfWidth = 2.66;
    const halfHeight = halfWidth * height / width;
    Object.assign(camera, { left: -halfWidth, right: halfWidth, top: halfHeight, bottom: -halfHeight });
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    invalidate();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const rect = frame.getBoundingClientRect();
    x = ((event.clientX - rect.left) / rect.width - .5) * 2;
    y = ((event.clientY - rect.top) / rect.height - .5) * 2;
    invalidate();
  };
  const leave = () => { x = y = 0; invalidate(); };
  const onScroll = () => {
    const rect = frame.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    scroll = Math.max(-1, Math.min(1, (window.innerHeight / 2 - rect.top - rect.height / 2) / (window.innerHeight / 2)));
    invalidate();
  };
  const lost = () => { dispose(); onLost(); };
  const observer = new ResizeObserver(resize);
  const dispose = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    observer.disconnect();
    frame.removeEventListener('pointermove', move);
    frame.removeEventListener('pointerleave', leave);
    window.removeEventListener('scroll', onScroll);
    renderer.domElement.removeEventListener('webglcontextlost', lost);
    frame.style.removeProperty('--art-x');
    frame.style.removeProperty('--art-y');
    stack.traverse(object => {
      if (object instanceof Mesh || object instanceof LineSegments) object.geometry.dispose();
    });
    [board, silicon, edge, trace].forEach(material => material.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
  renderer.domElement.addEventListener('webglcontextlost', lost);
  observer.observe(host);
  frame.addEventListener('pointermove', move, { passive: true });
  frame.addEventListener('pointerleave', leave);
  window.addEventListener('scroll', onScroll, { passive: true });
  resize();
  onScroll();
  return dispose;
}
