import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { CylinderCollider, RigidBody } from '@react-three/rapier';
import {
  FLOATING_ARTIFACTS,
  type ArtifactId,
  type FloatingArtifactData
} from '../../../data/galleryAndArtifacts';
import { playerState } from '../../../state/playerState';
import { museum, useMuseum } from '../../../state/museumStore';
import { soundManager } from '../../../utils/sound';
import { useHallMaterials } from './materials';

function buildKerisBladeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const steps = 28;
  const height = 0.86;
  // Bilah Keris berluk 7 (sinusoidal) yang meruncing ke ujung atas
  const leftPts: THREE.Vector2[] = [];
  const rightPts: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = -0.3 + t * height;
    const wave = Math.sin(t * Math.PI * 5) * 0.042 * (1 - t * 0.35);
    const halfW = (0.058 * (1 - t * 0.88) + 0.008) * (i === 0 ? 1.5 : 1);
    leftPts.push(new THREE.Vector2(wave - halfW, y));
    rightPts.push(new THREE.Vector2(wave + halfW, y));
  }
  shape.moveTo(leftPts[0].x, leftPts[0].y);
  for (let i = 1; i < leftPts.length; i++) shape.lineTo(leftPts[i].x, leftPts[i].y);
  shape.lineTo(0, -0.3 + height + 0.04);
  for (let i = rightPts.length - 1; i >= 0; i--) shape.lineTo(rightPts[i].x, rightPts[i].y);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2
  });
  geo.center();
  return geo;
}

function buildGununganGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.56);
  shape.bezierCurveTo(0.28, 0.24, 0.36, -0.14, 0.28, -0.44);
  shape.lineTo(-0.28, -0.44);
  shape.bezierCurveTo(-0.36, -0.14, -0.28, 0.24, 0, 0.56);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2
  });
  geo.center();
  return geo;
}

function buildGonjongRoofGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.46, 0.26);
  shape.quadraticCurveTo(0, -0.05, 0.46, 0.26);
  shape.quadraticCurveTo(0.22, -0.06, 0, 0.14);
  shape.quadraticCurveTo(-0.22, -0.06, -0.46, 0.26);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 1
  });
  geo.center();
  return geo;
}

interface ArtifactMeshProps {
  id: ArtifactId;
  active: boolean;
}

const ArtifactSculpture: React.FC<ArtifactMeshProps> = ({ id, active }) => {
  const mats = useHallMaterials();
  const kerisGeo = useMemo(() => (id === 'keris' ? buildKerisBladeGeometry() : null), [id]);
  const gununganGeo = useMemo(() => (id === 'wayang-kulit' ? buildGununganGeometry() : null), [id]);
  const gonjongGeo = useMemo(() => (id === 'rumah-adat' ? buildGonjongRoofGeometry() : null), [id]);

  useEffect(() => {
    return () => {
      kerisGeo?.dispose();
      gununganGeo?.dispose();
      gonjongGeo?.dispose();
    };
  }, [kerisGeo, gununganGeo, gonjongGeo]);

  const darkWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#4a2c16', roughness: 0.38, metalness: 0.15 }),
    []
  );
  const bronzeGoldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#e5b23c',
        emissive: '#d49a1e',
        emissiveIntensity: active ? 0.5 : 0.18,
        roughness: 0.22,
        metalness: 0.92
      }),
    [active]
  );
  const silverSteelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ece6da',
        emissive: '#f5cc6c',
        emissiveIntensity: active ? 0.35 : 0.12,
        roughness: 0.2,
        metalness: 0.88
      }),
    [active]
  );

  switch (id) {
    case 'keris':
      return (
        <group rotation={[0, 0, -0.18]}>
          {/* Bilah berluk */}
          {kerisGeo && <mesh geometry={kerisGeo} material={silverSteelMat} position={[0, 0.12, 0]} castShadow />}
          {/* Ganja emas */}
          <mesh position={[0, -0.28, 0]} rotation={[0, 0, 0.14]} material={bronzeGoldMat}>
            <boxGeometry args={[0.24, 0.055, 0.055]} />
          </mesh>
          {/* Mendak cincin permata */}
          <mesh position={[0, -0.34, 0]} material={bronzeGoldMat}>
            <cylinderGeometry args={[0.042, 0.032, 0.04, 16]} />
          </mesh>
          {/* Ukiran gagang melengkung */}
          <mesh position={[0.03, -0.45, 0]} rotation={[0, 0, -0.25]} material={darkWoodMat}>
            <capsuleGeometry args={[0.038, 0.14, 6, 12]} />
          </mesh>
          {/* Warangka (sarung perahu) di samping */}
          <mesh position={[0.24, -0.04, -0.06]} rotation={[0, 0, 0.12]} material={darkWoodMat}>
            <boxGeometry args={[0.07, 0.72, 0.04]} />
          </mesh>
          <mesh position={[0.22, 0.31, -0.06]} rotation={[0, 0, 0.12]} material={bronzeGoldMat}>
            <boxGeometry args={[0.22, 0.065, 0.055]} />
          </mesh>
        </group>
      );

    case 'topeng':
      return (
        <group>
          {/* Wajah topeng berkontur oval */}
          <mesh scale={[0.78, 1.0, 0.45]} material={mats.whiteGloss} castShadow>
            <sphereGeometry args={[0.36, 24, 24]} />
          </mesh>
          {/* Bingkai emas tepi topeng */}
          <mesh position={[0, 0, 0.02]} scale={[0.8, 1.02, 0.3]} material={bronzeGoldMat}>
            <torusGeometry args={[0.34, 0.022, 10, 32]} />
          </mesh>
          {/* Mahkota Jamang berukir di dahi */}
          <mesh position={[0, 0.34, 0.08]} material={bronzeGoldMat} castShadow>
            <coneGeometry args={[0.24, 0.22, 6]} />
          </mesh>
          <mesh position={[-0.22, 0.24, 0.06]} rotation={[0, 0, 0.5]} material={bronzeGoldMat}>
            <coneGeometry args={[0.09, 0.18, 5]} />
          </mesh>
          <mesh position={[0.22, 0.24, 0.06]} rotation={[0, 0, -0.5]} material={bronzeGoldMat}>
            <coneGeometry args={[0.09, 0.18, 5]} />
          </mesh>
          {/* Alis, hidung & mata khas Topeng Panji */}
          <mesh position={[0, 0.02, 0.17]} rotation={[0.2, 0, 0]} material={bronzeGoldMat}>
            <boxGeometry args={[0.05, 0.16, 0.06]} />
          </mesh>
          <mesh position={[-0.11, 0.08, 0.15]} rotation={[0, 0, 0.15]} material={darkWoodMat}>
            <boxGeometry args={[0.1, 0.025, 0.03]} />
          </mesh>
          <mesh position={[0.11, 0.08, 0.15]} rotation={[0, 0, -0.15]} material={darkWoodMat}>
            <boxGeometry args={[0.1, 0.025, 0.03]} />
          </mesh>
          <mesh position={[0, -0.14, 0.15]} material={bronzeGoldMat}>
            <boxGeometry args={[0.12, 0.024, 0.03]} />
          </mesh>
        </group>
      );

    case 'wayang-kulit':
      return (
        <group>
          {gununganGeo && <mesh geometry={gununganGeo} material={darkWoodMat} castShadow />}
          {/* Ukiran bingkai & pohon hayat emas timbul */}
          <mesh position={[0, -0.02, 0.028]} material={bronzeGoldMat}>
            <boxGeometry args={[0.035, 0.72, 0.018]} />
          </mesh>
          {[-0.14, 0.04, 0.2].map((y, idx) => (
            <React.Fragment key={idx}>
              <mesh position={[0.11 - idx * 0.02, y, 0.028]} rotation={[0, 0, 0.45]} material={bronzeGoldMat}>
                <boxGeometry args={[0.2 - idx * 0.03, 0.022, 0.016]} />
              </mesh>
              <mesh position={[-0.11 + idx * 0.02, y, 0.028]} rotation={[0, 0, -0.45]} material={bronzeGoldMat}>
                <boxGeometry args={[0.2 - idx * 0.03, 0.022, 0.016]} />
              </mesh>
            </React.Fragment>
          ))}
          {/* Tuding gagang */}
          <mesh position={[0, -0.56, 0]} material={bronzeGoldMat}>
            <cylinderGeometry args={[0.016, 0.014, 0.34, 12]} />
          </mesh>
        </group>
      );

    case 'gamelan':
      return (
        <group>
          {/* Gawangan kayu ukir penyangga Gong Agung */}
          <mesh position={[-0.36, -0.04, 0]} material={darkWoodMat} castShadow>
            <boxGeometry args={[0.07, 0.76, 0.08]} />
          </mesh>
          <mesh position={[0.36, -0.04, 0]} material={darkWoodMat} castShadow>
            <boxGeometry args={[0.07, 0.76, 0.08]} />
          </mesh>
          <mesh position={[-0.36, -0.42, 0]} material={bronzeGoldMat}>
            <boxGeometry args={[0.14, 0.06, 0.28]} />
          </mesh>
          <mesh position={[0.36, -0.42, 0]} material={bronzeGoldMat}>
            <boxGeometry args={[0.14, 0.06, 0.28]} />
          </mesh>
          {/* Palang atas berornamen */}
          <mesh position={[0, 0.36, 0]} material={bronzeGoldMat} castShadow>
            <boxGeometry args={[0.88, 0.08, 0.1]} />
          </mesh>
          {/* Tali penggantung */}
          <mesh position={[-0.14, 0.24, 0]} material={bronzeGoldMat}>
            <cylinderGeometry args={[0.008, 0.008, 0.2, 8]} />
          </mesh>
          <mesh position={[0.14, 0.24, 0]} material={bronzeGoldMat}>
            <cylinderGeometry args={[0.008, 0.008, 0.2, 8]} />
          </mesh>
          {/* Gong Agung perunggu emas */}
          <mesh position={[0, -0.02, 0]} rotation-x={Math.PI / 2} material={bronzeGoldMat} castShadow>
            <cylinderGeometry args={[0.28, 0.28, 0.06, 32]} />
          </mesh>
          {/* Pencon menonjol di tengah gong */}
          <mesh position={[0, -0.02, 0.04]} material={bronzeGoldMat}>
            <sphereGeometry args={[0.075, 16, 16]} />
          </mesh>
          <mesh position={[0, -0.02, -0.04]} material={bronzeGoldMat}>
            <sphereGeometry args={[0.075, 16, 16]} />
          </mesh>
        </group>
      );

    case 'rumah-adat':
      return (
        <group position={[0, -0.08, 0]}>
          {/* Dasar panggung & tiang */}
          <mesh position={[0, -0.26, 0]} material={darkWoodMat}>
            <boxGeometry args={[0.72, 0.06, 0.38]} />
          </mesh>
          {[-0.28, 0, 0.28].map((x) => (
            <React.Fragment key={x}>
              <mesh position={[x, -0.15, 0.12]} material={darkWoodMat}>
                <cylinderGeometry args={[0.025, 0.025, 0.18, 10]} />
              </mesh>
              <mesh position={[x, -0.15, -0.12]} material={darkWoodMat}>
                <cylinderGeometry args={[0.025, 0.025, 0.18, 10]} />
              </mesh>
            </React.Fragment>
          ))}
          {/* Badan rumah ukiran Minangkabau */}
          <mesh position={[0, 0.04, 0]} material={darkWoodMat} castShadow>
            <boxGeometry args={[0.66, 0.24, 0.32]} />
          </mesh>
          <mesh position={[0, 0.04, 0.165]} material={bronzeGoldMat}>
            <boxGeometry args={[0.56, 0.16, 0.015]} />
          </mesh>
          {/* Atap Gonjong bertingkat */}
          {gonjongGeo && (
            <>
              <mesh geometry={gonjongGeo} position={[0, 0.28, 0]} material={bronzeGoldMat} castShadow />
              <mesh
                geometry={gonjongGeo}
                position={[0, 0.41, 0]}
                scale={[0.65, 0.72, 0.75]}
                material={darkWoodMat}
                castShadow
              />
            </>
          )}
        </group>
      );

    case 'ornamen-batik':
      return (
        <group>
          {/* Medali dasar ivory */}
          <mesh rotation-x={Math.PI / 2} material={mats.whiteGloss} castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.045, 36]} />
          </mesh>
          {/* Bingkai emas berukir */}
          <mesh material={bronzeGoldMat}>
            <torusGeometry args={[0.39, 0.028, 12, 48]} />
          </mesh>
          {/* 4 kelopak Kawung 3D timbul di depan & belakang */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, i) => (
            <group key={i} rotation={[0, 0, ang]}>
              <mesh position={[0, 0.15, 0.028]} scale={[0.62, 1.15, 0.45]} material={bronzeGoldMat}>
                <sphereGeometry args={[0.11, 16, 16]} />
              </mesh>
              <mesh position={[0, 0.15, -0.028]} scale={[0.62, 1.15, 0.45]} material={bronzeGoldMat}>
                <sphereGeometry args={[0.11, 16, 16]} />
              </mesh>
            </group>
          ))}
          {/* Pusat permata emas */}
          <mesh material={bronzeGoldMat}>
            <octahedronGeometry args={[0.075, 0]} />
          </mesh>
        </group>
      );
  }
};

interface ArtifactStationProps {
  item: FloatingArtifactData;
  index: number;
  isHovered: boolean;
  isNearby: boolean;
  isSelected: boolean;
  interactive: boolean;
}

const ArtifactStation: React.FC<ArtifactStationProps> = ({
  item,
  index,
  isHovered,
  isNearby,
  isSelected,
  interactive
}) => {
  const mats = useHallMaterials();
  const artifactGroup = useRef<THREE.Group>(null);
  const energyRing = useRef<THREE.Mesh>(null);
  const holoShell = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particleGeo = useMemo(() => {
    const count = 18;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 0.28 + Math.random() * 0.28;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = 1.35 + Math.random() * 0.95;
      positions[i * 3 + 2] = Math.sin(a) * r;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => () => particleGeo.dispose(), [particleGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const active = isHovered || isNearby || isSelected;

    // Deteksi kedekatan avatar dengan artefak
    const dx = playerState.position.x - item.position[0];
    const dz = playerState.position.z - item.position[2];
    const nearNow = interactive && dx * dx + dz * dz < 3.4 * 3.4;
    const curNear = museum.getState().nearbyArtifactId === item.id;
    if (nearNow && !curNear) {
      museum.setNearbyArtifact(item.id);
    } else if (!nearNow && curNear) {
      museum.setNearbyArtifact(null);
    }

    if (artifactGroup.current) {
      const amp = active ? 0.085 : 0.055;
      const speed = active ? 2.2 : 1.35;
      const rotSpeed = active ? 0.75 : 0.35;
      artifactGroup.current.position.y = 1.88 + Math.sin(t * speed + index * 1.1) * amp;
      artifactGroup.current.rotation.y += dt * rotSpeed;
      const targetScale = active ? 1.09 : 1.0;
      artifactGroup.current.scale.setScalar(
        artifactGroup.current.scale.x + (targetScale - artifactGroup.current.scale.x) * (1 - Math.exp(-8 * dt))
      );
    }

    if (energyRing.current) {
      energyRing.current.rotation.z -= dt * (active ? 1.2 : 0.45);
    }
    if (holoShell.current) {
      holoShell.current.rotation.y += dt * 0.25;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * (active ? 0.55 : 0.2);
    }
  });

  const handleOver = (e: { stopPropagation: () => void }) => {
    if (!interactive) return;
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    if (museum.getState().hoveredArtifactId !== item.id) {
      museum.setHoveredArtifact(item.id);
    }
  };

  const handleOut = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (museum.getState().hoveredArtifactId === item.id) {
      museum.setHoveredArtifact(null);
    }
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    if (!interactive) return;
    e.stopPropagation();
    soundManager.playInteractChime();
    museum.selectArtifact(item.id);
  };

  const active = isHovered || isNearby || isSelected;

  return (
    <group position={item.position}>
      {/* Collider pedestal agar avatar berjalan mengelilingi pedestal dengan natural */}
      <RigidBody type="fixed" colliders={false}>
        <CylinderCollider args={[0.6, 0.84]} position={[0, 0.6, 0]} />
      </RigidBody>

      {/* Pedestal ivory white gloss bertingkat */}
      <mesh position={[0, 0.12, 0]} material={mats.whiteGloss} receiveShadow>
        <cylinderGeometry args={[0.84, 0.9, 0.24, 40]} />
      </mesh>
      <mesh position={[0, 0.62, 0]} material={mats.whiteGloss} castShadow receiveShadow>
        <cylinderGeometry args={[0.66, 0.78, 0.88, 40]} />
      </mesh>

      {/* Aksen metallic gold di tepi bawah & atas */}
      <mesh position={[0, 0.25, 0]} rotation-x={Math.PI / 2} material={mats.gold}>
        <torusGeometry args={[0.82, 0.032, 8, 48]} />
      </mesh>
      <mesh position={[0, 1.07, 0]} rotation-x={Math.PI / 2} material={mats.gold}>
        <torusGeometry args={[0.66, 0.042, 8, 48]} />
      </mesh>

      {/* Lingkaran cahaya emas proyeksi di atas pedestal */}
      <mesh position={[0, 1.095, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.56, 36]} />
        <meshBasicMaterial color={active ? '#fff0ad' : '#ffe396'} toneMapped={false} />
      </mesh>

      {/* Cincin energi berputar di bawah artefak */}
      <mesh ref={energyRing} position={[0, 1.24, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.42, 0.48, 40]} />
        <meshBasicMaterial
          color="#ffd766"
          transparent
          opacity={active ? 0.92 : 0.55}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* Efek hologram transparan di sekitar objek */}
      <mesh ref={holoShell} position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.54, 0.54, 1.12, 24, 1, true]} />
        <meshBasicMaterial
          color="#ffe699"
          transparent
          opacity={active ? 0.14 : 0.055}
          side={THREE.DoubleSide}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Artefak 3D melayang (klik & hover target) */}
      <group
        ref={artifactGroup}
        position={[0, 1.88, 0]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <ArtifactSculpture id={item.id} active={active} />
      </group>

      {/* Partikel cahaya kecil di sekitar artefak */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#ffda75"
          size={0.042}
          transparent
          opacity={active ? 0.85 : 0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Label nama artefak saat didekati atau di-hover */}
      {active && !isSelected && (
        <Html position={[0, 2.75, 0]} center style={{ pointerEvents: 'none' }}>
          <div className="floor-map-tooltip">
            <span className="floor-map-tooltip__dot" />
            <div>
              <div className="floor-map-tooltip__title">{item.name}</div>
              <div className="floor-map-tooltip__hint">Klik untuk melihat detail artefak</div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

export const FloatingCulturalArtifacts: React.FC = () => {
  const hovered = useMuseum((s) => s.hoveredArtifactId);
  const nearby = useMuseum((s) => s.nearbyArtifactId);
  const selected = useMuseum((s) => s.selectedArtifactId);
  const viewState = useMuseum((s) => s.viewState);
  const interactive = viewState === 'main';

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <group>
      {FLOATING_ARTIFACTS.map((item, idx) => (
        <ArtifactStation
          key={item.id}
          item={item}
          index={idx}
          isHovered={interactive && hovered === item.id}
          isNearby={interactive && nearby === item.id}
          isSelected={interactive && selected === item.id}
          interactive={interactive}
        />
      ))}
    </group>
  );
};
