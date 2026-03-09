import { Canvas } from "@react-three/fiber";
import { OrbitControls, DeviceOrientationControls } from "@react-three/drei";
import { CelestialSphere } from "./CelestialSphere";
import { useAppStore } from "@/store/use-app-store";
import * as THREE from "three";

export function Planetarium() {
  const arMode = useAppStore((state) => state.settings.arMode);

  return (
    <div className="absolute inset-0 w-full h-full bg-black">
      <Canvas
        camera={{ position: [0, 0, 0.1], fov: 75 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <color attach="background" args={["#03050c"]} />
        <fog attach="fog" args={["#03050c", 800, 1500]} />
        
        {/* Subtle ambient light */}
        <ambientLight intensity={0.1} />

        <CelestialSphere />

        {arMode ? (
          <DeviceOrientationControls />
        ) : (
          <OrbitControls 
            enableZoom={true} 
            enablePan={false} 
            minDistance={0.1}
            maxDistance={10}
            rotateSpeed={-0.5} // Invert rotation since we are inside looking out
            zoomSpeed={0.5}
          />
        )}
      </Canvas>
    </div>
  );
}
