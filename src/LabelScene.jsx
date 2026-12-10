import React, { useEffect, useRef } from "react";

// A quiet 3D label gallery that follows the label currently passing the
// center of the viewport. This mirrors the Labels page design in pages_design.
export default function LabelScene({ labels }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let cancelled = false;
    let disposeScene = () => {};
    import("three").then((THREE) => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
      const textureLoader = new THREE.TextureLoader();
      const groups = labels.map((label, index) => {
        const group = new THREE.Group();
        const frame = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({ color: 0xf6f2e8, transparent: true }),
        );
        const image = new THREE.Mesh(
          new THREE.PlaneGeometry(1, 1),
          new THREE.MeshBasicMaterial({ transparent: true }),
        );
        image.position.z = 0.02;
        group.add(frame, image);
        const state = { index, aspect: 0.72, phase: (index * 1.7) % 6 };
        textureLoader.load(label.src, (texture) => {
          texture.anisotropy = 4;
          texture.colorSpace = THREE.SRGBColorSpace;
          image.material.map = texture;
          image.material.needsUpdate = true;
          state.aspect = texture.image.height / texture.image.width;
          resize();
        });
        scene.add(group);
        return { group, frame, image, state };
      });

      let pointerX = 0;
      let pointerY = 0;
      let progress = -1.5;
      let mobile = false;
      const spacing = 7;
      const totalDepth = (labels.length - 1) * spacing;

      const positionY = (index) => ((index % 3) - 1) * 0.7 + (mobile ? 3.4 : 0);
      function resize() {
        mobile = window.innerWidth < 760;
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        groups.forEach(({ group, frame, image, state }) => {
          const width = mobile ? 3.2 : 4.4;
          const height = width * state.aspect;
          image.scale.set(width, height, 1);
          frame.scale.set(width + 0.4, height + 0.4, 1);
          group.position.set((state.index % 2 ? -1 : 1) * (mobile ? 0 : 3.4), positionY(state.index), -state.index * spacing - 3);
          group.rotation.y = (state.index % 2 ? 1 : -1) * (mobile ? 0 : 0.38);
        });
      }

      const onPointerMove = (event) => {
        pointerX = event.clientX / window.innerWidth - 0.5;
        pointerY = event.clientY / window.innerHeight - 0.5;
      };
      const onScroll = () => {
        const cards = document.querySelectorAll("[data-label-idx]");
        const center = window.innerHeight / 2;
        let nextProgress = -1.5;
        cards.forEach((element, index) => {
          const bounds = element.getBoundingClientRect();
          if (bounds.top <= center) nextProgress = index + Math.min(1, (center - bounds.top) / bounds.height) - 0.5;
        });
        progress = nextProgress;
      };

      const ribbonCanvas = document.createElement("canvas");
      ribbonCanvas.width = 2048;
      ribbonCanvas.height = 256;
      const context = ribbonCanvas.getContext("2d");
      if (context) {
        context.fillStyle = "#0f6b3c";
        context.fillRect(0, 0, ribbonCanvas.width, ribbonCanvas.height);
        context.fillStyle = "#f6e9d8";
        context.font = "700 96px Georgia, serif";
        context.textBaseline = "middle";
        for (let index = 0; index < 3; index += 1) context.fillText("WOVEN · SATIN · PRINTED · BADGE   ", index * 1100 - 40, 128);
      }
      const ribbonTexture = new THREE.CanvasTexture(ribbonCanvas);
      const ribbons = [0.1, 0.35, 0.6, 0.85].map((fraction, index) => {
        const geometry = new THREE.PlaneGeometry(26, 2, 120, 14);
        const material = new THREE.MeshBasicMaterial({ map: ribbonTexture, side: THREE.DoubleSide, transparent: true });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(0, -3.6, -totalDepth * fraction - 6);
        scene.add(mesh);
        const coordinates = geometry.attributes.position;
        const basePositions = [];
        for (let point = 0; point < coordinates.count; point += 1) basePositions.push(coordinates.getX(point), coordinates.getY(point));
        return { mesh, basePositions, phase: index * 2 };
      });

      const starCount = 500;
      const starPositions = new Float32Array(starCount * 3);
      for (let index = 0; index < starCount; index += 1) {
        starPositions[index * 3] = (Math.random() - 0.5) * 36;
        starPositions[index * 3 + 1] = (Math.random() - 0.5) * 20;
        starPositions[index * 3 + 2] = -Math.random() * (totalDepth + 30) + 10;
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
      const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0x3fbf6a, size: 0.075, transparent: true, opacity: 0.7 }));
      scene.add(stars);

      const smoothStep = (start, end, value) => {
        const amount = Math.max(0, Math.min(1, (value - start) / (end - start)));
        return amount * amount * (3 - 2 * amount);
      };
      const startedAt = performance.now();
      let cameraX = 0;
      let cameraY = 0;
      let frameId = 0;
      const render = () => {
        const time = (performance.now() - startedAt) / 1000;
        const cameraZ = 6 - Math.max(-1.5, Math.min(labels.length, progress)) * spacing;
        cameraX += (pointerX * 2.4 - cameraX) * 0.05;
        cameraY += (-pointerY * 1.4 - cameraY) * 0.05;
        camera.position.set(cameraX, cameraY, cameraZ);
        camera.lookAt(cameraX * 0.3, 0, cameraZ - 10);
        groups.forEach(({ group, frame, image, state }) => {
          const distance = camera.position.z - group.position.z;
          const fade = smoothStep(3, 7, distance) * (1 - smoothStep(12, 17, distance)) * (mobile ? 0.9 : 1);
          image.material.opacity = fade;
          frame.material.opacity = fade;
          group.position.y += (positionY(state.index) + Math.sin(time * 0.8 + state.phase) * 0.25 - group.position.y) * 0.05;
          group.visible = fade > 0.01;
        });
        ribbons.forEach(({ mesh, basePositions, phase }) => {
          const distance = camera.position.z - mesh.position.z;
          mesh.material.opacity = smoothStep(2, 6, distance) * (1 - smoothStep(22, 40, distance)) * 0.35;
          const coordinates = mesh.geometry.attributes.position;
          for (let index = 0; index < coordinates.count; index += 1) {
            const x = basePositions[index * 2] ?? 0;
            const y = basePositions[index * 2 + 1] ?? 0;
            coordinates.setXYZ(index, x, y + Math.cos(x * 0.4 + time + phase) * 0.4, Math.sin(x * 0.5 + time * 1.1 + phase) * 1.1);
          }
          coordinates.needsUpdate = true;
        });
        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(render);
      };

      window.addEventListener("resize", resize);
      window.addEventListener("mousemove", onPointerMove);
      window.addEventListener("scroll", onScroll, { passive: true });
      resize();
      onScroll();
      render();
      disposeScene = () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              if (material.map) material.map.dispose();
              material.dispose();
            });
          }
        });
        textureLoader.manager.onLoad = null;
        renderer.dispose();
      };
    }).catch(() => {});

    return () => {
      cancelled = true;
      disposeScene();
    };
  }, [labels]);

  return <canvas ref={canvasRef} aria-hidden="true" className="labels-page-scene" />;
}
