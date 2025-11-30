import { useEffect, useState } from "react";
import { BLOCK_TYPES, BlockType, useVoxelGame } from "@/lib/stores/useVoxelGame";

type Category = "all" | "terrain" | "building" | "decoration" | "ore" | "wool";

export function MenuUI() {
  const { isMenuOpen, toggleMenu, setSelectedBlock, hotbar, setHotbarIndex, setHotbarSlot, hotbarIndex } = useVoxelGame();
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
    } else {
      setHotbarSlot(hotbarIndex, blockType);
    }
    toggleMenu();
  };
  
  const categories: { id: Category; label: string; icon: string; color: string }[] = [
    { id: "all", label: "All Blocks", icon: "📦", color: "from-gray-500 to-gray-600" },
    { id: "terrain", label: "Terrain", icon: "🌍", color: "from-green-500 to-green-600" },
    { id: "building", label: "Building", icon: "🏗️", color: "from-orange-500 to-orange-600" },
    { id: "decoration", label: "Decoration", icon: "✨", color: "from-purple-500 to-purple-600" },
    { id: "ore", label: "Ores", icon: "💎", color: "from-cyan-500 to-cyan-600" },
    { id: "wool", label: "Wool", icon: "🧶", color: "from-pink-500 to-pink-600" },
  ];
  
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl p-6 max-w-2xl w-full mx-4 border border-indigo-500/50 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="text-4xl">🔨</span>
            Build Menu
          </h2>
          <button
            onClick={toggleMenu}
            className="text-gray-400 hover:text-white text-3xl hover:rotate-90 transition-all duration-200"
          >
            ×
          </button>
        </div>
        
        <div className="grid grid-cols-3 gap-2 mb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-3 rounded-xl transition-all font-semibold flex items-center justify-center gap-2 ${
                selectedCategory === cat.id
                  ? `bg-gradient-to-r ${cat.color} text-white scale-105 shadow-lg ring-2 ring-white/30`
                  : "bg-gray-800/60 text-gray-300 hover:bg-gray-700/60"
              }`}
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="hidden sm:inline">{cat.label}</span>
            </button>
          ))}
        </div>
        
        <div className="bg-black/30 rounded-xl p-4 max-h-72 overflow-y-auto">
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
            {filteredBlocks.map((block) => (
              <div
                key={block.id}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-800/50 hover:bg-gray-700/50 cursor-pointer transition-all border border-gray-700/50 hover:border-yellow-400/50 hover:scale-105 group"
                onClick={() => handleBlockSelect(block.id)}
              >
                <div
                  className="w-14 h-14 rounded-lg border-2 border-gray-600 group-hover:border-yellow-400 transition-all relative"
                  style={{ 
                    backgroundColor: block.color,
                    boxShadow: `inset 3px 3px 6px rgba(255,255,255,0.2), inset -3px -3px 6px rgba(0,0,0,0.3)`
                  }}
                >
                  {block.emissive && (
                    <div className="absolute inset-0 rounded-lg animate-pulse bg-white/30" />
                  )}
                </div>
                <span className="text-white text-xs text-center font-medium">{block.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center text-gray-400 text-sm mt-4">
          Press <span className="text-yellow-400 font-bold">B</span> or <span className="text-yellow-400 font-bold">Esc</span> to close
        </div>
      </div>
    </div>
  );
}
