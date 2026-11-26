import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import {
  FloatingBeansField,
  PouringGlassGroup,
  TakeawayCupGroup,
} from './CoffeeModels';
import { StudioLighting } from './StudioLighting';
import { detectSoftwareWebGL, isWebGLAvailable } from './threeUtils';
import { Showcase3DType } from '../../types/cafe';
import { RotateCw, Layers } from 'lucide-react';

interface ShowcaseSceneProps {
  type: Showcase3DType;
  exploded: boolean;
  isSoftwareGl: boolean;
  autoRotate: boolean;
}

const ShowcaseSubject: React.FC<ShowcaseSceneProps> = ({
  type,
  exploded,
  isSoftwareGl,
  autoRotate,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetOpenRef = useRef(0);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    targetOpenRef.current = THREE.MathUtils.damp(
      targetOpenRef.current,
      exploded ? 1 : 0,
      6,
      dt
    );
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += dt * 0.35;
    }
  });

  return (
    <>
      <StudioLighting isSoftwareGl={isSoftwareGl} fogColor="#120C09" />
      <FloatingBeansField count={16} spread={2.4} scrollFactor={0.2} />
      <group ref={groupRef} position={[0, -0.1, 0]}>
        {type === 'hot-cup' || type === 'dessert-cup' ? (
          <TakeawayCupGroup
            lidOpen={exploded ? 1 : 0}
            showSteam={true}
            scale={0.95}
          />
        ) : (
          <PouringGlassGroup
            fillProgress={0.82}
            milkMix={type === 'cloud-glass' ? 0.72 : type === 'matcha-glass' ? 0.4 : 0.45}
            pourStreamActive={exploded ? 0.85 : 0}
            mode={type === 'matcha-glass' ? 'matcha' : 'espresso'}
            isSoftwareGl={isSoftwareGl}
            scale={0.95}
          />
        )}
      </group>
      {!isSoftwareGl && (
        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.45}
          scale={5}
          blur={2.2}
          far={3}
          frames={1}
          resolution={256}
        />
      )}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.08}
        minPolarAngle={Math.PI * 0.28}
        maxPolarAngle={Math.PI * 0.62}
      />
    </>
  );
};

interface ProductShowcase3DProps {
  type: Showcase3DType;
  title: string;
  fallbackImage: string;
  className?: string;
}

export const ProductShowcase3D: React.FC<ProductShowcase3DProps> = ({
  type,
  title,
  fallbackImage,
  className = 'h-[420px]',
}) => {
  const [exploded, setExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const webglReady = useMemo(() => isWebGLAvailable(), []);
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);

  if (!webglReady || contextLost) {
    return (
      <div className={`relative rounded-xl overflow-hidden bg-[#1A120E] ${className}`}>
        <img
          src={fallbackImage}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-xl overflow-hidden bg-gradient-to-b from-[#1A120E] to-[#0D0907] border border-[#3D261C]/60 ${className}`}
    >
      <Canvas
        shadows={!isSoftwareGl}
        dpr={isSoftwareGl ? 1 : [1, 1.8]}
        camera={{ position: [0, 0.5, 4.3], fov: 38 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
      >
        <ShowcaseSubject
          type={type}
          exploded={exploded}
          isSoftwareGl={isSoftwareGl}
          autoRotate={autoRotate}
        />
      </Canvas>

      {/* Bottom Interactive Dock (zero viewport center occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#0D0907]/90 border border-[#C68642]/30 rounded-lg px-3 py-1.5 z-10">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          className="flex items-center gap-1.5 text-xs font-medium text-[#FAF6F0] hover:text-[#E5B869] transition-colors whitespace-nowrap shrink-0 px-2 py-1"
          aria-pressed={autoRotate}
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>{autoRotate ? 'Pause Spin' : 'Auto Spin'}</span>
        </button>
        <span className="h-3.5 w-px bg-[#3D261C]" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setExploded((v) => !v)}
          className="flex items-center gap-1.5 text-xs font-medium text-[#E5B869] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0 px-2 py-1"
          aria-pressed={exploded}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{exploded ? 'Reset View' : 'Inspect Layers'}</span>
        </button>
      </div>
    </div>
  );
};
