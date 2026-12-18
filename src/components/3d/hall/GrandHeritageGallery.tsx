import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { HALL } from '../../../config/layout';
import { HERITAGE_GALLERY_ITEMS, type HeritageGalleryItem } from '../../../data/galleryAndArtifacts';
import { createGalleryArtworkTexture } from '../../../utils/galleryArtworks';
import { museum, useMuseum } from '../../../state/museumStore';
import { soundManager } from '../../../utils/sound';
import { useHallMaterials } from './materials';

const GALLERY_RADIUS = HALL.pillarRingRadius + 0.65;
const FRAME_CENTER_Y = 3.45;
const FRAME_W = 2.68;
const FRAME_H = 3.78;

interface GalleryFrameProps {
  item: HeritageGalleryItem;
  index: number;
  isHovered: boolean;
  isSelected: boolean;
  interactive: boolean;
}

const GalleryFrame: React.FC<GalleryFrameProps> = ({
  item,
  index,
  isHovered,
  isSelected,
  interactive
}) => {
  const mats = useHallMaterials();
  const groupRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const screenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const runnerRef = useRef<THREE.Mesh>(null);
  const scaleCur = useRef(1);

  const artworkTex = useMemo(() => createGalleryArtworkTexture(item.id), [item.id]);

  useEffect(() => () => artworkTex.dispose(), [artworkTex]);

  const { position, rotationY } = useMemo(() => {
    const N = HALL.pillarCount;
    const am = ((item.bayIndex + 0.5) / N) * Math.PI * 2;
    const x = Math.cos(am) * GALLERY_RADIUS;
    const z = Math.sin(am) * GALLERY_RADIUS;
    // Arahkan sisi depan frame (+Z lokal) tepat ke pusat aula
    const rotY = Math.atan2(-x, -z);
    return {
      position: [x, FRAME_CENTER_Y, z] as [number, number, number],
      rotationY: rotY
    };
  }, [item.bayIndex]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const active = isHovered || isSelected;

    const targetScale = isSelected ? 1.055 : isHovered ? 1.04 : 1.0;
    scaleCur.current += (targetScale - scaleCur.current) * (1 - Math.exp(-9 * dt));

    if (screenRef.current) {
      screenRef.current.scale.setScalar(scaleCur.current);
    }
    if (screenMatRef.current) {
      const targetEmissive = active ? 0.55 : 0.24 + 0.05 * Math.sin(t * 1.3 + index);
      screenMatRef.current.emissiveIntensity +=
        (targetEmissive - screenMatRef.current.emissiveIntensity) * (1 - Math.exp(-8 * dt));
    }

    // Animasi titik cahaya berjalan mengelilingi tepi bingkai
    if (runnerRef.current) {
      const hw = FRAME_W / 2 - 0.05;
      const hh = FRAME_H / 2 - 0.05;
      const perim = 2 * (hw * 2 + hh * 2);
      const u = ((t * 0.85 + index * 0.45) % 4) / 4;
      const d = u * perim;
      if (d < hw * 2) {
        runnerRef.current.position.set(-hw + d, hh, 0.13);
      } else if (d < hw * 2 + hh * 2) {
        runnerRef.current.position.set(hw, hh - (d - hw * 2), 0.13);
      } else if (d < hw * 4 + hh * 2) {
        runnerRef.current.position.set(hw - (d - (hw * 2 + hh * 2)), -hh, 0.13);
      } else {
        runnerRef.current.position.set(-hw, -hh + (d - (hw * 4 + hh * 2)), 0.13);
      }
    }
  });

  const handleOver = (e: { stopPropagation: () => void }) => {
    if (!interactive) return;
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    if (museum.getState().hoveredGalleryId !== item.id) {
      museum.setHoveredGallery(item.id);
    }
  };

  const handleOut = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (museum.getState().hoveredGalleryId === item.id) {
      museum.setHoveredGallery(null);
    }
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    if (!interactive) return;
    e.stopPropagation();
    soundManager.playInteractChime();
    museum.selectGallery(item.id);
  };

  const active = isHovered || isSelected;

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      {/* Chassis luar metallic gold (dimensi 3D) */}
      <mesh material={mats.gold} castShadow receiveShadow>
        <boxGeometry args={[FRAME_W, FRAME_H, 0.16]} />
      </mesh>

      {/* Bezel ivory putih di dalam frame */}
      <mesh position={[0, 0, 0.03]} material={mats.whiteGloss} receiveShadow>
        <boxGeometry args={[FRAME_W - 0.24, FRAME_H - 0.24, 0.14]} />
      </mesh>

      {/* Layar gambar budaya digital beresolusi tinggi */}
      <mesh
        ref={screenRef}
        position={[0, 0, 0.11]}
        onPointerOver={handleOver}
        onPointerOut={handleOut}
        onClick={handleClick}
      >
        <planeGeometry args={[FRAME_W - 0.44, FRAME_H - 0.48]} />
        <meshStandardMaterial
          ref={screenMatRef}
          map={artworkTex}
          emissive="#ffe2a8"
          emissiveMap={artworkTex}
          emissiveIntensity={0.25}
          roughness={0.22}
          metalness={0.05}
        />
      </mesh>

      {/* Lapisan kaca holografis transparan */}
      <mesh position={[0, 0, 0.122]}>
        <planeGeometry args={[FRAME_W - 0.4, FRAME_H - 0.44]} />
        <meshBasicMaterial
          color="#fff7df"
          transparent
          opacity={active ? 0.14 : 0.07}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Bingkai cahaya LED emas di tepian */}
      <mesh position={[0, FRAME_H / 2 - 0.05, 0.115]} material={mats.led}>
        <boxGeometry args={[FRAME_W - 0.12, 0.025, 0.02]} />
      </mesh>
      <mesh position={[0, -FRAME_H / 2 + 0.05, 0.115]} material={mats.led}>
        <boxGeometry args={[FRAME_W - 0.12, 0.025, 0.02]} />
      </mesh>
      <mesh position={[-FRAME_W / 2 + 0.05, 0, 0.115]} material={mats.led}>
        <boxGeometry args={[0.025, FRAME_H - 0.12, 0.02]} />
      </mesh>
      <mesh position={[FRAME_W / 2 - 0.05, 0, 0.115]} material={mats.led}>
        <boxGeometry args={[0.025, FRAME_H - 0.12, 0.02]} />
      </mesh>

      {/* Titik cahaya bergerak di sekitar frame */}
      <mesh ref={runnerRef} position={[0, FRAME_H / 2 - 0.05, 0.13]}>
        <sphereGeometry args={[0.042, 10, 10]} />
        <meshBasicMaterial color="#fff8d6" toneMapped={false} />
      </mesh>

      {/* Kanopi lampu sorot lembut di atas bingkai + pendaran cahaya */}
      <mesh position={[0, FRAME_H / 2 + 0.18, 0.28]} rotation-x={0.35} material={mats.gold}>
        <boxGeometry args={[1.4, 0.07, 0.42]} />
      </mesh>
      <mesh position={[0, FRAME_H / 2 + 0.14, 0.34]}>
        <planeGeometry args={[1.15, 0.08]} />
        <meshBasicMaterial color="#ffe8a6" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.5, 0.24]} rotation-x={-0.12}>
        <planeGeometry args={[FRAME_W - 0.3, FRAME_H - 0.3]} />
        <meshBasicMaterial
          color="#ffe394"
          transparent
          opacity={active ? 0.11 : 0.04}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* Plinth dasar tipis di bawah bingkai (menempel lantai agar terlihat menyatu arsitektur) */}
      <mesh position={[0, -FRAME_CENTER_Y + 0.45, 0.05]} material={mats.whiteGloss} receiveShadow>
        <boxGeometry args={[FRAME_W + 0.24, 0.9, 0.34]} />
      </mesh>
      <mesh position={[0, -FRAME_CENTER_Y + 0.92, 0.05]} material={mats.gold}>
        <boxGeometry args={[FRAME_W + 0.28, 0.05, 0.38]} />
      </mesh>

      {/* Tooltip hover */}
      {isHovered && !isSelected && (
        <Html position={[0, -FRAME_H / 2 + 0.35, 0.35]} center style={{ pointerEvents: 'none' }}>
          <div className="floor-map-tooltip">
            <span className="floor-map-tooltip__dot" />
            <div>
              <div className="floor-map-tooltip__title">{item.category} · {item.title}</div>
              <div className="floor-map-tooltip__hint">Klik bingkai untuk melihat sejarah</div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

export const GrandHeritageGallery: React.FC = () => {
  const hovered = useMuseum((s) => s.hoveredGalleryId);
  const selected = useMuseum((s) => s.selectedGalleryId);
  const viewState = useMuseum((s) => s.viewState);
  const interactive = viewState === 'main';

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <group>
      {HERITAGE_GALLERY_ITEMS.map((item, idx) => (
        <GalleryFrame
          key={item.id}
          item={item}
          index={idx}
          isHovered={interactive && hovered === item.id}
          isSelected={interactive && selected === item.id}
          interactive={interactive}
        />
      ))}
    </group>
  );
};
