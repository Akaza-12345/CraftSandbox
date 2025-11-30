import { useEffect } from "react";
import { BLOCK_TYPES, useVoxelGame } from "@/lib/stores/useVoxelGame";

export function Hotbar() {
  const { hotbar, hotbarIndex, setHotbarIndex, isInventoryOpen, isMenuOpen } = useVoxelGame();
  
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
      <div className="flex gap-1 bg-black/60 p-2 rounded-lg">
        {hotbar.map((blockType, index) => {
          const block = BLOCK_TYPES[blockType];
          const isSelected = index === hotbarIndex;
          
          return (
            <div
              key={index}
              className={`w-12 h-12 rounded border-2 flex items-center justify-center cursor-pointer transition-all ${
                isSelected 
                  ? "border-white scale-110" 
                  : "border-gray-600 hover:border-gray-400"
              }`}
              style={{ backgroundColor: block.color }}
              onClick={() => setHotbarIndex(index)}
              title={`${block.name} (${index + 1})`}
            >
              <span className="text-white text-xs font-bold drop-shadow-lg">
                {index + 1}
              </span>
            </div>
          );
        })}
      </div>
      <div className="text-center text-white text-sm mt-2 drop-shadow-lg">
        {BLOCK_TYPES[hotbar[hotbarIndex]].name}
      </div>
    </div>
  );
}
