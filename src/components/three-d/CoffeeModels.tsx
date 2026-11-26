import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  createCoffeeBeanGeometry,
  createCremaTexture,
  createCupBodyTexture,
  createCupSleeveTexture,
} from './threeUtils';

const _dummy = new THREE.Object3D();
const _espressoColor = new THREE.Color('#231109');
const _latteColor = new THREE.Color('#C68642');
const _matchaColor = new THREE.Color('#5B8C51');
const _tempColor = new THREE.Color();

interface TakeawayCupProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  lidOpen?: number;
  showSteam?: boolean;
}

export const TakeawayCupGroup: React.FC<TakeawayCupProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  lidOpen = 0,
  showSteam = true,
}) => {
  const { gl } = useThree();
  const maxAniso = useMemo(() => gl.capabilities.getMaxAnisotropy(), [gl]);

  const bodyTex = useMemo(() => createCupBodyTexture(maxAniso), [maxAniso]);
  const sleeveTex = useMemo(() => createCupSleeveTexture(maxAniso), [maxAniso]);
  const cremaTex = useMemo(() => createCremaTexture(maxAniso), [maxAniso]);

  // 1. Tapered LatheGeometry Cup Body
  const cupBodyGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -1.15),
      new THREE.Vector2(0.52, -1.15),
      new THREE.Vector2(0.55, -1.08),
      new THREE.Vector2(0.65, -0.04),
      new THREE.Vector2(0.728, 0.64),
      new THREE.Vector2(0.76, 0.96),
      new THREE.Vector2(0.79, 1.0),
      new THREE.Vector2(0.75, 1.02),
      new THREE.Vector2(0.72, 0.96),
    ];
    const g = new THREE.LatheGeometry(pts, 48);
    g.computeVertexNormals();
    return g;
  }, []);

  // 2. Corrugated Heat Sleeve (sized cleanly outside cupBodyGeo radii)
  const sleeveGeo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.732, 0.625, 1.02, 48, 1, true);
    return g;
  }, []);

  // 3. Sculpted Dome Sip-Lid
  const lidGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.81, 0.94),
      new THREE.Vector2(0.83, 1.01),
      new THREE.Vector2(0.82, 1.09),
      new THREE.Vector2(0.74, 1.13),
      new THREE.Vector2(0.70, 1.24),
      new THREE.Vector2(0.62, 1.26),
      new THREE.Vector2(0.56, 1.20),
      new THREE.Vector2(0.0, 1.20),
    ];
    const g = new THREE.LatheGeometry(pts, 48);
    g.computeVertexNormals();
    return g;
  }, []);

  useEffect(() => {
    return () => {
      bodyTex.dispose();
      sleeveTex.dispose();
      cremaTex.dispose();
      cupBodyGeo.dispose();
      sleeveGeo.dispose();
      lidGeo.dispose();
    };
  }, [bodyTex, sleeveTex, cremaTex, cupBodyGeo, sleeveGeo, lidGeo]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Part 1: Matte Cream Paper Cup Body */}
      <mesh geometry={cupBodyGeo} rotation={[0, -Math.PI * 0.5, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          map={bodyTex}
          roughness={0.78}
          metalness={0.04}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Part 2: Embossed Corrugated Espresso Sleeve */}
      <mesh geometry={sleeveGeo} position={[0, -0.04, 0]} rotation={[0, -Math.PI * 0.5, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          map={sleeveTex}
          roughness={0.82}
          metalness={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Part 3: Brushed Gold Collar Ring */}
      <mesh position={[0, 0.96, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.77, 0.022, 16, 48]} />
        <meshStandardMaterial color="#E5B869" metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Part 4: Bottom Rim Base Ring */}
      <mesh position={[0, -1.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.53, 0.02, 14, 40]} />
        <meshStandardMaterial color="#2B1D16" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Part 5: Espresso Crema Surface inside cup */}
      <mesh position={[0, 0.88, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.71, 40]} />
        <meshStandardMaterial map={cremaTex} roughness={0.25} metalness={0.05} />
      </mesh>

      {/* Part 6 & 7: Sculpted Lid + Sip Spout */}
      <group position={[0, lidOpen * 0.55, 0]} rotation={[lidOpen * 0.25, 0, 0]}>
        <mesh geometry={lidGeo} castShadow>
          <meshStandardMaterial color="#16100D" roughness={0.42} metalness={0.12} />
        </mesh>
        {/* Raised Sip Lip */}
        <mesh position={[0, 1.24, 0.62]} castShadow>
          <boxGeometry args={[0.24, 0.06, 0.14]} />
          <meshStandardMaterial color="#16100D" roughness={0.4} metalness={0.12} />
        </mesh>
        {/* Sip Slot */}
        <mesh position={[0, 1.272, 0.63]}>
          <boxGeometry args={[0.14, 0.015, 0.04]} />
          <meshStandardMaterial color="#050302" roughness={0.9} />
        </mesh>
      </group>

      {showSteam && <SteamPlumes position={[0, 1.35, 0.3]} />}
    </group>
  );
};

export interface GlassAnimationState {
  fill: number;
  milk: number;
  pour: number;
}

interface PouringGlassProps {
  position?: [number, number, number];
  scale?: number;
  fillProgress?: number; // 0..1
  milkMix?: number; // 0..1
  pourStreamActive?: number; // 0..1
  stateRef?: React.MutableRefObject<GlassAnimationState>;
  mode?: 'espresso' | 'cloud' | 'matcha';
  isSoftwareGl?: boolean;
}

const _creamColor = new THREE.Color('#EFE6DA');

export const PouringGlassGroup: React.FC<PouringGlassProps> = ({
  position = [0, 0, 0],
  scale = 1,
  fillProgress = 0.78,
  milkMix = 0.4,
  pourStreamActive = 0,
  stateRef,
  mode = 'espresso',
  isSoftwareGl = false,
}) => {
  const iceRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const liquidMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const foamRef = useRef<THREE.Mesh>(null);
  const swirlRef = useRef<THREE.Mesh>(null);
  const swirlMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const streamRef = useRef<THREE.Mesh>(null);

  const glassGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -1.05),
      new THREE.Vector2(0.54, -1.05),
      new THREE.Vector2(0.58, -0.96),
      new THREE.Vector2(0.72, 0.98),
      new THREE.Vector2(0.68, 1.0),
      new THREE.Vector2(0.66, 0.94),
      new THREE.Vector2(0.52, -0.88),
      new THREE.Vector2(0.0, -0.88),
    ];
    const g = new THREE.LatheGeometry(pts, 48);
    g.computeVertexNormals();
    return g;
  }, []);

  const streamGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.16, 2.75, 0),
      new THREE.Vector3(0.07, 1.8, 0.02),
      new THREE.Vector3(0.02, 0.85, 0),
      new THREE.Vector3(0.0, -0.25, 0),
    ]);
    return new THREE.TubeGeometry(curve, 28, 0.044, 10, false);
  }, []);

  const unitCylinderGeo = useMemo(() => new THREE.CylinderGeometry(1, 0.88, 1, 36), []);

  useEffect(() => {
    return () => {
      glassGeo.dispose();
      streamGeo.dispose();
      unitCylinderGeo.dispose();
    };
  }, [glassGeo, streamGeo, unitCylinderGeo]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const fp = stateRef ? stateRef.current.fill : fillProgress;
    const mm = stateRef ? stateRef.current.milk : milkMix;
    const ps = stateRef ? stateRef.current.pour : pourStreamActive;

    const liquidHeight = Math.max(0.06, fp * 1.65);
    const liquidBottom = -0.86;
    const liquidCenterY = liquidBottom + liquidHeight * 0.5;
    const topRadius = 0.50 + fp * 0.14;

    if (liquidRef.current) {
      liquidRef.current.visible = fp > 0.02;
      liquidRef.current.position.y = liquidCenterY;
      liquidRef.current.scale.set(topRadius, liquidHeight, topRadius);
    }

    if (liquidMatRef.current) {
      if (mode === 'matcha') {
        _tempColor.copy(_matchaColor).lerp(_creamColor, mm * 0.35);
      } else {
        _tempColor.copy(_espressoColor).lerp(_latteColor, mm);
      }
      liquidMatRef.current.color.copy(_tempColor);
    }

    if (foamRef.current) {
      foamRef.current.visible = mm > 0.12 && fp > 0.08;
      foamRef.current.position.y = liquidBottom + liquidHeight - 0.01;
      foamRef.current.scale.set(topRadius * 0.93, Math.max(0.02, 0.10 * mm), topRadius * 0.93);
    }

    if (swirlRef.current && swirlMatRef.current) {
      swirlRef.current.visible = mm > 0.12 && fp > 0.25;
      swirlRef.current.position.y = liquidCenterY + 0.14;
      swirlRef.current.rotation.y = t * 1.5;
      swirlRef.current.rotation.z = Math.sin(t * 0.9) * 0.12;
      swirlMatRef.current.opacity = Math.min(0.82, mm * 1.05);
    }

    if (iceRef.current) {
      iceRef.current.position.y = liquidBottom + liquidHeight * 0.68;
      iceRef.current.visible = fp > 0.18;
      iceRef.current.children.forEach((cube, idx) => {
        cube.position.y = Math.sin(t * 1.4 + idx * 1.8) * 0.04 + (idx - 1) * 0.13;
        cube.rotation.x = Math.sin(t * 0.7 + idx) * 0.22;
        cube.rotation.y += 0.004;
      });
    }

    if (streamRef.current) {
      streamRef.current.visible = ps > 0.04;
      const s = (0.85 + Math.sin(t * 18) * 0.1) * ps;
      streamRef.current.scale.set(s, 1, s);
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Liquid Column (fixed geometry scaled dynamically at zero allocation cost) */}
      <mesh ref={liquidRef} geometry={unitCylinderGeo}>
        <meshStandardMaterial
          ref={liquidMatRef}
          color="#231109"
          roughness={0.22}
          metalness={0.05}
        />
      </mesh>

      {/* Milk/Cream Cloud Foam Cap */}
      <mesh ref={foamRef} geometry={unitCylinderGeo}>
        <meshStandardMaterial color="#F3E5D2" roughness={0.5} metalness={0.02} />
      </mesh>

      {/* Swirling Milk Ribbon Torus */}
      <mesh ref={swirlRef}>
        <torusGeometry args={[0.36, 0.058, 12, 32]} />
        <meshStandardMaterial
          ref={swirlMatRef}
          color="#F6EBDC"
          roughness={0.35}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Translucent Ice Cubes */}
      <group ref={iceRef}>
        {[
          [-0.18, 0, 0.12],
          [0.19, 0.08, -0.09],
          [0.02, -0.05, -0.2],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}>
            <boxGeometry args={[0.23, 0.23, 0.23]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              roughness={0.08}
              metalness={0.05}
              clearcoat={0.9}
              transparent
              opacity={0.42}
            />
          </mesh>
        ))}
      </group>

      {/* Pouring Coffee Stream */}
      <mesh ref={streamRef} geometry={streamGeo}>
        <meshStandardMaterial
          color="#3A1D0E"
          roughness={0.14}
          metalness={0.1}
          emissive="#200E05"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Outer Fluted Crystal Glass (single-pass clearcoat crystal without costly double-FBO stutter) */}
      <mesh geometry={glassGeo} renderOrder={5}>
        <meshPhysicalMaterial
          color="#FFFDF9"
          roughness={0.05}
          metalness={0.04}
          ior={1.52}
          reflectivity={1}
          transparent
          opacity={isSoftwareGl ? 0.28 : 0.22}
          depthWrite={false}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>
    </group>
  );
};

interface BeansFieldProps {
  count?: number;
  spread?: number;
  scrollFactor?: number;
  scrollFactorRef?: React.MutableRefObject<number>;
}

export const FloatingBeansField: React.FC<BeansFieldProps> = ({
  count = 42,
  spread = 4.2,
  scrollFactor = 0,
  scrollFactorRef,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const beanGeo = useMemo(() => createCoffeeBeanGeometry(), []);

  const seeds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.35;
      const radius = 1.45 + (i % 7) * (spread / 7);
      return {
        angle,
        radius,
        yBase: ((i % 9) - 4) * 0.58,
        speed: 0.25 + (i % 5) * 0.09,
        rotOffset: i * 1.13,
        scale: 0.72 + (i % 4) * 0.16,
      };
    });
  }, [count, spread]);

  useEffect(() => {
    if (!meshRef.current) return;
    const palette = ['#2B1810', '#3D2216', '#4A2B1B', '#21120B'];
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      c.set(palette[i % palette.length]);
      meshRef.current.setColorAt(i, c);
    }
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
    return () => {
      beanGeo.dispose();
    };
  }, [beanGeo, count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    const sf = scrollFactorRef ? scrollFactorRef.current : scrollFactor;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const orbit = s.angle + t * s.speed * 0.42 + sf * Math.PI * 1.65;
      const r = s.radius + Math.sin(t * 0.7 + i) * 0.2;
      const fallOffset = ((t * (0.28 + (i % 4) * 0.07) + i * 0.73 + sf * 3.2) % 6.4) - 3.2;
      const yPos = i % 3 === 0 ? -fallOffset : s.yBase + Math.sin(t * s.speed + i) * 0.36;

      _dummy.position.set(
        Math.cos(orbit) * r,
        yPos,
        Math.sin(orbit) * r * 0.78 - 0.35
      );
      _dummy.rotation.set(
        t * s.speed * 1.15 + s.rotOffset,
        t * s.speed * 0.8 + s.rotOffset,
        s.rotOffset + sf * 2.2
      );
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, _dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[beanGeo, undefined, count]}
      frustumCulled={false}
    >
      <meshStandardMaterial roughness={0.44} metalness={0.08} />
    </instancedMesh>
  );
};

interface SplashProps {
  intensity?: number; // 0..1
  intensityRef?: React.MutableRefObject<number>;
  position?: [number, number, number];
}

export const CoffeeSplashCrown: React.FC<SplashProps> = ({
  intensity = 0,
  intensityRef,
  position = [0, -0.82, 0],
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const crownRef = useRef<THREE.Mesh>(null);
  const dropletsRef = useRef<THREE.InstancedMesh>(null);
  const count = 30;

  const crownGeo = useMemo(() => {
    // Inner radius starts strictly outside glass wall (0.76+) so it never clips through the glass
    const pts = [
      new THREE.Vector2(0.76, 0.0),
      new THREE.Vector2(0.98, 0.12),
      new THREE.Vector2(1.20, 0.34),
      new THREE.Vector2(1.26, 0.50),
      new THREE.Vector2(1.18, 0.52),
      new THREE.Vector2(1.02, 0.30),
      new THREE.Vector2(0.79, 0.06),
    ];
    const g = new THREE.LatheGeometry(pts, 96);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y > 0.18) {
        const ang = Math.atan2(z, x);
        const crest = Math.sin(ang * 6) * 0.12 + Math.cos(ang * 9) * 0.05;
        pos.setY(i, y + crest);
      }
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const dropGeo = useMemo(() => new THREE.SphereGeometry(0.048, 14, 14), []);

  useEffect(() => {
    return () => {
      crownGeo.dispose();
      dropGeo.dispose();
    };
  }, [crownGeo, dropGeo]);

  useFrame(({ clock }) => {
    const val = intensityRef ? intensityRef.current : intensity;
    if (!rootRef.current) return;
    if (val <= 0.015) {
      rootRef.current.visible = false;
      return;
    }
    rootRef.current.visible = true;
    const t = clock.getElapsedTime();
    const ease = THREE.MathUtils.clamp(val, 0, 1.04);

    if (crownRef.current) {
      crownRef.current.scale.set(ease, ease * 0.9, ease);
      crownRef.current.rotation.y = t * 0.35;
    }

    if (dropletsRef.current) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + t * 0.45;
        const dist = 0.88 + (0.35 + (i % 4) * 0.16) * ease;
        const y = 0.18 + Math.sin(ang * 4 + t * 2.2) * 0.28 * ease + (i % 3) * 0.18 * ease;
        _dummy.position.set(Math.cos(ang) * dist, y, Math.sin(ang) * dist);
        _dummy.scale.setScalar((0.5 + (i % 4) * 0.2) * Math.max(0.001, ease));
        _dummy.updateMatrix();
        dropletsRef.current.setMatrixAt(i, _dummy.matrix);
      }
      dropletsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} position={position} visible={false}>
      <mesh ref={crownRef} geometry={crownGeo}>
        <meshPhysicalMaterial
          color="#462210"
          roughness={0.14}
          metalness={0.08}
          clearcoat={0.92}
          clearcoatRoughness={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
      <instancedMesh ref={dropletsRef} args={[dropGeo, undefined, count]} frustumCulled={false}>
        <meshStandardMaterial color="#C68642" roughness={0.18} metalness={0.12} />
      </instancedMesh>
    </group>
  );
};

export const SteamPlumes: React.FC<{ position?: [number, number, number] }> = ({
  position = [0, 1.3, 0],
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const wispGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.08, 0.35, 0.04),
      new THREE.Vector3(-0.07, 0.72, -0.04),
      new THREE.Vector3(0.05, 1.15, 0.02),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.028, 8, false);
  }, []);

  useEffect(() => () => wispGeo.dispose(), [wispGeo]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const cycle = (t * 0.45 + idx * 0.33) % 1;
      child.position.y = cycle * 0.65;
      child.rotation.y = t * 0.6 + idx * 2.1;
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.18;
    });
  });

  return (
    <group ref={groupRef} position={position}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={wispGeo} position={[(i - 1) * 0.14, 0, 0]}>
          <meshBasicMaterial color="#FAF6F0" transparent opacity={0.14} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};
