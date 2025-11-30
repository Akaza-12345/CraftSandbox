# Voxel Sandbox Game (Bloxd.io Style)

A Minecraft/Bloxd.io-inspired 3D voxel sandbox game built with React Three Fiber.

## Overview

This is a browser-based voxel building game where players can place and destroy blocks on a flat building plot. The game features first-person and third-person controls, multiple block types, sprint mechanics, and an intuitive inventory system.

## Controls

### Movement
- **WASD / Arrow Keys** - Move around
- **Mouse** - Look around
- **Space** - Jump
- **Shift** - Sprint (faster movement)

### Camera
- **P** - Toggle first-person / third-person camera
- **V** - Zoom in (hold)

### Building
- **Left Click** - Break block (above ground level)
- **Right Click** - Place block
- **1-9 / Scroll Wheel** - Select hotbar slot

### Menus
- **Tab** - Open inventory
- **B** - Open build menu with categories
- **Esc** - Close menus

## Features

- First-person and third-person camera modes (like Bloxd.io)
- Sprint system for faster movement
- Zoom feature for precision building
- 32x32 flat building plot with visible boundaries
- 24 block types across 5 categories:
  - Terrain: Grass, Dirt, Stone, Sand, Snow
  - Building: Cobblestone, Wood Log, Wood Planks, Brick, Concrete
  - Decoration: Glass, Leaves, Ice, Water
  - Ores: Diamond, Gold, Iron
  - Wool: White, Red, Blue, Green, Yellow, Pink
- Hotbar with 9 quick-select slots
- Full inventory screen (Tab)
- Categorized build menu (B)
- Player model visible in third-person
- Smooth clouds and dynamic sky
- Player collision detection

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
│   ├── Game.tsx           # Main game component
│   ├── Block.tsx          # Individual block rendering
│   ├── VoxelWorld.tsx     # World with all blocks
│   ├── PlayerController.tsx  # First/third-person controls
│   ├── PlayerModel.tsx    # 3D player character model
│   ├── Sky.tsx            # Skybox, sun, and clouds
│   ├── Crosshair.tsx      # Crosshair overlay
│   ├── Hotbar.tsx         # Bottom hotbar UI
│   ├── InventoryUI.tsx    # Full inventory (Tab)
│   ├── MenuUI.tsx         # Build menu (B)
│   └── HelpUI.tsx         # Controls help panel
├── lib/stores/
│   └── useVoxelGame.tsx   # Game state (blocks, inventory, camera)
└── App.tsx                # App entry point
```

## Recent Changes

- November 30, 2025: Bloxd.io-style update
  - Added third-person camera toggle (P key)
  - Added sprint system (Shift key)
  - Added zoom feature (V key)
  - Added player model for third-person view
  - Expanded to 24 block types with new categories
  - Added ores (Diamond, Gold, Iron)
  - Added colored wool blocks
  - Improved UI with gradients and icons
  - Added clouds to the sky
  - Enhanced visual styling

- November 30, 2025: Initial implementation
  - Created voxel sandbox game with building plot
  - Implemented first-person controls
  - Added block placement/destruction
  - Created inventory and build menu systems
  - Added hotbar with block selection
