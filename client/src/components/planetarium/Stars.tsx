import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStars } from "@/hooks/use-stars";

const RADIUS = 1000;

export function Stars() {
  const { data: stars } = useStars();
  const pointsRef = useRef<THREE.Points>(null);

  // Generate buffer geometry data based on star coordinates
  const { positions, colors, sizes } = useMemo(() => {
    // Fallback minimal starfield if API is empty
    const starList = stars && stars.length > 0 ? stars : Array.from({ length: 2000 }).map((_, i) => ({
      ra: Math.random() * 24,
      dec: (Math.random() - 0.5) * 180,
      mag: Math.random() * 6,
      name: `Star ${i}`,
      constellation: null
    }));

    const count = starList.length;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    const colorObj = new THREE.Color();

    starList.forEach((star, i) => {
      // RA in hours (0-24) to radians
      const raRad = (star.ra * 15) * (Math.PI / 180);
      // Dec in degrees (-90 to 90) to radians
      const decRad = star.dec * (Math.PI / 180);

      // Spherical to Cartesian (ThreeJS Y-up)
      // Standard astro convention: 
      // X points to RA=0, Dec=0
      // Y points to Dec=90 (North Celestial Pole)
      // Z points to RA=6h, Dec=0
      
      const x = RADIUS * Math.cos(decRad) * Math.cos(raRad);
      const y = RADIUS * Math.sin(decRad);
      const z = -RADIUS * Math.cos(decRad) * Math.sin(raRad); // -Z for right-handed to match usual view

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Color and size based on magnitude (lower mag = brighter)
      const brightness = Math.max(0.1, 1 - (star.mag / 6));
      
      // Add slight blue/orange tint based on completely random for mock, 
      // but usually b-v index is used. We'll use a slight variation here.
      colorObj.setHSL(0.6 + (Math.random() * 0.1), 0.8, brightness);
      
      col[i * 3] = colorObj.r;
      col[i * 3 + 1] = colorObj.g;
      col[i * 3 + 2] = colorObj.b;

      // Size calculation
      sz[i] = Math.max(1, (6 - star.mag) * 2);
    });

    return { positions: pos, colors: col, sizes: sz };
  }, [stars]);

  // Subtle twinkling effect
  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const material = pointsRef.current.material as THREE.PointsMaterial;
      // Slight opacity oscillation
      material.opacity = 0.8 + Math.sin(clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={sizes.length}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={2}
        vertexColors
        transparent
        depthWrite={false}
        sizeAttenuation={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
