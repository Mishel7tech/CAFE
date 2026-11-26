import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { FloatingBeansField, TakeawayCupGroup } from './CoffeeModels';
import { StudioLighting } from './StudioLighting';
import { detectSoftwareWebGL, isWebGLAvailable } from './threeUtils';
import { prefersReducedMotion } from '../../lib/utils';

interface AmbientSceneProps {
  isSoftwareGl: boolean;
  showCup: boolean;
  scrollFactorRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const AmbientBeansScene: React.FC<AmbientSceneProps> = ({
  isSoftwareGl,
  showCup,
  scrollFactorRef,
  pointerRef,
}) => {
  const { size } = useThree();
  const rigRef = useRef<THREE.Group>(null);
  const cupRef = useRef<THREE.Group>(null);
  const isMobile = size.width < 640;

  useFrame(({ clock }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    const sf = scrollFactorRef.current;

    if (rigRef.current) {
      const targetRotY = pointerRef.current.x * 0.16;
      const targetRotX = -pointerRef.current.y * 0.1;
      rigRef.current.rotation.y = THREE.MathUtils.damp(rigRef.current.rotation.y, targetRotY, 4, dt);
      rigRef.current.rotation.x = THREE.MathUtils.damp(rigRef.current.rotation.x, targetRotX, 4, dt);
    }

    if (cupRef.current) {
      cupRef.current.rotation.y = t * 0.42 + sf * Math.PI * 2.5;
      cupRef.current.rotation.z = Math.sin(t * 0.7) * 0.08 + 0.08;
      const baseY = isMobile ? -1.15 : 0.72;
      cupRef.current.position.y = baseY + Math.sin(t * 1.1) * 0.08 - Math.min(sf * 0.45, 0.45);
    }
  });

  return (
    <>
      <StudioLighting isSoftwareGl={isSoftwareGl} fogColor="#0D0907" />
      <group ref={rigRef}>
        <FloatingBeansField
          count={isSoftwareGl ? 18 : isMobile ? 22 : 36}
          spread={isMobile ? 2.7 : 4.4}
          scrollFactorRef={scrollFactorRef}
        />
        {showCup && (
          <group
            ref={cupRef}
            position={isMobile ? [1.05, -1.15, -1.8] : [2.65, 0.72, -1.35]}
            scale={isMobile ? 0.36 : 0.56}
          >
            <TakeawayCupGroup showSteam={true} />
          </group>
        )}
      </group>
    </>
  );
};

interface Ambient3DBeansLayerProps {
  showCup?: boolean;
}

export const Ambient3DBeansLayer: React.FC<Ambient3DBeansLayerProps> = ({
  showCup = true,
}) => {
  const [contextLost, setContextLost] = useState(false);
  const webglReady = useMemo(() => isWebGLAvailable(), []);
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const isMobileViewport = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
    []
  );
  const scrollFactorRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollFactorRef.current = window.scrollY / maxScroll;
    };
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerRef.current.y = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  if (!webglReady || contextLost || reducedMotion) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
      aria-hidden="true"
    >
      <Canvas
        dpr={isSoftwareGl ? 1 : isMobileViewport ? [1, 1.35] : [1, 1.5]}
        camera={{ position: [0, 0.1, 5.6], fov: 42, near: 0.1, far: 45 }}
        gl={{
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          gl.domElement.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <AmbientBeansScene
          isSoftwareGl={isSoftwareGl}
          showCup={showCup}
          scrollFactorRef={scrollFactorRef}
          pointerRef={pointerRef}
        />
      </Canvas>
    </div>
  );
};
