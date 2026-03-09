import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { AstroTime, Body, Equator, Observer } from "astronomy-engine";
import { useAppStore } from "@/store/use-app-store";
import { Html } from "@react-three/drei";

const PLANETS = [
  { body: Body.Sun, color: '#fdb813', size: 15, name: 'Sun' },
  { body: Body.Moon, color: '#f4f6f0', size: 10, name: 'Moon' },
  { body: Body.Mercury, color: '#b5a7a7', size: 3, name: 'Mercury' },
  { body: Body.Venus, color: '#e3bb76', size: 5, name: 'Venus' },
  { body: Body.Mars, color: '#e27b58', size: 4, name: 'Mars' },
  { body: Body.Jupiter, color: '#c88b3a', size: 8, name: 'Jupiter' },
  { body: Body.Saturn, color: '#e3e0c0', size: 7, name: 'Saturn' },
];

const RADIUS = 950; // Slightly closer than stars to always render on top

export function Planets() {
  const groupRef = useRef<THREE.Group>(null);
  const time = useAppStore((state) => state.time);
  const location = useAppStore((state) => state.location);
  const settings = useAppStore((state) => state.settings);

  useFrame(() => {
    if (!groupRef.current || !settings.showPlanets) return;

    const astroTime = new AstroTime(time);
    const observer = new Observer(location.lat, location.lng, 0);

    groupRef.current.children.forEach((child, index) => {
      if (index >= PLANETS.length) return;
      const planetDef = PLANETS[index];
      
      // Get Equatorial coordinates (RA/Dec)
      const eq = Equator(planetDef.body, astroTime, observer, true, true);
      
      const raRad = (eq.ra * 15) * (Math.PI / 180);
      const decRad = eq.dec * (Math.PI / 180);

      const x = RADIUS * Math.cos(decRad) * Math.cos(raRad);
      const y = RADIUS * Math.sin(decRad);
      const z = -RADIUS * Math.cos(decRad) * Math.sin(raRad);

      child.position.set(x, y, z);
    });
  });

  if (!settings.showPlanets) return null;

  return (
    <group ref={groupRef}>
      {PLANETS.map((planet) => (
        <mesh key={planet.name}>
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshBasicMaterial color={planet.color} />
          {settings.showLabels && (
            <Html center distanceFactor={RADIUS * 2}>
              <div className="px-2 py-1 bg-black/50 backdrop-blur-md rounded border border-white/10 text-white/80 text-xs tracking-wider uppercase pointer-events-none select-none mt-4">
                {planet.name}
              </div>
            </Html>
          )}
        </mesh>
      ))}
    </group>
  );
}
