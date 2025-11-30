import { useEffect, useState } from "react";
import { BLOCK_TYPES, BlockType, useVoxelGame } from "@/lib/stores/useVoxelGame";

type Category = "all" | "terrain" | "building" | "decoration";

export function MenuUI() {
  const { isMenuOpen, toggleMenu, setSelectedBlock, hotbar, setHotbarIndex } = useVoxelGame();
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "b" || e.key === "B") {
        toggleMenu();
      }
      if (e.key === "Escape" && isMenuOpen) {
        toggleMenu();
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleMenu, isMenuOpen]);
  
  if (!isMenuOpen) return null;
  
  const allBlocks = Object.values(BLOCK_TYPES);
  const filteredBlocks = selectedCategory === "all" 
    ? allBlocks 
    : allBlocks.filter(b => b.category === selectedCategory);
  
  const handleBlockSelect = (blockType: BlockType) => {
    setSelectedBlock(blockType);
    const hotbarIdx = hotbar.indexOf(blockType);
    if (hotbarIdx !== -1) {
      setHotbarIndex(hotbarIdx);
    }
    toggleMenu();
  };
  
  const categories: { id: Category; label: string }[] = [
    { id: "all", label: "All" },
    { id: "terrain", label: "Terrain" },
    { id: "building", label: "Building" },
    { id: "decoration", label: "Decoration" },
  ];
  
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-900 rounded-xl p-6 max-w-xl w-full mx-4 border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Build Menu</h2>
          <button
            onClick={toggleMenu}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="flex gap-2 mb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg transition-all ${
                selectedCategory === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-64 overflow-y-auto p-2">
          {filteredBlocks.map((block) => (
            <div
              key={block.id}
              className="flex flex-col items-center gap-1 p-2 rounded-lg bg-gray-800 hover:bg-gray-700 cursor-pointer transition-all border border-gray-700 hover:border-gray-500"
              onClick={() => handleBlockSelect(block.id)}
            >
              <div
                className="w-12 h-12 rounded border-2 border-gray-600"
                style={{ backgroundColor: block.color }}
              />
              <span className="text-white text-xs text-center">{block.name}</span>
            </div>
          ))}
        </div>
        
        <div className="text-center text-gray-400 text-sm mt-4">
          Press <span className="text-white font-bold">B</span> or <span className="text-white font-bold">Esc</span> to close
        </div>
      </div>
    </div>
  );
}
