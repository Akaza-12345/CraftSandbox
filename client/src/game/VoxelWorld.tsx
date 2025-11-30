import { useMemo } from "react";
import { useVoxelGame } from "@/lib/stores/useVoxelGame";
import { Block } from "./Block";

export function VoxelWorld() {
  const { blocks } = useVoxelGame();
  
  const blockElements = useMemo(() => {
    const elements: JSX.Element[] = [];
    
    blocks.forEach((block, key) => {
      elements.push(
        <Block
          key={key}
          position={[block.x, block.y, block.z]}
          type={block.type}
        />
      );
    });
    
    return elements;
  }, [blocks]);
  
  return (
    <group>
      {blockElements}
      <PlotBoundary />
    </group>
  );
}

function PlotBoundary() {
  const plotSize = 32;
  const halfPlot = plotSize / 2;
  const height = 0.1;
  const thickness = 0.2;
  
  return (
    <group position={[0, 0.05, 0]}>
      <mesh position={[-halfPlot - thickness / 2, height / 2, 0]}>
        <boxGeometry args={[thickness, height, plotSize + thickness * 2]} />
        <meshBasicMaterial color="#FFD700" opacity={0.5} transparent />
      </mesh>
      
      <mesh position={[halfPlot + thickness / 2, height / 2, 0]}>
        <boxGeometry args={[thickness, height, plotSize + thickness * 2]} />
        <meshBasicMaterial color="#FFD700" opacity={0.5} transparent />
      </mesh>
      
      <mesh position={[0, height / 2, -halfPlot - thickness / 2]}>
        <boxGeometry args={[plotSize + thickness * 2, height, thickness]} />
        <meshBasicMaterial color="#FFD700" opacity={0.5} transparent />
      </mesh>
      
      <mesh position={[0, height / 2, halfPlot + thickness / 2]}>
        <boxGeometry args={[plotSize + thickness * 2, height, thickness]} />
        <meshBasicMaterial color="#FFD700" opacity={0.5} transparent />
      </mesh>
    </group>
  );
}
