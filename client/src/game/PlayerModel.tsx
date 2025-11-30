import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useVoxelGame } from "@/lib/stores/useVoxelGame";

export function PlayerModel() {
  const groupRef = useRef<THREE.Group>(null);
  const { playerPosition, playerRotation, cameraMode, isSprinting } = useVoxelGame();
  
  const bobOffset = useRef(0);
  
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    
    groupRef.current.position.set(
      playerPosition[0],
      playerPosition[1] + 0.9,
      playerPosition[2]
    );
    
    groupRef.current.rotation.y = playerRotation;
    
    if (isSprinting) {
      bobOffset.current += delta * 12;
    } else {
      bobOffset.current += delta * 6;
    }
  });
  
  if (cameraMode === "first-person") return null;
  
  return (
    <group ref={groupRef}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.6, 0.3, 0.6]} />
        <meshLambertMaterial color="#4169E1" />
      </mesh>
      
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshLambertMaterial color="#FFDAB9" />
      </mesh>
      
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.5, 0.7, 0.4]} />
        <meshLambertMaterial color="#4169E1" />
      </mesh>
      
      <mesh position={[-0.35, 0.15, 0]}>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshLambertMaterial color="#4169E1" />
      </mesh>
      <mesh position={[0.35, 0.15, 0]}>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshLambertMaterial color="#4169E1" />
      </mesh>
      
      <mesh position={[-0.15, -0.55, 0]}>
        <boxGeometry args={[0.2, 0.5, 0.2]} />
        <meshLambertMaterial color="#2F4F4F" />
      </mesh>
      <mesh position={[0.15, -0.55, 0]}>
        <boxGeometry args={[0.2, 0.5, 0.2]} />
        <meshLambertMaterial color="#2F4F4F" />
      </mesh>
    </group>
  );
}
