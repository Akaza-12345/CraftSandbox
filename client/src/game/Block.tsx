import { useRef, useMemo } from "react";
import * as THREE from "three";
import { ThreeEvent } from "@react-three/fiber";
import { BLOCK_TYPES, BlockType, useVoxelGame } from "@/lib/stores/useVoxelGame";

interface BlockProps {
  position: [number, number, number];
  type: BlockType;
}

export function Block({ position, type }: BlockProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { addBlock, removeBlock, selectedBlock, isInventoryOpen, isMenuOpen, isPointerLocked } = useVoxelGame();
  
  const blockData = BLOCK_TYPES[type];
  
  const materials = useMemo(() => {
    const baseColor = new THREE.Color(blockData.color);
    const darkerColor = baseColor.clone().multiplyScalar(0.7);
    const lighterColor = baseColor.clone().multiplyScalar(1.1);
    
    const createMaterial = (color: THREE.Color) => new THREE.MeshLambertMaterial({
      color: color,
      transparent: blockData.transparent || false,
      opacity: blockData.transparent ? 0.6 : 1,
    });
    
    return [
      createMaterial(baseColor),
      createMaterial(baseColor),
      createMaterial(lighterColor),
      createMaterial(darkerColor),
      createMaterial(baseColor),
      createMaterial(baseColor),
    ];
  }, [blockData.color, blockData.transparent]);
  
  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    
    if (isInventoryOpen || isMenuOpen || !isPointerLocked) return;
    
    if (e.button === 0) {
      if (position[1] > 0) {
        removeBlock(position[0], position[1], position[2]);
      }
    } else if (e.button === 2) {
      if (e.face) {
        const normal = e.face.normal;
        const newPos: [number, number, number] = [
          position[0] + Math.round(normal.x),
          position[1] + Math.round(normal.y),
          position[2] + Math.round(normal.z),
        ];
        
        if (newPos[1] > 0) {
          addBlock(newPos[0], newPos[1], newPos[2], selectedBlock);
        }
      }
    }
  };
  
  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerDown={handlePointerDown}
      material={materials}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  );
}
