"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function createMobiusGeometry(radius = 2.05, width = 0.88, uSegs = 140, vSegs = 24) {
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= uSegs; i++) {
    const u = (i / uSegs) * Math.PI * 2;
    const cosU = Math.cos(u);
    const sinU = Math.sin(u);
    const cosHalfU = Math.cos(u / 2);
    const sinHalfU = Math.sin(u / 2);

    for (let j = 0; j <= vSegs; j++) {
      const v = ((j / vSegs) - 0.5) * 2 * width;
      const r = radius + (v / 2) * cosHalfU;
      const x = r * cosU;
      const y = r * sinU;
      const z = (v / 2) * sinHalfU;
      positions.push(x, y, z);
    }
  }

  for (let i = 0; i < uSegs; i++) {
    for (let j = 0; j < vSegs; j++) {
      const a = i * (vSegs + 1) + j;
      const b = (i + 1) * (vSegs + 1) + j;
      const c = (i + 1) * (vSegs + 1) + (j + 1);
      const d = i * (vSegs + 1) + (j + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function HeroMobiusCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const id = requestAnimationFrame(() => setWebglFailed(true));
      return () => cancelAnimationFrame(id);
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, width < 640 ? 8.2 : 6.5);

    // Rich Aubergine + Vermilion Coral Lighting Rig
    const ambient = new THREE.AmbientLight(0xfaf7f5, 0.75);
    scene.add(ambient);

    const coralKey = new THREE.DirectionalLight(0xff5a3d, 3.2);
    coralKey.position.set(5, 4, 5);
    scene.add(coralKey);

    const roseRim = new THREE.DirectionalLight(0xff9e8d, 2.2);
    roseRim.position.set(-5, -3, 3);
    scene.add(roseRim);

    const plumFill = new THREE.PointLight(0x9b4dca, 2.6, 18);
    plumFill.position.set(-3, 4, -2);
    scene.add(plumFill);

    // Möbius Strip Group
    const mobiusGroup = new THREE.Group();
    mobiusGroup.rotation.set(0.45, -0.3, 0.18);
    scene.add(mobiusGroup);

    const mobiusGeom = createMobiusGeometry(2.05, 0.88, 140, 22);

    const surfaceMat = new THREE.MeshStandardMaterial({
      color: 0x3b184a,
      emissive: 0x220a24,
      roughness: 0.24,
      metalness: 0.78,
      side: THREE.DoubleSide,
    });
    const surfaceMesh = new THREE.Mesh(mobiusGeom, surfaceMat);
    mobiusGroup.add(surfaceMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff7a59,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(mobiusGeom, wireMat);
    wireMesh.scale.setScalar(1.004);
    mobiusGroup.add(wireMesh);

    // Pointer Interaction State (click-and-drag + inertia + hover tilt)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;
    let hoverNormX = 0;
    let hoverNormY = 0;
    let isVisible = true;
    let rafId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      setDragging(true);
      prevX = e.clientX;
      prevY = e.clientY;
      velX = 0;
      velY = 0;
      try {
        renderer.domElement.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      hoverNormX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      hoverNormY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      velY = dx * 0.0085;
      velX = dy * 0.0085;

      mobiusGroup.rotation.y += velY;
      mobiusGroup.rotation.x += velX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      setDragging(false);
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 8.2 : 6.5;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) return;

      if (!isDragging) {
        // Apply smooth inertia after drag release
        mobiusGroup.rotation.y += velY;
        mobiusGroup.rotation.x += velX;
        velX *= 0.94;
        velY *= 0.94;

        // Gentle continuous rotation + subtle hover tilt
        if (!prefersReduced) {
          mobiusGroup.rotation.y += 0.0032;
          mobiusGroup.rotation.z += 0.0011;
          mobiusGroup.position.x += (hoverNormX * 0.25 - mobiusGroup.position.x) * 0.04;
          mobiusGroup.position.y += (-hoverNormY * 0.18 - mobiusGroup.position.y) * 0.04;
        }
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      mobiusGeom.dispose();
      surfaceMat.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[380px] w-[380px] rounded-full border border-aqua-splash/25 bg-aqua-splash/10 blur-2xl sm:h-[520px] sm:w-[520px]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Möbius strip — click and drag to rotate"
      className={`absolute inset-0 z-0 touch-pan-y select-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    />
  );
}
