import { useVoxelGame } from "@/lib/stores/useVoxelGame";

export function Crosshair() {
  const { isPointerLocked, isInventoryOpen, isMenuOpen } = useVoxelGame();
  
  if (!isPointerLocked || isInventoryOpen || isMenuOpen) return null;
  
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
      <div className="w-6 h-6 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white -translate-y-1/2" />
        <div className="absolute left-1/2 top-0 w-0.5 h-full bg-white -translate-x-1/2" />
      </div>
    </div>
  );
}
