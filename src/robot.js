import { $, reduced } from './ui.js';

export function disposeModel() {
  dispose();
  dispose = () => {}
}
let lib, modelData, dispose = () => {};
export async function model() {
  const host = $('viewer');
  try {
    lib ??= new Promise((ok, fail) => {
      const script = document.createElement('script');
      script.src = 'assets/vendor/three.min.js';
      script.onload = ok;
      script.onerror = fail;
      document.head.append(script)
    });
    modelData ??= fetch('assets/models/robot.json').then(r => r.json());
    const [, parts] = await Promise.all([lib, modelData]);
    if (!host.isConnected) return;
    const T = THREE,
      scene = new T.Scene(),
      cam = new T.PerspectiveCamera(35, 1, .01, 50),
      renderer = getRenderer(T);
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    host.replaceChildren(renderer.domElement);
    const group = new T.Group();
    scene.add(group);
    for (const p of parts) {
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(p.verts.map(x => x / 1e4), 3));
      geo.setIndex(p.idx);
      geo.computeVertexNormals();
      const mesh = new T.Mesh(geo, new T.MeshStandardMaterial({
        color: new T.Color(...p.rgb),
        roughness: .68,
        flatShading: true
      }));
      mesh.userData.layer = p.layer;
      group.add(mesh)
    }
    const key = new T.DirectionalLight(0xffdeac, 2.9);
    key.position.set(3, 5, 4);
    const fill = new T.DirectionalLight(0x85eefa, 2);
    fill.position.set(-3, 2, -2);
    scene.add(new T.HemisphereLight(0xfff4fc, 0xca96a1, 1.75), key, fill);
    const pose = {
        x: .35,
        y: -.57,
        z: 0
      },
      render = () => {
        group.rotation.set(pose.x, pose.y, 0, 'XYZ');
        group.children.forEach(mesh => {
          const l = mesh.userData.layer;
          mesh.position.y = [-.34, -.19, .05, .32, .58][l] * pose.z;
          mesh.position.z = l === 2 ? .38 * pose.z : 0
        });
        cam.position.set(0, .075 + .08 * pose.z, Math.max(2.95, 3.35 / cam.aspect) + pose.z * 1.21);
        renderer.render(scene, cam)
      };
    const ro = new ResizeObserver(() => {
      if (!host.clientWidth) return;
      cam.aspect = host.clientWidth / host.clientHeight;
      cam.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
      render()
    });
    ro.observe(host);
    let pt, expanded = false;
    const tween = (opts) => gsap.to(pose, {
      ...opts,
      duration: reduced.matches ? 0 : .54,
      ease: 'power2.inOut',
      onUpdate: render,
      overwrite: 'auto'
    });
    host.onpointerdown = e => {
      gsap.killTweensOf(pose, 'x,y');
      pt = [e.clientX, e.clientY];
      host.setPointerCapture(e.pointerId)
    };
    host.onpointermove = e => {
      if (!pt) return;
      pose.y += (e.clientX - pt[0]) * .012;
      pose.x = Math.max(-1.25, Math.min(1.25, pose.x + (e.clientY - pt[1]) * .01));
      pt = [e.clientX, e.clientY];
      render()
    };
    host.onlostpointercapture = () => pt = null;
    $('rotate').onclick = () => tween({
      y: pose.y + Math.PI / 2
    });
    $('reset').onclick = () => {
      expanded = false;
      $('explode').textContent = 'Separate parts';
      tween({
        x: .35,
        y: -.57,
        z: 0
      })
    };
    $('explode').onclick = () => {
      expanded = !expanded;
      $('explode').textContent = expanded ? 'Reassemble' : 'Separate parts';
      tween({
        z: expanded ? 1 : 0
      })
    };
    dispose = () => {
      gsap.killTweensOf(pose);
      ro.disconnect();
      group.children.forEach(m => {
        m.geometry.dispose();
        m.material.dispose()
      });
      renderer.dispose();
      renderer.forceContextLoss()
    }
  } catch {
    if (!host.isConnected) return;
    host.closest('.model').nextElementSibling.textContent =
      'The interactive model couldn’t load. Here’s the original Blender render.';
    host.closest('.model').innerHTML =
      '<img src="assets/images/robot-fallback.jpg" alt="Workbench with the small delivery robot on the right">'
  }
}
// A small depth-buffered renderer for browsers without GPU access.
// Reuse the same Three.js meshes, camera, and layer transforms.
function softwareRenderer(T) {
  const canvas = document.createElement('canvas'),
    context = canvas.getContext('2d');
  let frame, depth, ratio = 1;
  const matrix = new T.Matrix4(),
    proj = new T.Matrix4(),
    light = new T.Vector3(.6, .88, .7).normalize();
  return {
    domElement: canvas,
    setPixelRatio(v) {
      ratio = Math.min(1.55, v)
    },
    setSize(w, h) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      frame = context.createImageData(canvas.width, canvas.height);
      depth = new Float32Array(canvas.width * canvas.height)
    },
    render(scene, camera) {
      if (!frame) return;
      const w = canvas.width,
        h = canvas.height,
        data = frame.data;
      data.fill(0);
      depth.fill(Infinity);
      scene.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);
      proj.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      scene.traverse(mesh => {
        if (!mesh.isMesh) return;
        matrix.multiplyMatrices(proj, mesh.matrixWorld);
        const g = mesh.geometry,
          A = g.attributes.position.array,
          F = g.index.array,
          col = mesh.material.color;
        const V = mesh.userData.buffer ??= new Float32Array(A.length);
        const v = new T.Vector3(),
          ab = new T.Vector3(),
          ac = new T.Vector3();
        for (let t = 0; t < A.length; t += 3) {
          v.fromArray(A, t).applyMatrix4(matrix);
          V[t] = (v.x + 1) * w * .5;
          V[t + 1] = (1 - v.y) * h * .5;
          V[t + 2] = v.z
        }
        for (let i = 0; i < F.length; i += 3) {
          const a = F[i] * 3,
            b = F[i + 1] * 3,
            c = F[i + 2] * 3;
          const x = V[a],
            y = V[a + 1],
            x1 = V[b],
            y1 = V[b + 1],
            x2 = V[c],
            y2 = V[c + 1];
          const dx = x1 - x,
            dy = y1 - y,
            sx = x2 - x,
            sy = y2 - y,
            d = dx * sy - dy * sx;
          if (d >= -.001) continue;
          const L = Math.max(0, Math.ceil(Math.min(x, x1, x2))),
            R = Math.min(w - 1, Math.floor(Math.max(x, x1, x2))),
            U = Math.max(0, Math.ceil(Math.min(y, y1, y2))),
            B = Math.min(h - 1, Math.floor(Math.max(y, y1, y2)));
          if (L > R || U > B) continue;
          v.fromArray(A, a);
          ab.fromArray(A, b).sub(v);
          ac.fromArray(A, c).sub(v);
          const n = ab.cross(ac).transformDirection(mesh.matrixWorld);
          const power = Math.max(0, n.dot(light)),
            rim = Math.max(0, n.y * .5 - n.x * .85),
            shine = Math.pow(Math.max(0, n.z * .83 + n.y * .43 + n.x * .35), 18) * 45;
          const rgb = [col.r, col.g, col.b].map((val, j) => Math.sqrt(val * (.48 + power * [1.4, 1.15,
            .91][j] + rim * [.2, .5, .85][j])) * 255 + shine + rim * 11);
          for (let py = U; py <= B; py++)
            for (let px = L; px <= R; px++) {
              const u = ((px - x) * sy - (py - y) * sx) / d,
                t = (dx * (py - y) - dy * (px - x)) / d;
              if (u < -.00001 || t < -.00001 || u + t > 1.00001) continue;
              const z = V[a + 2] + (V[b + 2] - V[a + 2]) * u + (V[c + 2] - V[a + 2]) * t,
                p = py * w + px;
              if (z > depth[p]) continue;
              depth[p] = z;
              data[p * 4] = rgb[0];
              data[p * 4 + 1] = rgb[1];
              data[p * 4 + 2] = rgb[2];
              data[p * 4 + 3] = 255;
            }
        }
      });
      context.putImageData(frame, 0, 0)
    },
    dispose() {
      frame = null;
      depth = null
    },
    forceContextLoss() {}
  }
}

function getRenderer(T) {
  const canvas = document.createElement('canvas');
  try {
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true
    });
    if (gl) return new T.WebGLRenderer({
      canvas,
      context: gl,
      alpha: true,
      antialias: true
    })
  } catch {}
  return softwareRenderer(T)
}
