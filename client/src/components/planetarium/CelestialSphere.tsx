import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AstroTime, SiderealTime } from "astronomy-engine";
import { useAppStore } from "@/store/use-app-store";
import { Stars } from "./Stars";
import { Planets } from "./Planets";

export function CelestialSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const time = useAppStore((state) => state.time);
  const location = useAppStore((state) => state.location);

  useFrame(() => {
    if (!groupRef.current) return;

    // Astronomy Engine gives Local Sidereal Time (LST)
    const astroTime = new AstroTime(time);
    // GST (Greenwich Sidereal Time) in hours
    const gst = SiderealTime(astroTime);
    // LST in hours
    let lst = gst + (location.lng / 15);
    while (lst < 0) lst += 24;
    while (lst >= 24) lst -= 24;

    const lstRad = (lst * 15) * (Math.PI / 180);
    const latRad = location.lat * (Math.PI / 180);

    // To align the celestial sphere with the local horizon:
    // Standard unrotated sphere has Pole at +Y, RA=0 at +X.
    // 1. Rotate around Y by -LST so the local meridian (RA = LST) faces +X.
    // 2. Rotate around Z by (90 - Lat) so the zenith is at +Y.
    
    groupRef.current.rotation.order = 'ZYX';
    groupRef.current.rotation.z = (Math.PI / 2) - latRad;
    groupRef.current.rotation.y = -lstRad;
    groupRef.current.rotation.x = 0;
  });

  return (
    <group ref={groupRef}>
      <Stars />
      <Planets />
    </group>
  );
}
