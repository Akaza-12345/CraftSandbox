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
  | "leaves"
  | "diamond"
  | "gold"
  | "iron"
  | "wool_white"
  | "wool_red"
  | "wool_blue"
  | "wool_green"
  | "wool_yellow"
  | "wool_pink"
  | "concrete_white"
  | "concrete_black"
  | "ice"
  | "snow"
  | "water";

export interface BlockData {
  id: BlockType;
  name: string;
  color: string;
  category: "terrain" | "building" | "decoration" | "ore" | "wool";
  transparent?: boolean;
  emissive?: boolean;
}

export const BLOCK_TYPES: Record<BlockType, BlockData> = {
  grass: { id: "grass", name: "Grass", color: "#5DBF4D", category: "terrain" },
  dirt: { id: "dirt", name: "Dirt", color: "#8B5A2B", category: "terrain" },
  stone: { id: "stone", name: "Stone", color: "#7D7D7D", category: "terrain" },
  sand: { id: "sand", name: "Sand", color: "#E8D174", category: "terrain" },
  cobblestone: { id: "cobblestone", name: "Cobblestone", color: "#5A5A5A", category: "building" },
  wood: { id: "wood", name: "Wood Log", color: "#6B4423", category: "building" },
  planks: { id: "planks", name: "Wood Planks", color: "#C4A46B", category: "building" },
  brick: { id: "brick", name: "Brick", color: "#B5473C", category: "building" },
  glass: { id: "glass", name: "Glass", color: "#A8D8EA", category: "decoration", transparent: true },
  leaves: { id: "leaves", name: "Leaves", color: "#2E8B2E", category: "decoration" },
  diamond: { id: "diamond", name: "Diamond", color: "#4ECDC4", category: "ore", emissive: true },
  gold: { id: "gold", name: "Gold", color: "#FFD700", category: "ore", emissive: true },
  iron: { id: "iron", name: "Iron", color: "#D4D4D4", category: "ore" },
  wool_white: { id: "wool_white", name: "White Wool", color: "#FAFAFA", category: "wool" },
  wool_red: { id: "wool_red", name: "Red Wool", color: "#E74C3C", category: "wool" },
  wool_blue: { id: "wool_blue", name: "Blue Wool", color: "#3498DB", category: "wool" },
  wool_green: { id: "wool_green", name: "Green Wool", color: "#2ECC71", category: "wool" },
  wool_yellow: { id: "wool_yellow", name: "Yellow Wool", color: "#F1C40F", category: "wool" },
  wool_pink: { id: "wool_pink", name: "Pink Wool", color: "#FF69B4", category: "wool" },
  concrete_white: { id: "concrete_white", name: "White Concrete", color: "#EEEEEE", category: "building" },
  concrete_black: { id: "concrete_black", name: "Black Concrete", color: "#2C2C2C", category: "building" },
  ice: { id: "ice", name: "Ice", color: "#B0E0E6", category: "decoration", transparent: true },
  snow: { id: "snow", name: "Snow", color: "#FFFAFA", category: "terrain" },
  water: { id: "water", name: "Water", color: "#1E90FF", category: "decoration", transparent: true },
};

export interface Block {
  x: number;
  y: number;
  z: number;
  type: BlockType;
}

export type CameraMode = "first-person" | "third-person";

interface VoxelGameState {
  blocks: Map<string, Block>;
  selectedBlock: BlockType;
  hotbar: BlockType[];
  hotbarIndex: number;
  isInventoryOpen: boolean;
  isMenuOpen: boolean;
  isPointerLocked: boolean;
  playerPosition: [number, number, number];
  playerRotation: number;
  cameraMode: CameraMode;
  isSprinting: boolean;
  isZooming: boolean;
  
  setSelectedBlock: (block: BlockType) => void;
  setHotbarIndex: (index: number) => void;
  setHotbarSlot: (index: number, blockType: BlockType) => void;
  toggleInventory: () => void;
  toggleMenu: () => void;
  closeAllMenus: () => void;
  setPointerLocked: (locked: boolean) => void;
  setPlayerPosition: (pos: [number, number, number]) => void;
  setPlayerRotation: (rotation: number) => void;
  toggleCameraMode: () => void;
  setSprinting: (sprinting: boolean) => void;
  setZooming: (zooming: boolean) => void;
  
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
    hotbar: ["grass", "dirt", "stone", "wood", "planks", "brick", "glass", "diamond", "wool_red"],
    hotbarIndex: 0,
    isInventoryOpen: false,
    isMenuOpen: false,
    isPointerLocked: false,
    playerPosition: [0, 3, 10],
    playerRotation: 0,
    cameraMode: "first-person",
    isSprinting: false,
    isZooming: false,
    
    setSelectedBlock: (block) => set({ selectedBlock: block }),
    
    setHotbarIndex: (index) => {
      const { hotbar } = get();
      if (index >= 0 && index < hotbar.length) {
        set({ hotbarIndex: index, selectedBlock: hotbar[index] });
      }
    },
    
    setHotbarSlot: (index, blockType) => {
      const { hotbar } = get();
      if (index >= 0 && index < hotbar.length) {
        const newHotbar = [...hotbar];
        newHotbar[index] = blockType;
        set({ hotbar: newHotbar });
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
    
    setPlayerRotation: (rotation) => set({ playerRotation: rotation }),
    
    toggleCameraMode: () => {
      const { cameraMode } = get();
      set({ cameraMode: cameraMode === "first-person" ? "third-person" : "first-person" });
    },
    
    setSprinting: (sprinting) => set({ isSprinting: sprinting }),
    
    setZooming: (zooming) => set({ isZooming: zooming }),
    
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
