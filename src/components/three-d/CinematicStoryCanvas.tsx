import React, { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  CoffeeSplashCrown,
  FloatingBeansField,
  GlassAnimationState,
  PouringGlassGroup,
  TakeawayCupGroup,
} from './CoffeeModels';
import { StudioLighting } from './StudioLighting';
import { detectSoftwareWebGL, isWebGLAvailable } from './threeUtils';
import { prefersReducedMotion } from '../../lib/utils';

interface StorySceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isSoftwareGl: boolean;
}

const StoryChoreography: React.FC<StorySceneProps> = ({
  scrollProgressRef,
  isSoftwareGl,
}) => {
  const { size } = useThree();
  const cupGroupRef = useRef<THREE.Group>(null);
  const glassGroupRef = useRef<THREE.Group>(null);
  const splashGroupRef = useRef<THREE.Group>(null);
  const heroElapsedRef = useRef(0);

  // Zero-allocation mutable animation refs read directly inside child useFrame loops
  const glassStateRef = useRef<GlassAnimationState>({
    fill: 0.12,
    milk: 0.0,
    pour: 0.0,
  });
  const splashIntensityRef = useRef(0);
  const beansScrollRef = useRef(0);

  useFrame(({ camera, clock }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Continue gentle bean scroll drift even after scrolling below the 7 story chapters
    const maxDocScroll =
      typeof document !== 'undefined'
        ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        : 1;
    const docProgress = typeof window !== 'undefined' ? window.scrollY / maxDocScroll : p;
    beansScrollRef.current = Math.max(p, docProgress * 1.35);

    heroElapsedRef.current += dt;
    const introT = Math.min(1, heroElapsedRef.current / 1.75);
    const introEase = 1 - Math.pow(1 - introT, 3);

    const time = clock.getElapsedTime();
    const aspect = size.width / Math.max(1, size.height);
    const isMobilePortrait = aspect < 0.85;
    const isTablet = aspect >= 0.85 && aspect < 1.25;

    // Position cup comfortably below the top navbar & to the right of hero copy
    const rightSideX = isMobilePortrait ? 0.32 : isTablet ? 1.05 : 1.48;
    const heroBaseY = isMobilePortrait ? -0.82 : isTablet ? -0.34 : -0.26;
    const heroBaseScale = isMobilePortrait ? 0.65 : isTablet ? 0.78 : 0.86;
    const heroRightWeight = 1 - THREE.MathUtils.smoothstep(p, 0.06, 0.22);

    // Subtle counter-offset on desktop so 3D glass & splash sit cleanly beside alternating story cards
    const ch3LeftOffset =
      THREE.MathUtils.smoothstep(p, 0.28, 0.36) * (1 - THREE.MathUtils.smoothstep(p, 0.44, 0.52));
    const ch4RightOffset =
      THREE.MathUtils.smoothstep(p, 0.46, 0.54) * (1 - THREE.MathUtils.smoothstep(p, 0.60, 0.66));
    const ch5LeftOffset =
      THREE.MathUtils.smoothstep(p, 0.62, 0.70) * (1 - THREE.MathUtils.smoothstep(p, 0.80, 0.90));
    const stageShiftX = isMobilePortrait
      ? 0
      : (-0.52 * ch3LeftOffset + 0.52 * ch4RightOffset - 0.58 * ch5LeftOffset) *
        (isTablet ? 0.65 : 1);

    // 1. Hero Entrance & Takeaway Cup Choreography (Sections 1 & 2)
    const cupVisibility = 1 - THREE.MathUtils.smoothstep(p, 0.24, 0.38);
    if (cupGroupRef.current) {
      cupGroupRef.current.visible = cupVisibility > 0.02;
      const dropY = THREE.MathUtils.lerp(4.8, heroBaseY, introEase);
      const scrollY = -THREE.MathUtils.smoothstep(p, 0.2, 0.4) * 3.0;
      const floatY = Math.sin(time * 1.3) * (isMobilePortrait ? 0.04 : 0.065) * introEase;
      cupGroupRef.current.position.x = THREE.MathUtils.damp(
        cupGroupRef.current.position.x,
        rightSideX * heroRightWeight + 0.35 * (1 - heroRightWeight),
        8,
        dt
      );
      cupGroupRef.current.position.y = THREE.MathUtils.damp(
        cupGroupRef.current.position.y,
        dropY + scrollY + floatY,
        8,
        dt
      );
      const fallTilt = (1 - introEase) * 0.38;
      const targetRotY =
        -0.18 * heroRightWeight +
        (1 - introEase) * -1.35 +
        p * Math.PI * 2.1 +
        Math.sin(time * 0.5) * 0.14;
      cupGroupRef.current.rotation.z = THREE.MathUtils.damp(
        cupGroupRef.current.rotation.z,
        fallTilt + Math.sin(time * 0.6) * 0.045,
        7,
        dt
      );
      cupGroupRef.current.rotation.y = THREE.MathUtils.damp(
        cupGroupRef.current.rotation.y,
        targetRotY,
        7,
        dt
      );
      const s = Math.max(
        0.01,
        cupVisibility * (heroBaseScale + THREE.MathUtils.smoothstep(p, 0.05, 0.22) * 0.06)
      );
      cupGroupRef.current.scale.setScalar(s);
    }

    // 2. Transparent Glass & Pouring Choreography (Sections 3-7)
    const glassEnter = THREE.MathUtils.smoothstep(p, 0.26, 0.39);
    const glassExit = 1 - THREE.MathUtils.smoothstep(p, 0.84, 0.96);
    const glassActive = glassEnter * glassExit;
    const glassBaseY = isMobilePortrait ? 0.28 : -0.05;

    if (glassGroupRef.current) {
      glassGroupRef.current.visible = glassActive > 0.02;
      const targetY =
        THREE.MathUtils.lerp(-2.4, glassBaseY, glassEnter) + Math.sin(time * 1.1) * 0.04;
      glassGroupRef.current.position.x = THREE.MathUtils.damp(
        glassGroupRef.current.position.x,
        stageShiftX,
        7,
        dt
      );
      glassGroupRef.current.position.y = THREE.MathUtils.damp(
        glassGroupRef.current.position.y,
        targetY,
        7,
        dt
      );
      glassGroupRef.current.rotation.y = THREE.MathUtils.damp(
        glassGroupRef.current.rotation.y,
        (p - 0.3) * Math.PI * 1.6,
        6,
        dt
      );
      const glassScale = isMobilePortrait ? 0.74 : isTablet ? 0.88 : 0.98;
      glassGroupRef.current.scale.setScalar(Math.max(0.01, glassActive * glassScale));
    }

    // 3. Coffee Splash Crown anchored cleanly around glass base (Sections 5 only)
    if (splashGroupRef.current) {
      splashGroupRef.current.position.x = THREE.MathUtils.damp(
        splashGroupRef.current.position.x,
        stageShiftX,
        8,
        dt
      );
      splashGroupRef.current.position.y = THREE.MathUtils.damp(
        splashGroupRef.current.position.y,
        glassBaseY - (isMobilePortrait ? 0.68 : 0.88),
        8,
        dt
      );
      splashGroupRef.current.scale.setScalar(isMobilePortrait ? 0.68 : isTablet ? 0.84 : 0.94);
    }

    // 4. Camera Zoom Choreography (pulls back gracefully on narrow mobile portrait)
    const mobileZPad = isMobilePortrait ? 1.25 : isTablet ? 0.45 : 0;
    const targetCamZ =
      5.65 +
      mobileZPad -
      introEase * 0.45 -
      THREE.MathUtils.smoothstep(p, 0.02, 0.25) * 0.55 +
      THREE.MathUtils.smoothstep(p, 0.58, 0.76) * 0.5;
    const targetCamX = Math.sin(p * Math.PI * 2) * (isMobilePortrait ? 0.14 : 0.32) * (1 - heroRightWeight);
    const targetCamY = 0.25 + THREE.MathUtils.smoothstep(p, 0.28, 0.45) * 0.18;

    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 6, dt);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 6, dt);
    camera.lookAt(0, -0.05, 0);

    // 5. Update liquid pour, milk mix, and splash intensities purely in refs
    glassStateRef.current.fill = THREE.MathUtils.smoothstep(p, 0.32, 0.54) * 0.84;
    glassStateRef.current.pour =
      THREE.MathUtils.smoothstep(p, 0.30, 0.37) *
      (1 - THREE.MathUtils.smoothstep(p, 0.48, 0.55));
    glassStateRef.current.milk = THREE.MathUtils.smoothstep(p, 0.47, 0.63);

    const section5Splash =
      THREE.MathUtils.smoothstep(p, 0.61, 0.69) *
      (1 - THREE.MathUtils.smoothstep(p, 0.75, 0.85));
    splashIntensityRef.current = section5Splash * 0.92;
  });

  const isSmallScreen = size.width < 640;

  return (
    <>
      <StudioLighting isSoftwareGl={isSoftwareGl} fogColor="#0D0907" />

      {/* Ambient Floating Coffee Beans Field */}
      <FloatingBeansField
        count={isSoftwareGl ? 22 : isSmallScreen ? 26 : 40}
        spread={isSmallScreen ? 2.6 : 3.8}
        scrollFactorRef={beansScrollRef}
      />

      {/* Takeaway Coffee Cup (Sections 1 & 2, cleanly below top nav on right) */}
      <group ref={cupGroupRef} position={[isSmallScreen ? 0.32 : 1.48, 4.8, 0]}>
        <TakeawayCupGroup showSteam={true} />
      </group>

      {/* Transparent Fluted Pouring Glass (Sections 3 - 7) */}
      <group ref={glassGroupRef} position={[0, -2.4, 0]} visible={false}>
        <PouringGlassGroup
          stateRef={glassStateRef}
          mode="espresso"
          isSoftwareGl={isSoftwareGl}
        />
      </group>

      {/* Smooth High-Resolution Coffee Splash Crown */}
      <group ref={splashGroupRef} position={[isSmallScreen ? 0.32 : 1.48, -1.0, 0]}>
        <CoffeeSplashCrown intensityRef={splashIntensityRef} position={[0, 0, 0]} />
      </group>
    </>
  );
};

interface CinematicStoryCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export const CinematicStoryCanvas: React.FC<CinematicStoryCanvasProps> = ({
  scrollProgressRef,
}) => {
  const [contextLost, setContextLost] = useState(false);
  const webglReady = useMemo(() => isWebGLAvailable(), []);
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const reducedMotion = useMemo(() => prefersReducedMotion(), []);
  const isMobileViewport = useMemo(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
    []
  );

  if (!webglReady || contextLost || reducedMotion) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#0D0907] via-[#1A120E] to-[#0D0907]">
        <img
          src="/src/assets/images/product_hot_espresso_cappuccino_1795718238612.jpg"
          alt="Artisanal espresso cappuccino"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0907] via-[#0D0907]/50 to-[#0D0907]/80" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas
        dpr={isSoftwareGl ? 1 : isMobileViewport ? [1, 1.35] : [1, 1.65]}
        camera={{ position: [0, 0.25, 5.4], fov: 40, near: 0.1, far: 50 }}
        gl={{
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          dom.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
      >
        <StoryChoreography
          scrollProgressRef={scrollProgressRef}
          isSoftwareGl={isSoftwareGl}
        />
      </Canvas>
    </div>
  );
};
