import { useRef, useEffect, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useVoxelGame } from "@/lib/stores/useVoxelGame";

enum Controls {
  forward = "forward",
  backward = "backward",
  left = "left",
  right = "right",
  jump = "jump",
}

export function PlayerController() {
  const { camera, gl } = useThree();
  const { 
    isInventoryOpen, 
    isMenuOpen, 
    isPointerLocked, 
    setPointerLocked,
    hasBlock,
    playerPosition,
    setPlayerPosition,
    setPlayerRotation,
    cameraMode,
    toggleCameraMode,
    isSprinting,
    setSprinting,
    isZooming,
    setZooming,
  } = useVoxelGame();
  
  const [, getKeys] = useKeyboardControls<Controls>();
  
  const velocity = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const euler = useRef(new THREE.Euler(0, 0, 0, "YXZ"));
  const isOnGround = useRef(true);
  const targetFov = useRef(75);
  const currentFov = useRef(75);
  
  const baseSpeed = 6;
  const sprintMultiplier = 1.8;
  const jumpSpeed = 8;
  const gravity = 20;
  const playerHeight = 1.8;
  const playerRadius = 0.3;
  
  const thirdPersonDistance = 5;
  const thirdPersonHeight = 2;
  
  const checkCollision = useCallback((x: number, y: number, z: number): boolean => {
    const blockX = Math.floor(x);
    const blockY = Math.floor(y);
    const blockZ = Math.floor(z);
    
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = 0; dy <= Math.ceil(playerHeight); dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (hasBlock(blockX + dx, blockY + dy, blockZ + dz)) {
            const blockMinX = blockX + dx - 0.5;
            const blockMaxX = blockX + dx + 0.5;
            const blockMinY = blockY + dy - 0.5;
            const blockMaxY = blockY + dy + 0.5;
            const blockMinZ = blockZ + dz - 0.5;
            const blockMaxZ = blockZ + dz + 0.5;
            
            const playerMinX = x - playerRadius;
            const playerMaxX = x + playerRadius;
            const playerMinY = y;
            const playerMaxY = y + playerHeight;
            const playerMinZ = z - playerRadius;
            const playerMaxZ = z + playerRadius;
            
            if (
              playerMinX < blockMaxX && playerMaxX > blockMinX &&
              playerMinY < blockMaxY && playerMaxY > blockMinY &&
              playerMinZ < blockMaxZ && playerMaxZ > blockMinZ
            ) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }, [hasBlock]);
  
  const handlePointerLockChange = useCallback(() => {
    const locked = document.pointerLockElement === gl.domElement;
    setPointerLocked(locked);
  }, [gl.domElement, setPointerLocked]);
  
  const handleMouseMove = useCallback((event: MouseEvent) => {
    if (!isPointerLocked || isInventoryOpen || isMenuOpen) return;
    
    const sensitivity = 0.002;
    euler.current.setFromQuaternion(camera.quaternion);
    euler.current.y -= event.movementX * sensitivity;
    euler.current.x -= event.movementY * sensitivity;
    euler.current.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, euler.current.x));
    camera.quaternion.setFromEuler(euler.current);
    
    setPlayerRotation(euler.current.y);
  }, [camera, isPointerLocked, isInventoryOpen, isMenuOpen, setPlayerRotation]);
  
  const handleClick = useCallback(() => {
    if (!isPointerLocked && !isInventoryOpen && !isMenuOpen) {
      gl.domElement.requestPointerLock();
    }
  }, [gl.domElement, isPointerLocked, isInventoryOpen, isMenuOpen]);
  
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (isInventoryOpen || isMenuOpen) return;
    
    if (e.key === "p" || e.key === "P") {
      if (isPointerLocked) {
        toggleCameraMode();
        console.log("Camera mode toggled");
      }
    }
    
    if (e.key === "Shift" && isPointerLocked) {
      setSprinting(true);
      console.log("Sprint started");
    }
    
    if ((e.key === "v" || e.key === "V") && isPointerLocked) {
      setZooming(true);
      console.log("Zoom started");
    }
  }, [isInventoryOpen, isMenuOpen, isPointerLocked, toggleCameraMode, setSprinting, setZooming]);
  
  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    if (e.key === "Shift") {
      setSprinting(false);
    }
    
    if (e.key === "v" || e.key === "V") {
      setZooming(false);
    }
  }, [setSprinting, setZooming]);
  
  useEffect(() => {
    document.addEventListener("pointerlockchange", handlePointerLockChange);
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    gl.domElement.addEventListener("click", handleClick);
    
    return () => {
      document.removeEventListener("pointerlockchange", handlePointerLockChange);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
      gl.domElement.removeEventListener("click", handleClick);
    };
  }, [handlePointerLockChange, handleMouseMove, handleKeyDown, handleKeyUp, handleClick, gl.domElement]);
  
  useEffect(() => {
    if (isInventoryOpen || isMenuOpen) {
      document.exitPointerLock();
    }
  }, [isInventoryOpen, isMenuOpen]);
  
  useEffect(() => {
    camera.position.set(playerPosition[0], playerPosition[1] + playerHeight, playerPosition[2]);
  }, []);
  
  useFrame((_, delta) => {
    if (!isPointerLocked || isInventoryOpen || isMenuOpen) return;
    
    const keys = getKeys();
    
    if (isZooming) {
      targetFov.current = 30;
    } else if (isSprinting && (keys.forward || keys.backward || keys.left || keys.right)) {
      targetFov.current = 85;
    } else {
      targetFov.current = 75;
    }
    
    currentFov.current += (targetFov.current - currentFov.current) * delta * 10;
    (camera as THREE.PerspectiveCamera).fov = currentFov.current;
    (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    
    direction.current.set(0, 0, 0);
    
    if (keys.forward) direction.current.z -= 1;
    if (keys.backward) direction.current.z += 1;
    if (keys.left) direction.current.x -= 1;
    if (keys.right) direction.current.x += 1;
    
    direction.current.normalize();
    
    const cameraDirection = new THREE.Vector3();
    camera.getWorldDirection(cameraDirection);
    cameraDirection.y = 0;
    cameraDirection.normalize();
    
    const right = new THREE.Vector3();
    right.crossVectors(cameraDirection, new THREE.Vector3(0, 1, 0)).normalize();
    
    const moveX = right.x * direction.current.x + cameraDirection.x * -direction.current.z;
    const moveZ = right.z * direction.current.x + cameraDirection.z * -direction.current.z;
    
    const currentSpeed = isSprinting ? baseSpeed * sprintMultiplier : baseSpeed;
    velocity.current.x = moveX * currentSpeed;
    velocity.current.z = moveZ * currentSpeed;
    
    if (keys.jump && isOnGround.current) {
      velocity.current.y = jumpSpeed;
      isOnGround.current = false;
    }
    
    velocity.current.y -= gravity * delta;
    
    const currentPlayerPos = cameraMode === "first-person" 
      ? [camera.position.x, camera.position.y - playerHeight, camera.position.z]
      : playerPosition;
    
    let newX = currentPlayerPos[0] + velocity.current.x * delta;
    let newY = currentPlayerPos[1] + velocity.current.y * delta;
    let newZ = currentPlayerPos[2] + velocity.current.z * delta;
    
    if (checkCollision(newX, currentPlayerPos[1], currentPlayerPos[2])) {
      newX = currentPlayerPos[0];
      velocity.current.x = 0;
    }
    
    if (checkCollision(currentPlayerPos[0], newY, currentPlayerPos[2])) {
      if (velocity.current.y < 0) {
        isOnGround.current = true;
      }
      newY = currentPlayerPos[1];
      velocity.current.y = 0;
    }
    
    if (checkCollision(currentPlayerPos[0], currentPlayerPos[1], newZ)) {
      newZ = currentPlayerPos[2];
      velocity.current.z = 0;
    }
    
    const plotSize = 32;
    const halfPlot = plotSize / 2;
    newX = Math.max(-halfPlot + playerRadius, Math.min(halfPlot - playerRadius, newX));
    newZ = Math.max(-halfPlot + playerRadius, Math.min(halfPlot - playerRadius, newZ));
    
    if (newY < 1) {
      newY = 1;
      velocity.current.y = 0;
      isOnGround.current = true;
    }
    
    setPlayerPosition([newX, newY, newZ]);
    
    if (cameraMode === "first-person") {
      camera.position.set(newX, newY + playerHeight, newZ);
    } else {
      const cameraDir = new THREE.Vector3();
      camera.getWorldDirection(cameraDir);
      
      const targetCamPos = new THREE.Vector3(
        newX - cameraDir.x * thirdPersonDistance,
        newY + playerHeight + thirdPersonHeight,
        newZ - cameraDir.z * thirdPersonDistance
      );
      
      camera.position.lerp(targetCamPos, delta * 8);
    }
  });
  
  return null;
}
