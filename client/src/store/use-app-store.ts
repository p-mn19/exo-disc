import { create } from 'zustand';

interface Location {
  lat: number;
  lng: number;
  name: string;
}

interface AppState {
  time: Date;
  isPlaying: boolean;
  timeSpeed: number; // multiplier
  location: Location;
  settings: {
    showConstellations: boolean;
    showPlanets: boolean;
    showLabels: boolean;
    nightMode: boolean;
    arMode: boolean;
  };
  
  setTime: (time: Date) => void;
  setPlaying: (isPlaying: boolean) => void;
  setTimeSpeed: (speed: number) => void;
  setLocation: (loc: Location) => void;
  toggleSetting: (key: keyof AppState['settings']) => void;
}

export const useAppStore = create<AppState>((set) => ({
  time: new Date(),
  isPlaying: true,
  timeSpeed: 1, // 1x real time
  location: { lat: 37.7749, lng: -122.4194, name: 'San Francisco' }, // Default location
  settings: {
    showConstellations: true,
    showPlanets: true,
    showLabels: true,
    nightMode: false,
    arMode: false,
  },
  
  setTime: (time) => set({ time }),
  setPlaying: (isPlaying) => set({ isPlaying }),
  setTimeSpeed: (timeSpeed) => set({ timeSpeed }),
  setLocation: (location) => set({ location }),
  toggleSetting: (key) => set((state) => ({
    settings: { ...state.settings, [key]: !state.settings[key] }
  })),
}));

// Setup time loop
setInterval(() => {
  const { isPlaying, timeSpeed, time, setTime } = useAppStore.getState();
  if (isPlaying) {
    // Update time by actual elapsed time (approx 100ms) * speed multiplier
    const nextTime = new Date(time.getTime() + 100 * timeSpeed);
    setTime(nextTime);
  }
}, 100);
