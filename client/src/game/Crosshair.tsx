import { useVoxelGame } from "@/lib/stores/useVoxelGame";

export function Crosshair() {
  const { isPointerLocked, isInventoryOpen, isMenuOpen, isZooming } = useVoxelGame();
  
  if (!isPointerLocked || isInventoryOpen || isMenuOpen) return null;
  
  return (
    <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
      <div className={`relative transition-all duration-200 ${isZooming ? "scale-75" : "scale-100"}`}>
        <div className="w-1 h-6 bg-white/90 absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md" />
        <div className="w-6 h-1 bg-white/90 absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full shadow-md" />
        
        <div className="w-2 h-2 bg-white/50 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </div>
      
      {isZooming && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-white text-xs bg-black/50 px-2 py-1 rounded">
          ZOOM
        </div>
      )}
    </div>
  );
}
