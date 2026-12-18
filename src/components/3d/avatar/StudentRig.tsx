import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { playerState } from '../../../state/playerState';
import { UNIFORM } from './avatarConfig';

/**
 * Semi-Realistic Stylized 3D Human Character (pengunjung CultureVerse).
 * Menggunakan proporsi manusia natural, wajah berdetail (mata, alis, hidung, mulut, telinga),
 * rambut 3D berlapis, tangan dengan jari, jaket ivory berlipatan kain, celana bertekstur twill,
 * sneakers modern, serta animasi Idle, Walk, Run, dan Turning.
 */

const cap = (r: number, len: number) => new THREE.CapsuleGeometry(r, len, 6, 14);

function createFabricTexture(baseHex: string, stripeHex: string, weaveAlpha = 0.08): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = stripeHex;
  ctx.globalAlpha = weaveAlpha;
  ctx.lineWidth = 1;
  for (let i = 0; i < 128; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const StudentRig: React.FC = () => {
  const textures = useMemo(() => {
    const jacketTex = createFabricTexture(UNIFORM.jacket, '#b89f74', 0.1);
    const pantsTex = createFabricTexture(UNIFORM.pants, '#3a404d', 0.14);
    return { jacketTex, pantsTex };
  }, []);

  useEffect(() => {
    return () => {
      textures.jacketTex.dispose();
      textures.pantsTex.dispose();
    };
  }, [textures]);

  const g = useMemo(
    () => ({
      thigh: cap(0.074, 0.27),
      shin: cap(0.058, 0.31),
      upperArm: cap(0.048, 0.22),
      foreArm: cap(0.041, 0.2),
      palm: new THREE.BoxGeometry(0.058, 0.075, 0.028),
      finger: new THREE.CapsuleGeometry(0.0085, 0.036, 4, 8),
      thumb: new THREE.CapsuleGeometry(0.009, 0.026, 4, 8),
      head: new THREE.SphereGeometry(0.112, 26, 22),
      jaw: new THREE.SphereGeometry(0.088, 18, 14),
      ear: new THREE.SphereGeometry(0.022, 10, 8),
      nose: new THREE.ConeGeometry(0.016, 0.042, 8),
      hairTop: new THREE.SphereGeometry(0.118, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairBack: new THREE.SphereGeometry(0.116, 20, 14, 0, Math.PI * 2, Math.PI * 0.32, Math.PI * 0.45),
      hairFringe: new THREE.BoxGeometry(0.16, 0.048, 0.075),
      neck: new THREE.CylinderGeometry(0.044, 0.052, 0.11, 14),
      torso: new THREE.CylinderGeometry(0.172, 0.146, 0.48, 24),
      innerChest: new THREE.CylinderGeometry(0.148, 0.132, 0.44, 18),
      lapel: new THREE.BoxGeometry(0.048, 0.32, 0.024),
      foldRidge: new THREE.CylinderGeometry(0.014, 0.018, 0.28, 8),
      hem: new THREE.CylinderGeometry(0.15, 0.154, 0.055, 24),
      shoulder: new THREE.SphereGeometry(0.058, 14, 10),
      collar: new THREE.TorusGeometry(0.068, 0.022, 8, 22),
      pelvis: new THREE.CylinderGeometry(0.148, 0.152, 0.19, 20),
      shoe: new THREE.BoxGeometry(0.102, 0.068, 0.265),
      shoeToe: new THREE.SphereGeometry(0.052, 12, 10),
      sole: new THREE.BoxGeometry(0.108, 0.026, 0.278),
      eyeWhite: new THREE.SphereGeometry(0.015, 10, 8),
      iris: new THREE.SphereGeometry(0.009, 10, 8),
      brow: new THREE.BoxGeometry(0.032, 0.008, 0.012),
      mouth: new THREE.BoxGeometry(0.036, 0.008, 0.01),
      zip: new THREE.BoxGeometry(0.012, 0.36, 0.014),
      pin: new THREE.CylinderGeometry(0.016, 0.016, 0.008, 14)
    }),
    []
  );

  const m = useMemo(
    () => ({
      jacket: new THREE.MeshStandardMaterial({
        map: textures.jacketTex,
        color: '#ffffff',
        roughness: 0.56,
        metalness: 0.04
      }),
      jacketShade: new THREE.MeshStandardMaterial({
        color: UNIFORM.jacketShade,
        roughness: 0.62,
        metalness: 0.05
      }),
      innerShirt: new THREE.MeshStandardMaterial({
        color: UNIFORM.innerShirt,
        roughness: 0.75
      }),
      trim: new THREE.MeshStandardMaterial({
        color: UNIFORM.trim,
        metalness: 0.88,
        roughness: 0.24
      }),
      pants: new THREE.MeshStandardMaterial({
        map: textures.pantsTex,
        color: '#ffffff',
        roughness: 0.76,
        metalness: 0.04
      }),
      shoe: new THREE.MeshStandardMaterial({ color: UNIFORM.shoe, roughness: 0.42 }),
      sole: new THREE.MeshStandardMaterial({ color: UNIFORM.sole, roughness: 0.78 }),
      skin: new THREE.MeshStandardMaterial({ color: UNIFORM.skin, roughness: 0.52, metalness: 0.02 }),
      hair: new THREE.MeshStandardMaterial({ color: UNIFORM.hair, roughness: 0.65, metalness: 0.08 }),
      eyeWhite: new THREE.MeshStandardMaterial({ color: '#fafaf7', roughness: 0.25 }),
      iris: new THREE.MeshBasicMaterial({ color: '#1b1410' }),
      lips: new THREE.MeshStandardMaterial({ color: '#b57664', roughness: 0.55 })
    }),
    [textures]
  );

  const body = useRef<THREE.Group>(null);
  const spine = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const legs = useRef<{ hip: THREE.Group | null; knee: THREE.Group | null }[]>([
    { hip: null, knee: null },
    { hip: null, knee: null }
  ]);
  const arms = useRef<{ sh: THREE.Group | null; el: THREE.Group | null }[]>([
    { sh: null, el: null },
    { sh: null, el: null }
  ]);
  const phase = useRef(0);
  const blend = useRef(0);
  const prevHeadingAngle = useRef(Math.atan2(playerState.heading.x, playerState.heading.z));
  const turnBank = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const goal = !playerState.moving ? 0 : playerState.running ? 1 : 0.5;
    blend.current += (goal - blend.current) * (1 - Math.exp(-9 * dt));
    const b = blend.current;
    const move = Math.min(1, b * 2);
    const run = Math.max(0, (b - 0.5) * 2);

    // Turning animation: hitung perubahan arah hadap untuk efek lean/banking natural
    const curHeading = Math.atan2(playerState.heading.x, playerState.heading.z);
    let dYaw = curHeading - prevHeadingAngle.current;
    while (dYaw > Math.PI) dYaw -= Math.PI * 2;
    while (dYaw < -Math.PI) dYaw += Math.PI * 2;
    prevHeadingAngle.current = curHeading;
    const targetBank = THREE.MathUtils.clamp((dYaw / Math.max(dt, 0.008)) * 0.035, -0.18, 0.18);
    turnBank.current += (targetBank - turnBank.current) * (1 - Math.exp(-10 * dt));

    phase.current += dt * (6.5 + run * 5.5) * (0.25 + move * 0.75);
    const p = phase.current;
    const swing = (0.5 + run * 0.5) * move;
    const idleBreath = Math.sin(t * 1.9) * 0.006 * (1 - move);

    if (body.current) {
      body.current.position.y = Math.abs(Math.sin(p)) * (0.022 + run * 0.035) * move + idleBreath;
      body.current.rotation.z = Math.sin(p) * 0.032 * move - turnBank.current * 0.55;
    }
    if (spine.current) {
      spine.current.rotation.x = 0.04 * move + run * 0.16;
      spine.current.rotation.y = Math.sin(p) * 0.11 * move + turnBank.current * 0.45;
      spine.current.scale.y = 1 + idleBreath * 2.1;
    }
    if (head.current) {
      head.current.rotation.x = -(0.04 * move + run * 0.16) * 0.6 + Math.sin(t * 0.7) * 0.02 * (1 - move);
      head.current.rotation.y =
        Math.sin(t * 0.5) * 0.11 * (1 - move) - (spine.current?.rotation.y ?? 0) * 0.5 + turnBank.current * 0.9;
    }

    for (let i = 0; i < 2; i++) {
      const ph = p + i * Math.PI;
      const s = Math.sin(ph);
      const leg = legs.current[i];
      if (leg.hip) leg.hip.rotation.x = s * 0.68 * swing;
      if (leg.knee) leg.knee.rotation.x = Math.max(0, -Math.cos(ph)) * (0.72 + run * 0.42) * move;

      const arm = arms.current[i];
      if (arm.sh) {
        arm.sh.rotation.x = -s * 0.55 * swing;
        arm.sh.rotation.z = (i === 0 ? -1 : 1) * (0.055 + run * 0.04);
      }
      if (arm.el) {
        arm.el.rotation.x = -0.18 - Math.max(0, s) * 0.35 * move - run * 0.75;
      }
    }
  });

  const renderHand = (side: -1 | 1) => (
    <group position={[0, -0.25, 0]}>
      <mesh geometry={g.palm} material={m.skin} castShadow />
      {/* Ibu jari */}
      <mesh
        geometry={g.thumb}
        material={m.skin}
        position={[side * -0.028, -0.015, 0.016]}
        rotation={[0.3, 0, side * -0.45]}
      />
      {/* 4 Jari */}
      {[-0.02, -0.007, 0.007, 0.02].map((fx, idx) => (
        <mesh
          key={idx}
          geometry={g.finger}
          material={m.skin}
          position={[fx, -0.052, 0.004]}
          rotation={[0.12, 0, 0]}
        />
      ))}
    </group>
  );

  return (
    <group ref={body}>
      {/* Pinggul */}
      <mesh geometry={g.pelvis} material={m.pants} position={[0, 0.84, 0]} castShadow />

      {/* Torso + Jaket Ivory Modern + Kepala */}
      <group ref={spine} position={[0, 0.9, 0]}>
        <mesh geometry={g.torso} material={m.jacket} position={[0, 0.27, 0]} castShadow />
        {/* Inner shirt gelap terlihat di dada depan */}
        <mesh geometry={g.innerChest} material={m.innerShirt} position={[0, 0.27, 0.042]} />
        {/* Kerah & lipatan lapel jaket */}
        <mesh geometry={g.lapel} material={m.jacketShade} position={[-0.055, 0.31, 0.145]} rotation={[0, 0, 0.12]} />
        <mesh geometry={g.lapel} material={m.jacketShade} position={[0.055, 0.31, 0.145]} rotation={[0, 0, -0.12]} />
        {/* Lipatan kain halus di sisi jaket */}
        <mesh geometry={g.foldRidge} material={m.jacketShade} position={[-0.12, 0.23, 0.095]} rotation={[0.04, 0, 0.05]} />
        <mesh geometry={g.foldRidge} material={m.jacketShade} position={[0.12, 0.23, 0.095]} rotation={[0.04, 0, -0.05]} />
        <mesh geometry={g.hem} material={m.jacketShade} position={[0, 0.02, 0]} />
        <mesh geometry={g.collar} material={m.jacketShade} position={[0, 0.51, 0.01]} rotation-x={Math.PI / 2} />
        <mesh geometry={g.zip} material={m.trim} position={[0, 0.22, 0.162]} />
        {/* Pin emas CultureVerse di dada */}
        <mesh geometry={g.pin} material={m.trim} position={[0.09, 0.39, 0.162]} rotation-x={Math.PI / 2} />

        {/* Leher & Kepala Berdetail */}
        <mesh geometry={g.neck} material={m.skin} position={[0, 0.55, 0]} />
        <group ref={head} position={[0, 0.69, 0]}>
          {/* Kranium oval natural */}
          <mesh geometry={g.head} material={m.skin} scale={[0.88, 1.06, 0.94]} castShadow />
          {/* Rahang & dagu */}
          <mesh geometry={g.jaw} material={m.skin} position={[0, -0.045, 0.02]} scale={[0.84, 0.85, 0.92]} />
          {/* Telinga kiri & kanan */}
          <mesh geometry={g.ear} material={m.skin} position={[-0.102, -0.005, -0.005]} scale={[0.55, 1.05, 0.75]} />
          <mesh geometry={g.ear} material={m.skin} position={[0.102, -0.005, -0.005]} scale={[0.55, 1.05, 0.75]} />

          {/* Rambut 3D berlapis */}
          <mesh geometry={g.hairTop} material={m.hair} position={[0, 0.014, -0.008]} scale={[0.92, 1.05, 0.96]} castShadow />
          <mesh geometry={g.hairBack} material={m.hair} position={[0, 0.005, -0.022]} scale={[0.92, 1.02, 0.94]} />
          <mesh geometry={g.hairFringe} material={m.hair} position={[0, 0.082, 0.068]} rotation={[-0.25, 0, 0.06]} />

          {/* Mata (sklera + iris), alis, hidung, mulut */}
          {[-0.036, 0.036].map((ex) => (
            <group key={ex} position={[ex, 0.012, 0.095]}>
              <mesh geometry={g.eyeWhite} material={m.eyeWhite} scale={[1.1, 0.78, 0.6]} />
              <mesh geometry={g.iris} material={m.iris} position={[0, 0, 0.006]} />
            </group>
          ))}
          <mesh geometry={g.brow} material={m.hair} position={[-0.036, 0.036, 0.098]} rotation={[0, 0, 0.06]} />
          <mesh geometry={g.brow} material={m.hair} position={[0.036, 0.036, 0.098]} rotation={[0, 0, -0.06]} />
          <mesh geometry={g.nose} material={m.skin} position={[0, -0.012, 0.112]} rotation={[0.35, 0, 0]} />
          <mesh geometry={g.mouth} material={m.lips} position={[0, -0.052, 0.098]} />
        </group>

        {/* Lengan Kiri & Kanan dengan tangan berjari */}
        {([-0.215, 0.215] as const).map((sx, i) => (
          <group
            key={sx}
            ref={(el) => (arms.current[i].sh = el)}
            position={[sx, 0.45, 0]}
          >
            <mesh geometry={g.shoulder} material={m.jacket} castShadow />
            <mesh geometry={g.upperArm} material={m.jacket} position={[0, -0.14, 0]} castShadow />
            <group ref={(el) => (arms.current[i].el = el)} position={[0, -0.27, 0]}>
              <mesh geometry={g.foreArm} material={m.jacketShade} position={[0, -0.12, 0]} castShadow />
              {renderHand(i === 0 ? -1 : 1)}
            </group>
          </group>
        ))}
      </group>

      {/* Kaki Kiri & Kanan + Sneakers Modern */}
      {([-0.095, 0.095] as const).map((hx, i) => (
        <group
          key={hx}
          ref={(el) => (legs.current[i].hip = el)}
          position={[hx, 0.8, 0]}
        >
          <mesh geometry={g.thigh} material={m.pants} position={[0, -0.18, 0]} castShadow />
          <group ref={(el) => (legs.current[i].knee = el)} position={[0, -0.37, 0]}>
            <mesh geometry={g.shin} material={m.pants} position={[0, -0.19, 0]} castShadow />
            <group position={[0, -0.38, 0.04]}>
              <mesh geometry={g.shoe} material={m.shoe} castShadow />
              <mesh geometry={g.shoeToe} material={m.shoe} position={[0, -0.008, 0.125]} scale={[0.96, 0.62, 0.85]} />
              <mesh geometry={g.sole} material={m.sole} position={[0, -0.04, 0]} />
            </group>
          </group>
        </group>
      ))}
    </group>
  );
};
