import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import {
  buildAllFloorRegions,
  FLOOR_ENERGY_CONNECTIONS,
  FLOOR_REGIONS,
  type BuiltFloorRegion
} from '../../../data/floorMapRegions';
import { museum, useMuseum } from '../../../state/museumStore';
import { soundManager } from '../../../utils/sound';
import { useHallMaterials } from './materials';

/** Posisi instalasi peta lantai di area depan antara avatar (z=13) dan plaza globe (r=7.2). */
export const FLOOR_MAP_ORIGIN: [number, number, number] = [0, 0.02, 9.75];

function createProjectionGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cahaya radial emas lembut di pusat proyeksi
  const grad = ctx.createRadialGradient(512, 256, 30, 512, 256, 480);
  grad.addColorStop(0, 'rgba(255, 224, 140, 0.24)');
  grad.addColorStop(0.55, 'rgba(232, 185, 84, 0.09)');
  grad.addColorStop(1, 'rgba(232, 185, 84, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Grid koordinat halus (garis bujur & lintang futuristik)
  ctx.strokeStyle = 'rgba(212, 162, 56, 0.22)';
  ctx.lineWidth = 1;
  const cols = 16;
  const rows = 8;
  for (let i = 1; i < cols; i++) {
    const x = (canvas.width / cols) * i;
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, canvas.height - 24);
    ctx.stroke();
  }
  for (let j = 1; j < rows; j++) {
    const y = (canvas.height / rows) * j;
    ctx.beginPath();
    ctx.moveTo(32, y);
    ctx.lineTo(canvas.width - 32, y);
    ctx.stroke();
  }

  // Bingkai sudut champagne gold
  ctx.strokeStyle = 'rgba(217, 168, 42, 0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface FloorIslandMeshProps {
  region: BuiltFloorRegion;
  index: number;
  isHovered: boolean;
  isSelected: boolean;
}

const FloorIslandMesh: React.FC<FloorIslandMeshProps> = ({ region, index, isHovered, isSelected }) => {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const liftCur = useRef(0);
  const scaleCur = useRef(1);

  const data = FLOOR_REGIONS[region.id];

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetLift = isSelected ? 0.17 : isHovered ? 0.12 : Math.sin(t * 1.4 + index * 0.9) * 0.012;
    const targetScale = isSelected ? 1.045 : isHovered ? 1.035 : 1;

    liftCur.current += (targetLift - liftCur.current) * (1 - Math.exp(-10 * dt));
    scaleCur.current += (targetScale - scaleCur.current) * (1 - Math.exp(-10 * dt));

    if (groupRef.current) {
      groupRef.current.position.y = liftCur.current;
      // Scale di sekitar titik anchor pulau agar tetap berada di posisinya
      const [ax, , az] = region.anchor;
      groupRef.current.position.x = ax * (1 - scaleCur.current);
      groupRef.current.position.z = az * (1 - scaleCur.current);
      groupRef.current.scale.set(scaleCur.current, 1 + (scaleCur.current - 1) * 4, scaleCur.current);
    }

    if (matRef.current) {
      const idleGlow = 0.22 + 0.08 * Math.sin(t * 1.6 + index * 0.8);
      const targetEmissive = isSelected ? 0.85 : isHovered ? 0.65 : idleGlow;
      matRef.current.emissiveIntensity +=
        (targetEmissive - matRef.current.emissiveIntensity) * (1 - Math.exp(-8 * dt));
    }

    if (edgeMatRef.current) {
      edgeMatRef.current.opacity = isSelected || isHovered ? 1 : 0.72 + 0.2 * Math.sin(t * 2 + index);
    }

    if (beaconRef.current) {
      const pulse = isSelected || isHovered ? 1.35 + Math.sin(t * 5) * 0.25 : 0.85 + Math.sin(t * 2 + index) * 0.12;
      beaconRef.current.scale.setScalar(pulse);
    }
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    if (museum.getState().hoveredFloorRegion !== region.id) {
      museum.setHoveredFloorRegion(region.id);
    }
  };

  const handlePointerOut = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (museum.getState().hoveredFloorRegion === region.id) {
      museum.setHoveredFloorRegion(null);
    }
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    soundManager.playInteractChime();
    const worldFocus: [number, number, number] = [
      FLOOR_MAP_ORIGIN[0] + region.anchor[0],
      FLOOR_MAP_ORIGIN[1] + 0.2,
      FLOOR_MAP_ORIGIN[2] + region.anchor[2]
    ];
    museum.selectFloorRegion(region.id, worldFocus);
  };

  return (
    <group ref={groupRef}>
      <mesh
        geometry={region.geometry}
        castShadow
        receiveShadow
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <meshStandardMaterial
          ref={matRef}
          color={isSelected ? '#fff3cf' : isHovered ? '#fff6dc' : '#fbf6e9'}
          emissive={isSelected ? '#e8aa24' : '#f2c14e'}
          emissiveIntensity={0.25}
          roughness={0.25}
          metalness={0.35}
        />
      </mesh>

      <lineSegments geometry={region.edges}>
        <lineBasicMaterial
          ref={edgeMatRef}
          color={isSelected ? '#ffe078' : '#d9a01a'}
          transparent
          opacity={0.85}
          toneMapped={false}
        />
      </lineSegments>

      {/* Beacon titik penanda wilayah */}
      <mesh
        ref={beaconRef}
        position={[region.anchor[0], 0.11, region.anchor[2]]}
        rotation-x={-Math.PI / 2}
      >
        <ringGeometry args={[0.06, 0.1, 24]} />
        <meshBasicMaterial
          color={isSelected || isHovered ? '#ffe588' : '#e0a92b'}
          transparent
          opacity={isSelected || isHovered ? 0.95 : 0.6}
          toneMapped={false}
        />
      </mesh>

      {/* Tooltip nama wilayah saat hover */}
      {isHovered && !isSelected && (
        <Html
          position={[region.anchor[0], 0.45, region.anchor[2]]}
          center
          style={{ pointerEvents: 'none' }}
        >
          <div className="floor-map-tooltip">
            <span className="floor-map-tooltip__dot" />
            <div>
              <div className="floor-map-tooltip__title">{data.name}</div>
              <div className="floor-map-tooltip__hint">Klik untuk jelajahi</div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

export const NusantaraFloorMap: React.FC = () => {
  const mats = useHallMaterials();
  const regions = useMemo(() => buildAllFloorRegions(), []);
  const gridTex = useMemo(() => createProjectionGridTexture(), []);
  const hovered = useMuseum((s) => s.hoveredFloorRegion);
  const selected = useMuseum((s) => s.selectedFloorRegion);
  const viewState = useMuseum((s) => s.viewState);

  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const particlesRef = useRef<THREE.Points>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
      gridTex.dispose();
      for (const r of regions) {
        r.geometry.dispose();
        r.edges.dispose();
      }
    };
  }, [regions, gridTex]);

  // Kurva energi penghubung antar pulau
  const energyArcs = useMemo(() => {
    const byId = new Map(regions.map((r) => [r.id, r]));
    return FLOOR_ENERGY_CONNECTIONS.map(([fromId, toId]) => {
      const a = byId.get(fromId)!;
      const b = byId.get(toId)!;
      const p0 = new THREE.Vector3(a.anchor[0], 0.1, a.anchor[2]);
      const p2 = new THREE.Vector3(b.anchor[0], 0.1, b.anchor[2]);
      const mid = new THREE.Vector3().addVectors(p0, p2).multiplyScalar(0.5);
      mid.y = 0.24 + p0.distanceTo(p2) * 0.08;
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
      const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.009, 6, false);
      return { curve, tubeGeo };
    });
  }, [regions]);

  useEffect(() => {
    return () => {
      for (const arc of energyArcs) arc.tubeGeo.dispose();
    };
  }, [energyArcs]);

  // Partikel halus melayang di atas peta
  const particleGeo = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.0;
      positions[i * 3 + 1] = 0.12 + Math.random() * 0.85;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => particleGeo.dispose(), [particleGeo]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Gerakkan pulsa cahaya di sepanjang garis energi antar pulau
    energyArcs.forEach((arc, i) => {
      const m = pulseRefs.current[i];
      if (!m) return;
      const u = (t * 0.32 + i * 0.17) % 1;
      const pt = arc.curve.getPoint(u);
      m.position.copy(pt);
    });

    // Partikel bergerak naik/mengambang perlahan
    if (particlesRef.current) {
      particlesRef.current.position.y = Math.sin(t * 0.8) * 0.04;
    }
  });

  const interactiveVisible = viewState === 'main';

  return (
    <group position={FLOOR_MAP_ORIGIN}>
      {/* Bingkai arsitektural di lantai marmer (menyatu dengan lantai, tidak menghalangi jalan) */}
      <mesh position={[0, 0.004, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[9.4, 4.1]} />
        <meshBasicMaterial map={gridTex} transparent opacity={0.95} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* Bingkai tepi champagne gold tipis di lantai */}
      <mesh position={[0, 0.006, -2.02]} material={mats.gold}>
        <boxGeometry args={[9.2, 0.012, 0.035]} />
      </mesh>
      <mesh position={[0, 0.006, 2.02]} material={mats.gold}>
        <boxGeometry args={[9.2, 0.012, 0.035]} />
      </mesh>
      <mesh position={[-4.6, 0.006, 0]} material={mats.gold}>
        <boxGeometry args={[0.035, 0.012, 4.07]} />
      </mesh>
      <mesh position={[4.6, 0.006, 0]} material={mats.gold}>
        <boxGeometry args={[0.035, 0.012, 4.07]} />
      </mesh>

      {/* Label judul instalasi di tepi selatan bingkai peta */}
      {interactiveVisible && !selected && (
        <Html position={[0, 0.05, 2.15]} center style={{ pointerEvents: 'none' }}>
          <div className="floor-map-caption">
            <span>PETA INTERAKTIF NUSANTARA</span>
            <small>Arahkan &amp; klik pulau untuk menjelajah</small>
          </div>
        </Html>
      )}

      {/* Garis energi antar pulau + pulsa cahaya */}
      {energyArcs.map((arc, i) => (
        <React.Fragment key={i}>
          <mesh geometry={arc.tubeGeo}>
            <meshBasicMaterial
              color="#eab844"
              transparent
              opacity={0.42}
              toneMapped={false}
            />
          </mesh>
          <mesh ref={(el) => (pulseRefs.current[i] = el)}>
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshBasicMaterial color="#fff3b0" toneMapped={false} />
          </mesh>
        </React.Fragment>
      ))}

      {/* 7 Wilayah Kepulauan Indonesia 3D */}
      {regions.map((region, idx) => (
        <FloorIslandMesh
          key={region.id}
          region={region}
          index={idx}
          isHovered={interactiveVisible && hovered === region.id}
          isSelected={interactiveVisible && selected === region.id}
        />
      ))}

      {/* Partikel cahaya emas di sekitar peta */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#ffd970"
          size={0.045}
          transparent
          opacity={0.65}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};
