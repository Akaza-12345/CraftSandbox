import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function Sky() {
  const sunRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Group>(null);
  
  const cloudPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = 0; i < 20; i++) {
      positions.push([
        (Math.random() - 0.5) * 100,
        30 + Math.random() * 20,
        (Math.random() - 0.5) * 100,
      ]);
    }
    return positions;
  }, []);
  
  useFrame(({ clock }) => {
    if (sunRef.current) {
      const time = clock.getElapsedTime() * 0.02;
      sunRef.current.position.x = Math.cos(time) * 80;
      sunRef.current.position.y = Math.sin(time) * 60 + 60;
    }
    
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = clock.getElapsedTime() * 0.005;
    }
  });
  
  return (
    <>
      <color attach="background" args={["#7EC8E3"]} />
      
      <fog attach="fog" args={["#7EC8E3", 60, 120]} />
      
      <mesh ref={sunRef} position={[80, 80, -50]}>
        <sphereGeometry args={[10, 32, 32]} />
        <meshBasicMaterial color="#FFE066" />
      </mesh>
      
      <mesh position={[80, 80, -50]}>
        <sphereGeometry args={[15, 32, 32]} />
        <meshBasicMaterial color="#FFE066" transparent opacity={0.3} />
      </mesh>
      
      <group ref={cloudsRef}>
        {cloudPositions.map((pos, i) => (
          <Cloud key={i} position={pos} scale={1 + Math.random() * 0.5} />
        ))}
      </group>
      
      <ambientLight intensity={0.7} color="#FFF5E6" />
      <directionalLight
        position={[50, 100, 50]}
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        color="#FFFAF0"
      />
      <hemisphereLight args={["#87CEEB", "#7CBA5F", 0.4]} />
    </>
  );
}

function Cloud({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[3, 8, 8]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.9} />
      </mesh>
      <mesh position={[2.5, 0.5, 0]}>
        <sphereGeometry args={[2.5, 8, 8]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.9} />
      </mesh>
      <mesh position={[-2, 0.3, 0.5]}>
        <sphereGeometry args={[2.2, 8, 8]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.9} />
      </mesh>
      <mesh position={[1, 1.5, 0]}>
        <sphereGeometry args={[2, 8, 8]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
