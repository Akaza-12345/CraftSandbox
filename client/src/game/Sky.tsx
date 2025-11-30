import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function Sky() {
  const sunRef = useRef<THREE.Mesh>(null);
  
  useFrame(({ clock }) => {
    if (sunRef.current) {
      const time = clock.getElapsedTime() * 0.05;
      sunRef.current.position.x = Math.cos(time) * 100;
      sunRef.current.position.y = Math.sin(time) * 80 + 50;
    }
  });
  
  return (
    <>
      <color attach="background" args={["#87CEEB"]} />
      
      <fog attach="fog" args={["#87CEEB", 50, 150]} />
      
      <mesh ref={sunRef} position={[80, 80, -50]}>
        <sphereGeometry args={[8, 32, 32]} />
        <meshBasicMaterial color="#FDB813" />
      </mesh>
      
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[50, 100, 50]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      <hemisphereLight args={["#87CEEB", "#8B4513", 0.3]} />
    </>
  );
}
