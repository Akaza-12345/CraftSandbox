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
  
  const material = useMemo(() => {
    return new THREE.MeshLambertMaterial({
      color: blockData.color,
      transparent: blockData.transparent || false,
      opacity: blockData.transparent ? 0.7 : 1,
    });
  }, [blockData.color, blockData.transparent]);
  
  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    
    if (isInventoryOpen || isMenuOpen || !isPointerLocked) return;
    
    if (e.button === 0) {
      if (position[1] > 0) {
        removeBlock(position[0], position[1], position[2]);
        console.log("Block removed at", position);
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
          console.log("Block placed at", newPos, "type:", selectedBlock);
        }
      }
    }
  };
  
  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerDown={handlePointerDown}
      material={material}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
    </mesh>
  );
}
