import { useEffect } from "react";
import { BLOCK_TYPES, BlockType, useVoxelGame } from "@/lib/stores/useVoxelGame";

export function InventoryUI() {
  const { isInventoryOpen, toggleInventory, setSelectedBlock, hotbar, setHotbarIndex } = useVoxelGame();
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        e.preventDefault();
        toggleInventory();
      }
      if (e.key === "Escape" && isInventoryOpen) {
        toggleInventory();
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleInventory, isInventoryOpen]);
  
  if (!isInventoryOpen) return null;
  
  const allBlocks = Object.values(BLOCK_TYPES);
  
  const handleBlockSelect = (blockType: BlockType) => {
    setSelectedBlock(blockType);
    const hotbarIdx = hotbar.indexOf(blockType);
    if (hotbarIdx !== -1) {
      setHotbarIndex(hotbarIdx);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-xl p-6 max-w-2xl w-full mx-4 border border-gray-600">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Inventory</h2>
          <button
            onClick={toggleInventory}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="mb-4">
          <h3 className="text-lg text-gray-300 mb-3">All Blocks</h3>
          <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2">
            {allBlocks.map((block) => (
              <div
                key={block.id}
                className="w-12 h-12 rounded border-2 border-gray-600 hover:border-white cursor-pointer transition-all flex items-center justify-center group relative"
                style={{ backgroundColor: block.color }}
                onClick={() => handleBlockSelect(block.id)}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {block.name}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t border-gray-600 pt-4">
          <h3 className="text-lg text-gray-300 mb-3">Hotbar</h3>
          <div className="flex gap-2 justify-center">
            {hotbar.map((blockType, index) => {
              const block = BLOCK_TYPES[blockType];
              return (
                <div
                  key={index}
                  className="w-12 h-12 rounded border-2 border-gray-500 flex items-center justify-center"
                  style={{ backgroundColor: block.color }}
                >
                  <span className="text-white text-xs font-bold drop-shadow-lg">
                    {index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="text-center text-gray-400 text-sm mt-4">
          Press <span className="text-white font-bold">Tab</span> or <span className="text-white font-bold">Esc</span> to close
        </div>
      </div>
    </div>
  );
}
