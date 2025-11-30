import { useState } from "react";
import { useVoxelGame } from "@/lib/stores/useVoxelGame";

export function HelpUI() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { isPointerLocked, isInventoryOpen, isMenuOpen } = useVoxelGame();
  
  if (isInventoryOpen || isMenuOpen) return null;
  
  return (
    <div className="fixed top-4 left-4 z-40">
      <div className="bg-black/60 rounded-lg p-3 text-white text-sm">
        <div 
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="font-bold">Controls</span>
          <span className="ml-2">{isExpanded ? "▼" : "▶"}</span>
        </div>
        
        {isExpanded && (
          <div className="mt-2 space-y-1">
            <div><span className="text-gray-400">WASD</span> - Move</div>
            <div><span className="text-gray-400">Mouse</span> - Look around</div>
            <div><span className="text-gray-400">Space</span> - Jump</div>
            <div><span className="text-gray-400">Left Click</span> - Break block</div>
            <div><span className="text-gray-400">Right Click</span> - Place block</div>
            <div><span className="text-gray-400">1-9</span> - Select hotbar slot</div>
            <div><span className="text-gray-400">Scroll</span> - Change block</div>
            <div><span className="text-gray-400">Tab</span> - Open inventory</div>
            <div><span className="text-gray-400">B</span> - Open build menu</div>
          </div>
        )}
      </div>
      
      {!isPointerLocked && (
        <div className="mt-2 bg-blue-600/80 rounded-lg p-3 text-white text-center">
          Click to start playing
        </div>
      )}
    </div>
  );
}
