import React, { useEffect } from 'react';
import * as THREE from 'three';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface StudioLightingProps {
  isSoftwareGl?: boolean;
  fogColor?: string;
}

export const StudioLighting: React.FC<StudioLightingProps> = ({
  isSoftwareGl = false,
  fogColor = '#0D0907',
}) => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envMap = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envMap;

    return () => {
      scene.environment = null;
      envMap.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return (
    <>
      <fogExp2 attach="fog" args={[fogColor, 0.055]} />
      <hemisphereLight args={['#EFE6DA', '#1A120E', 0.55]} />
      <directionalLight
        position={[4.5, 6.5, 5.5]}
        intensity={2.1}
        color="#FFEAD0"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      {/* Warm golden rim backlight */}
      <directionalLight position={[-4, 3.5, -4.5]} intensity={1.35} color="#E5B869" />
      {/* Cool espresso fill */}
      <pointLight position={[-3.5, -1, 3.5]} intensity={0.9} color="#D8C3B0" />
    </>
  );
};
