import { useState } from "react";
import { useVoxelGame } from "@/lib/stores/useVoxelGame";

export function HelpUI() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { isPointerLocked, isInventoryOpen, isMenuOpen, cameraMode } = useVoxelGame();
  
  if (isInventoryOpen || isMenuOpen) return null;
  
  return (
    <div className="fixed top-4 left-4 z-40">
      <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 rounded-xl p-4 text-white text-sm border border-gray-600/50 shadow-xl backdrop-blur-sm">
        <div 
          className="flex items-center justify-between cursor-pointer gap-4"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="font-bold text-lg flex items-center gap-2">
            <span>🎮</span> Controls
          </span>
          <span className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}>▼</span>
        </div>
        
        {isExpanded && (
          <div className="mt-3 space-y-1.5 border-t border-gray-600/50 pt-3">
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">WASD</span>
              <span className="text-gray-300">Move</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">Mouse</span>
              <span className="text-gray-300">Look around</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">Space</span>
              <span className="text-gray-300">Jump</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">Shift</span>
              <span className="text-gray-300">Sprint</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">LMB</span>
              <span className="text-gray-300">Break block</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">RMB</span>
              <span className="text-gray-300">Place block</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">1-9</span>
              <span className="text-gray-300">Select slot</span>
            </div>
            <div className="flex justify-between">
              <span className="text-yellow-400 font-mono">Scroll</span>
              <span className="text-gray-300">Change block</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-400 font-mono">P</span>
              <span className="text-gray-300">Toggle camera</span>
            </div>
            <div className="flex justify-between">
              <span className="text-cyan-400 font-mono">V</span>
              <span className="text-gray-300">Zoom</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400 font-mono">Tab</span>
              <span className="text-gray-300">Inventory</span>
            </div>
            <div className="flex justify-between">
              <span className="text-purple-400 font-mono">B</span>
              <span className="text-gray-300">Build menu</span>
            </div>
          </div>
        )}
      </div>
      
      {!isPointerLocked && (
        <div className="mt-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-4 text-white text-center shadow-xl animate-pulse">
          <div className="text-lg font-bold">Click to Play!</div>
          <div className="text-sm opacity-80">Click anywhere to start</div>
        </div>
      )}
      
      {isPointerLocked && (
        <div className="mt-3 bg-gray-800/80 rounded-lg px-3 py-2 text-gray-300 text-xs">
          Camera: <span className="text-cyan-400 font-bold">{cameraMode === "first-person" ? "1st Person" : "3rd Person"}</span>
        </div>
      )}
    </div>
  );
}
