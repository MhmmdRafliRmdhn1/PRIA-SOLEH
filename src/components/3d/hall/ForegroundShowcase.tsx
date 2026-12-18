import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CylinderCollider } from '@react-three/rapier';
import { useHallMaterials } from './materials';
import { playerState } from '../../../state/playerState';
import { museum } from '../../../state/museumStore';

const KIOSK_POS: [number, number, number] = [4.4, 0, 15.8];

/**
 * Elemen suasana plaza depan:
 * - Kios interaktif Buku Tamu & Statistik Live
 * - Ornamen lantai di sekitar titik masuk
 * - Partikel cahaya emas lembut di udara aula
 */
export const ForegroundShowcase: React.FC = () => {
  const mats = useHallMaterials();
  const kioskHolo = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particleGeo = useMemo(() => {
    const count = 130;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * 23;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 1.0 + Math.random() * 9.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#f5c451',
        size: 0.08,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      }),
    []
  );

  const holoMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffe08a',
        transparent: true,
        opacity: 0.32,
        wireframe: true,
        toneMapped: false
      }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (kioskHolo.current) {
      kioskHolo.current.rotation.y += delta * 0.7;
      kioskHolo.current.position.y = 1.85 + Math.sin(t * 2) * 0.06;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.015;
    }

    const dx = playerState.position.x - KIOSK_POS[0];
    const dz = playerState.position.z - KIOSK_POS[2];
    const nearKiosk = dx * dx + dz * dz < 3.2 * 3.2;
    if (museum.getState().nearKiosk !== nearKiosk) {
      museum.setNearKiosk(nearKiosk);
    }
  });

  return (
    <group>
      {/* Ornamen lantai tipis di titik spawn */}
      <mesh position={[0, 0.014, 13]} rotation-x={-Math.PI / 2} material={mats.gold}>
        <ringGeometry args={[1.45, 1.54, 64]} />
      </mesh>

      {/* Kios Interaktif Buku Tamu & Statistik Live */}
      <group
        position={KIOSK_POS}
        onClick={(e) => {
          e.stopPropagation();
          museum.openGuestbook();
        }}
      >
        <RigidBody type="fixed" colliders={false}>
          <CylinderCollider args={[0.65, 0.7]} position={[0, 0.65, 0]} />
        </RigidBody>
        <mesh position={[0, 0.6, 0]} material={mats.whiteGloss} castShadow receiveShadow>
          <cylinderGeometry args={[0.52, 0.66, 1.2, 32]} />
        </mesh>
        <mesh position={[0, 1.22, 0]} rotation-x={Math.PI / 2} material={mats.gold}>
          <torusGeometry args={[0.52, 0.04, 8, 40]} />
        </mesh>
        <group ref={kioskHolo} position={[0, 1.85, 0]}>
          <mesh material={holoMat}>
            <icosahedronGeometry args={[0.34, 1]} />
          </mesh>
          <mesh material={mats.gold}>
            <octahedronGeometry args={[0.16, 0]} />
          </mesh>
        </group>
      </group>

      {/* Partikel Cahaya Emas Melayang */}
      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
    </group>
  );
};
