import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const HeroScene = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const W = mount.clientWidth;
    const H = mount.clientHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
    camera.position.set(0, 0, 18);

    // Lights
    const ambientLight = new THREE.AmbientLight(0x6c63ff, 0.5);
    scene.add(ambientLight);
    const pointLight1 = new THREE.PointLight(0x6c63ff, 2, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight(0x00d4ff, 2, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);
    const pointLight3 = new THREE.PointLight(0xa855f7, 1.5, 80);
    pointLight3.position.set(0, 15, -10);
    scene.add(pointLight3);

    // Central Torus Knot
    const torusGeo = new THREE.TorusKnotGeometry(3.5, 0.9, 160, 20, 2, 3);
    const torusMat = new THREE.MeshPhongMaterial({
      color: 0x6c63ff,
      emissive: 0x2a1f8f,
      specular: 0x00d4ff,
      shininess: 120,
      wireframe: false,
    });
    const torusKnot = new THREE.Mesh(torusGeo, torusMat);
    torusKnot.position.set(5, 0, -4);
    scene.add(torusKnot);

    // Wireframe overlay
    const torusWireMat = new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.12 });
    const torusWire = new THREE.Mesh(torusGeo, torusWireMat);
    torusKnot.add(torusWire);

    // Floating Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const icoMat = new THREE.MeshPhongMaterial({ color: 0xa855f7, emissive: 0x500090, specular: 0xffffff, shininess: 80, wireframe: false });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    ico.position.set(-7, 3, -2);
    scene.add(ico);
    const icoWire = new THREE.Mesh(icoGeo, new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.2 }));
    ico.add(icoWire);

    // Floating Octahedron
    const octGeo = new THREE.OctahedronGeometry(1.2, 0);
    const octMat = new THREE.MeshPhongMaterial({ color: 0x00d4ff, emissive: 0x004a5e, specular: 0xffffff, shininess: 100 });
    const oct = new THREE.Mesh(octGeo, octMat);
    oct.position.set(-9, -3.5, 0);
    scene.add(oct);

    // Ring
    const ringGeo = new THREE.TorusGeometry(4, 0.06, 8, 80);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x6c63ff, transparent: true, opacity: 0.35 });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.position.set(5, 0, -4);
    ring1.rotation.x = Math.PI / 2.5;
    scene.add(ring1);
    const ring2 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x00d4ff, transparent: true, opacity: 0.2 }));
    ring2.position.set(5, 0, -4);
    ring2.rotation.x = Math.PI / 1.5;
    ring2.scale.set(1.3, 1.3, 1.3);
    scene.add(ring2);

    // Particle Field
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color(0x6c63ff);
    const c2 = new THREE.Color(0x00d4ff);
    const c3 = new THREE.Color(0xa855f7);
    const palette = [c1, c2, c3];
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 5;
      const col = palette[Math.floor(Math.random() * 3)];
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, opacity: 0.7 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse tracking
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Resize
    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let frame = 0;
    const animate = () => {
      frame++;
      const t = frame * 0.008;

      torusKnot.rotation.x += 0.004;
      torusKnot.rotation.y += 0.006;

      ico.rotation.x += 0.007;
      ico.rotation.y += 0.009;
      ico.position.y = 3 + Math.sin(t * 0.8) * 0.8;

      oct.rotation.x += 0.01;
      oct.rotation.z += 0.008;
      oct.position.y = -3.5 + Math.cos(t * 0.6) * 0.6;

      ring1.rotation.z += 0.003;
      ring2.rotation.z -= 0.002;

      particles.rotation.y += 0.0004;
      particles.rotation.x += 0.0002;

      // Smooth camera parallax
      camera.position.x += (mouseX * 2 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 1.5 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      // Animate light colors
      pointLight1.intensity = 2 + Math.sin(t) * 0.5;
      pointLight2.intensity = 2 + Math.cos(t * 1.3) * 0.5;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      id="hero-canvas-container"
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
};

export default HeroScene;
