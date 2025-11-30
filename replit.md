# Voxel Sandbox Game

A Minecraft-inspired 3D voxel sandbox game built with React Three Fiber.

## Overview

This is a browser-based voxel building game where players can place and destroy blocks on a flat building plot. The game features first-person controls, multiple block types, and an intuitive inventory system.

## Controls

- **WASD / Arrow Keys** - Move around
- **Mouse** - Look around
- **Space** - Jump
- **Left Click** - Break block (above ground level)
- **Right Click** - Place block
- **1-9 / Scroll Wheel** - Select hotbar slot
- **Tab** - Open inventory
- **B** - Open build menu with categories
- **Esc** - Close menus

## Features

- First-person camera with pointer lock
- 32x32 flat building plot with visible boundaries
- 10 block types across 3 categories:
  - Terrain: Grass, Dirt, Stone, Sand
  - Building: Cobblestone, Wood Log, Wood Planks, Brick
  - Decoration: Glass, Leaves
- Hotbar with 9 quick-select slots
- Full inventory screen (Tab)
- Categorized build menu (B)
- Player collision detection
- Skybox with dynamic sun

## Technical Stack

- React + TypeScript
- Three.js with React Three Fiber
- Zustand for state management
- Tailwind CSS for UI
- Express backend

## Project Structure

```
client/src/
├── game/
│   ├── Game.tsx         # Main game component
│   ├── Block.tsx        # Individual block rendering
│   ├── VoxelWorld.tsx   # World with all blocks
│   ├── PlayerController.tsx  # First-person controls
│   ├── Sky.tsx          # Skybox and lighting
│   ├── Crosshair.tsx    # Crosshair overlay
│   ├── Hotbar.tsx       # Bottom hotbar UI
│   ├── InventoryUI.tsx  # Full inventory (Tab)
│   ├── MenuUI.tsx       # Build menu (B)
│   └── HelpUI.tsx       # Controls help panel
├── lib/stores/
│   └── useVoxelGame.tsx # Game state (blocks, inventory)
└── App.tsx              # App entry point
```

## Recent Changes

- November 30, 2025: Initial implementation
  - Created voxel sandbox game with building plot
  - Implemented first-person controls
  - Added block placement/destruction
  - Created inventory and build menu systems
  - Added hotbar with block selection
