import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import { Suspense } from "react";
import { VoxelWorld } from "./VoxelWorld";
import { PlayerController } from "./PlayerController";
import { Sky } from "./Sky";
import { Crosshair } from "./Crosshair";
import { Hotbar } from "./Hotbar";
import { InventoryUI } from "./InventoryUI";
import { MenuUI } from "./MenuUI";
import { HelpUI } from "./HelpUI";

enum Controls {
  forward = "forward",
  backward = "backward",
  left = "left",
  right = "right",
  jump = "jump",
}

const keyMap = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.backward, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.left, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.right, keys: ["KeyD", "ArrowRight"] },
  { name: Controls.jump, keys: ["Space"] },
];

export function Game() {
  return (
    <KeyboardControls map={keyMap}>
      <div className="w-full h-full relative">
        <Canvas
          shadows
          camera={{
            fov: 75,
            near: 0.1,
            far: 1000,
            position: [0, 5, 10],
          }}
          gl={{
            antialias: true,
            powerPreference: "default",
          }}
          onContextMenu={(e) => e.preventDefault()}
        >
          <Suspense fallback={null}>
            <Sky />
            <VoxelWorld />
            <PlayerController />
          </Suspense>
        </Canvas>
        
        <Crosshair />
        <Hotbar />
        <HelpUI />
        <InventoryUI />
        <MenuUI />
      </div>
    </KeyboardControls>
  );
}
