## Packages
three | 3D rendering engine for the planetarium
@types/three | TypeScript definitions for three
@react-three/fiber | React renderer for Three.js
@react-three/drei | Useful helpers for react-three-fiber
astronomy-engine | Celestial mechanics calculations for planets and sun/moon
zustand | Lightweight global state management for time/location sync
framer-motion | Smooth UI animations and transitions
date-fns | Formatting dates and time

## Notes
The planetarium relies on `/api/stars` to provide RA/Dec/Mag for star rendering.
If the API is empty, only planets and the sun/moon will be visible.
The night mode applies a global CSS filter to shift the UI and canvas to red.
