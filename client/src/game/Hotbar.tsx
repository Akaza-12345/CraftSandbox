import { useEffect } from "react";
import { BLOCK_TYPES, useVoxelGame } from "@/lib/stores/useVoxelGame";

export function Hotbar() {
  const { hotbar, hotbarIndex, setHotbarIndex, isInventoryOpen, isMenuOpen, isSprinting, cameraMode } = useVoxelGame();
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isInventoryOpen || isMenuOpen) return;
      
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        setHotbarIndex(num - 1);
      }
    };
    
    const handleWheel = (e: WheelEvent) => {
      if (isInventoryOpen || isMenuOpen) return;
      
      const direction = e.deltaY > 0 ? 1 : -1;
      const newIndex = (hotbarIndex + direction + hotbar.length) % hotbar.length;
      setHotbarIndex(newIndex);
    };
    
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleWheel);
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [hotbar.length, hotbarIndex, setHotbarIndex, isInventoryOpen, isMenuOpen]);
  
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
      <div className="flex gap-1 bg-gradient-to-b from-gray-800/90 to-gray-900/90 p-2 rounded-xl border border-gray-600/50 shadow-2xl">
        {hotbar.map((blockType, index) => {
          const block = BLOCK_TYPES[blockType];
          const isSelected = index === hotbarIndex;
          
          return (
            <div
              key={index}
              className={`relative w-14 h-14 rounded-lg flex items-center justify-center cursor-pointer transition-all duration-150 ${
                isSelected 
                  ? "ring-2 ring-yellow-400 scale-110 bg-gray-700/50" 
                  : "hover:bg-gray-700/30"
              }`}
              onClick={() => setHotbarIndex(index)}
              title={`${block.name} (${index + 1})`}
            >
              <div 
                className="w-10 h-10 rounded shadow-inner"
                style={{ 
                  backgroundColor: block.color,
                  boxShadow: `inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.3)`
                }}
              />
              <span className="absolute bottom-0.5 right-1 text-white text-xs font-bold drop-shadow-lg">
                {index + 1}
              </span>
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full" />
              )}
            </div>
          );
        })}
      </div>
      
      <div className="flex justify-center gap-4 mt-2">
        <div className="text-center text-white text-sm drop-shadow-lg bg-black/40 px-3 py-1 rounded-full">
          {BLOCK_TYPES[hotbar[hotbarIndex]].name}
        </div>
        
        {isSprinting && (
          <div className="text-yellow-400 text-sm font-bold drop-shadow-lg bg-black/40 px-3 py-1 rounded-full animate-pulse">
            SPRINTING
          </div>
        )}
        
        {cameraMode === "third-person" && (
          <div className="text-blue-400 text-sm font-bold drop-shadow-lg bg-black/40 px-3 py-1 rounded-full">
            3RD PERSON
          </div>
        )}
      </div>
    </div>
  );
}
