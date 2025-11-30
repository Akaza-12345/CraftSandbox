import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type BlockType = 
  | "grass" 
  | "dirt" 
  | "stone" 
  | "wood" 
  | "brick" 
  | "glass" 
  | "sand" 
  | "cobblestone"
  | "planks"
  | "leaves";

export interface BlockData {
  id: BlockType;
  name: string;
  color: string;
  category: "terrain" | "building" | "decoration";
  transparent?: boolean;
}

export const BLOCK_TYPES: Record<BlockType, BlockData> = {
  grass: { id: "grass", name: "Grass", color: "#4CAF50", category: "terrain" },
  dirt: { id: "dirt", name: "Dirt", color: "#8B4513", category: "terrain" },
  stone: { id: "stone", name: "Stone", color: "#808080", category: "terrain" },
  sand: { id: "sand", name: "Sand", color: "#F4D03F", category: "terrain" },
  cobblestone: { id: "cobblestone", name: "Cobblestone", color: "#696969", category: "building" },
  wood: { id: "wood", name: "Wood Log", color: "#654321", category: "building" },
  planks: { id: "planks", name: "Wood Planks", color: "#DEB887", category: "building" },
  brick: { id: "brick", name: "Brick", color: "#B22222", category: "building" },
  glass: { id: "glass", name: "Glass", color: "#87CEEB", category: "decoration", transparent: true },
  leaves: { id: "leaves", name: "Leaves", color: "#228B22", category: "decoration" },
};

export interface Block {
  x: number;
  y: number;
  z: number;
  type: BlockType;
}

interface VoxelGameState {
  blocks: Map<string, Block>;
  selectedBlock: BlockType;
  hotbar: BlockType[];
  hotbarIndex: number;
  isInventoryOpen: boolean;
  isMenuOpen: boolean;
  isPointerLocked: boolean;
  playerPosition: [number, number, number];
  
  setSelectedBlock: (block: BlockType) => void;
  setHotbarIndex: (index: number) => void;
  toggleInventory: () => void;
  toggleMenu: () => void;
  closeAllMenus: () => void;
  setPointerLocked: (locked: boolean) => void;
  setPlayerPosition: (pos: [number, number, number]) => void;
  
  addBlock: (x: number, y: number, z: number, type: BlockType) => void;
  removeBlock: (x: number, y: number, z: number) => void;
  getBlock: (x: number, y: number, z: number) => Block | undefined;
  hasBlock: (x: number, y: number, z: number) => boolean;
}

const getBlockKey = (x: number, y: number, z: number) => `${x},${y},${z}`;

const createInitialBlocks = (): Map<string, Block> => {
  const blocks = new Map<string, Block>();
  const plotSize = 32;
  const halfPlot = plotSize / 2;
  
  for (let x = -halfPlot; x < halfPlot; x++) {
    for (let z = -halfPlot; z < halfPlot; z++) {
      blocks.set(getBlockKey(x, 0, z), { x, y: 0, z, type: "grass" });
      blocks.set(getBlockKey(x, -1, z), { x, y: -1, z, type: "dirt" });
      blocks.set(getBlockKey(x, -2, z), { x, y: -2, z, type: "stone" });
    }
  }
  
  return blocks;
};

export const useVoxelGame = create<VoxelGameState>()(
  subscribeWithSelector((set, get) => ({
    blocks: createInitialBlocks(),
    selectedBlock: "stone",
    hotbar: ["grass", "dirt", "stone", "wood", "planks", "brick", "glass", "cobblestone", "sand"],
    hotbarIndex: 0,
    isInventoryOpen: false,
    isMenuOpen: false,
    isPointerLocked: false,
    playerPosition: [0, 3, 10],
    
    setSelectedBlock: (block) => set({ selectedBlock: block }),
    
    setHotbarIndex: (index) => {
      const { hotbar } = get();
      if (index >= 0 && index < hotbar.length) {
        set({ hotbarIndex: index, selectedBlock: hotbar[index] });
      }
    },
    
    toggleInventory: () => {
      const { isInventoryOpen, isMenuOpen } = get();
      if (isMenuOpen) {
        set({ isMenuOpen: false, isInventoryOpen: true });
      } else {
        set({ isInventoryOpen: !isInventoryOpen });
      }
    },
    
    toggleMenu: () => {
      const { isMenuOpen, isInventoryOpen } = get();
      if (isInventoryOpen) {
        set({ isInventoryOpen: false, isMenuOpen: true });
      } else {
        set({ isMenuOpen: !isMenuOpen });
      }
    },
    
    closeAllMenus: () => set({ isInventoryOpen: false, isMenuOpen: false }),
    
    setPointerLocked: (locked) => set({ isPointerLocked: locked }),
    
    setPlayerPosition: (pos) => set({ playerPosition: pos }),
    
    addBlock: (x, y, z, type) => {
      const { blocks } = get();
      const key = getBlockKey(x, y, z);
      const newBlocks = new Map(blocks);
      newBlocks.set(key, { x, y, z, type });
      set({ blocks: newBlocks });
    },
    
    removeBlock: (x, y, z) => {
      const { blocks } = get();
      const key = getBlockKey(x, y, z);
      if (blocks.has(key)) {
        const newBlocks = new Map(blocks);
        newBlocks.delete(key);
        set({ blocks: newBlocks });
      }
    },
    
    getBlock: (x, y, z) => {
      const { blocks } = get();
      return blocks.get(getBlockKey(x, y, z));
    },
    
    hasBlock: (x, y, z) => {
      const { blocks } = get();
      return blocks.has(getBlockKey(x, y, z));
    },
  }))
);
