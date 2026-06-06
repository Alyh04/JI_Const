"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export const WovenCanvas = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const mouse = new THREE.Vector2(0, 0);
    const clock = new THREE.Clock();

    const isDarkMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const particleCount = 60000;
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    /* --- Build house cross-section shape --- */
    const houseShape = new THREE.Shape();
    const hw = 1.6;
    const wallH = 1.2;
    const roofH = 1.0;
    const depth = 2.2;
    houseShape.moveTo(-hw, 0);
    houseShape.lineTo(hw, 0);
    houseShape.lineTo(hw, wallH);
    houseShape.lineTo(0, wallH + roofH);
    houseShape.lineTo(-hw, wallH);
    houseShape.closePath();

    const extrudeSettings = {
      steps: 20,
      depth,
      bevelEnabled: false,
    };
    const houseGeo = new THREE.ExtrudeGeometry(houseShape, extrudeSettings);
    houseGeo.translate(0, 0, -depth / 2);

    const houseVerts = houseGeo.attributes.position.count;

    /* --- Scaffolding lines geometry (4 vertical poles + horizontal beams) --- */
    const scaffoldPts: number[] = [];

    function addLine(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, pts: number, arr: number[]) {
      for (let i = 0; i < pts; i++) {
        const t = i / (pts - 1);
        arr.push(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, z1 + (z2 - z1) * t);
      }
    }

    const sPoles = 60;
    const polePts = 40;
    const corr = 0.3;
    const poles: [number, number, number, number, number, number][] = [
      [-hw - corr, 0, -depth / 2 - corr, -hw - corr, wallH + roofH + corr, -depth / 2 - corr],
      [hw + corr, 0, -depth / 2 - corr, hw + corr, wallH + roofH + corr, -depth / 2 - corr],
      [-hw - corr, 0, depth / 2 + corr, -hw - corr, wallH + roofH + corr, depth / 2 + corr],
      [hw + corr, 0, depth / 2 + corr, hw + corr, wallH + roofH + corr, depth / 2 + corr],
    ];
    for (const p of poles) {
      addLine(...p, polePts, scaffoldPts);
    }
    const beamHeights = [wallH * 0.4, wallH * 0.8, wallH + roofH * 0.6];
    for (const bh of beamHeights) {
      addLine(-hw - corr, bh, -depth / 2 - corr, hw + corr, bh, -depth / 2 - corr, sPoles, scaffoldPts);
      addLine(-hw - corr, bh, depth / 2 + corr, hw + corr, bh, depth / 2 + corr, sPoles, scaffoldPts);
      addLine(-hw - corr, bh, -depth / 2 - corr, -hw - corr, bh, depth / 2 + corr, sPoles, scaffoldPts);
      addLine(hw + corr, bh, -depth / 2 - corr, hw + corr, bh, depth / 2 + corr, sPoles, scaffoldPts);
    }

    const totalScaffold = scaffoldPts.length / 3;
    const totalHouse = particleCount - totalScaffold;

    /* --- Assign particle positions --- */
    let idx = 0;

    for (let i = 0; i < totalHouse; i++) {
      const vi = i % houseVerts;
      const x = houseGeo.attributes.position.getX(vi);
      const y = houseGeo.attributes.position.getY(vi);
      const z = houseGeo.attributes.position.getZ(vi);
      const jitter = 0.04;
      positions[idx] = x + (Math.random() - 0.5) * jitter;
      positions[idx + 1] = y + (Math.random() - 0.5) * jitter;
      positions[idx + 2] = z + (Math.random() - 0.5) * jitter;
      originalPositions[idx] = positions[idx];
      originalPositions[idx + 1] = positions[idx + 1];
      originalPositions[idx + 2] = positions[idx + 2];
      idx += 3;
    }

    for (let i = 0; i < totalScaffold; i++) {
      positions[idx] = scaffoldPts[i * 3] + (Math.random() - 0.5) * 0.06;
      positions[idx + 1] = scaffoldPts[i * 3 + 1] + (Math.random() - 0.5) * 0.06;
      positions[idx + 2] = scaffoldPts[i * 3 + 2] + (Math.random() - 0.5) * 0.06;
      originalPositions[idx] = positions[idx];
      originalPositions[idx + 1] = positions[idx + 1];
      originalPositions[idx + 2] = positions[idx + 2];
      idx += 3;
    }

    for (let i = 0; i < particleCount; i++) {
      const color = new THREE.Color();
      const t = i / particleCount;
      if (i < totalHouse) {
        color.setHSL(0.08 + t * 0.05, 0.7, isDarkMode ? 0.5 : 0.65);
      } else {
        color.setHSL(0.6, 0.3, isDarkMode ? 0.55 : 0.7);
      }
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      velocities[i * 3] = 0;
      velocities[i * 3 + 1] = 0;
      velocities[i * 3 + 2] = 0;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      blending: isDarkMode ? THREE.NormalBlending : THREE.AdditiveBlending,
      transparent: true,
      opacity: isDarkMode ? 1.0 : 0.85,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      const mouseWorld = new THREE.Vector3(mouse.x * 3, mouse.y * 3, 0);

      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3;
        const iy = i * 3 + 1;
        const iz = i * 3 + 2;

        const currentPos = new THREE.Vector3(positions[ix], positions[iy], positions[iz]);
        const originalPos = new THREE.Vector3(originalPositions[ix], originalPositions[iy], originalPositions[iz]);

        const dist = currentPos.distanceTo(mouseWorld);
        if (dist < 2) {
          const force = (2 - dist) * 0.008;
          const direction = new THREE.Vector3().subVectors(currentPos, mouseWorld).normalize();
          velocities[ix] += direction.x * force;
          velocities[iy] += direction.y * force;
          velocities[iz] += direction.z * force;
        }

        velocities[ix] += (originalPos.x - currentPos.x) * 0.001;
        velocities[iy] += (originalPos.y - currentPos.y) * 0.001;
        velocities[iz] += (originalPos.z - currentPos.z) * 0.001;

        velocities[ix] *= 0.95;
        velocities[iy] *= 0.95;
        velocities[iz] *= 0.95;

        positions[ix] += velocities[ix];
        positions[iy] += velocities[iy];
        positions[iz] += velocities[iz];
      }
      geometry.attributes.position.needsUpdate = true;

      points.rotation.y = Math.sin(elapsedTime * 0.08) * 0.15;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
};
