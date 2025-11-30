import { useEffect, useState } from "react";
import { BLOCK_TYPES, BlockType, useVoxelGame } from "@/lib/stores/useVoxelGame";

type Category = "all" | "terrain" | "building" | "decoration" | "ore" | "wool";

export function InventoryUI() {
  const { isInventoryOpen, toggleInventory, setSelectedBlock, hotbar, setHotbarIndex, setHotbarSlot, hotbarIndex } = useVoxelGame();
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [draggedBlock, setDraggedBlock] = useState<BlockType | null>(null);
  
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
  const filteredBlocks = selectedCategory === "all" 
    ? allBlocks 
    : allBlocks.filter(b => b.category === selectedCategory);
  
  const handleBlockSelect = (blockType: BlockType) => {
    setSelectedBlock(blockType);
    const hotbarIdx = hotbar.indexOf(blockType);
    if (hotbarIdx !== -1) {
      setHotbarIndex(hotbarIdx);
    } else {
      setHotbarSlot(hotbarIndex, blockType);
    }
  };
  
  const categories: { id: Category; label: string; color: string }[] = [
    { id: "all", label: "All", color: "bg-gray-600" },
    { id: "terrain", label: "Terrain", color: "bg-green-600" },
    { id: "building", label: "Building", color: "bg-orange-600" },
    { id: "decoration", label: "Decor", color: "bg-purple-600" },
    { id: "ore", label: "Ores", color: "bg-cyan-600" },
    { id: "wool", label: "Wool", color: "bg-pink-600" },
  ];
  
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 max-w-3xl w-full mx-4 border border-gray-600 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="text-4xl">🎒</span>
            Inventory
          </h2>
          <button
            onClick={toggleInventory}
            className="text-gray-400 hover:text-white text-3xl hover:rotate-90 transition-all duration-200"
          >
            ×
          </button>
        </div>
        
        <div className="flex gap-2 mb-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg transition-all font-semibold ${
                selectedCategory === cat.id
                  ? `${cat.color} text-white scale-105 shadow-lg`
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        
        <div className="bg-gray-800/50 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto">
          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
            {filteredBlocks.map((block) => (
              <div
                key={block.id}
                className="w-12 h-12 rounded-lg border-2 border-gray-600 hover:border-yellow-400 hover:scale-110 cursor-pointer transition-all flex items-center justify-center group relative shadow-md"
                style={{ 
                  backgroundColor: block.color,
                  boxShadow: `inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.3)`
                }}
                onClick={() => handleBlockSelect(block.id)}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 border border-gray-600">
                  {block.name}
                </div>
                {block.emissive && (
                  <div className="absolute inset-0 rounded-lg animate-pulse bg-white/20" />
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t border-gray-600 pt-4">
          <h3 className="text-lg text-gray-300 mb-3 font-semibold">Hotbar</h3>
          <div className="flex gap-2 justify-center">
            {hotbar.map((blockType, index) => {
              const block = BLOCK_TYPES[blockType];
              const isSelected = index === hotbarIndex;
              return (
                <div
                  key={index}
                  className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center relative transition-all ${
                    isSelected ? "border-yellow-400 scale-105" : "border-gray-500"
                  }`}
                  style={{ 
                    backgroundColor: block.color,
                    boxShadow: `inset 2px 2px 4px rgba(255,255,255,0.2), inset -2px -2px 4px rgba(0,0,0,0.3)`
                  }}
                  onClick={() => setHotbarIndex(index)}
                >
                  <span className="absolute bottom-0.5 right-1 text-white text-xs font-bold drop-shadow-lg">
                    {index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="text-center text-gray-400 text-sm mt-4">
          Press <span className="text-yellow-400 font-bold">Tab</span> or <span className="text-yellow-400 font-bold">Esc</span> to close
        </div>
      </div>
    </div>
  );
}
